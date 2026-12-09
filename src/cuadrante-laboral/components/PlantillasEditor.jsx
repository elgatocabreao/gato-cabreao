import React, { useState } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario, COLOR_TURNO } from '../constants/theme';
import { IDS_SISTEMA } from '../utils/sincronizarPlantillas';

const VACIO = { sigla: '', nombre: '', color_hex: '#3b82f6', icono: '⚙️', todo_el_dia: false, duracion_minutos: '' };

/**
 * CRUD de turnos y personalización de colores guardados en `turnos_plantilla`.
 * Los turnos del convenio (M, T, N, D, V, B, CAP...) tienen sus horarios fijados por normativa
 * y no se pueden eliminar, pero el usuario puede personalizar su color para verlos a su gusto.
 *
 * @param {{
 *   perfil: { id: string }, temaOscuro: boolean,
 *   catalogoTurnos: Record<string, {id,sigla,nombre,colorHex,todoElDia,icono?}>,
 *   onCambio: () => void,
 * }} props
 */
export default function PlantillasEditor({ perfil, temaOscuro, catalogoTurnos, onCambio }) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);
  const userId = perfil?.id;

  const [formulario, setFormulario] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  const esSistema = !!(editandoId && IDS_SISTEMA.has(editandoId));

  function empezarEdicion(t) {
    setEditandoId(t.id);
    setFormulario({
      sigla: t.sigla,
      nombre: t.nombre,
      color_hex: t.colorHex || '#3b82f6',
      icono: t.icono || '⚙️',
      todo_el_dia: !!t.todoElDia,
      duracion_minutos: t.duracionMinutos ?? '',
    });
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setFormulario(VACIO);
    setError('');
  }

  async function guardar() {
    if (!formulario.sigla.trim() || !formulario.nombre.trim()) { setError('Sigla y nombre son obligatorios.'); return; }
    const idNuevo = formulario.sigla.trim().toUpperCase();
    if (!editandoId && IDS_SISTEMA.has(idNuevo)) { setError('Esa sigla ya está reservada por un turno del convenio.'); return; }

    setGuardando(true);
    setError('');
    try {
      const payload = {
        user_id: userId,
        id: editandoId || idNuevo,
        sigla: formulario.sigla.trim().toUpperCase(),
        nombre: formulario.nombre.trim(),
        color_hex: formulario.color_hex,
        icono: formulario.icono || '⚙️',
        todo_el_dia: esSistema ? !!formulario.todo_el_dia : formulario.todo_el_dia,
        duracion_minutos: esSistema ? 0 : (formulario.duracion_minutos ? Number(formulario.duracion_minutos) : 0),
      };
      const { error: err } = await supabase.from('turnos_plantilla').upsert(payload, { onConflict: 'user_id,id' });
      if (err) throw err;
      cancelarEdicion();
      onCambio?.();
    } catch (e) {
      setError(e.message || 'Error al guardar el turno.');
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar(t) {
    if (IDS_SISTEMA.has(t.id)) return;
    if (!window.confirm(`¿Eliminar el turno "${t.sigla} — ${t.nombre}"?`)) return;
    await supabase.from('turnos_plantilla').delete().eq('user_id', userId).eq('id', t.id);
    onCambio?.();
  }

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '15px' }}>
          {editandoId ? (esSistema ? `Personalizar color: ${formulario.sigla} — ${formulario.nombre}` : 'Editar turno') : '+ Nuevo turno personalizado'}
        </h3>
        {esSistema ? (
          <p style={{ fontSize: '11.5px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem', lineHeight: 1.4 }}>
            Este turno pertenece al convenio. Su horario se calcula automáticamente, pero puedes <strong>cambiar su color</strong> a tu gusto para distinguirlo en todo el cuadrante.
          </p>
        ) : (
          <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem' }}>
            Solo para turnos que no vienen definidos por el convenio. Como no tienen horario en `convenioHorarios.js`, indica una duración fija (en minutos) si quieres que cuenten en Informes; si no, aparecerán en "días sin cómputo definido" hasta que rellenes una duración manual en el día concreto.
          </p>
        )}

        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.75rem', alignItems: 'flex-end' }}>
          <div>
            <label style={{ fontSize: '11px', color: tema.TEXT2, display: 'block' }}>Sigla</label>
            <input style={{ ...inputStyle, width: '80px', opacity: editandoId ? 0.7 : 1 }} maxLength={6} value={formulario.sigla} disabled={!!editandoId}
              onChange={(e) => setFormulario({ ...formulario, sigla: e.target.value.toUpperCase() })} />
          </div>
          <div style={{ flex: 1, minWidth: '160px' }}>
            <label style={{ fontSize: '11px', color: tema.TEXT2, display: 'block' }}>Nombre</label>
            <input style={{ ...inputStyle, width: '100%', opacity: esSistema ? 0.7 : 1 }} value={formulario.nombre} disabled={esSistema}
              onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: '11px', color: tema.TEXT2, display: 'block' }}>Color</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <input type="color" style={{ ...inputStyle, width: '52px', padding: '2px', cursor: 'pointer' }} value={formulario.color_hex}
                onChange={(e) => setFormulario({ ...formulario, color_hex: e.target.value })} />
              {esSistema && COLOR_TURNO[editandoId] && (
                <button
                  type="button"
                  style={{ ...estiloBotonSecundario(tema), fontSize: '10.5px', padding: '4px 8px', whiteSpace: 'nowrap' }}
                  title="Restablecer el color predeterminado del convenio"
                  onClick={() => setFormulario({ ...formulario, color_hex: COLOR_TURNO[editandoId] })}
                >
                  Restablecer
                </button>
              )}
            </div>
          </div>
          <div>
            <label style={{ fontSize: '11px', color: tema.TEXT2, display: 'block' }}>Icono</label>
            <input style={{ ...inputStyle, width: '56px', textAlign: 'center' }} value={formulario.icono}
              onChange={(e) => setFormulario({ ...formulario, icono: e.target.value })} />
          </div>
          {!esSistema && (
            <div>
              <label style={{ fontSize: '11px', color: tema.TEXT2, display: 'block' }}>Duración (min)</label>
              <input style={{ ...inputStyle, width: '90px' }} type="number" min={0} value={formulario.duracion_minutos}
                onChange={(e) => setFormulario({ ...formulario, duracion_minutos: e.target.value })} />
            </div>
          )}
        </div>

        {!esSistema && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: '13px', marginBottom: '.75rem' }}>
            <input type="checkbox" checked={formulario.todo_el_dia}
              onChange={(e) => setFormulario({ ...formulario, todo_el_dia: e.target.checked })} />
            ¿Todo el día? (sin horario, p.ej. un permiso especial)
          </label>
        )}

        {error && <p style={{ color: '#ff6b6b', fontSize: '13px' }}>{error}</p>}

        <div style={{ display: 'flex', gap: '.5rem' }}>
          <button style={estiloBotonPrimario(guardando)} disabled={guardando} onClick={guardar}>{editandoId ? 'Guardar cambios' : 'Crear turno'}</button>
          {editandoId && <button style={estiloBotonSecundario(tema)} onClick={cancelarEdicion}>Cancelar</button>}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '.6rem' }}>
        {Object.values(catalogoTurnos || {}).map((t) => {
          const bloqueado = IDS_SISTEMA.has(t.id);
          return (
            <div key={t.id} style={{ background: (t.colorHex || '#3b82f6') + '26', border: '1px solid ' + (t.colorHex || '#3b82f6') + '80', borderRadius: '14px', padding: '.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '20px' }}>{t.icono || '⚙️'}</span>
                <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: t.colorHex || '#3b82f6', border: '1px solid rgba(255,255,255,0.4)', display: 'inline-block' }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: '14px', marginTop: '.25rem' }}>{t.sigla}</div>
              <div style={{ fontSize: '12px', color: tema.TEXT2, marginBottom: '.5rem' }}>{t.nombre}</div>
              <div style={{ display: 'flex', gap: '.4rem', alignItems: 'center' }}>
                <button
                  style={{ ...estiloBotonSecundario(tema), fontSize: '11px', padding: '4px 8px', flex: 1 }}
                  onClick={() => empezarEdicion(t)}
                >
                  {bloqueado ? '🎨 Color' : 'Editar'}
                </button>
                {!bloqueado && (
                  <button
                    style={{ ...estiloBotonSecundario(tema), fontSize: '11px', padding: '4px 8px' }}
                    onClick={() => eliminar(t)}
                  >
                    Eliminar
                  </button>
                )}
                {bloqueado && (
                  <span title="Turno del convenio (horario según convenio, color personalizable)" style={{ fontSize: '11px', opacity: 0.6, cursor: 'help' }}>
                    🔒
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
