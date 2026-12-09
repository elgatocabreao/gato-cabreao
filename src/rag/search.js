// src/rag/search.js

import { supabase } from "../supabase";
import * as embedder from "./embedder";
import { classifyQuestion } from "./classify";

const CANDIDATE_COUNT = 20;
const RESULT_COUNT = 5;

// Umbral de similitud/puntuación usado ÚNICAMENTE para decidir qué fuentes
// se muestran en el desplegable de la UI ("Ver fuentes citadas"). NO afecta
// a qué chunks se envían al modelo generativo: el array `results` que
// consume prompt.js conserva exactamente el mismo contenido y orden que
// antes de este cambio. Sirve para quitar ruido (ej. Art. 14 de horarios
// colándose en una pregunta de alcoholemia) sin arriesgar que el LLM se
// quede sin contexto legítimo.
const UI_MIN_SCORE = 0.65;

const CHUNK_COLUMNS =
  "id, tipo, tema, subtema, referencia, titulo, texto, vigente";

// La función SQL filtra únicamente por `tema`. Algunos conceptos del convenio
// están indexados como subtemas dentro de una categoría más amplia.
const STORAGE_TEMA_ALIASES = Object.freeze({
  comision_paritaria: "general",
});

// Expansiones de recuperación a nivel de TEMA completo: aportan el
// vocabulario jurídico usado por el convenio sin alterar la pregunta que
// finalmente recibe el modelo generativo.
const RETRIEVAL_EXPANSIONS = Object.freeze({
  comision_paritaria:
    "Comisión Paritaria de Interpretación y Vigilancia composición y funciones",
});

// Expansiones de recuperación a nivel de SUBTEMA: para casos donde el
// vocabulario coloquial de la pregunta difiere del vocabulario jurídico
// del chunk correcto.
const SUBTEMA_RETRIEVAL_EXPANSIONS = Object.freeze({
  hospitalizacion:
    "hospitalización ingreso hospitalario permiso retribuido",

  duracion:
    "treinta días naturales anuales",

  // "moscoso" es el nombre coloquial habitual del permiso de asuntos
  // propios.
  asuntos_propios:
    "permiso moscoso asuntos propios",
});

// ============================================================
// ARTÍCULOS COMPLEMENTARIOS
// ============================================================
//
// Algunas preguntas jurídicas necesitan más de un artículo para poder
// responder correctamente.
//
// Ejemplo:
//   Art. 51 -> determina que una conducta es falta muy grave.
//   Art. 52 -> determina las sanciones aplicables a las faltas muy graves.
//
// La búsqueda vectorial puede encontrar perfectamente el Art. 51 y dejar
// fuera el Art. 52 por similitud semántica. Por eso añadimos el artículo
// complementario directamente cuando la clasificación identifica este caso.
//
// Esto NO sustituye al buscador vectorial: simplemente añade contexto
// jurídico necesario para la respuesta final.
const ARTICULOS_COMPLEMENTARIOS = Object.freeze({
  "despido_sanciones:faltas_muy_graves": ["52"],
  "despido_sanciones:faltas_graves": ["52"],
  "despido_sanciones:faltas_leves": ["52"],
});

const STOP_WORDS = new Set([
  "a",
  "al",
  "ante",
  "con",
  "como",
  "cual",
  "cuando",
  "de",
  "del",
  "el",
  "en",
  "es",
  "esta",
  "este",
  "la",
  "las",
  "lo",
  "los",
  "me",
  "mi",
  "por",
  "que",
  "se",
  "si",
  "sobre",
  "un",
  "una",
  "y",
]);

const normalize = (value) =>
  String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

function tokenize(value = "") {
  return [
    ...new Set(
      normalize(value)
        .split(" ")
        .filter(
          (word) => word.length > 2 && !STOP_WORDS.has(word),
        ),
    ),
  ];
}

function getEmbeddingFunction() {
  const candidates = [embedder.embedQuery];

  const embeddingFunction = candidates.find(
    (candidate) => typeof candidate === "function",
  );

  if (!embeddingFunction) {
    throw new Error("No se encontró una función de embeddings válida.");
  }

  return embeddingFunction;
}

function buildReferencePatterns(classification) {
  const patterns = [];

  if (classification.article) {
    patterns.push(`art. ${classification.article}`);
    patterns.push(`art ${classification.article}`);
    patterns.push(`articulo ${classification.article}`);
  }

  if (classification.annex) {
    patterns.push(`anexo ${classification.annex}`);
  }

  return patterns.map(normalize);
}

function hasExactReference(chunk, referencePatterns) {
  if (!referencePatterns.length) return false;

  const source = normalize(
    `${chunk.referencia ?? ""} ${chunk.titulo ?? ""} ${chunk.texto ?? ""}`,
  );

  return referencePatterns.some((pattern) =>
    source.includes(pattern),
  );
}

function lexicalMatches(questionTokens, chunk) {
  const source = normalize(
    `${chunk.titulo ?? ""} ${chunk.referencia ?? ""} ${chunk.tema ?? ""} ${chunk.subtema ?? ""} ${chunk.texto ?? ""}`,
  );

  return questionTokens.filter((token) =>
    source.includes(token),
  ).length;
}

function normalizeTema(value) {
  return normalize(value).replace(/\s+/g, "_");
}

// `options.includeLexicalAlways`:
//   - true  (por defecto): el bonus léxico se suma siempre. Se usa para el
//     `score` de ranking/contexto al LLM, IGUAL que antes de este cambio.
//     No se toca esta rama para no arriesgar el contexto que recibe el modelo.
//   - false: el bonus léxico SOLO se suma si el chunk ya tiene relevancia
//     temática (tema, subtema o referencia exacta coincidentes). Se usa para
//     `uiScore`, que decide qué fuentes se muestran en el desplegable.
//     Corrige el ruido diagnosticado: coincidencias léxicas genéricas
//     (p.ej. "cómputo" en una pregunta de baja coincidiendo con "cómputos
//     cuatrimestrales" del Art. 14) ya no bastan por sí solas para que un
//     chunk sin relación real con el tema aparezca como fuente citada.
function calculateScore(
  chunk,
  classification,
  questionTokens,
  referencePatterns,
  options = {},
) {
  const { includeLexicalAlways = true } = options;

  const similarity = Number(chunk.similarity ?? 0);

  const chunkTema = normalizeTema(chunk.tema);
  const chunkSubtema = normalize(chunk.subtema);
  const expectedTema = normalizeTema(classification.tema);
  const expectedSubtema = normalize(classification.subtema);

  let score = similarity;

  const exactReference = hasExactReference(chunk, referencePatterns);

  if (exactReference) {
    score += 1.0;
  }

  const topicMatches =
    expectedTema !== "general" &&
    (chunkTema === expectedTema ||
      chunkSubtema === expectedTema);

  if (topicMatches) {
    score += 0.3;
  }

  const subtemaMatches =
    expectedSubtema &&
    chunkSubtema.includes(expectedSubtema);

  if (subtemaMatches) {
    score += 0.2;
  }

  const topicRelevant =
    topicMatches || subtemaMatches || exactReference;

  if (includeLexicalAlways || topicRelevant) {
    score += lexicalMatches(questionTokens, chunk) * 0.05;
  }

  if (normalize(chunk.tipo).includes("convenio")) {
    score += 0.05;
  }

  if (normalize(chunk.tipo).includes("norma")) {
    score += 0.02;
  }

  if (chunk.vigente === false) {
    score -= 0.05;
  }

  return score;
}

// Filtro duro de tema DESACTIVADO.
//
// No queremos excluir chunks antes de que la similitud vectorial pueda
// decidir. El tema solo se utiliza como bonus dentro de calculateScore().
function getTemaFilter(classification) {
  return null;
}

async function getQueryEmbedding(question) {
  const createEmbedding = getEmbeddingFunction();
  const result = await createEmbedding(question);

  return Array.isArray(result) ? result : result.embedding;
}

function buildRetrievalQuery(question, classification) {
  // Prioridad: expansión de subtema sobre expansión de tema completo.
  const subtemaExpansion =
    SUBTEMA_RETRIEVAL_EXPANSIONS[classification.subtema];

  const temaExpansion =
    RETRIEVAL_EXPANSIONS[classification.tema];

  const expansion = subtemaExpansion || temaExpansion;

  return expansion
    ? `${question} ${expansion}`
    : question;
}

async function fetchCandidates(queryEmbedding, filterTema) {
  // Verificar si el embedding es todo ceros.
  const esCero = queryEmbedding.every((v) => v === 0);

  if (esCero) {
    console.warn(
      "⚠️ Embedding de ceros detectado. Omitiendo búsqueda vectorial (se usará búsqueda por referencia exacta).",
    );

    return [];
  }

  const { data, error } = await supabase.rpc(
    "match_chunks",
    {
      query_embedding: queryEmbedding,
      match_count: CANDIDATE_COUNT,
      filter_tema: filterTema,
    },
  );

  if (error) {
    throw error;
  }

  return data ?? [];
}

function isConventionChunk(chunk) {
  return (
    normalize(chunk.tipo) === "convenio" ||
    normalize(chunk.titulo).includes("convenio colectivo")
  );
}

async function fetchExactArticleChunks(article) {
  const { data, error } = await supabase
    .from("rag_chunks")
    .select(CHUNK_COLUMNS)
    .eq("referencia", `Art. ${article}`);

  if (error) {
    console.warn(
      "No se pudo recuperar el artículo exacto:",
      error.message,
    );

    return [];
  }

  // Una referencia jurídica exacta es más fiable que una coincidencia
  // vectorial.
  return (data ?? []).map((chunk) => ({
    ...chunk,
    similarity: 1,
  }));
}

function selectArticleCandidates(exactChunks, question) {
  if (!exactChunks.length) return [];

  if (!normalize(question).includes("convenio")) {
    return exactChunks;
  }

  const conventionChunks =
    exactChunks.filter(isConventionChunk);

  return conventionChunks.length
    ? conventionChunks
    : exactChunks;
}

// ============================================================
// RECUPERACIÓN DE ARTÍCULOS COMPLEMENTARIOS
// ============================================================

async function fetchComplementaryArticleChunks(classification) {
  const key =
    `${classification.tema ?? ""}:${classification.subtema ?? ""}`;

  const articles =
    ARTICULOS_COMPLEMENTARIOS[key] ?? [];

  if (!articles.length) {
    return [];
  }

  const allChunks = [];

  for (const article of articles) {
    const chunks = await fetchExactArticleChunks(article);

    const selectedChunks =
      classification.article
        ? chunks
        : selectArticleCandidates(
            chunks,
            "convenio",
          );

    allChunks.push(...selectedChunks);
  }

  return allChunks;
}

function mergeUniqueChunks(primaryChunks, complementaryChunks) {
  const seen = new Set();
  const merged = [];

  for (const chunk of [
    ...primaryChunks,
    ...complementaryChunks,
  ]) {
    if (!chunk?.id) continue;

    if (seen.has(chunk.id)) {
      continue;
    }

    seen.add(chunk.id);
    merged.push(chunk);
  }

  return merged;
}

export async function searchRelevantChunks(question) {
  const classification = classifyQuestion(question);

  const exactArticleChunks = classification.article
    ? await fetchExactArticleChunks(classification.article)
    : [];

  let candidates;

  if (exactArticleChunks.length) {
    candidates = selectArticleCandidates(
      exactArticleChunks,
      question,
    );
  } else {
    const retrievalQuery = buildRetrievalQuery(
      question,
      classification,
    );

    const queryEmbedding =
      await getQueryEmbedding(retrievalQuery);

    const filterTema =
      getTemaFilter(classification);

    candidates = await fetchCandidates(
      queryEmbedding,
      filterTema,
    );
  }

  // ============================================================
  // AÑADIR CONTEXTO JURÍDICO COMPLEMENTARIO
  // ============================================================

  const complementaryChunks =
    await fetchComplementaryArticleChunks(
      classification,
    );

  if (complementaryChunks.length) {
    console.log(
      "ARTÍCULOS COMPLEMENTARIOS:",
      complementaryChunks.map((chunk) => ({
        id: chunk.id,
        referencia: chunk.referencia,
        titulo: chunk.titulo,
      })),
    );
  }

  candidates = mergeUniqueChunks(
    candidates,
    complementaryChunks,
  );

  const questionTokens = tokenize(question);

  const referencePatterns =
    buildReferencePatterns(classification);

  // NOTA sobre `mostrarEnUI`: es un campo puramente informativo que se añade
  // a cada chunk además de `score`. No filtra ni reordena `candidates`, así
  // que no cambia en absoluto lo que llega a prompt.js (el LLM sigue viendo
  // todo el contexto de siempre). Solo sirve para que answer.js pueda decidir
  // qué fuentes enseñar en el desplegable de la UI sin perder contexto legal.
  //
  // `score` (ranking/contexto al LLM) y `uiScore` (umbral de UI) se calculan
  // por separado: `score` no cambia respecto a antes de este fix; `uiScore`
  // exige relevancia temática antes de contar el bonus léxico, para no dejar
  // pasar chunks sin relación real con el tema solo por palabras sueltas
  // compartidas.
  const scoredCandidates = candidates
    .map((chunk) => {
      const score = calculateScore(
        chunk,
        classification,
        questionTokens,
        referencePatterns,
      );

      const uiScore = calculateScore(
        chunk,
        classification,
        questionTokens,
        referencePatterns,
        { includeLexicalAlways: false },
      );

      return {
        ...chunk,
        score,
        mostrarEnUI: uiScore >= UI_MIN_SCORE,
      };
    })
    .sort(
      (left, right) =>
        right.score - left.score,
    );

  // ============================================================
  // DIAGNÓSTICO RAG
  // ============================================================

  console.log(
    "========== DIAGNÓSTICO RAG ==========",
  );

  console.log("PREGUNTA:", question);

  console.log(
    "CLASIFICACIÓN:",
    classification,
  );

  console.log(
    "CANDIDATOS:",
    scoredCandidates.length,
  );

  console.table(
    scoredCandidates.map((r, index) => ({
      posicion: index + 1,
      id: r.id,
      referencia: r.referencia,
      titulo: r.titulo,
      tema: r.tema,
      subtema: r.subtema,
      similarity: Number(
        r.similarity ?? 0,
      ).toFixed(4),
      score: Number(
        r.score ?? 0,
      ).toFixed(4),
      mostrarEnUI: r.mostrarEnUI,
    })),
  );

  console.log(
    "======================================",
  );

    // ============================================================
  // RESULTADOS FINALES PARA answer.js
  // ============================================================

  const complementaryIds = new Set(
  complementaryChunks.map((chunk) => chunk.id),
);

const matchingSubtema = scoredCandidates.filter(
  (chunk) =>
    normalize(chunk.subtema) ===
    normalize(classification.subtema),
);

const complementaryResults = scoredCandidates.filter(
  (chunk) =>
    complementaryIds.has(chunk.id) &&
    !matchingSubtema.some(
      (match) => match.id === chunk.id,
    ),
);

const otherResults = scoredCandidates.filter(
  (chunk) =>
    !matchingSubtema.some(
      (match) => match.id === chunk.id,
    ) &&
    !complementaryIds.has(chunk.id),
);

const prioritizedCandidates = [
  ...matchingSubtema,
  ...complementaryResults,
  ...otherResults,
];

const results = prioritizedCandidates.slice(
  0,
  RESULT_COUNT,
);

  return {
    classification,
    results,
  };
}