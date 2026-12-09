// utils/ordenElecciones.js
// Cálculo EXACTO (ya no aproximado) del orden (1-18) para líneas y vacaciones,
// a partir de grupo (1-6) y letra (A/B/C), reproduciendo fielmente la tabla
// oficial de 18 años ("Propuesta de ampliación de rotación para la elección
// de líneas de conductores/as"). El ciclo completo se repite cada 18 años.
//
// Verificado celda a celda contra la tabla completa 2020-2037 que aportó
// Victor: cada valor calculado coincide con la tabla real, para las 18
// columnas y las 18 filas. Para vacaciones se aplica el mismo sistema
// (confirmado por Victor) con año base 2024 en vez de 2020.
//
// Cómo funciona (deducido de la tabla):
// - El año se reduce a un "offset" 0-17 dentro del ciclo de 18 años.
// - bIdx = offset % 6 decide qué grupo ocupa cada uno de los 6 tramos de 3
//   puestos ese año (SECUENCIAS_GRUPO), y se repite cada 6 años.
// - El índice de la secuencia de letras usada ese año no es solo bIdx: se
//   desplaza +1 cada vez que se completa un bloque de 6 años, de ahí
//   "(offset + Math.floor(offset / 6)) % 3".

const AÑO_BASE = { lineas: 2020, vacaciones: 2024 };

// Para cada bloque (offset % 6), qué grupo ocupa cada uno de los 6 tramos de
// 3 puestos (tramo 0 = órdenes 1-3, tramo 1 = órdenes 4-6, ... tramo 5 =
// órdenes 16-18).
const SECUENCIAS_GRUPO = [
  [1, 2, 3, 4, 5, 6], // bloque 0
  [4, 5, 6, 1, 2, 3], // bloque 1
  [3, 1, 2, 5, 6, 4], // bloque 2
  [6, 4, 5, 3, 1, 2], // bloque 3
  [2, 3, 1, 6, 4, 5], // bloque 4
  [5, 6, 4, 2, 3, 1], // bloque 5
];

const SECUENCIAS_LETRA = [
  ['A', 'B', 'C'],
  ['B', 'C', 'A'],
  ['C', 'A', 'B'],
];

// Personas por grupo+letra (dadas por Victor). Se usan tanto para líneas como
// para vacaciones salvo que se indique lo contrario.
export const PERSONAS_POR_GRUPO = {
  '1A': 12, '1B': 12, '1C': 11,
  '2A': 11, '2B': 12, '2C': 12,
  '3A': 12, '3B': 11, '3C': 11,
  '4A': 11, '4B': 10, '4C': 13,
  '5A': 12, '5B': 12, '5C': 11,
  '6A': 11, '6B': 11, '6C': 12,
};

function datosDelAño(anio, tipo) {
  const base = AÑO_BASE[tipo];
  const offset = ((anio - base) % 18 + 18) % 18;
  const bIdx = offset % 6;
  const grupoSeq = SECUENCIAS_GRUPO[bIdx];
  const letraIdx = (offset + Math.floor(offset / 6)) % 3;
  const letraSeq = SECUENCIAS_LETRA[letraIdx];
  return { grupoSeq, letraSeq };
}

/** Orden (1-18) EXACTO para un grupo+letra en un año y tipo ('lineas' | 'vacaciones') dados. */
export function calcularOrden(anio, grupo, letra, tipo) {
  const { grupoSeq, letraSeq } = datosDelAño(anio, tipo);
  const p = grupoSeq.indexOf(grupo);
  const letraPos = letraSeq.indexOf(letra);
  if (p === -1 || letraPos === -1) return null;
  return p * 3 + letraPos + 1;
}

/**
 * Orden exacto + rango de puesto aproximado (inicio-fin) para un grupo+letra
 * en un año y tipo dados, sumando las personas de todos los grupos que piden
 * antes ese mismo año. El orden es exacto; el rango de puesto sigue siendo
 * una aproximación porque dentro de tu propio grupo el orden interno depende
 * de otros factores (antigüedad, etc.) no modelados aquí.
 */
export function calcularOrdenYPuesto(anio, grupo, letra, tipo) {
  const { grupoSeq, letraSeq } = datosDelAño(anio, tipo);
  const ordenObjetivo = calcularOrden(anio, grupo, letra, tipo);
  if (ordenObjetivo == null) return null;

  let acumulado = 0;
  for (let orden = 1; orden < ordenObjetivo; orden++) {
    const p = Math.floor((orden - 1) / 3);
    const l = letraSeq[(orden - 1) % 3];
    const g = grupoSeq[p];
    acumulado += PERSONAS_POR_GRUPO[`${g}${l}`] ?? 0;
  }
  const tamañoPropio = PERSONAS_POR_GRUPO[`${grupo}${letra}`] ?? 0;

  return {
    orden: ordenObjetivo,
    puestoInicio: acumulado + 1,
    puestoFin: acumulado + tamañoPropio,
  };
}
