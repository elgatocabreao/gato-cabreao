import React, { useState, useEffect } from 'react';
import { construirTema, font, estiloBotonSecundario } from '../constants/theme';
import { esFestivo } from '../constants/holidays';

const NOMBRES_DIA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function inicioDeSemana(date) {
  const copia = new Date(date);
  const offset = (copia.getDay() + 6) % 7;
  copia.setDate(copia.getDate() - offset);
  copia.setHours(0, 0, 0, 0);
  return copia;
}

// `onSemanaVisible(desde, hasta)` (opcional): avisa al padre de la semana que se está mostrando
// (fechas 'YYYY-MM-DD', lunes y domingo). Esta vista navega por su cuenta, sin tocar el año que
// tiene cargado el padre, así que el padre usa este aviso para pedir los turnos de esa semana
// cuando cae fuera del año cargado (p. ej. 2027 mientras el calendario tiene cargado 2026).
export default function CalendarioSemanal({ diasPorFecha, catalogoTurnos, temaOscuro, onSeleccionarDia, onSemanaVisible }) {
  const tema = construirTema(temaOscuro);
  const [inicioSemana, setInicioSemana] = useState(() => inicioDeSemana(new Date()));
  const hoy = new Date();

  const dias = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(inicioSemana);
    d.setDate(d.getDate() + i);
    return d;
  });

  useEffect(() => {
    if (!onSemanaVisible) return;
    const fin = new Date(inicioSemana);
    fin.setDate(fin.getDate() + 6);
    onSemanaVisible(toYMD(inicioSemana), toYMD(fin));
  }, [inicioSemana, onSemanaVisible]);

  function cambiarSemana(delta) {
    const copia = new Date(inicioSemana);
    copia.setDate(copia.getDate() + delta * 7);
    setInicioSemana(copia);
  }

  const GAP = '4px';

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <button style={estiloBotonSecundario(tema)} onClick={() => cambiarSemana(-1)}>← Semana anterior</button>
        <span style={{ fontWeight: 700, fontSize: '13px' }}>
          {dias[0].toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} – {dias[6].toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
        <button style={estiloBotonSecundario(tema)} onClick={() => cambiarSemana(1)}>Semana siguiente →</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: GAP, minWidth: 0 }}>
        {dias.map((dia, i) => {
          const fechaStr = toYMD(dia);
          const registro = diasPorFecha[fechaStr];
          const esHoy = toYMD(dia) === toYMD(hoy);
          const festivo = esFestivo(fechaStr);
          const turnoOficial = registro?.turnoOficialId ? catalogoTurnos[registro.turnoOficialId] : null;
          const turnoReal = registro?.turnoRealId && registro.turnoRealId !== registro.turnoOficialId ? catalogoTurnos[registro.turnoRealId] : null;
          const hayPermuta = !!turnoReal;

          const colorTextoDia = esHoy ? '#111827' : tema.TEXT;
          const colorTextoLabel = esHoy ? 'rgba(17,24,39,0.65)' : tema.TEXT2;

          return (
            <div key={fechaStr} onClick={() => onSeleccionarDia?.(fechaStr)} style={{
              background: esHoy ? '#ffffff' : tema.BG2,
              border: '2px solid ' + (esHoy ? tema.R : festivo ? tema.R + '44' : tema.BORDER),
              borderRadius: '10px',
              padding: '5px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: '4px',
              minWidth: 0,
              overflow: 'hidden',
            }}>
              {/* Día y fecha */}
              <div style={{ textAlign: 'center', marginBottom: '2px' }}>
                <div style={{ fontSize: '9px', color: colorTextoLabel, fontWeight: 600 }}>{NOMBRES_DIA[i].slice(0, 3)}</div>
                <div style={{
                  fontSize: '15px', fontWeight: 800, color: esHoy ? 'white' : colorTextoDia,
                  background: esHoy ? tema.R : 'transparent', borderRadius: '50%', width: '26px', height: '26px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '2px auto 0',
                }}>{dia.getDate()}</div>
              </div>

              {/* Turnos justo debajo del día */}
              {turnoOficial && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {/* Si hay cambio voluntario: turno original atenuado arriba */}
                  {hayPermuta && (
                    <div style={{
                      background: (turnoOficial.colorHex || '#3b82f6'),
                      opacity: 0.35,
                      color: '#fff',
                      borderRadius: '6px',
                      padding: '3px 2px',
                      fontSize: '11px',
                      fontWeight: 700,
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }} title={turnoOficial.nombre + ' (original)'}>
                      {turnoOficial.sigla}
                    </div>
                  )}

                  {/* Turno real (o oficial si no hay cambio voluntario) */}
                  <div style={{
                    background: (turnoReal?.colorHex || turnoOficial.colorHex || '#3b82f6'),
                    color: '#fff',
                    borderRadius: '6px',
                    padding: '4px 2px',
                    fontSize: '12px',
                    fontWeight: 800,
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }} title={turnoReal?.nombre || turnoOficial.nombre}>
                    {turnoReal?.sigla || turnoOficial.sigla}
                  </div>
                </div>
              )}

              {registro?.notas && <div style={{ fontSize: '10px', textAlign: 'center' }}>📝</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
