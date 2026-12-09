import React, { useState } from 'react';
import { TURNOS_POR_CATEGORIA, calcularHorarioTurno } from '../utils/convenioHorarios';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Horario fijo semanal para categorías sin ciclo rotativo (Administración, auxiliar de
 * ventas interrumpido). Rellena el año completo: los días que el convenio cubre para ese
 * turno (p. ej. lunes a viernes no festivos en Administración) llevan el turno, y el resto
 * (fines de semana y festivos) se marcan como Descanso. Las quincenas de vacaciones que se
 * indiquen aquí se marcan como turno "V", igual que en el ciclo GL de las demás categorías.
 *
 * onAplicar(dias, año) debe devolver { aplicados, respetados }.
 */
export default function AplicarHorarioFijo({ categoriaId, temaOscuro, onAplicar }) {
  const tema = construirTema(temaOscuro);
  const turnosDisponibles = TURNOS_POR_CATEGORIA[categoriaId] ?? [];

  const añoActual = new Date().getFullYear();
  const AÑOS_DISPONIBLES = Array.from({ length: 7 }, (_, i) => añoActual - 1 + i);

  const [año, setAño] = useState(añoActual);
  const [turnoElegido, setTurnoElegido] = useState(turnosDisponibles[0]?.id ?? '');
  const [vacaciones, setVacaciones] = useState([{ inicio: '', fin: '' }]);
  const [aplicando, setAplicando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [esError, setEsError] = useState(false);

  if (turnosDisponibles.length === 0) return null;

  // Rangos de vacaciones válidos (con inicio y fin), como pares de Date a medianoche.
  function rangosVacacionesValidos() {
    return vacaciones
      .filter((v) => v.inicio && v.fin)
      .map((v) => ({ inicio: new Date(v.inicio + 'T00:00:00'), fin: new Date(v.fin + 'T00:00:00') }));
  }

  function dentroDeVacaciones(fecha, rangos) {
    return rangos.some((r) => fecha >= r.inicio && fecha <= r.fin);
  }

  function generarDias() {
    const rangos = rangosVacacionesValidos();
    const dias = [];
    const cursor = new Date(`${año}-01-01T00:00:00`);
    const limite = new Date(`${año}-12-31T00:00:00`);
    while (cursor <= limite) {
      const fechaStr = `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`;
      if (dentroDeVacaciones(cursor, rangos)) {
        dias.push({ fecha: fechaStr, turnoOficialId: 'V' });
      } else {
        const cubierto = calcularHorarioTurno(categoriaId, turnoElegido, fechaStr) !== null;
        dias.push({ fecha: fechaStr, turnoOficialId: cubierto ? turnoElegido : 'D' });
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return dias;
  }

  async function manejarAplicar() {
    if (!turnoElegido) return;
    setAplicando(true);
    setMensaje('');
    setEsError(false);
    try {
      const res = await onAplicar(generarDias(), año);
      const respetados = res?.respetados ?? 0;
      setMensaje(
        `Horario de ${año} aplicado (${res?.aplicados ?? 0} días).` +
        (respetados > 0 ? ` Se han respetado ${respetados} día(s) ya editados a mano o de vacaciones existentes.` : '')
      );
    } catch (err) {
      setEsError(true);
      setMensaje('Error aplicando el horario: ' + (err?.message || 'desconocido'));
    } finally {
      setAplicando(false);
    }
  }

  return (
    <div style={{ background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '16px', padding: '1rem', boxShadow: tema.SHADOW, fontFamily: font, marginBottom: '1rem' }}>
      <h3 style={{ margin: '0 0 .75rem', fontSize: '15px' }}>🗓️ Aplicar horario fijo semanal</h3>
      <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem' }}>
        Tu categoría no tiene ciclo rotativo. Esto rellena el año completo con tu horario semanal:
        los días que el convenio cubre llevan tu turno y el resto (fines de semana y festivos)
        se marcan como Descanso. No pisa los días que hayas editado a mano.
      </p>

      {turnosDisponibles.length > 1 && (
        <>
          <label style={{ fontSize: '12px', color: tema.TEXT2 }}>Turno</label>
          <select style={{ ...estiloInput(tema), marginBottom: '.75rem' }} value={turnoElegido} onChange={(e) => setTurnoElegido(e.target.value)}>
            {turnosDisponibles.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
          </select>
        </>
      )}

      <label style={{ fontSize: '12px', color: tema.TEXT2 }}>Año</label>
      <select style={{ ...estiloInput(tema), marginBottom: '.75rem' }} value={año} onChange={(e) => setAño(Number(e.target.value))}>
        {AÑOS_DISPONIBLES.map((a) => <option key={a} value={a}>{a}</option>)}
      </select>

      <label style={{ fontSize: '12px', color: tema.TEXT2 }}>
        Vacaciones (opcional — esos días se marcan como V en vez de tu horario habitual)
      </label>
      {vacaciones.map((v, i) => (
        <div key={i} style={{ display: 'flex', gap: '.5rem', marginTop: '.4rem', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <input
              style={{ ...estiloInput(tema), width: '100%' }}
              type="date"
              value={v.inicio}
              onChange={(e) => { const c = [...vacaciones]; c[i] = { ...c[i], inicio: e.target.value }; setVacaciones(c); }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <input
              style={{ ...estiloInput(tema), width: '100%' }}
              type="date"
              value={v.fin}
              onChange={(e) => { const c = [...vacaciones]; c[i] = { ...c[i], fin: e.target.value }; setVacaciones(c); }}
            />
          </div>
          {vacaciones.length > 1 && (
            <button style={estiloBotonSecundario(tema)} onClick={() => setVacaciones(vacaciones.filter((_, idx) => idx !== i))}>✕</button>
          )}
        </div>
      ))}
      {vacaciones.length < 2 && (
        <button style={{ ...estiloBotonSecundario(tema), marginTop: '.5rem' }} onClick={() => setVacaciones([...vacaciones, { inicio: '', fin: '' }])}>
          + Añadir segunda quincena
        </button>
      )}

      <button
        onClick={manejarAplicar}
        disabled={aplicando || !turnoElegido}
        style={{ ...estiloBotonPrimario(aplicando), width: '100%', marginTop: '1rem' }}
      >
        {aplicando ? 'Aplicando…' : 'Aplicar horario'}
      </button>

      {mensaje && (
        <p style={{ marginTop: '.6rem', marginBottom: 0, fontSize: '12px', color: esError ? '#ff6b6b' : tema.TEXT2 }}>{mensaje}</p>
      )}
    </div>
  );
}
