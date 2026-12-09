// utils/hoursCalculator.js
// REGLA DE ORO: el cómputo de horas SIEMPRE lee turnoOficialId, nunca turnoRealId.
// Así una permuta con un compañero no descuadra las horas de contrato del usuario.
//
// La duración de cada día ya NO es un valor fijo de plantilla: depende de la categoría
// profesional activa, el tipo de turno y el tipo de día (laborable/sábado/domingo-festivo),
// resuelto por convenioHorarios.calcularHorarioTurno(). El turno 'B' (baja) usa su propia
// fórmula por tramo del año (minutosBaja). El plus festivo es una remuneración económica,
// no se computa aquí como tiempo.

import { esFestivo, nombreFestivo } from '../constants/holidays';
import { calcularHorarioTurno, minutosBaja } from './convenioHorarios';

// Re-exportamos minutosBaja por compatibilidad con otros módulos
export { minutosBaja };

// Jornada anual de convenio: 1.780 horas efectivas para la generalidad de categorías.
// Referencia informativa para Informes, no altera ningún cálculo de horas por turno.
export const JORNADA_ANUAL_MINUTOS = 1780 * 60;

// Categorías cuya jornada anual difiere de las 1.780h generales (Art. ... del Reglamento).
export const JORNADA_ANUAL_MINUTOS_POR_CATEGORIA = {
  'agente-unico-finde-festivo': 760 * 60,
};

export function jornadaAnualMinutos(categoriaId) {
  return JORNADA_ANUAL_MINUTOS_POR_CATEGORIA[categoriaId] ?? JORNADA_ANUAL_MINUTOS;
}

// Tope de horas complementarias anuales, como % sobre la jornada ordinaria de la categoría.
export const PORCENTAJE_COMPLEMENTARIAS_POR_CATEGORIA = {
  'agente-unico-finde-festivo': 0.60,
};

export function topeMinutosComplementarias(categoriaId) {
  const pct = PORCENTAJE_COMPLEMENTARIAS_POR_CATEGORIA[categoriaId];
  return pct ? Math.round(jornadaAnualMinutos(categoriaId) * pct) : 0;
}

/**
 * Duración en minutos de un día concreto, respetando overrides manuales.
 * @param {import('../README-estructura-datos').DiaCuadrante} dia
 * @param {string} categoriaId - categoría profesional activa del usuario
 */
export function duracionDelDia(dia, categoriaId) {
  if (dia.duracionManualMinutos != null) return dia.duracionManualMinutos;
  if (dia.turnoOficialId === 'D' || dia.turnoOficialId === 'V') return 0; // descanso/vacaciones, todo el día
  if (dia.turnoOficialId === 'B') return minutosBaja(dia.fecha); // baja, fórmula propia
  if (dia.turnoOficialId === 'CAP') return dia.duracionManualMinutos ?? 450; // no definido por convenio; por defecto 7h30
  // PS y PS_ST computan igual (8h25 por defecto); PS_ST es el mismo permiso sindical pero
  // cuando lo convoca la empresa, y se contabiliza aparte en el desglose por tener id propio.
  if (dia.turnoOficialId === 'PS' || dia.turnoOficialId === 'PS_ST') return dia.duracionManualMinutos ?? 505; // no definido por convenio; por defecto 8h25

  // Lógica para Permisos (PL - Permiso Licencia / PM - Permiso Maternidad-Paternidad/Médico/etc.)
  if (dia.turnoOficialId === 'PL' || dia.turnoOficialId === 'PM') {
    // Identificar el turno original asignado por el ciclo/plantilla
    const turnoOriginalId = dia.turnoPlantillaId ?? dia.turnoGeneradoId;

    if (turnoOriginalId) {
      // Si el turno original del ciclo era Descanso o Vacaciones, no computa tiempo
      if (turnoOriginalId === 'D' || turnoOriginalId === 'V') return 0;
      if (turnoOriginalId === 'B') return minutosBaja(dia.fecha);

      let horarioOriginal = calcularHorarioTurno(categoriaId, turnoOriginalId, dia.fecha);
      if (!horarioOriginal) {
        // Fallback a categoría 'agente-unico' por si el turno pertenece al catálogo general
        horarioOriginal = calcularHorarioTurno('agente-unico', turnoOriginalId, dia.fecha);
      }
      
      if (horarioOriginal) {
        return horarioOriginal.duracionMinutos;
      }
    }
    return 0;
  }

  const horario = calcularHorarioTurno(categoriaId, dia.turnoOficialId, dia.fecha);
  return horario ? horario.duracionMinutos : 0;
}

/**
 * Determina si un turno es de mañana o tarde según su ID.
 * @param {string} turnoId
 * @returns {'mañana' | 'tarde' | 'noche' | 'otro'}
 */
function tipoTurnoJornada(turnoId) {
  if (turnoId === 'M' || turnoId === 'M_VERANO') return 'mañana';
  if (turnoId === 'T' || turnoId === 'T_ANTICIPADA') return 'tarde';
  if (turnoId === 'N' || turnoId === 'GC') return 'noche';
  if (turnoId === 'J') return 'partida';
  return 'otro';
}

/**
 * Calcula el desglose de horas por tipo de turno (sigla) en un rango de fechas [inicio, fin] inclusive.
 */
export function calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin) {
  const acumulado = new Map(); // turnoOficialId -> { minutos, dias }
  let totalMinutos = 0;
  let diasFestivosTrabajados = 0;
  const diasSinComputoDefinido = []; 

  // Contadores de fin de semana
  const contadoresFinDeSemana = {
    sabadosManana: { dias: 0, minutos: 0 },
    sabadosTarde: { dias: 0, minutos: 0 },
    domingosManana: { dias: 0, minutos: 0 },
    domingosTarde: { dias: 0, minutos: 0 },
  };

  // Lista de festivos trabajados con detalle
  const festivosTrabajados = [];

  let cursor = new Date(fechaInicio + 'T00:00:00');
  const limite = new Date(fechaFin + 'T00:00:00');

  while (cursor <= limite) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const fechaStr = `${y}-${m}-${d}`;

    const dia = diasPorFecha[fechaStr];
    if (dia) {
      const esDescansoOVacaciones = dia.turnoOficialId === 'D' || dia.turnoOficialId === 'V';
      const minutos = duracionDelDia(dia, categoriaId);
      const esTurnoConHorario = dia.turnoOficialId !== 'B';
      const sinCubrir = !esDescansoOVacaciones && esTurnoConHorario && dia.duracionManualMinutos == null
        && dia.turnoOficialId !== 'CAP' && dia.turnoOficialId !== 'PS' && dia.turnoOficialId !== 'PS_ST'
        && dia.turnoOficialId !== 'PL' && dia.turnoOficialId !== 'PM'
        && calcularHorarioTurno(categoriaId, dia.turnoOficialId, fechaStr) === null;

      if (sinCubrir) {
        diasSinComputoDefinido.push(fechaStr);
      } else {
        const prev = acumulado.get(dia.turnoOficialId) ?? { minutos: 0, dias: 0 };
        acumulado.set(dia.turnoOficialId, {
          minutos: prev.minutos + minutos,
          dias: prev.dias + 1,
        });
        totalMinutos += minutos;

        // Detectar festivos trabajados
        if (!esDescansoOVacaciones && esFestivo(fechaStr)) {
          diasFestivosTrabajados += 1;
          const nombreFest = nombreFestivo(fechaStr);
          if (nombreFest) {
            festivosTrabajados.push({ fecha: fechaStr, nombre: nombreFest });
          }
        }

        // Contadores de fin de semana
        const dow = cursor.getDay(); // 0 = domingo, 6 = sábado
        const tipoJornada = tipoTurnoJornada(dia.turnoOficialId);

        if (dow === 6 && !esDescansoOVacaciones) { // Sábado
          if (tipoJornada === 'mañana') {
            contadoresFinDeSemana.sabadosManana.dias += 1;
            contadoresFinDeSemana.sabadosManana.minutos += minutos;
          } else if (tipoJornada === 'tarde') {
            contadoresFinDeSemana.sabadosTarde.dias += 1;
            contadoresFinDeSemana.sabadosTarde.minutos += minutos;
          }
        } else if ((dow === 0 || esFestivo(fechaStr)) && !esDescansoOVacaciones) { // Domingo o festivo
          if (tipoJornada === 'mañana') {
            contadoresFinDeSemana.domingosManana.dias += 1;
            contadoresFinDeSemana.domingosManana.minutos += minutos;
          } else if (tipoJornada === 'tarde') {
            contadoresFinDeSemana.domingosTarde.dias += 1;
            contadoresFinDeSemana.domingosTarde.minutos += minutos;
          }
        }
      }
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  const desglose = Array.from(acumulado.entries()).map(([turnoId, valores]) => {
    const meta = catalogoTurnos[turnoId] ?? {};
    return {
      turnoId,
      sigla: meta.sigla ?? turnoId,
      nombre: meta.nombre ?? 'Desconocido',
      colorHex: meta.colorHex ?? '#6B7280',
      minutos: valores.minutos,
      dias: valores.dias,
    };
  }).sort((a, b) => b.minutos - a.minutos);

  return {
    desglose,
    totalMinutos,
    diasFestivosTrabajados,
    diasSinComputoDefinido,
    contadoresFinDeSemana,
    festivosTrabajados,
  };
}

/**
 * Formatea minutos como 'X h Y min'.
 * @param {number} minutos
 */
export function formatearHM(minutos) {
  const signo = minutos < 0 ? '-' : '';
  const abs = Math.abs(Math.round(minutos));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `${signo}${h} h` : `${signo}${h} h ${m} min`;
}