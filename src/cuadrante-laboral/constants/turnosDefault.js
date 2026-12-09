// constants/turnosDefault.js
// Catálogo de visualización (sigla, nombre, color) por id de turno. Las HORAS ya no viven aquí:
// se calculan en tiempo real con utils/convenioHorarios.js según la categoría activa y la fecha.
// Este catálogo solo alimenta la rejilla (badge de color) y la leyenda; es editable por el
// usuario en la pestaña "Turnos" (recolorear, renombrar), pero los horarios de M/T/N/GC/J
// siempre se recalculan por convenio y no son editables aquí.

import { TURNOS_POR_CATEGORIA, TURNOS_UNIVERSALES } from '../utils/convenioHorarios';
import { COLOR_TURNO } from './theme';

/**
 * Construye el catálogo de turnos disponibles (para rejilla y selects) según la categoría activa.
 * Incluye los turnos propios de la categoría + los universales (Descanso, Baja, Capacitación)
 * + los turnos de permuta (solo usables en turnoRealId, nunca en turnoOficialId).
 * @param {string} categoriaId
 */
export function construirCatalogoTurnos(categoriaId) {
  const turnosCategoria = TURNOS_POR_CATEGORIA[categoriaId] ?? [];
  const permutas = [
    { id: 'PS', sigla: 'PS', nombre: 'Permiso Sindical' },
    { id: 'PS_ST', sigla: 'PS-ST', nombre: 'Permiso Sindical (convocatoria empresa)' },
    { id: 'PM', sigla: 'PM', nombre: 'Permiso Moscoso' },
    { id: 'PL', sigla: 'PL', nombre: 'Permiso Legal' },
  ];

  const todos = [...turnosCategoria, ...TURNOS_UNIVERSALES, ...permutas];
  const catalogo = {};
  for (const t of todos) {
    catalogo[t.id] = {
      id: t.id,
      sigla: t.sigla,
      nombre: t.nombre,
      colorHex: COLOR_TURNO[t.id] ?? '#6B7280',
      todoElDia: !!t.todoElDia,
    };
  }
  return catalogo;
}