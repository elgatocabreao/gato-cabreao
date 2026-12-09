import { calcularHorarioTurno } from './convenioHorarios';

// Construye la fecha/hora de inicio real de un turno en un día concreto (primer segmento,
// relevante para turnos de jornada partida como 'J').
function obtenerInicioTurno(fechaStr, tipoTurno, categoriaId) {
  const horario = calcularHorarioTurno(categoriaId, tipoTurno, fechaStr);
  if (!horario?.horaInicio) return null;
  const [anio, mes, dia] = fechaStr.split('-').map(Number);
  const [hora, minuto] = horario.horaInicio.split(':').map(Number);
  return new Date(anio, mes - 1, dia, hora, minuto, 0);
}

// Revisa si hay algún turno próximo que deba disparar una notificación.
// diasPorFecha: { 'YYYY-MM-DD': { turnoOficialId } }
// catalogoTurnos: objeto { id: { id, sigla, nombre, icono? } } — indexado por id
// alarmas: [{ plantilla_id, minutos_antes, activa }]
// notificadas: Set mutable para no repetir la misma notificación en cada intervalo de comprobación.
export function verificarAlarmasProximas(diasPorFecha, catalogoTurnos, alarmas, categoriaId, notificadas = new Set()) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;

  const alarmasActivas = (alarmas || []).filter((a) => a.activa);
  if (alarmasActivas.length === 0) return;

  const ahora = new Date();

  Object.entries(diasPorFecha).forEach(([fechaStr, registro]) => {
    if (!registro?.turnoOficialId) return;
    const turno = catalogoTurnos?.[registro.turnoOficialId];
    if (!turno) return;

    const alarmasDelTurno = alarmasActivas.filter((a) => a.plantilla_id === turno.id);
    if (alarmasDelTurno.length === 0) return;

    const inicioTurno = obtenerInicioTurno(fechaStr, turno.id, categoriaId);
    if (!inicioTurno || inicioTurno <= ahora) return;

    const minutosFaltantes = (inicioTurno.getTime() - ahora.getTime()) / 60000;

    alarmasDelTurno.forEach((alarma) => {
      const clave = `${fechaStr}|${alarma.plantilla_id}|${alarma.minutos_antes}`;
      if (notificadas.has(clave)) return;
      // Ventana de 1 minuto: como se comprueba cada 60s, evita disparos duplicados o perdidos
      if (minutosFaltantes <= alarma.minutos_antes && minutosFaltantes > alarma.minutos_antes - 1) {
        new Notification(`Turno ${turno.sigla} en ${alarma.minutos_antes} min`, {
          body: `${turno.nombre} — ${fechaStr} a las ${inicioTurno.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`,
        });
        notificadas.add(clave);
      }
    });
  });
}

export function solicitarPermisoNotificaciones() {
  if (!('Notification' in window)) return Promise.resolve('unsupported');
  if (Notification.permission === 'granted' || Notification.permission === 'denied') {
    return Promise.resolve(Notification.permission);
  }
  return Notification.requestPermission();
}
