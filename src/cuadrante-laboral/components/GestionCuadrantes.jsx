import React, { useState } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font, estiloBotonSecundario } from '../constants/theme';
import { CATEGORIAS } from '../utils/convenioHorarios';

export default function GestionCuadrantes({ cuadrantes, cuadranteActivoId, temaOscuro, onCambio, onCambiarCategoria }) {
  const tema = construirTema(temaOscuro);
  const [eliminando, setEliminando] = useState(null);
  const [cambiandoCategoria, setCambiandoCategoria] = useState(null);

  async function eliminarCuadrante(id) {
    if (cuadrantes.length <= 1) {
      window.alert('No puedes borrar tu único cuadrante.');
      return;
    }
    if (!window.confirm('¿Seguro que quieres borrar este cuadrante? Se borrarán también todos sus turnos guardados.')) return;
    setEliminando(id);
    const { error } = await supabase.from('cuadrantes').delete().eq('id', id);
    setEliminando(null);
    if (error) { window.alert('Error borrando el cuadrante: ' + error.message); return; }
    onCambio();
  }

  // El aviso de confirmación (si el cuadrante tiene días guardados) lo lanza
  // onCambiarCategoria; si el usuario cancela, el select vuelve solo a su valor
  // real porque el estado de cuadrantes no cambia.
  async function cambiarCategoria(id, nuevaCategoria) {
    if (!onCambiarCategoria) return;
    setCambiandoCategoria(id);
    await onCambiarCategoria(id, nuevaCategoria);
    setCambiandoCategoria(null);
  }

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <div style={{ background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem' }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '15px' }}>🗂️ Tus cuadrantes</h3>
        {cuadrantes.map((c) => (
          <div key={c.id} style={{ padding: '.75rem 0', borderBottom: `1px solid ${tema.BORDER}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>
                {c.nombre} {c.id === cuadranteActivoId && <span style={{ fontSize: '10px', color: tema.TEXT2 }}>(activo)</span>}
              </div>
              <button
                style={{ ...estiloBotonSecundario(tema), opacity: (cuadrantes.length <= 1 || eliminando === c.id) ? 0.4 : 1 }}
                disabled={eliminando === c.id || cuadrantes.length <= 1}
                onClick={() => eliminarCuadrante(c.id)}
              >
                {eliminando === c.id ? 'Borrando…' : 'Borrar'}
              </button>
            </div>

            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: tema.TEXT2, marginBottom: '4px' }}>
              Categoría profesional
            </label>
            <select
              value={c.categoria_id}
              disabled={cambiandoCategoria === c.id}
              onChange={(e) => cambiarCategoria(c.id, e.target.value)}
              style={{
                width: '100%', padding: '9px 10px', background: tema.BG3, border: `1px solid ${tema.BORDER}`,
                borderRadius: '10px', color: tema.TEXT, fontSize: '13px',
                opacity: cambiandoCategoria === c.id ? 0.6 : 1,
              }}
            >
              {CATEGORIAS.map((cat) => <option key={cat.id} value={cat.id}>{cat.nombre}</option>)}
            </select>
          </div>
        ))}
        <p style={{ fontSize: '11px', color: tema.TEXT2, margin: '.75rem 0 0' }}>
          La categoría determina la duración de cada turno y el cómputo de horas del cuadrante. Si ya tiene días guardados, se te pedirá confirmar el cambio.
        </p>
      </div>
    </div>
  );
}
