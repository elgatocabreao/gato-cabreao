// utils/computoCuatrimestral.js
// Cómputo cuatrimestral oficial (Hoja 6 del Reglamento de Organización de Servicios).
// No modifica hoursCalculator.js ni convenioHorarios.js: reutiliza calcularHorasPorRango()
// tal cual está y añade la lógica de objetivo/recuperación/extras por cuatrimestre.
//
// Categorías con jornada reducida (agente único de fines de semana y festivo: 760 h
// frente a las 1.780 h generales) se rigen por el mismo cómputo, pero en la proporción
// de su jornada: objetivos, reducción por vacaciones y margen recuperable se multiplican
// por jornadaAnual(categoría) / 1.780. Para el resto de categorías el factor es 1.

import { calcularHorasPorRango, jornadaAnualMinutos, JORNADA_ANUAL_MINUTOS } from './hoursCalculator';

// Objetivo de horas efectivas SIN vacaciones, por cuatrimestre (Hoja 6): 1º, 2º, 3er.
const OBJETIVO_SIN_VACACIONES = [641, 650, 649];

// 641→561, 650→570, 649→569 son -80h por 15 días de vacaciones en ese cuatrimestre;
// 641→481 etc. son -160h por 30 días. Es lineal: 80/15 h por cada día de vacaciones.
const REDUCCION_HORAS_POR_DIA_VACACIONES = 80 / 15;

// Margen que se puede trasladar al siguiente cuatrimestre si te quedas por debajo del objetivo.
const MARGEN_RECUPERABLE_HORAS = 16;

const r2 = (n) => Math.round(n * 100) / 100;

const rangosCuatrimestre = (year) => ([
  { nombre: '1er cuatrimestre', inicio: `${year}-01-01`, fin: `${year}-04-30` },
  { nombre: '2º cuatrimestre', inicio: `${year}-05-01`, fin: `${year}-08-31` },
  { nombre: '3er cuatrimestre', inicio: `${year}-09-01`, fin: `${year}-12-31` },
]);

function contarDiasVacaciones(diasPorFecha, inicio, fin) {
  let dias = 0;
  for (const fecha in diasPorFecha) {
    if (fecha >= inicio && fecha <= fin && diasPorFecha[fecha]?.turnoOficialId === 'V') dias += 1;
  }
  return dias;
}

/** Proporción de jornada de la categoría respecto a la jornada general (1 para casi todas). */
export function factorJornada(categoriaId) {
  return jornadaAnualMinutos(categoriaId) / JORNADA_ANUAL_MINUTOS;
}

/** Margen recuperable (horas) ya ajustado a la proporción de jornada de la categoría. */
export function margenRecuperableHoras(categoriaId) {
  return r2(MARGEN_RECUPERABLE_HORAS * factorJornada(categoriaId));
}

/**
 * Cómputo de los 3 cuatrimestres de un año: horas trabajadas, objetivo (ajustado por los
 * días de vacaciones realmente disfrutados en cada cuatrimestre, por lo arrastrado del
 * anterior y por la proporción de jornada de la categoría), diferencia, horas recuperables
 * trasladadas al siguiente y horas por encima del objetivo.
 */
export function calcularComputoCuatrimestral(diasPorFecha, catalogoTurnos, categoriaId, year) {
  const factor = factorJornada(categoriaId);
  const margenRecuperable = MARGEN_RECUPERABLE_HORAS * factor;

  let arrastre = 0; // horas de déficit pendientes de recuperar, trasladadas al siguiente cuatrimestre

  return rangosCuatrimestre(year).map(({ nombre, inicio, fin }, i) => {
    const { totalMinutos } = calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, inicio, fin);
    const horasTrabajadas = totalMinutos / 60;

    const diasVacaciones = contarDiasVacaciones(diasPorFecha, inicio, fin);
    const objetivoHoras = (OBJETIVO_SIN_VACACIONES[i] - diasVacaciones * REDUCCION_HORAS_POR_DIA_VACACIONES) * factor;
    const objetivoAjustado = objetivoHoras + arrastre; // el déficit anterior SUMA al objetivo de este cuatrimestre

    const diferencia = horasTrabajadas - objetivoAjustado;

    let horasExtra = 0, horasRecuperables = 0, horasPendientes = 0;
    if (diferencia >= 0) {
      horasExtra = diferencia; // todo lo que excede el objetivo
    } else {
      const defecto = Math.abs(diferencia);
      horasRecuperables = Math.min(defecto, margenRecuperable);
      horasPendientes = Math.max(0, defecto - margenRecuperable);
    }

    arrastre = i < 2 ? horasRecuperables : 0; // el 3er cuatrimestre no traslada nada (fin de año)

    return {
      nombre, inicio, fin, diasVacaciones,
      horasTrabajadas: r2(horasTrabajadas),
      objetivoHoras: r2(objetivoHoras),
      objetivoAjustado: r2(objetivoAjustado),
      diferencia: r2(diferencia),
      horasExtra: r2(horasExtra),
      horasRecuperables: r2(horasRecuperables),
      horasPendientes: r2(horasPendientes),
    };
  });
}