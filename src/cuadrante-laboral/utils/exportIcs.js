import { createEvents } from 'ics';
import { calcularHorarioTurno, minutosBaja } from './convenioHorarios';

const TODO_EL_DIA_SIN_HORARIO = new Set(['D', 'V']); // Descanso y Vacaciones: no generan evento

// diasPorFecha: { 'YYYY-MM-DD': { turnoOficialId, notas, duracionManualMinutos } }
// catalogoTurnos: objeto { id: { id, sigla, nombre, todoElDia } } — indexado por id
export function exportarCalendarioICS(diasPorFecha, catalogoTurnos, categoriaId) {
  const eventos = [];

  Object.entries(diasPorFecha).forEach(([fechaStr, registro]) => {
    if (!registro?.turnoOficialId) return;
    const turno = catalogoTurnos[registro.turnoOficialId];
    if (!turno) return;
    if (TODO_EL_DIA_SIN_HORARIO.has(turno.id)) return; // Descanso/Vacaciones no generan evento

    const [anio, mes, dia] = fechaStr.split('-').map(Number);
    const titulo = `${turno.sigla} — ${turno.nombre}`;

    // Turno 'B' (baja): sin horario de reloj, duración fija por tramo del año.
    if (turno.id === 'B') {
      eventos.push({ title: titulo, start: [anio, mes, dia], duration: { days: 1 }, description: registro.notas || `${Math.round(minutosBaja(fechaStr) / 60 * 10) / 10} h` });
      return;
    }

    const horario = calcularHorarioTurno(categoriaId, turno.id, fechaStr);

    // Turno sin horario definido por convenio (p.ej. CAP, o un turno personalizado sin duración):
    // evento de día completo, usando la duración manual si existe.
    if (!horario) {
      eventos.push({
        title: titulo,
        start: [anio, mes, dia],
        duration: { days: 1 },
        description: registro.notas || (registro.duracionManualMinutos ? `${Math.round(registro.duracionManualMinutos / 60 * 10) / 10} h` : ''),
      });
      return;
    }

    // Un evento por cada segmento del turno (la mayoría tienen uno; los de jornada partida, dos).
    horario.segmentos.forEach(([inicio, fin], idx) => {
      const [horaIni, minIni] = inicio.split(':').map(Number);
      const [horaFin, minFin] = fin.split(':').map(Number);
      const cruzaMedianoche = horaFin * 60 + minFin <= horaIni * 60 + minIni;

      const fechaFinBase = new Date(anio, mes - 1, dia + (cruzaMedianoche ? 1 : 0));

      eventos.push({
        title: horario.segmentos.length > 1 ? `${titulo} (tramo ${idx + 1})` : titulo,
        start: [anio, mes, dia, horaIni, minIni],
        end: [fechaFinBase.getFullYear(), fechaFinBase.getMonth() + 1, fechaFinBase.getDate(), horaFin, minFin],
        description: registro.notas || '',
      });
    });
  });

  const { error, value } = createEvents(eventos);
  if (error) {
    console.error('Error generando ICS:', error);
    throw error;
  }

  const blob = new Blob([value], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = 'cuadrante-laboral.ics';
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}
