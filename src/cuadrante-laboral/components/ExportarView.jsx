import React, { useState, useEffect } from 'react';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { exportarMesPDF, exportarRangoPDF } from '../utils/exportPdf';
import { exportarCalendarioICS } from '../utils/exportIcs';

/**
 * @param {{
 *   perfil: { id: string, nombre?: string }, temaOscuro: boolean,
 *   diasPorFecha: Record<string, any>, catalogoTurnos: Record<string, any>, categoriaId: string,
 *   fechaInicioDefault?: string, fechaFinDefault?: string, sinContenedor?: boolean,
 * }} props
 */
export default function ExportarView({
  perfil,
  temaOscuro,
  diasPorFecha,
  catalogoTurnos,
  categoriaId,
  fechaInicioDefault = '',
  fechaFinDefault = '',
  sinContenedor = false,
}) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);

  const hoy = new Date();
  const [modo, setModo] = useState('mes');
  const [mesSeleccionado, setMesSeleccionado] = useState(`${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`);
  const [rangoInicio, setRangoInicio] = useState(fechaInicioDefault || `${hoy.getFullYear()}-01-01`);
  const [rangoFin, setRangoFin] = useState(fechaFinDefault || `${hoy.getFullYear()}-12-31`);
  const [nombreExport, setNombreExport] = useState(perfil?.nombre || '');
  const [numeroExport, setNumeroExport] = useState('');

  // Sincronizar fechas si cambian desde fuera
  useEffect(() => {
    if (fechaInicioDefault) setRangoInicio(fechaInicioDefault);
    if (fechaFinDefault) setRangoFin(fechaFinDefault);
  }, [fechaInicioDefault, fechaFinDefault]);

  function manejarExportarPDF() {
    const label = (nombreExport ? nombreExport + (numeroExport ? ' · Nº ' + numeroExport : '') : '');
    if (modo === 'mes') {
      const [y, m] = mesSeleccionado.split('-').map(Number);
      exportarMesPDF(y, m - 1, diasPorFecha, catalogoTurnos, label, categoriaId);
    } else {
      if (!rangoInicio || !rangoFin) return;
      exportarRangoPDF(rangoInicio, rangoFin, diasPorFecha, catalogoTurnos, label, categoriaId);
    }
  }

  function manejarExportarICS() {
    let filtrado = diasPorFecha;
    if (modo === 'mes') {
      filtrado = {};
      Object.entries(diasPorFecha).forEach(([f, v]) => { if (f.startsWith(mesSeleccionado)) filtrado[f] = v; });
    } else if (rangoInicio && rangoFin) {
      filtrado = {};
      Object.entries(diasPorFecha).forEach(([f, v]) => { if (f >= rangoInicio && f <= rangoFin) filtrado[f] = v; });
    }
    exportarCalendarioICS(filtrado, catalogoTurnos, categoriaId);
  }

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <div style={sinContenedor ? { display: 'flex', flexDirection: 'column' } : { background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem' }}>
        <h3 style={{ margin: '0 0 .85rem', fontSize: '15px', fontWeight: 800, color: tema.TEXT, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>📤</span> Exportación de cuadrante e informe de horas
        </h3>

        {/* Selector de modo: Mes o Rango de fechas */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
          <button
            style={modo === 'mes' ? estiloBotonPrimario(false) : estiloBotonSecundario(tema)}
            onClick={() => setModo('mes')}
          >
            Mes
          </button>
          <button
            style={modo === 'rango' ? estiloBotonPrimario(false) : estiloBotonSecundario(tema)}
            onClick={() => setModo('rango')}
          >
            Rango de fechas
          </button>
        </div>

        {modo === 'mes' ? (
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>Mes a exportar</label>
            <input style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} type="month" value={mesSeleccionado} onChange={(e) => setMesSeleccionado(e.target.value)} />
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 130px', minWidth: 0 }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>Desde</label>
              <input style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} type="date" value={rangoInicio} onChange={(e) => setRangoInicio(e.target.value)} />
            </div>
            <div style={{ flex: '1 1 130px', minWidth: 0 }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>Hasta</label>
              <input style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} type="date" value={rangoFin} onChange={(e) => setRangoFin(e.target.value)} />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 130px', minWidth: 0 }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>Nombre (opcional en cabecera)</label>
            <input style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} placeholder="Tu nombre" value={nombreExport} onChange={(e) => setNombreExport(e.target.value)} />
          </div>
          <div style={{ flex: '1 1 100px', minWidth: 0 }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>Nº Agente (opcional)</label>
            <input style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} placeholder="Nº agente" value={numeroExport} onChange={(e) => setNumeroExport(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            style={{ ...estiloBotonPrimario(false), flex: '1 1 140px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
            onClick={manejarExportarPDF}
          >
            <span>📄</span> Descargar PDF
          </button>
          <button
            style={{ ...estiloBotonSecundario(tema), flex: '1 1 140px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: tema.BG3 }}
            onClick={manejarExportarICS}
          >
            <span>📅</span> Descargar ICS
          </button>
        </div>
      </div>
    </div>
  );
}
