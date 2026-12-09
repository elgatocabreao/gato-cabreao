import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { solicitarPermisoNotificaciones } from '../utils/alarmas';

const OPCIONES_MINUTOS = [15, 30, 60, 90, 120, 180, 240];

/**
 * @param {{
 *   perfil: { id: string }, temaOscuro: boolean,
 *   catalogoTurnos: Record<string, {id,sigla,nombre,icono?}>,
 * }} props
 */
export default function AlarmasConfig({ perfil, temaOscuro, catalogoTurnos }) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);
  const userId = perfil?.id;

  const listaTurnos = Object.values(catalogoTurnos || {}).filter((t) => !t.todoElDia);

  const [alarmas, setAlarmas] = useState([]);
  const [plantillaId, setPlantillaId] = useState(listaTurnos[0]?.id || '');
  const [minutosAntes, setMinutosAntes] = useState(60);
  const [permiso, setPermiso] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => { cargarAlarmas(); }, [userId]);

  async function cargarAlarmas() {
    if (!userId) return;
    const { data } = await supabase.from('alarmas_turno').select('*').eq('user_id', userId);
    setAlarmas(data || []);
  }

  async function pedirPermiso() {
    setPermiso(await solicitarPermisoNotificaciones());
  }

  async function añadirAlarma() {
    if (!plantillaId || !userId) return;
    setGuardando(true);
    await supabase.from('alarmas_turno').insert({ user_id: userId, plantilla_id: plantillaId, minutos_antes: minutosAntes, activa: true });
    await cargarAlarmas();
    setGuardando(false);
  }

  async function alternarActiva(alarma) {
    await supabase.from('alarmas_turno').update({ activa: !alarma.activa }).eq('id', alarma.id);
    cargarAlarmas();
  }

  async function eliminarAlarma(id) {
    await supabase.from('alarmas_turno').delete().eq('id', id);
    cargarAlarmas();
  }

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      {permiso !== 'granted' && (
        <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', padding: '1rem', marginBottom: '1rem' }}>
          <p style={{ fontSize: '13px', color: tema.TEXT2, margin: '0 0 .5rem' }}>Activa las notificaciones del navegador para recibir avisos antes de tus turnos.</p>
          <button style={estiloBotonPrimario(false)} onClick={pedirPermiso}>Activar notificaciones</button>
        </div>
      )}

      <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '15px' }}>⏰ Nueva alarma</h3>
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
          <select style={{ ...inputStyle, flex: 1, minWidth: '140px' }} value={plantillaId} onChange={(e) => setPlantillaId(e.target.value)}>
            {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.icono || ''} {t.sigla} — {t.nombre}</option>)}
          </select>
          <select style={inputStyle} value={minutosAntes} onChange={(e) => setMinutosAntes(Number(e.target.value))}>
            {OPCIONES_MINUTOS.map((m) => <option key={m} value={m}>{m} min antes</option>)}
          </select>
          <button style={estiloBotonPrimario(guardando)} disabled={guardando} onClick={añadirAlarma}>Añadir</button>
        </div>
        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '.5rem', marginBottom: 0 }}>
          Solo se pueden alarmar turnos con horario (no Descanso, Vacaciones, Baja o Capacitación, que no tienen hora fija).
        </p>
      </div>

      <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem' }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '15px' }}>Alarmas configuradas</h3>
        {alarmas.length === 0 && <p style={{ fontSize: '13px', color: tema.TEXT2 }}>No tienes alarmas configuradas.</p>}
        {alarmas.map((a) => {
          const turno = catalogoTurnos?.[a.plantilla_id];
          return (
            <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.5rem 0', borderBottom: '1px solid ' + tema.BORDER }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '13px' }}>{turno ? `${turno.icono || ''} ${turno.sigla} — ${turno.nombre}` : a.plantilla_id}</div>
                <div style={{ fontSize: '12px', color: tema.TEXT2 }}>{a.minutos_antes} min antes</div>
              </div>
              <div style={{ display: 'flex', gap: '.4rem' }}>
                <button style={{ ...estiloBotonSecundario(tema), fontSize: '11px', padding: '4px 8px' }} onClick={() => alternarActiva(a)}>{a.activa ? 'Desactivar' : 'Activar'}</button>
                <button style={{ ...estiloBotonSecundario(tema), fontSize: '11px', padding: '4px 8px' }} onClick={() => eliminarAlarma(a.id)}>Eliminar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
