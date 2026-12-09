import React, { useState, useMemo } from 'react';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';

/**
 * Modal ligero para aplicar un turno cualquiera a varios días seleccionados a la vez
 * en el calendario. A diferencia de DiaModal (pensado para un día con permuta, horas
 * extra, línea/relevo...), aquí solo se elige turno: se usa para cambios masivos rápidos
 * (ej. 3 días seguidos de PL, o marcar varios días como Descanso).
 */
export default function AplicarTurnoMultiple({ fechas, catalogoTurnos, temaOscuro, onAplicar, onCerrar }) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);
  const listaTurnos = useMemo(() => Object.values(catalogoTurnos), [catalogoTurnos]);
  const [turnoId, setTurnoId] = useState('');
  const [guardando, setGuardando] = useState(false);

  const fechasOrdenadas = useMemo(() => [...fechas].sort(), [fechas]);

  async function confirmar() {
    if (!turnoId) return;
    setGuardando(true);
    await onAplicar(turnoId);
    setGuardando(false);
  }

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, padding: '20px', backdropFilter: 'blur(2px)',
    }} onClick={onCerrar}>
      <div style={{
        maxWidth: '420px', width: '100%', maxHeight: '85vh', overflowY: 'auto',
        background: tema.BG, borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '1.5rem', fontFamily: font, color: tema.TEXT,
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700 }}>
            Aplicar turno a {fechasOrdenadas.length} día{fechasOrdenadas.length !== 1 ? 's' : ''}
          </h3>
          <button onClick={onCerrar} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: tema.TEXT2 }}>✕</button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
          {fechasOrdenadas.map((f) => (
            <span key={f} style={{
              fontSize: '11px', background: tema.BG3, border: `1px solid ${tema.BORDER}`,
              borderRadius: '20px', padding: '3px 9px', color: tema.TEXT2,
            }}>
              {f}
            </span>
          ))}
        </div>

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>
          Turno a aplicar
        </label>
        <select value={turnoId} onChange={(e) => setTurnoId(e.target.value)} style={{ ...inputStyle, marginBottom: '14px' }}>
          <option value="">— Selecciona —</option>
          {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.sigla} · {t.nombre}</option>)}
        </select>

        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '14px' }}>
          Cada día computará las horas correspondientes a este turno según tu categoría y el tipo de día (laborable/sábado/domingo-festivo).
        </p>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            style={estiloBotonPrimario(!turnoId || guardando)}
            disabled={!turnoId || guardando}
            onClick={confirmar}
          >
            {guardando ? 'Aplicando…' : `💾 Aplicar a ${fechasOrdenadas.length} día(s)`}
          </button>
          <button style={estiloBotonSecundario(tema)} onClick={onCerrar}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}