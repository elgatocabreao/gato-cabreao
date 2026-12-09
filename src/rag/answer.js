// src/rag/answer.js

//
// Pipeline RAG real:
//
//   1) embedQuery → vector de la pregunta
//   2) searchRelevantChunks → vector search + rerank híbrido en Supabase
//   3) buildLegalPrompt → prompt con fuentes recuperadas
//   4) Edge Function ask-groq → Groq (auth + rate limit + seguridad)
//
// Sin atajos hardcodeados. Si quieres añadir conocimiento nuevo,
// añádelo a chunks.json y vuelve a indexar (npm run rag:index).
//

import { searchRelevantChunks } from './search.js';
import { supabase } from '../supabase.js';
import { buildLegalPrompt } from './prompt.js';

// URL de la Edge Function
const ANSWER_API_URL =
  'https://hgditirawgkjbsuovqph.supabase.co/functions/v1/ask-groq';

// Umbral mínimo de similitud para considerar una fuente "útil" a la hora
// de construir el CONTEXTO QUE SE MANDA AL LLM (buildRelevantResults) y de
// calcular la confianza. No se usa para decidir qué fuentes se muestran en
// la UI: eso lo decide `mostrarEnUI`, que ya viene calculado desde
// search.js con su propio umbral (UI_MIN_SCORE, más exigente).
const MIN_SIMILARITY = 0.45;

// Máximo de fuentes que se pasan al LLM como contexto del prompt,
// y también el máximo que se muestra en la UI.
const MAX_FUENTES_PROMPT = 4;

// Marcador que el prompt le pide al modelo poner al principio
// cuando no tiene información suficiente.
const MARCADOR_SIN_DATOS = '[SIN_DATOS]';

// Frase exacta que el prompt puede pedir en casos delicados.
const AVISO_DELEGADO =
  'Este caso conviene tratarlo directamente con el delegado sindical, no basta con esta respuesta automática.';

// Temas de chunk que consideramos "delicados".
const TEMAS_DELICADOS = new Set([
  'despido_sanciones',
]);

// Palabras clave que también marcan un caso delicado.
const REGEX_PALABRAS_DELICADAS =
  /despido|sanci[oó]n|acoso|discriminaci[oó]n|violencia de g[eé]nero/i;


// ============================================================
// UTILIDADES
// ============================================================

function mapSourceType(tipo = '') {
  const t = String(tipo).toLowerCase();

  if (t === 'convenio' || t === 'norma') {
    return 'normativa';
  }

  return 'guia';
}


// ============================================================
// CONSTRUCCIÓN DE FUENTES PARA LA UI
// ============================================================
//
// IMPORTANTE: el filtro de qué se enseña aquí es `chunk.mostrarEnUI`
// (calculado en search.js con un umbral de score más exigente que el
// que se usa para el contexto del LLM). Esto es justo lo que evita que
// artículos irrelevantes por similitud vectorial pero mal puntuados
// (ej. Art. 14 de horarios colándose en una pregunta de alcoholemia)
// aparezcan en el desplegable, sin tocar en absoluto qué fragmentos
// recibe el modelo generativo (eso sigue dependiendo solo de
// buildRelevantResults / MIN_SIMILARITY, más abajo).

function buildSources(results = []) {
  const seen = new Set();

  return results
    .filter((c) => c.mostrarEnUI)
    .map((chunk) => {
      // La referencia jurídica es la clave principal.
      // Evita mostrar varias veces el mismo artículo.
      const key = `${chunk.referencia || ''}`;

      if (seen.has(key)) {
        return null;
      }

      seen.add(key);

      return {
        title: chunk.titulo || 'Fuente jurídica',
        reference: chunk.referencia || '',
        organ: chunk.organo || '',
        url:
          chunk.url && chunk.url.startsWith('http')
            ? chunk.url
            : '',
        snippet: chunk.texto
          ? chunk.texto.slice(0, 180) +
            (chunk.texto.length > 180 ? '...' : '')
          : '',
        sourceType: mapSourceType(chunk.tipo),
      };
    })
    .filter(Boolean)
    .slice(0, MAX_FUENTES_PROMPT);
}


// ============================================================
// SELECCIÓN DEL CONTEXTO PARA EL LLM
// ============================================================
//
// IMPORTANTE:
//
// search.js puede devolver varios chunks del mismo artículo.
// Por ejemplo:
//
// Art. 51 - falta muy grave alcohol
// Art. 51 - otras faltas muy graves
// Art. 51 - otras faltas muy graves
//
// Para responder no necesitamos mandar tres veces el mismo artículo.
//
// También puede aparecer:
//
// Art. 32 - Salamanca de Transportes
// Art. 32 - CGT Bus Salamanca
//
// Si ya tenemos el Art. 32 correcto de Salamanca de Transportes,
// no queremos introducir el Art. 32 de otro convenio.
//
// Por eso deduplicamos por referencia + tipo de convenio.
//
// Se conserva siempre el primero, porque search.js ya los ha
// ordenado por score descendente.
//
// Este filtro usa MIN_SIMILARITY (no mostrarEnUI) a propósito: es el
// contexto real que recibe el LLM y no debe cambiar por el ajuste de
// ruido en la UI.
//

function buildRelevantResults(results = []) {
  const seenReferences = new Set();

  const filtered = results.filter(
    (chunk) => (chunk.similarity ?? 0) >= MIN_SIMILARITY,
  );

  const selected = [];

  for (const chunk of filtered) {
    const reference = String(chunk.referencia || '').trim();
    const tipo = String(chunk.tipo || '').toLowerCase();

    const isConvention =
      tipo === 'convenio' ||
      String(chunk.titulo || '')
        .toLowerCase()
        .includes('convenio colectivo');

    // Para normativa/convenio utilizamos la referencia
    // como identificador jurídico.
    //
    // Así evitamos mandar:
    // Art. 51 + Art. 51 + Art. 51
    // o Art. 32 de dos convenios diferentes.
    const key = isConvention
      ? `normativa:${reference}`
      : `${tipo}:${reference}:${chunk.id}`;

    if (seenReferences.has(key)) {
      continue;
    }

    seenReferences.add(key);
    selected.push(chunk);

    if (selected.length >= MAX_FUENTES_PROMPT) {
      break;
    }
  }

  return selected;
}


// ============================================================
// CONFIANZA
// ============================================================

function getConfidence(results = [], sources = []) {
  if (!results.length || !sources.length) {
    return 'baja';
  }

  const topSim = results[0]?.similarity ?? 0;

  const normativaCount = sources.filter(
    (s) => s.sourceType === 'normativa',
  ).length;

  if (topSim >= 0.78 && normativaCount >= 2) {
    return 'alta';
  }

  if (topSim >= 0.7 && normativaCount >= 1) {
    return 'media';
  }

  if (topSim >= 0.6) {
    return 'media';
  }

  return 'baja';
}


// ============================================================
// CASOS DELICADOS
// ============================================================

function esCasoDelicado(question = '', relevantResults = []) {
  if (REGEX_PALABRAS_DELICADAS.test(question)) {
    return true;
  }

  return relevantResults.some((c) => TEMAS_DELICADOS.has(c.tema));
}


// ============================================================
// LIMPIEZA DEL AVISO AL DELEGADO
// ============================================================

function limpiarAvisoDelegadoSiNoProcede(text = '', delicado) {
  if (delicado) {
    return text;
  }

  if (!text.includes(AVISO_DELEGADO)) {
    return text;
  }

  return text
    .split(AVISO_DELEGADO)
    .join('')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}


// ============================================================
// LIMPIEZA DE LA RESPUESTA
// ============================================================
//
// Antes se buscaban literales tipo '\nfuentes' o '\n- fuentes'.
// El problema: Groq suele devolver esas cabeceras con formato
// markdown ("**Fuentes consultadas:**", "### Fuentes", "1. Fuentes"...),
// así que justo después del salto de línea no viene "f" sino "*",
// "#" o un número, y la búsqueda literal nunca encontraba nada.
//
// Ahora se usa una regex multilínea que tolera cualquier prefijo
// markdown/numeración antes de "fuentes" o "nivel de certeza",
// y corta la respuesta ahí, venga formateada como venga.

const CUT_HEADER_REGEX =
  /^[ \t]*(?:[#>*\-•]+|\d+[.)])*[ \t]*\**\s*(fuentes(?:\s+consultadas)?|nivel de certeza)\s*\**\s*[:\-]?/im;

function cleanAnswerText(text = '') {
  const cleaned = text.replace(/\/\*\*\//g, '').trim();

  const match = cleaned.match(CUT_HEADER_REGEX);

  if (match && typeof match.index === 'number') {
    return cleaned.slice(0, match.index).trim();
  }

  return cleaned;
}


// ============================================================
// MATIZAR INTERPRETACIÓN DE SANCIONES (ART. 52)
// ============================================================
//
// El LLM a veces resume el Art. 52 dando a entender que la
// empresa puede aplicar "cualquiera" de las sanciones listadas,
// como si fuera una elección libre. El Art. 52 enumera las
// sanciones PREVISTAS para faltas muy graves, no una elección
// arbitraria: la sanción concreta debe ajustarse a la gravedad
// y circunstancias del caso.
//
// En vez de tocar el prompt (por ahora no se quiere volver a
// tocar esa capa), se detecta esa formulación tajante aquí y
// se le añade una matización automáticamente.

const REGEX_SANCION_TAJANTE =
  /(el\s+empleador|la\s+empresa)\s+puede\s+aplicar\s+cualquiera\s+de\s+las\s+sanciones/i;

const MATIZACION_SANCIONES =
  ' (el Art. 52 enumera las sanciones previstas para las faltas muy graves; la sanción concreta debe ajustarse a la gravedad y circunstancias del caso, no es una elección libre de la empresa)';

function matizarInterpretacionSanciones(text = '') {
  if (!REGEX_SANCION_TAJANTE.test(text)) {
    return text;
  }

  return text.replace(
    REGEX_SANCION_TAJANTE,
    (match) => `${match}${MATIZACION_SANCIONES}`,
  );
}


// ============================================================
// MARCADOR SIN DATOS
// ============================================================

function extraerMarcadorSinDatos(text = '') {
  const trimmed = text.trim();

  if (trimmed.startsWith(MARCADOR_SIN_DATOS)) {
    return {
      sinDatos: true,
      texto: trimmed
        .slice(MARCADOR_SIN_DATOS.length)
        .replace(/^\n+/, '')
        .trim(),
    };
  }

  return {
    sinDatos: false,
    texto: text,
  };
}


// ============================================================
// RESPUESTA PRINCIPAL
// ============================================================

export async function answerLegalQuestion(question) {
  const { classification, results } = await searchRelevantChunks(question);

  console.log(
    'RESULTS:',
    results.map((r) => ({
      ref: r.referencia,
      id: r.id,
      tema: r.tema,
      subtema: r.subtema,
      similarity: r.similarity,
      score: r.score,
      mostrarEnUI: r.mostrarEnUI,
    })),
  );

  // Fuentes para la interfaz.
  const sources = buildSources(results);

  const confidence = getConfidence(results, sources);

  // Si no recuperamos nada útil,
  // no llamamos al LLM.
  if (!results.length || !sources.length) {
    return {
      classification,
      chunks: results,
      sources,
      confidence: 'baja',
      answer:
        'No he encontrado información suficiente en el convenio o la normativa indexada para responder con seguridad a esta consulta. Se recomienda consultar con el delegado sindical.',
    };
  }

  // ==========================================================
  // CONTEXTO REAL QUE SE MANDA A GROQ
  // ==========================================================

  const relevantResults = buildRelevantResults(results);

  console.log('========== CONTEXTO LLM ==========');

  console.table(
    relevantResults.map((r, index) => ({
      posicion: index + 1,
      id: r.id,
      referencia: r.referencia,
      tema: r.tema,
      subtema: r.subtema,
      similarity: Number(r.similarity ?? 0).toFixed(4),
      score: Number(r.score ?? 0).toFixed(4),
    })),
  );

  console.log('===================================');

  const delicado = esCasoDelicado(question, relevantResults);

  try {
    // ========================================================
    // PROMPT LEGAL
    // ========================================================

    const prompt = buildLegalPrompt(question, relevantResults);

    // ========================================================
    // CONTEXTO PARA LA EDGE FUNCTION
    // ========================================================

    const contextText = relevantResults
      .map(
        (c) =>
          `[${c.titulo || 'Fuente'} | ${c.tema || ''} | ${c.subtema || ''} | ${c.referencia || ''}]\n${c.texto || ''}`,
      )
      .join('\n\n');

    // ========================================================
    // SESIÓN SUPABASE
    // ========================================================

    const {
      data: { session },
    } = await supabase.auth.getSession();

    // ========================================================
    // LLAMADA A GROQ
    // ========================================================

    const res = await fetch(ANSWER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || ''}`,
      },
      body: JSON.stringify({
        prompt,
        context: contextText,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Edge Function error:', res.status, data);

      return {
        classification,
        chunks: results,
        sources,
        confidence: 'baja',
        answer:
          'No se pudo generar una respuesta en este momento. Inténtalo de nuevo en unos segundos.',
      };
    }

    // ========================================================
    // RESPUESTA DEL MODELO
    // ========================================================

    const rawContent =
      data?.response ||
      data?.content ||
      'No se pudo generar una respuesta con la información disponible.';

    const { sinDatos, texto: textoSinMarcador } =
      extraerMarcadorSinDatos(rawContent);

    let cleanedAnswer = cleanAnswerText(textoSinMarcador);

    cleanedAnswer = limpiarAvisoDelegadoSiNoProcede(cleanedAnswer, delicado);

    cleanedAnswer = matizarInterpretacionSanciones(cleanedAnswer);

    // Si el modelo marcó explícitamente
    // que no tenía información suficiente,
    // la confianza siempre será baja.
    const confianzaFinal = sinDatos ? 'baja' : confidence;

    return {
      classification,
      chunks: results,
      sources,
      confidence: confianzaFinal,
      answer: cleanedAnswer,
    };
  } catch (error) {
    console.error('ERROR_EN_answerLegalQuestion', error);

    return {
      classification,
      chunks: results,
      sources,
      confidence: 'baja',
      answer: 'Error de conexión o procesamiento. Inténtalo de nuevo en unos segundos.',
    };
  }
}