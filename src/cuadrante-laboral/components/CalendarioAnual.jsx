import React, { memo, useMemo, useCallback } from 'react';
import { esFestivo } from '../constants/holidays';
import { construirTema, font } from '../constants/theme';

const NOMBRES_MES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const DIAS_SEMANA = ['L','M','X','J','V','S','D'];

function toYMD(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// Celda compacta de un día: número pequeño arriba + barra de color con sigla si hay turno.
// Solo pinta el turno OFICIAL (igual criterio que el PDF de rango); no distingue permutas
// ni horas extra aquí, para mantener la vista anual legible a este tamaño.
const DiaMiniCelda = memo(({ fechaStr, dia, esHoy, festivo, plantilla, temaOscuro, onDayClick }) => {
  const tema = construirTema(temaOscuro);
  const handleClick = useCallback(() => onDayClick(fechaStr), [fechaStr, onDayClick]);

  return (
    <button
      onClick={handleClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
        gap: '1px', padding: '1px 0', minHeight: '26px', width: '100%',
        border: esHoy ? `1px solid ${tema.R}` : '1px solid transparent',
        borderRadius: '3px', background: 'transparent', cursor: 'pointer', font: 'inherit',
      }}
      title={dia ? (plantilla?.nombre ?? '') : ''}
    >
      <span style={{
        fontSize: '8px', lineHeight: 1,
        color: festivo ? '#ff8a8a' : tema.TEXT2,
        fontWeight: esHoy ? 800 : 400,
      }}>
        {fechaStr.split('-')[2]}
      </span>
      {plantilla ? (
        <span style={{
          display: 'block', width: '90%', borderRadius: '2px', background: plantilla.colorHex || '#64748b',
          color: '#fff', fontSize: '7px', fontWeight: 800, lineHeight: '11px', overflow: 'hidden',
          whiteSpace: 'nowrap', textOverflow: 'ellipsis',
        }}>
          {plantilla.sigla}
        </span>
      ) : (
        <span style={{ display: 'block', width: '90%', height: '11px' }} />
      )}
    </button>
  );
});
DiaMiniCelda.displayName = 'DiaMiniCelda';

const MesMini = memo(({ year, month, diasPorFecha, catalogoTurnos, temaOscuro, onDayClick }) => {
  const tema = construirTema(temaOscuro);
  const hoy = new Date();

  const dias = useMemo(() => {
    const primerDia = new Date(year, month, 1);
    const offset = (primerDia.getDay() + 6) % 7; // Lu=0..Do=6
    const diasEnMes = new Date(year, month + 1, 0).getDate();
    const celdas = new Array(offset).fill(null);
    for (let d = 1; d <= diasEnMes; d++) celdas.push(d);
    return celdas;
  }, [year, month]);

  return (
    <div style={{
      background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '10px',
      padding: '8px', boxShadow: tema.SHADOW,
    }}>
      <div style={{ fontSize: '11px', fontWeight: 700, marginBottom: '5px', color: tema.TEXT }}>
        {NOMBRES_MES[month]}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', marginBottom: '2px' }}>
        {DIAS_SEMANA.map((d) => (
          <span key={d} style={{ fontSize: '7px', textAlign: 'center', color: tema.TEXT2, opacity: 0.6 }}>{d}</span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px' }}>
        {dias.map((d, i) => {
          if (d === null) return <div key={'blank-' + i} />;
          const fechaStr = toYMD(year, month, d);
          const dia = diasPorFecha[fechaStr];
          const plantilla = dia?.turnoOficialId ? catalogoTurnos[dia.turnoOficialId] : null;
          const fecha = new Date(year, month, d);
          return (
            <DiaMiniCelda
              key={fechaStr}
              fechaStr={fechaStr}
              dia={dia}
              esHoy={isSameDay(fecha, hoy)}
              festivo={esFestivo(fechaStr)}
              plantilla={plantilla}
              temaOscuro={temaOscuro}
              onDayClick={onDayClick}
            />
          );
        })}
      </div>
    </div>
  );
});
MesMini.displayName = 'MesMini';

function CalendarioAnual({ year, diasPorFecha, catalogoTurnos, temaOscuro, onDayClick }) {
  const tema = construirTema(temaOscuro);

  return (
    <div style={{ fontFamily: font }}>
      <h3 style={{ margin: '0 0 .75rem', fontSize: '15px', fontWeight: 700, color: tema.TEXT }}>{year} — Vista de año</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '10px' }}>
        {NOMBRES_MES.map((_, month) => (
          <MesMini
            key={month}
            year={year}
            month={month}
            diasPorFecha={diasPorFecha}
            catalogoTurnos={catalogoTurnos}
            temaOscuro={temaOscuro}
            onDayClick={onDayClick}
          />
        ))}
      </div>
    </div>
  );
}

export default memo(CalendarioAnual);