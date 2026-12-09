// src/rag/classify.js

// Clasifica la pregunta del usuario en (tema, subtema, article, annex, group)
// para que search.js pueda:
//
//  1) buscar el artículo exacto en Supabase si se detecta un número de artículo
//  2) aplicar filtro de tema en la búsqueda vectorial (solo si el tema es fiable)
//  3) dar un bonus de puntuación cuando el subtema coincide con el chunk real
//
// IMPORTANTE: los valores de "tema"/"subtema" deben coincidir EXACTAMENTE
// con los campos "tema"/"subtema" reales de chunks.json.

const normalize = (value = "") =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const TOPIC_RULES = [
  // ---- GENERAL ----

  {
    tema: "general",
    subtema: "comision_paritaria",
    keywords: ["comision paritaria", "paritaria"],
  },

  {
    tema: "general",
    subtema: "vigencia",
    keywords: [
      "vigencia del convenio",
      "duracion del convenio",
      "denuncia del convenio",
    ],
  },

  {
    tema: "general",
    subtema: "ambito",
    keywords: [
      "ambito de aplicacion",
      "a quien se aplica el convenio",
    ],
  },

    {
    tema: "general",
    subtema: "subrogacion",
    keywords: [
      "subrogacion",
      "cambio de empresa adjudicataria",
      "nueva concesionaria",
      "cambio de concesion",
      "pierde la concesion",
      "perdida de la concesion",
      "nueva concesion",
      "concesion del servicio",
    ],
  },

  // ---- CONTRATACION ----

  {
    tema: "contratacion",
    subtema: "temporalidad",
    keywords: [
      "contratacion",
      "contrato",
      "contratos",
      "temporal",
      "indefinido",
      "fraude de ley",
    ],
  },

  // IMPORTANTE:
  // No usar "prueba" como palabra independiente.
  // Evita que "prueba de alcoholemia" se clasifique como periodo de prueba.

  {
    tema: "contratacion",
    subtema: "periodo_prueba",
    keywords: [
      "periodo de prueba",
    ],
  },

  // ---- CLASIFICACION PROFESIONAL ----

  {
    tema: "clasificacion_profesional",
    subtema: "grupos",
    keywords: [
      "clasificacion profesional",
      "categoria profesional",
      "grupo profesional",
      "ascenso",
    ],
  },

  {
    tema: "clasificacion_profesional",
    subtema: "agente_fin_semana",
    keywords: [
      "agente de fin de semana",
      "agente fines de semana",
      "agente unico fin de semana",
    ],
  },

  // ---- JORNADA ----

  {
    tema: "jornada",
    subtema: "duracion",
    keywords: [
      "jornada anual",
      "horas anuales",
      "1780 horas",
      "tiempo de trabajo",
    ],
  },

  {
    tema: "jornada",
    subtema: "turnos",
    keywords: [
      "turno",
      "turnos",
      "horario",
      "cuadrante",
      "calendario laboral",
    ],
  },

  {
    tema: "jornada",
    subtema: "descansos",
    keywords: [
      "descanso entre jornadas",
      "descanso semanal",
      "12 horas de descanso",
      "descanso",
      "descansos",
    ],
  },

  {
    tema: "jornada",
    subtema: "horas_extra",
    keywords: [
      "hora extra",
      "horas extra",
      "horas extraordinarias",
    ],
  },

  // ---- VACACIONES ----

  {
    tema: "vacaciones",
    subtema: "duracion",
    keywords: [
      "vacaciones",
      "vacacion",
      "dias de vacaciones",
      "descanso anual",
    ],
  },

  {
    tema: "vacaciones",
    subtema: "bolsa",
    keywords: [
      "bolsa de vacaciones",
    ],
  },

  // ---- PERMISOS ----

  {
    tema: "permisos",
    subtema: "matrimonio",
    keywords: [
      "matrimonio",
      "boda",
      "casarme",
      "casarse",
      "pareja de hecho",
      "registro de pareja",
    ],
  },

  {
    tema: "permisos",
    subtema: "hospitalizacion",
    keywords: [
      "hospitalizacion",
      "hospital",
      "ingreso",
      "ingresado",
      "ingresada",
      "ingresan",
      "ingreso hospitalario",
      "intervencion quirurgica",
      "operacion",
      "operarse",
      "accidente grave",
      "enfermedad grave",
    ],
  },

  {
    tema: "permisos",
    subtema: "fallecimiento",
    keywords: [
      "fallecimiento",
      "muerte",
      "defuncion",
      "funeral",
      "entierro",
    ],
  },

  {
    tema: "permisos",
    subtema: "asuntos_propios",
    keywords: [
      "asuntos propios",
      "dias libres personales",
      // Sinónimo coloquial muy usado por los compañeros: "permiso moscoso".
      // Se mapea al mismo subtema para que se resuelva como Art. 18.1.g
      // (permiso de asuntos propios, 3 días/año) sin tocar el resto de reglas.
      "moscoso",
      "dia moscoso",
      "dias moscosos",
      "permiso moscoso",
    ],
  },

  {
    tema: "permisos",
    subtema: "lactancia",
    keywords: [
      "lactancia",
      "lactante",
    ],
  },

  {
    tema: "permisos",
    subtema: "reduccion_jornada",
    keywords: [
      "reduccion de jornada",
      "guarda legal",
      "cuidado de menor de doce anos",
    ],
  },

  {
    tema: "permisos",
    subtema: "nacimiento",
    keywords: [
      "nacimiento",
      "paternidad",
      "maternidad",
      "parto",
      "baja por nacimiento",
    ],
  },

  {
    tema: "permisos",
    subtema: "adopcion",
    keywords: [
      "adopcion",
      "acogimiento",
    ],
  },

  {
    tema: "permisos",
    subtema: "licencia_no_retribuida",
    keywords: [
      "licencia no retribuida",
      "permiso sin sueldo",
      "licencia",
      "licencias",
    ],
  },

  {
    tema: "permisos",
    subtema: "excedencia",
    keywords: [
      "excedencia voluntaria",
      "excedencia por cuidado de hijos",
      "excedencia",
      "excedencias",
    ],
  },

  {
    tema: "permisos",
    subtema: "otros",
    keywords: [
      "traslado de domicilio",
      "deber inexcusable",
      "sufragio",
      "pruebas medicas",
    ],
  },

  {
    tema: "permisos",
    subtema: null,
    keywords: [
      "permiso",
      "permisos",
      "permiso retribuido",
    ],
  },

  // ---- SALARIO ----

  {
    tema: "salario",
    subtema: "retribuciones",
    keywords: [
      "salario",
      "sueldo",
      "retribucion",
      "nomina",
      "plus",
      "pluses",
      "complemento",
      "complementos",
      "paga extra",
      "pagas extra",
      "paga extraordinaria",
      "pagas extraordinarias",
      "quebranto de moneda",
      "antiguedad",
      "bienio",
      "quinquenio",
      "nocturnidad",
      "nocturno",
      "trabajo nocturno",
      "bocadillo",
    ],
  },

  {
    tema: "salario",
    subtema: "revision",
    keywords: [
      "subida salarial",
      "ipc",
      "revision salarial",
    ],
  },

  {
    tema: "salario",
    subtema: "tablas_2025",
    keywords: [
      "tabla salarial 2025",
      "cuanto cobra un",
      "sueldo de un",
      "anexo i",
    ],
  },

  {
    tema: "salario",
    subtema: "tablas_2026",
    keywords: [
      "tabla salarial 2026",
      "anexo ii",
    ],
  },

  // ---- SEGURIDAD SOCIAL ----

  {
    tema: "seguridad_social",
    subtema: "incapacidad_temporal",
    keywords: [
      "baja medica",
      "baja por enfermedad",
      "incapacidad temporal",
      "incapacidad",
      "it",
    ],
  },

  // ---- JUBILACION ----

  {
    tema: "jubilacion",
    subtema: "jubilacion_parcial",
    keywords: [
      "jubilacion",
      "jubilacion parcial",
      "jubilarme",
      "jubilar",
      "relevista",
    ],
  },

  // ---- ACCION SOCIAL ----

  {
    tema: "accion_social",
    subtema: "seguro_accidentes",
    keywords: [
      "seguro de accidentes",
      "indemnizacion por accidente",
    ],
  },

  {
    tema: "accion_social",
    subtema: "libre_circulacion",
    keywords: [
      "pases",
      "pase",
      "autobus gratis",
      "viajar gratis",
    ],
  },

  {
    tema: "accion_social",
    subtema: "carnet_conducir",
    keywords: [
      "renovacion del carnet",
      "ayuda para el carnet",
    ],
  },

  {
    tema: "accion_social",
    subtema: "formacion",
    keywords: [
      "formacion",
      "curso",
      "cursos",
      "curso cap",
      "formacion obligatoria",
    ],
  },

  {
    tema: "accion_social",
    subtema: "discapacidad",
    keywords: [
      "trabajadores discapacitados",
      "plantilla con discapacidad",
    ],
  },

  {
    tema: "accion_social",
    subtema: "igualdad",
    keywords: [
      "igualdad",
      "discriminacion",
      "acoso",
    ],
  },

  {
    tema: "accion_social",
    subtema: null,
    keywords: [
      "accion social",
      "ayuda social",
    ],
  },

  // ---- CONDICIONES DE TRABAJO ----

  {
    tema: "condiciones_trabajo",
    subtema: "retirada_carnet",
    keywords: [
      "retirada del carnet",
      "perdida del carnet",
      "puntos del carnet",
    ],
  },

  {
    tema: "condiciones_trabajo",
    subtema: "vestuario",
    keywords: [
      "uniformidad",
      "uniforme",
      "ropa de trabajo",
      "vestuario",
    ],
  },

  {
    tema: "condiciones_trabajo",
    subtema: "responsabilidad",
    keywords: [
      "accidente de trafico con el autobus",
      "responsabilidad por accidente",
    ],
  },

  // ---- PREVENCION ----

  {
    tema: "prevencion",
    subtema: "salud_laboral",
    keywords: [
      "prevencion",
      "riesgo laboral",
      "riesgos laborales",
      "revision medica",
      "salud laboral",
      "vigilancia de la salud",
    ],
  },

  // ---- DESPIDO Y SANCIONES ----

  {
    tema: "despido_sanciones",
    subtema: "faltas_leves",
    keywords: [
      "falta leve",
      "faltas leves",
    ],
  },

  {
    tema: "despido_sanciones",
    subtema: "faltas_graves",
    keywords: [
      "falta grave",
      "faltas graves",
    ],
  },

  {
    tema: "despido_sanciones",
    subtema: "faltas_muy_graves",
    keywords: [
      "falta muy grave",
      "faltas muy graves",
      "despido procedente",
    ],
  },

  {
    tema: "despido_sanciones",
    subtema: "sanciones",
    keywords: [
      "sancion",
      "sanciones",
      "amonestacion",
      "suspension de empleo y sueldo",
      "regimen disciplinario",
    ],
  },

  {
    tema: "despido_sanciones",
    subtema: "preaviso",
    keywords: [
      "preaviso de baja",
      "preaviso por dejar la empresa",
    ],
  },

  {
    tema: "despido_sanciones",
    subtema: null,
    keywords: [
      "despido",
      "disciplinario",
      "faltas",
    ],
  },

  // ---- DERECHOS SINDICALES ----

  {
    tema: "derechos_sindicales",
    subtema: "representacion",
    keywords: [
      "sindical",
      "sindicato",
      "delegado sindical",
      "delegada sindical",
      "comite de empresa",
      "permiso sindical",
      "horas sindicales",
    ],
  },
];

const TOPIC_INDICATORS = [
  "convenio",
  "norma",
  "regulacion",
  "dice",
  "establece",
];

/*
 * REGLAS DE PRIORIDAD
 *
 * Se evalúan antes que TOPIC_RULES.
 *
 * Son necesarias para resolver preguntas donde una palabra genérica
 * ("complemento", "baja", "prueba", "accidente") puede entrar en conflicto
 * con un concepto jurídico mucho más específico.
 */

const PRIORITY_RULES = [
  // ---- ALCOHOLEMIA / DROGAS ----

  {
    tema: "despido_sanciones",
    subtema: "faltas_muy_graves",
    patterns: [
      "alcoholemia",
      "prueba de alcoholemia",
      "positivo en alcoholemia",
      "dar positivo en alcoholemia",
      "control de alcoholemia",
      "prueba de alcohol",
      "positivo en alcohol",
      "conducir bajo los efectos del alcohol",
      "conducir bajo drogas",
      "prueba de drogas",
      "positivo en drogas",
    ],
  },

  // ---- INCAPACIDAD TEMPORAL POR ACCIDENTE ----

  {
    tema: "seguridad_social",
    subtema: "incapacidad_temporal",
    patterns: [
      "baja por accidente",
      "baja por accidente laboral",
      "baja por accidente de trabajo",
      "accidente laboral y baja",
      "accidente de trabajo y baja",
      "incapacidad por accidente",
      "incapacidad temporal por accidente",
      "it por accidente",
      "estoy de baja por accidente",
      "estoy de baja por accidente laboral",
    ],
  },

  // ---- INCAPACIDAD TEMPORAL / BAJA ----

  {
    tema: "seguridad_social",
    subtema: "incapacidad_temporal",
    patterns: [
      "baja medica",
      "baja médica",
      "baja por enfermedad",
      "incapacidad temporal",
      "estar de baja",
      "estoy de baja",
      "durante la baja",
      "mientras estoy de baja",
      "por estar de baja",
    ],
  },

  // ---- COMPLEMENTO DURANTE UNA BAJA ----

  // "complemento" por sí solo sigue siendo salario.
  // Pero cuando está claramente ligado a una baja/IT,
  // debe prevalecer incapacidad_temporal.

  {
    tema: "seguridad_social",
    subtema: "incapacidad_temporal",
    patterns: [
      "complemento durante la baja",
      "complemento durante una baja",
      "complemento en la baja",
      "complemento de la baja",
      "complemento por baja",
      "complemento por incapacidad temporal",
      "complemento de incapacidad temporal",
      "complemento de it",
      "cuanto cobro durante la baja",
      "cuánto cobro durante la baja",
      "que cobro durante la baja",
      "qué cobro durante la baja",
      "cuanto me pagan durante la baja",
      "cuánto me pagan durante la baja",
      "que me pagan durante la baja",
      "qué me pagan durante la baja",
    ],
  },
];

function detectArticle(question) {
  const match = question.match(
    /\bart(?:[íi]culo)?\.?\s*(\d+(?:\.\d+)?(?:\.[a-z])?(?:\s+(?:bis|ter))?)/i,
  );

  return match ? match[1].toUpperCase() : null;
}

function detectAnnex(question) {
  const match = question.match(/\banexo\s+([ivxlcdm]+|\d+)\b/i);

  if (!match) return null;

  const value = match[1].toUpperCase();
  const numericAnnex = Number(value);

  if (numericAnnex === 1) return "I";
  if (numericAnnex === 2) return "II";

  return value;
}

function detectGroup(question) {
  const match = question.match(
    /\bgrupo\s+(?:profesional\s+)?([1-6])\b/i,
  );

  return match ? Number(match[1]) : null;
}

function findPriorityRule(normalized) {
  for (const rule of PRIORITY_RULES) {
    for (const pattern of rule.patterns) {
      if (normalized.includes(normalize(pattern))) {
        return {
          tema: rule.tema,
          subtema: rule.subtema,
          score: 10,
        };
      }
    }
  }

  return null;
}

function classifyQuery(question = "") {
  const normalized = normalize(question);

  const article = detectArticle(question);
  const annex = detectAnnex(question);
  const group = detectGroup(question);

  /*
   * Primero comprobamos conceptos inequívocos.
   *
   * Esto evita que una palabra genérica como "complemento" o "prueba"
   * desplace un concepto jurídico específico.
   */

  const priorityMatch = findPriorityRule(normalized);

  let bestMatch = {
    tema: "general",
    subtema: null,
    score: 0,
  };

  if (priorityMatch) {
    bestMatch = priorityMatch;
  } else {
    for (const rule of TOPIC_RULES) {
      let score = 0;

      for (const keyword of rule.keywords) {
        const normalizedKeyword = normalize(keyword);

        if (normalized.includes(normalizedKeyword)) {
          // Las expresiones de varias palabras pesan más.
          score += normalizedKeyword.includes(" ") ? 2 : 1;
        }
      }

      if (score > bestMatch.score) {
        bestMatch = {
          tema: rule.tema,
          subtema: rule.subtema,
          score,
        };
      }
    }
  }

  if (group && bestMatch.score === 0) {
    bestMatch = {
      tema: "clasificacion_profesional",
      subtema: "grupos",
      score: 3,
    };
  }

  const topicConfidence =
    bestMatch.score > 0
      ? Math.min(0.5 + bestMatch.score * 0.1, 0.95)
      : 0.35;

  const confidence = article
    ? 0.99
    : Math.max(topicConfidence, annex ? 0.85 : 0);

  let intent = "general";

  if (bestMatch.tema !== "general") {
    intent = "topic";
  } else if (
    TOPIC_INDICATORS.some((word) =>
      normalized.includes(normalize(word)),
    )
  ) {
    intent = "topic";
  }

  return {
    intent,
    tema: bestMatch.tema,
    subtema: bestMatch.subtema,
    article,
    annex,
    group,
    confidence,
  };
}

export { classifyQuery };

export const classifyQuestion = classifyQuery;

export default classifyQuery;