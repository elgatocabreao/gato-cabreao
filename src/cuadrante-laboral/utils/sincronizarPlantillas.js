import { supabase } from '../../supabase';

// Ids de turno definidos por código (convenioHorarios.js / turnosDefault.js): su horario y su
// color SIEMPRE vienen del código, nunca de turnos_plantilla — pero `turnos` tiene una FK
// `(user_id, turno_oficial_id) -> turnos_plantilla(user_id, id)`, así que necesitan existir como
// fila ahí aunque sea solo para satisfacer esa restricción.
export const IDS_SISTEMA = new Set(['M', 'T', 'T_ANTICIPADA', 'JM', 'JT', 'N', 'GC', 'J', 'D', 'V', 'B', 'CAP', 'PS', 'PS_ST', 'PM', 'PL']);

// Crea (si no existen ya) las filas puente en turnos_plantilla para los turnos del convenio.
// No sobreescribe filas existentes ni se usa nunca su contenido para pintar la UI (eso lo decide
// siempre catalogoBase / código): es solo para que el upsert en `turnos` no viole la FK.
// Llamar (con await) antes de cualquier escritura en `turnos` que pueda usar un id de sistema.
export async function asegurarPlantillasBase(userId, catalogoBase) {
  if (!userId) return;
  const ids = Object.keys(catalogoBase || {}).filter((id) => IDS_SISTEMA.has(id));
  if (ids.length === 0) return;

  const { data: existentes, error: errSelect } = await supabase
    .from('turnos_plantilla').select('id').eq('user_id', userId).in('id', ids);
  if (errSelect) return; // si falla la comprobación, dejamos que el upsert posterior falle con su propio error

  const idsExistentes = new Set((existentes || []).map((f) => f.id));
  const faltantes = ids.filter((id) => !idsExistentes.has(id));
  if (faltantes.length === 0) return;

  const filas = faltantes.map((id) => {
    const t = catalogoBase[id];
    return {
      user_id: userId,
      id,
      sigla: t.sigla,
      nombre: t.nombre,
      color_hex: t.colorHex,
      todo_el_dia: !!t.todoElDia,
      duracion_minutos: 0,
    };
  });
  await supabase.from('turnos_plantilla').insert(filas);
}