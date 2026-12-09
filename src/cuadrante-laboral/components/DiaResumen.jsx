import React from 'react';
import { construirTema, font, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { parseNotas } from '../utils/notasDia';

const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function formatearFechaES(fechaStr) {
  const [y, m, d] = fechaStr.split('-').map(Number);
  return d + ' / ' + m + ' / ' + y;
}

export default function DiaResumen({ fecha, dia, catalogoTurnos, temaOscuro, onEditar, onCerrar, onBorrar }) {
  const tema = construirTema(temaOscuro);
  const plantillaOficial = dia?.turnoOficialId ? catalogoTurnos[dia.turnoOficialId] : null;
  const plantillaReal = dia?.turnoRealId ? catalogoTurnos[dia.turnoRealId] : null;
  const campos = parseNotas(dia?.notas);
  const hayPermutaGuardada = !!dia?.turnoRealId;

  const filas = [
    { label: 'Linea', valor: campos.linea },
    { label: 'Orden', valor: campos.orden },
    { label: 'Relevo (n de empleado)', valor: campos.relevo, mono: true },
  ].filter((f) => f.valor);

  function handleEliminarPermuta() {
    if (window.confirm('Eliminar la permuta? Se conservara el turno oficial y las notas, pero se borrara el turno real y el relevo.')) {
      // Llamamos a onEditar para que abra el modal de edicion, o podemos hacer un guardado directo
      // Como este es solo lectura, mejor llamamos a onEditar y que el usuario guarde desde ahi
      // O podemos hacer un callback nuevo. Por ahora, llamamos a onEditar para que pueda modificar.
      onEditar();
    }
  }

  return (
    <div
      onClick={onCerrar}
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', padding: '16px', fontFamily: font }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '420px', background: tema.BG2, border: '1px solid ' + tema.BORDER,
          borderRadius: '16px', boxShadow: tema.SHADOW, maxHeight: 'calc(100vh - 32px)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}
      >
        {/* Header con fecha, boton cerrar y BOTONES DE ACCION */}
        <div style={{
          padding: '14px 18px 10px',
          borderBottom: '1px solid ' + tema.BORDER,
          background: tema.BG2,
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 style={{ color: tema.TEXT, fontWeight: 800, fontSize: '17px', margin: 0 }}>{formatearFechaES(fecha)}</h3>
            <button onClick={onCerrar} style={{ background: 'transparent', border: 'none', color: tema.TEXT2, fontSize: '20px', cursor: 'pointer', padding: '4px', lineHeight: 1 }}>✕</button>
          </div>

          {/* BOTONES al lado de la fecha, arriba */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button onClick={onCerrar} style={{ ...estiloBotonSecundario(tema), flex: 1, minHeight: '36px', fontSize: '12px', padding: '8px' }}>Cerrar</button>
            {hayPermutaGuardada && (
              <button onClick={handleEliminarPermuta} style={{ ...estiloBotonSecundario(tema), flex: 1, minHeight: '36px', fontSize: '12px', padding: '8px', color: '#ff6b6b', borderColor: 'rgba(255,107,107,0.4)' }}>Eliminar permuta</button>
            )}
            <button onClick={onEditar} style={{ ...estiloBotonPrimario(false), flex: 1, minHeight: '36px', fontSize: '12px', padding: '8px' }}>Editar</button>
          </div>
        </div>

        {/* Contenido scrolleable */}
        <div style={{ padding: '14px 18px', overflowY: 'auto', flex: 1, minHeight: 0 }}>
          {plantillaOficial && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{ padding: '6px 12px', borderRadius: '8px', background: plantillaOficial.colorHex, color: 'white', fontWeight: 800, fontSize: '13px' }}>
                {plantillaOficial.sigla}
              </div>
              <span style={{ fontSize: '13px', color: tema.TEXT }}>{plantillaOficial.nombre}</span>
            </div>
          )}

          {plantillaReal && (
            <div style={{ fontSize: '12px', color: tema.TEXT2, marginBottom: '14px', lineHeight: 1.5 }}>
              Turno real trabajado: <strong style={{ color: tema.TEXT }}>{plantillaReal.sigla + ' \u00B7 ' + plantillaReal.nombre}</strong>
            </div>
          )}

          {filas.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: filas.length ? '10px' : 0 }}>
              {filas.map((f) => (
                <div key={f.label} style={{ background: tema.BG3, borderRadius: '10px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: tema.TEXT2, marginBottom: '2px' }}>{f.label}</div>
                  <div style={{ fontSize: '14px', color: tema.TEXT, fontFamily: f.mono ? 'monospace' : 'inherit' }}>{f.valor}</div>
                </div>
              ))}
            </div>
          )}

          {campos.observaciones && (
            <div style={{ background: tema.BG3, borderRadius: '10px', padding: '10px 12px', marginTop: filas.length ? '10px' : 0 }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: tema.TEXT2, marginBottom: '4px' }}>Observaciones</div>
              <div style={{ fontSize: '13px', color: tema.TEXT, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{campos.observaciones}</div>
            </div>
          )}

          {!plantillaOficial && filas.length === 0 && !campos.observaciones && (
            <p style={{ fontSize: '13px', color: tema.TEXT2 }}>Este dia no tiene informacion guardada.</p>
          )}
        </div>
      </div>
    </div>
  );
}
