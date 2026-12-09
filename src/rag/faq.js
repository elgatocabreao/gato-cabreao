// src/rag/faq.js
//
// Capa de FAQ: respuestas fijas para preguntas conocidas que NO deben
// depender de la búsqueda vectorial ni del LLM.
//
// Se llama desde App.jsx (enviar()) ANTES de invocar answerLegalQuestion().
// Si hay match, se usa la respuesta fija y no se llama al pipeline RAG.
//
// Por qué existe esta capa y no basta con classify.js/prompt.js:
//  - classify.js clasifica el TEMA para la búsqueda vectorial, pero no
//    garantiza que la respuesta generada conecte los puntos (ej: "moscoso"
//    clasificaba bien como asuntos_propios pero el LLM no decía
//    explícitamente que es lo mismo).
//  - Hay datos (sueldo del gerente, cómputo de horas por día de baja) que
//    NO están en el convenio, así que el prompt los descartaría con
//    [SIN_DATOS] por su regla de "no inventar".
//
// Formato de "sources" igual al que usa buildSources() en answer.js, para
// que el desplegable "Ver fuentes citadas" de App.jsx funcione sin cambios:
// { title, reference, organ, url, snippet, sourceType }.
//
// Para añadir una FAQ nueva: añade una entrada a FAQ_ENTRIES con sus
// patrones (en minúsculas, sin acentos - normalize() ya lo gestiona) y
// la respuesta ya redactada en estilo Alex (directo + fundamento + consejo).
//
// OJO con los patrones de conjugación verbal: cubre tanto 1ª persona
// ("cuanto computo", "cuanto cobro") como 3ª persona/impersonal
// ("cuanto computa", "cuanto se computa"), porque checkFaq() hace
// coincidencia por substring exacto y una sola forma verbal deja fuera
// preguntas reales de los trabajadores.

const normalize = (value = "") =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const FAQ_ENTRIES = [
  {
    id: "permiso_moscoso",
    patterns: ["moscoso", "dia moscoso", "dias moscosos", "permiso moscoso"],
    answer:
      'El "permiso moscoso" es el nombre coloquial con el que se conoce al permiso de asuntos propios: no es un permiso distinto ni adicional, es el mismo derecho.\n\n' +
      "El convenio reconoce 3 días al año de asuntos propios (Art. 18.1.g), que se piden con antelación y se conceden salvo necesidades del servicio, igual que cualquier otro día de asuntos propios.\n\n" +
      "Consejo práctico: pide tus días moscosos con la misma antelación que el resto de asuntos propios, para evitar que coincidan con picos de servicio y te los denieguen.",
    sources: [
      {
        title: "Convenio Colectivo ST 2024-2027",
        reference: "Art. 18.1.g",
        organ: "Salamanca de Transportes, S.A.",
        url: null,
        snippet: "Permiso de asuntos propios: 3 días al año.",
        sourceType: "convenio",
      },
    ],
    confidence: "alta",
  },

  // En la plantilla pública se omiten datos salariales no oficiales de cargos concretos.

  {
    id: "computo_baja_cuatrimestre",
    patterns: [
      "computo de baja",
      "cuanto computa la baja",
      "cuanto computa un dia de baja",
      "cuantas horas computa la baja",
      "horas que computa la baja",
      "computo de la baja por cuatrimestre",
      "cuanto cuenta un dia de baja",
      "cuantas horas computo estando de baja",
      "cuantas horas computo de baja",
      "cuanto computo estando de baja",
      "computo estando de baja",
      "cuanto tiempo computo de baja",
      "horas computo baja",
      "cuanto me computa la baja",
      "cuanto se computa la baja",
      "como se computa la baja",
      "como computo la baja",
      "cuantas horas se computan estando de baja",
      "cuantas horas cuenta un dia de baja",
    ],
    answer:
      "Cada día de baja computa un número fijo de horas según el cuatrimestre en el que caiga, no las horas del turno que te tocaría ese día:\n\n" +
      "- 1er cuatrimestre (enero-abril): 5,34 h/día (5 h 20 min)\n" +
      "- 2º cuatrimestre (mayo-agosto): 5,28 h/día (5 h 17 min)\n" +
      "- 3er cuatrimestre (septiembre-diciembre): 5,32 h/día (5 h 19 min)\n\n" +
      "Consejo práctico: si revisas tu cómputo cuatrimestral y has tenido bajas, aplica estas cifras por cada día de baja en vez de las horas de tu turno habitual.",
    sources: [
      {
        title: "Cómputo de horas por día de baja",
        reference: null,
        organ: "Sección Sindical CGT - Salamanca de Transportes, S.A.",
        url: null,
        snippet: "Tabla de cómputo de horas por día de baja, por cuatrimestre.",
        sourceType: "interno",
      },
    ],
    confidence: "alta",
  },
];

export function checkFaq(question = "") {
  const normalized = normalize(question);

  for (const entry of FAQ_ENTRIES) {
    const matched = entry.patterns.some((pattern) =>
      normalized.includes(normalize(pattern)),
    );

    if (matched) {
      return {
        isFaq: true,
        id: entry.id,
        chunks: [],
        sources: entry.sources,
        confidence: entry.confidence,
        answer: entry.answer,
      };
    }
  }

  return null;
}

export default checkFaq;