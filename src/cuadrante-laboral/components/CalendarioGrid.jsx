import React, { useMemo, memo, useCallback } from 'react';
import { esFestivo, listarFestivosDelAnio } from '../constants/holidays';
import { calcularHorarioTurno } from '../utils/convenioHorarios';
import { construirTema, font } from '../constants/theme';

const DIAS_SEMANA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const COL_SEMANA = '20px';

function oscurecerColor(hex, porcentaje) {
  const r = Math.max(0, Math.round(parseInt(hex.slice(1, 3), 16) * (1 - porcentaje)));
  const g = Math.max(0, Math.round(parseInt(hex.slice(3, 5), 16) * (1 - porcentaje)));
  const b = Math.max(0, Math.round(parseInt(hex.slice(5, 7), 16) * (1 - porcentaje)));
  const rs = r.toString(16).padStart(2, '0');
  const gs = g.toString(16).padStart(2, '0');
  const bs = b.toString(16).padStart(2, '0');
  return '#' + rs + gs + bs;
}

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function getISOWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function generarDiasDelMes(year, month) {
  const primerDia = new Date(year, month, 1);
  const offsetInicio = (primerDia.getDay() + 6) % 7;
  const inicioGrid = new Date(year, month, 1 - offsetInicio);
  const dias = [];
  for (let i = 0; i < 42; i++) {
    const fecha = new Date(inicioGrid);
    fecha.setDate(inicioGrid.getDate() + i);
    dias.push(fecha);
  }
  const ultimaSemana = dias.slice(35, 42);
  const ultimaSemanaEsOtroMes = ultimaSemana.every((d) => d.getMonth() !== month);
  return ultimaSemanaEsOtroMes ? dias.slice(0, 35) : dias;
}

function agruparEnSemanas(dias) {
  const semanas = [];
  for (let i = 0; i < dias.length; i += 7) {
    const filaDias = dias.slice(i, i + 7);
    semanas.push({ weekNumber: getISOWeek(filaDias[0]), dias: filaDias });
  }
  return semanas;
}

function resolverHorario(turnoId, fechaStr, categoriaId) {
  if (!turnoId || ['D', 'V', 'B', 'CAP', 'PS', 'PM'].includes(turnoId)) return null;
  return calcularHorarioTurno(categoriaId, turnoId, fechaStr);
}

function extraerRelevo(notas) {
  if (!notas) return null;
  const match = /Relevo:\s*([^·\n]+)/i.exec(notas);
  if (!match) return null;
  const valor = match[1].trim();
  return valor || null;
}

// ---------- Subcomponentes de badges (memoizados) ----------
// `grande` se usa cuando el calendario ocupa toda la pantalla: letras más grandes y fáciles de leer.
const BadgeTurno = memo(({ plantilla, numero, grande }) => {
  const colorBase = plantilla.colorHex || '#64748b';
  const colorOscuro = oscurecerColor(colorBase, 0.42);
  return (
    <div style={{ width: '100%', borderRadius: grande ? '7px' : '4px', overflow: 'hidden', flexShrink: 0 }} title={plantilla.nombre}>
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: colorBase, color: '#fff',
          fontSize: grande ? '14px' : '11px', fontWeight: 800, lineHeight: 1,
          padding: grande ? '6px 2px' : '3px 2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}
      >
        {plantilla.sigla}
      </div>
      {numero && (
        <div
          style={{
            background: colorOscuro, color: '#fff',
            fontSize: grande ? '10px' : '9px', fontWeight: 700, fontFamily: 'monospace',
            textAlign: 'center', padding: '1px 0', whiteSpace: 'nowrap', overflow: 'hidden',
          }}
        >
          {numero}
        </div>
      )}
    </div>
  );
});
BadgeTurno.displayName = 'BadgeTurno';

const BadgeTurnoFantasma = memo(({ plantilla, grande }) => {
  const colorBase = plantilla.colorHex || '#64748b';
  return (
    <div style={{ width: '100%', borderRadius: grande ? '7px' : '4px', overflow: 'hidden', flexShrink: 0, opacity: 0.35 }} title={plantilla.nombre + ' (original)'}>
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: colorBase, color: '#fff',
          fontSize: grande ? '11px' : '10px', fontWeight: 700, lineHeight: 1,
          padding: grande ? '3px 2px' : '2px 2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}
      >
        {plantilla.sigla}
      </div>
    </div>
  );
});
BadgeTurnoFantasma.displayName = 'BadgeTurnoFantasma';

const BadgeHorasExtra = memo(({ plantilla, numero, grande }) => {
  const colorBase = plantilla.colorHex || '#dc2626';
  return (
    <div style={{ width: '100%', borderRadius: grande ? '7px' : '4px', overflow: 'hidden', flexShrink: 0, border: '1.5px solid #dc2626' }} title={plantilla.nombre + ' (horas extraordinarias)'}>
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: colorBase, color: '#fff',
          fontSize: grande ? '13px' : '11px', fontWeight: 800, lineHeight: 1,
          padding: grande ? '4px 2px' : '2px 2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          gap: '3px',
        }}
      >
        <span style={{ fontSize: '9px' }}>⚡</span>
        {plantilla.sigla}
      </div>
      {numero && (
        <div
          style={{
            background: '#7f1d1d', color: '#fff',
            fontSize: grande ? '10px' : '9px', fontWeight: 700, fontFamily: 'monospace',
            textAlign: 'center', padding: '1px 0', whiteSpace: 'nowrap', overflow: 'hidden',
          }}
        >
          {numero}
        </div>
      )}
    </div>
  );
});
BadgeHorasExtra.displayName = 'BadgeHorasExtra';

// ---------- Celda de día (memoizada) ----------
const DiaCelda = memo(({ fechaStr, fecha, esDelMes, esHoy, festivo, dia, catalogoTurnos, preferencias, temaOscuro, onDayClick, modoSeleccion, seleccionado, onToggleDia, ocupar }) => {
  const tema = construirTema(temaOscuro);
  const destacadoGrande = esHoy && preferencias.destacadoHoy !== 'pequeno';

  const plantillaOficial = dia ? catalogoTurnos[dia.turnoOficialId] : null;
  const plantillaReal = dia?.turnoRealId ? catalogoTurnos[dia.turnoRealId] : null;
  const plantillaExtra = (dia?.esHorasExtraordinarias && dia?.turnoExtraId)
    ? catalogoTurnos[dia.turnoExtraId]
    : null;
  const hayPermuta = plantillaReal && plantillaReal.id !== plantillaOficial?.id;
  const relevoNum = extraerRelevo(dia?.notas);

  let fondoCelda = 'transparent';
  if (esDelMes) {
    if (destacadoGrande) fondoCelda = '#ffffff';
    else if (festivo) fondoCelda = temaOscuro ? 'rgba(153,27,27,0.45)' : '#f3b4b4';
  }
  if (seleccionado) fondoCelda = temaOscuro ? 'rgba(227,6,19,0.28)' : 'rgba(227,6,19,0.14)';

  let colorNumero = tema.TEXT2;
  if (destacadoGrande) colorNumero = '#111827';
  else if (festivo) colorNumero = '#ff8a8a';

  const handleClick = useCallback(() => {
    if (modoSeleccion) {
      onToggleDia(fechaStr);
    } else {
      onDayClick(fechaStr);
    }
  }, [fechaStr, modoSeleccion, onToggleDia, onDayClick]);

  return (
    <button
      onClick={handleClick}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        height: ocupar ? '100%' : '90px',
        minHeight: 0,
        width: '100%',
        margin: 0,
        padding: ocupar ? '4px 3px' : '3px',
        textAlign: 'left',
        borderRadius: 0,
        border: seleccionado
          ? `2px solid ${tema.R}`
          : esHoy
          ? '2px solid ' + tema.R
          : '1px solid transparent',
        borderLeft: esHoy ? '2px solid ' + tema.R : '1px solid ' + (temaOscuro ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.06)'),
        background: fondoCelda,
        opacity: esDelMes ? 1 : 0.3,
        cursor: 'pointer',
        boxSizing: 'border-box',
        overflow: 'hidden',
        gap: '3px',
        font: 'inherit',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        flexShrink: 0,
      }}>
        <span
          style={{
            fontSize: ocupar ? '13px' : '11px',
            fontWeight: ocupar ? 600 : 400,
            color: colorNumero,
            lineHeight: 1,
            ...(esHoy && !destacadoGrande
              ? {
                  display: 'flex',
                  height: ocupar ? '22px' : '16px',
                  width: ocupar ? '22px' : '16px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  background: tema.R,
                  color: 'white',
                  fontSize: ocupar ? '12px' : '9px',
                  fontWeight: 700,
                }
              : {}),
          }}
        >
          {fecha.getDate()}
        </span>
        {modoSeleccion ? (
          <span style={{
            fontSize: '10px', width: '14px', height: '14px', borderRadius: '4px',
            border: `1px solid ${tema.R}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: seleccionado ? tema.R : 'transparent', color: 'white', lineHeight: 1,
          }}>
            {seleccionado ? '✓' : ''}
          </span>
        ) : (
          dia?.notas && !relevoNum && (
            <span style={{ fontSize: ocupar ? '10px' : '8px', lineHeight: 1 }} title="Tiene notas">📝</span>
          )
        )}
      </div>

      {plantillaOficial && (
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          minWidth: 0,
        }}>
          {plantillaExtra ? (
            <>
              <BadgeTurnoFantasma plantilla={plantillaOficial} grande={ocupar} />
              <BadgeHorasExtra plantilla={plantillaExtra} numero={relevoNum} grande={ocupar} />
            </>
          ) : hayPermuta ? (
            <>
              <BadgeTurnoFantasma plantilla={plantillaOficial} grande={ocupar} />
              <BadgeTurno plantilla={plantillaReal} numero={relevoNum} grande={ocupar} />
            </>
          ) : (
            <BadgeTurno plantilla={plantillaOficial} numero={relevoNum} grande={ocupar} />
          )}
        </div>
      )}
    </button>
  );
});
DiaCelda.displayName = 'DiaCelda';

// ---------- Componente principal ----------
// ocupar = true: el calendario se estira para llenar todo el alto de su contenedor
// (las semanas se reparten el espacio por igual y no hace falta hacer scroll).
function CalendarioGrid({
  year, month, diasPorFecha, catalogoTurnos, categoriaId, preferencias, temaOscuro, onDayClick,
  modoSeleccion = false, diasSeleccionados = null, onToggleDia, ocupar = false,
}) {
  const diasPlanos = useMemo(() => generarDiasDelMes(year, month), [year, month]);
  const semanas = useMemo(() => agruparEnSemanas(diasPlanos), [diasPlanos]);
  const hoy = new Date();
  const tema = construirTema(temaOscuro);

  const festivosDelMes = useMemo(
    () => listarFestivosDelAnio(year).filter((f) => f.fecha.startsWith(year + '-' + String(month + 1).padStart(2, '0'))),
    [year, month]
  );

  const LINEA = temaOscuro ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.06)';

  return (
    <div style={{
      width: '100%',
      minWidth: 0,
      height: ocupar ? '100%' : 'auto',
      display: ocupar ? 'flex' : 'block',
      flexDirection: 'column',
      background: tema.BG2,
      border: '1px solid ' + tema.BORDER,
      borderRadius: '16px',
      fontFamily: font,
      boxShadow: tema.SHADOW,
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Cabecera días de la semana */}
      <div style={{ display: 'flex', borderBottom: '1px solid ' + LINEA, flexShrink: 0 }}>
        <div style={{ width: COL_SEMANA, flexShrink: 0 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', flex: 1, minWidth: 0 }}>
          {DIAS_SEMANA.map((d) => (
            <div key={d} style={{
              textAlign: 'center',
              fontSize: ocupar ? '11px' : '10px',
              fontWeight: 700,
              color: tema.TEXT2,
              padding: ocupar ? '7px 0' : '5px 0',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}>
              {d}
            </div>
          ))}
        </div>
      </div>

      {/* Filas de semanas */}
      <div style={ocupar ? { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } : undefined}>
        {semanas.map((semana, si) => (
          <div
            key={semana.weekNumber + '-' + semana.dias[0].getTime()}
            style={{
              display: 'flex',
              borderTop: si !== 0 ? '1px solid ' + LINEA : 'none',
              ...(ocupar ? { flex: 1, minHeight: 0 } : {}),
            }}
          >
            <div style={{ width: COL_SEMANA, flexShrink: 0, paddingTop: '4px', textAlign: 'center' }}>
              <span style={{ fontSize: '10px', color: tema.TEXT2, opacity: 0.55 }}>{semana.weekNumber}</span>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              ...(ocupar ? { gridTemplateRows: 'minmax(0, 1fr)' } : {}),
              flex: 1,
              minWidth: 0,
              minHeight: 0,
            }}>
              {semana.dias.map((fecha) => {
                const fechaStr = toYMD(fecha);
                const dia = diasPorFecha[fechaStr];
                const esDelMes = fecha.getMonth() === month;
                const esHoy = isSameDay(fecha, hoy);
                const festivo = esFestivo(fechaStr);

                return (
                  <DiaCelda
                    key={fechaStr}
                    fechaStr={fechaStr}
                    fecha={fecha}
                    esDelMes={esDelMes}
                    esHoy={esHoy}
                    festivo={festivo}
                    dia={dia}
                    catalogoTurnos={catalogoTurnos}
                    preferencias={preferencias}
                    temaOscuro={temaOscuro}
                    onDayClick={onDayClick}
                    modoSeleccion={modoSeleccion}
                    seleccionado={modoSeleccion ? (diasSeleccionados?.has(fechaStr) ?? false) : false}
                    onToggleDia={onToggleDia}
                    ocupar={ocupar}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* En modo pantalla completa los festivos ya se ven en rojo en cada día, así que no se repite la lista */}
      {!ocupar && festivosDelMes.length > 0 && (
        <div style={{ padding: '8px 10px 10px', fontSize: '11px', color: tema.TEXT2, borderTop: '1px solid ' + LINEA }}>
          <strong style={{ color: tema.TEXT }}>Festivos del mes:</strong>{' '}
          {festivosDelMes.map((f) => f.fecha.split('-')[2] + ' (' + f.nombre + ')').join(' · ')}
        </div>
      )}
    </div>
  );
}

export default memo(CalendarioGrid);
