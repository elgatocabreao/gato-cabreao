// utils/rotaciones.js
// Ciclos semanales REALES del Reglamento de la Organización de los Servicios de Salamanca de
// Transportes S.A. (vigente 1-1-2026 / Actualizado 2027).
//
// NOTA: se probó una regla dinámica de "enganche" (domingo D si el lunes siguiente
// repetía M/T) y se descartó: convertía todos los domingos del grupo de 32 ciclos a D.
// Las tablas GL de abajo son la matriz teórica del Reglamento tal cual, sin ajustes
// dinámicos, y están verificadas semana a semana contra el cuadrante real de GL13
// (incluye los casos 22-mar-2026, domingo M, y 19-abr-2026, domingo D).
//
// VARIANTES DE CICLO (dic 2026): el grupo 'agente-unico-oficial-primera' tiene dos
// matrices que conviven:
//   - 'actual': la matriz de siempre (NO se ha tocado).
//   - 'nuevo' : el ciclo nuevo de 32 semanas, vigente desde el 1-ene-2027 (puede ser temporal).
// Comparten el mismo `orden` de GL y la misma tabla de compensación `inicioGL2026`, de modo
// que elegir un GL significa lo mismo en las dos: solo cambia el contenido de las celdas.
// Volver al ciclo anterior = elegir "Ciclo actual" y reaplicar. Las fechas anteriores a
// `desde` usan siempre la matriz 'actual', así que las horas de 2026 no pueden cambiar.
//
// RELACIÓN ENTRE LAS DOS TABLAS (comprobada fila a fila con el Reglamento y la tabla nueva):
// la tabla nueva es la antigua con los NÚMEROS de GL rotados 20 posiciones (es exactamente la
// tabla inicioGL2026: GL nuevo X = GL antiguo inicioGL2026[X]) y solo 3 celdas distintas:
//   GL08 domingo D→T · GL09 sábado D→M · GL24 domingo D→M   (las 3 celdas con borde grueso).
// Por eso, desde 2027, en la versión 'actual' el GL elegido (numeración de 2027) se traduce al
// GL antiguo equivalente con esa misma tabla. Así, con el mismo GL, las dos versiones tienen el
// cambio de ciclo en la misma fecha y solo cambian esos 3 días.
//
// GL ASIGNADO (agentes únicos oficial primera): el GL que se elige al aplicar un año es el de la
// semana que contiene el 1 de enero de ESE año (p. ej. 2027: la semana del 28-dic-2026 al 3-ene-2027,
// que es el GL de la columna GL del cuadrante de la empresa). El punto de partida se calcula
// por año a partir del ancla; ya no se usa la tabla fija inicioGL2026 (que solo valía para 2026
// y desplazaba 20 semanas el resto de años).

export const GRUPOS_CICLOS = {
  'agente-unico-oficial-primera': {
    nombre: 'Agentes únicos/as oficial primera',
    anclaje: 'lunes',
    // true = el GL elegido es el de la semana del 1 de enero del año que se aplica (ver cabecera).
    glEnSemanaDel1Enero: true,
    orden: [14, 15, 16, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 30, 31, 32, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29],
    // Correspondencia entre la numeración nueva (2027) y la antigua del Reglamento 2026:
    // GL nuevo X = GL antiguo inicioGL2026[X] (rotación de 20 posiciones). Solo se usa para
    // traducir el GL elegido cuando se calcula 2027 o posterior con la versión 'actual'.
    // (Para 2026 el cálculo por año de glEnSemanaDel1Enero da el mismo resultado que daba esta
    // tabla.) Histórico: mapeo de compensación para 2026: el ancla global sigue puesta en la semana
    // del 1-1-2027 (necesaria para que Oficial de Talleres siga correcto), así que
    // aquí traducimos el número de GL real de 2026 al ciclo equivalente que hace
    // falta pedir para que, calculado desde el ancla de 2027, salga el día correcto.
    // Verificado semana a semana contra el cuadrante real de GL13 de 2026.
    inicioGL2026: {
      14: 18, 15: 19, 16: 20, 1: 21, 2: 22, 3: 23, 4: 24, 5: 25, 6: 26, 7: 27,
      8: 28, 9: 29, 10: 14, 11: 15, 12: 16, 13: 1, 30: 2, 31: 3, 32: 4, 17: 5,
      18: 6, 19: 7, 20: 8, 21: 9, 22: 10, 23: 11, 24: 12, 25: 13, 26: 30, 27: 31,
      28: 32, 29: 17,
    },
    // Matriz teórica del Reglamento (Lunes a Domingo). Los descansos extra por
    // ajuste de horas anuales (ciclos 12, 13, 28, 29) ya vienen incluidos aquí
    // tal cual figuran en el Reglamento.
    GL: {
      14: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
      15: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
      16: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
      1: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
      2: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
      3: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
      4: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
      5: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
      6: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
      7: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
      8: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
      9: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
      10: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
      11: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
      12: ['T', 'T', 'D', 'D', 'M', 'M', 'D'],
      13: ['M', 'D', 'T', 'T', 'T', 'D', 'D'],
      30: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
      31: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
      32: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
      17: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
      18: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
      19: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
      20: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
      21: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
      22: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
      23: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
      24: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
      25: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
      26: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
      27: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
      28: ['M', 'M', 'D', 'D', 'T', 'T', 'D'],
      29: ['T', 'D', 'M', 'M', 'M', 'D', 'D'],
    },
  },
  'oficial-talleres': {
    nombre: 'Oficial de talleres',
    anclaje: 'lunes',
    orden: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    // Mapeo inicial de 2027 para que coincida con el cuadrante real de talleres
    inicioGL2027: {
      1: 8,
      2: 9,
      3: 1,
      4: 2,
      5: 3,
      6: 4,
      7: 5,
      8: 6,
      9: 7,
    },
    // Matriz teórica del Reglamento (Lunes a Domingo)
    GL: {
      1: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
      2: ['T', 'T', 'T', 'D', 'M', 'M', 'M'],
      3: ['M', 'D', 'D', 'T', 'T', 'T', 'T'],
      4: ['D', 'D', 'M', 'M', 'M', 'D', 'D'],
      5: ['T', 'T', 'T', 'T', 'D', 'D', 'D'],
      6: ['M', 'M', 'M', 'D', 'T', 'T', 'T'],
      7: ['T', 'D', 'D', 'M', 'M', 'M', 'M'],
      8: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
      9: ['M', 'M', 'M', 'M', 'D.', 'D.', 'D.'],
    },
  },
  'movilidad-control': {
    nombre: 'Agentes de movilidad y control',
    anclaje: 'lunes',
    orden: [1, 5, 6, 7, 4, 2, 3],
    agentes: [
      { id: 66, codigo: '66', ciclo2027: 6 },
      { id: 67, codigo: '67', ciclo2027: 7 },
      { id: 68, codigo: '68', ciclo2027: 4 },
      { id: 72, codigo: '72', ciclo2027: 1 },
      { id: 153, codigo: '153', ciclo2027: 5 },
      { id: 173, codigo: '173', ciclo2027: 3 },
      { id: 222, codigo: '222', ciclo2027: 2 },
    ],
    // JM = jefe de mañana, JT = jefe de tarde. La J no depende de la persona sino
    // del patrón semanal: cada día del año hay exactamente un JM y un JT repartidos
    // entre los 7 ciclos (el GL 4 es el único sin jefatura). Deducido y verificado
    // contra el cuadrante real de enero 2026 (semanas del 29-dic, 5-ene y 12-ene).
    GL: {
      1: ['D', 'M', 'JM', 'JM', 'JM', 'D', 'D'],
      2: ['JT', 'JT', 'JT', 'D', 'D', 'M', 'M'],
      3: ['JM', 'D', 'D', 'T', 'JT', 'JT', 'D'],
      4: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
      5: ['T', 'T', 'T', 'JT', 'D', 'D', 'D'],
      6: ['M', 'JM', 'D', 'D', 'T', 'T', 'JT'],
      7: ['D', 'D', 'M', 'M', 'M', 'JM', 'JM'],
    },
  },
  'auxiliar-venta-ininterrumpido': {
    nombre: 'Auxiliar de ventas (mañana/tarde alterna)',
    anclaje: 'lunes',
    orden: [1, 2],
    GL: {
      1: ['M', 'M', 'M', 'M', 'M', 'M', 'D'],
      2: ['T', 'T', 'T', 'T', 'T', 'D', 'D'],
    },
  },
  'agente-unico-finde-festivo': {
    nombre: 'Agente único/a oficial 1ª (fines de semana y festivo)',
    anclaje: 'lunes',
    orden: [1],
    GL: {
      1: ['D', 'D', 'D', 'D', 'D', 'T', 'T'],
    },
  },
};

// ---------------------------------------------------------------------------
// Variantes de ciclo del grupo de 32 ciclos (agentes únicos oficial primera)
// ---------------------------------------------------------------------------

// Ciclo NUEVO de 32 semanas, vigente desde el 1-1-2027 (transcrito de la tabla de la empresa).
// Las celdas con punto ('D.') son los descansos marcados en rosa en esa tabla; para el
// cálculo valen como D (generarRotacion les quita el punto).
const GL_NUEVO_AGENTE_UNICO = {
  14: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
  15: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
  16: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
  1: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
  2: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
  3: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
  4: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
  5: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
  6: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
  7: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
  8: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
  9: ['T', 'D', 'M', 'M', 'M', 'M', 'D.'],
  10: ['D.', 'M', 'M', 'M', 'M', 'D', 'D'],
  11: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
  12: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
  13: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
  30: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
  31: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
  32: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
  17: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
  18: ['D', 'M', 'M', 'M', 'M', 'D', 'D'],
  19: ['T', 'T', 'T', 'T', 'D', 'M', 'M'],
  20: ['M', 'M', 'D', 'D', 'T', 'T', 'T'],
  21: ['T', 'D', 'M', 'M', 'M', 'M', 'D'],
  22: ['D', 'T', 'T', 'T', 'T', 'D', 'D'],
  23: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
  24: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
  25: ['M', 'D', 'T', 'T', 'T', 'D.', 'D.'],
  26: ['D.', 'T', 'T', 'T', 'T', 'D', 'D'],
  27: ['M', 'M', 'M', 'M', 'D', 'D', 'D'],
  28: ['T', 'T', 'D', 'D', 'M', 'M', 'M'],
  29: ['M', 'D', 'T', 'T', 'T', 'T', 'D'],
};

GRUPOS_CICLOS['agente-unico-oficial-primera'].variantes = {
  actual: {
    nombre: 'Ciclo actual',
    GL: GRUPOS_CICLOS['agente-unico-oficial-primera'].GL,
  },
  nuevo: {
    nombre: 'Ciclo nuevo (desde 1-ene-2027)',
    desde: '2027-01-01',
    GL: GL_NUEVO_AGENTE_UNICO,
  },
};

/** Variantes de un grupo ({ actual, nuevo }) o null si el grupo solo tiene una matriz. */
export function obtenerVariantes(grupoKey) {
  return GRUPOS_CICLOS[grupoKey]?.variantes ?? null;
}

/** Variante que se propone por defecto para un año: el nuevo desde su fecha de entrada. */
export function varianteDefecto(grupoKey, anio) {
  const variantes = obtenerVariantes(grupoKey);
  if (!variantes) return null;
  const desde = variantes.nuevo?.desde;
  return desde && Number(anio) >= Number(desde.slice(0, 4)) ? 'nuevo' : 'actual';
}

/** Tabla GL (número de GL → 7 turnos) de un grupo y, si tiene, de una variante concreta. */
export function obtenerTablaGL(grupoKey, variante = null) {
  const grupo = GRUPOS_CICLOS[grupoKey];
  if (!grupo) return null;
  if (variante && grupo.variantes?.[variante]) return grupo.variantes[variante].GL;
  return grupo.GL || grupo.ciclos;
}

/**
 * Fila (7 turnos) que se aplicará al elegir el GL `n` en el año `anio` con la versión `variante`.
 * Sirve para mostrar en el desplegable exactamente lo que se va a generar.
 */
export function filaGLParaMostrar(grupoKey, variante, anio, n) {
  const grupo = GRUPOS_CICLOS[grupoKey];
  const tabla = obtenerTablaGL(grupoKey, variante);
  if (!grupo || !tabla) return [];
  const traducir = grupo.glEnSemanaDel1Enero && variante === 'actual' && Number(anio) >= 2027 && grupo.inicioGL2026;
  const clave = traducir ? (grupo.inicioGL2026[Number(n)] ?? Number(n)) : Number(n);
  return tabla[clave] ?? [];
}

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function lunesDeLaSemana(date) {
  const copia = new Date(date);
  const offset = (copia.getDay() + 6) % 7; // Lu=0..Do=6
  copia.setDate(copia.getDate() - offset);
  copia.setHours(0, 0, 0, 0);
  return copia;
}

function semanasEntre(lunesA, lunesB) {
  const msPorSemana = 7 * 24 * 60 * 60 * 1000;
  return Math.round((lunesB.getTime() - lunesA.getTime()) / msPorSemana);
}

function mapaSiglaAId(catalogoTurnos) {
  const mapa = new Map();
  Object.values(catalogoTurnos || {}).forEach((t) => mapa.set(String(t.sigla).toUpperCase(), t.id));
  return mapa;
}

function dentroDeAlgunRango(fecha, rangos) {
  return (rangos || []).some((r) => r.inicio && r.fin && fecha >= r.inicio && fecha <= r.fin);
}

let avisadoSinJefe = false;

// `variante` (opcional, solo para grupos con variantes): 'actual' | 'nuevo'. Si no se pasa,
// se usa 'nuevo', que para fechas anteriores al 1-ene-2027 equivale a la 'actual'.
export function generarRotacion(fechaInicio, fechaFin, grupoKey, cicloInicial, catalogoTurnos, cicloCustom, rangosVacaciones = [], variante = null) {
  const esCustom = grupoKey === 'custom';
  const grupo = esCustom ? null : GRUPOS_CICLOS[grupoKey];
  if (!esCustom && !grupo) throw new Error('Grupo de ciclos desconocido.');

  // Variante efectiva y fecha a partir de la cual rige (antes de esa fecha se usa 'actual').
  const variantes = esCustom ? null : grupo.variantes ?? null;
  // Si quien llama no indica versión, se usa la 'nuevo' (que antes de su fecha de entrada cae sola
  // en la 'actual'). Así ninguna otra parte de la app puede quedarse con la matriz antigua en 2027.
  const varianteElegida = variantes
    ? (variante && variantes[variante] ? variante : (variantes.nuevo ? 'nuevo' : 'actual'))
    : null;
  const desdeVariante = varianteElegida && variantes[varianteElegida].desde
    ? new Date(variantes[varianteElegida].desde + 'T00:00:00')
    : null;

  // Ancla de referencia: lunes de la semana en la que cae el 1 de enero de 2027
  // (semana 0 = 28/12/2026). Se mantiene sin tocar porque Oficial de Talleres
  // ya está ajustado sobre esta misma ancla.
  const ancla = lunesDeLaSemana(new Date(2027, 0, 1));
  ancla.setHours(0, 0, 0, 0);

  let indiceInicial;

  if (esCustom) {
    if (!cicloCustom || cicloCustom.length !== 7) throw new Error('El ciclo personalizado debe tener 7 días.');
    indiceInicial = null;
  } else if (grupo.glEnSemanaDel1Enero) {
    // El GL elegido es el de la semana del 1 de enero del año que se aplica. Se retrocede
    // (o avanza) desde esa semana hasta el ancla para que el cálculo semanal salga bien en
    // cualquier año.
    const anioCalculo = fechaInicio.getFullYear();
    // Versión 'actual' desde 2027: el GL elegido está en la numeración nueva y se traduce al
    // GL equivalente de la tabla antigua (ver cabecera).
    const traducir = varianteElegida === 'actual' && anioCalculo >= 2027 && grupo.inicioGL2026;
    const cicloEnTabla = traducir
      ? (grupo.inicioGL2026[Number(cicloInicial)] ?? Number(cicloInicial))
      : Number(cicloInicial);
    const idxElegido = grupo.orden.indexOf(cicloEnTabla);
    if (idxElegido === -1) throw new Error('Ese número de ciclo no existe en este grupo.');
    const lunes1Enero = lunesDeLaSemana(new Date(anioCalculo, 0, 1));
    indiceInicial = idxElegido - semanasEntre(ancla, lunes1Enero);
  } else {
    const remapInicial = grupo.inicioGL2027 || grupo.inicioGL2026;
    const cicloAjustado = remapInicial ? (remapInicial[Number(cicloInicial)] || Number(cicloInicial)) : Number(cicloInicial);
    indiceInicial = grupo.orden.indexOf(cicloAjustado);
    if (indiceInicial === -1) throw new Error('Ese número de ciclo no existe en este grupo.');
  }

  const dias = [];
  const cursor = new Date(fechaInicio);

  while (cursor <= fechaFin) {
    const lunesDeEstaSemana = lunesDeLaSemana(cursor);
    const bloque = semanasEntre(ancla, lunesDeEstaSemana);
    const diaEnBloque = (cursor.getDay() + 6) % 7;

    let sigla;
    if (dentroDeAlgunRango(cursor, rangosVacaciones)) {
      sigla = 'V';
    } else if (esCustom) {
      sigla = cicloCustom[diaEnBloque];
    } else {
      const n = grupo.orden.length;
      const cicloDelBloque = grupo.orden[((indiceInicial + bloque) % n + n) % n];
      const claveTabla = varianteElegida && desdeVariante && cursor < desdeVariante ? 'actual' : varianteElegida;
      const tabla = obtenerTablaGL(grupoKey, claveTabla);
      sigla = tabla[cicloDelBloque][diaEnBloque];
    }

    dias.push({ fecha: new Date(cursor), diaSemana: diaEnBloque, sigla });
    cursor.setDate(cursor.getDate() + 1);
  }

  const mapaSigla = mapaSiglaAId(catalogoTurnos);
  return dias.map((d) => {
    const siglaLimpia = d.sigla.replace('.', '').toUpperCase();
    let turnoOficialId = mapaSigla.get(siglaLimpia) ?? null;

    // Si el catálogo aún no tiene JM/JT, se cae al turno base (M/T) para que el
    // día no quede vacío. Avisa una vez por consola para que se note.
    if (turnoOficialId == null && (siglaLimpia === 'JM' || siglaLimpia === 'JT')) {
      turnoOficialId = mapaSigla.get(siglaLimpia.slice(1)) ?? null;
      if (!avisadoSinJefe) {
        avisadoSinJefe = true;
        console.warn('[rotaciones] El catálogo de turnos no tiene JM/JT: se usan M/T como respaldo.');
      }
    }

    return {
      fecha: toYMD(d.fecha),
      sigla: d.sigla,
      turnoOficialId,
    };
  });
}

export function previsualizarRotacion(fechaInicio, fechaFin, grupoKey, cicloInicial, catalogoTurnos, n = 14, cicloCustom, rangosVacaciones = [], variante = null) {
  return generarRotacion(fechaInicio, fechaFin, grupoKey, cicloInicial, catalogoTurnos, cicloCustom, rangosVacaciones, variante).slice(0, n);
}

/**
 * Calcula qué GL le corresponde a un agente de movilidad y control en la primera semana
 * de cualquier año (2026, 2027, 2028...).
 */
export function calcularCicloAgenteMovilidad(agenteId, anio) {
  const grupo = GRUPOS_CICLOS['movilidad-control'];
  if (!grupo || !grupo.agentes) return null;
  const ag = grupo.agentes.find((a) => a.id === Number(agenteId));
  if (!ag) return null;

  const ancla = lunesDeLaSemana(new Date(2027, 0, 1));
  const lunesInicio = lunesDeLaSemana(new Date(anio, 0, 1));
  const bloque = semanasEntre(ancla, lunesInicio);
  const n = grupo.orden.length;
  const idx2027 = grupo.orden.indexOf(ag.ciclo2027);
  return grupo.orden[((idx2027 + bloque) % n + n) % n];
}