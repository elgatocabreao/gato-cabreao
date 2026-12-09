import React, { useState } from 'react';
import { pdfArchivoAImagenes, imagenArchivoADataUrl } from '../utils/pdfToImages';
import { leerImagenCuadrante } from '../utils/ocrClient';
import { procesarMesesDetectados } from '../utils/dualGridParser';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';

/**
 * Sube una foto o PDF del cuadrante (soporta una hoja con los 12 meses en una sola imagen,
 * como las hojas anuales tipo "Grupo Ruiz / Salamanca de Transportes"), lo pasa por OCR
 * (Groq Vision) y muestra una vista previa editable antes de guardar nada en Supabase.
 *
 * @param {{
 *   catalogoTurnos: Record<string, {id,sigla,nombre,colorHex}>,
 *   año: number,
 *   temaOscuro: boolean,
 *   onGuardarLote: (dias: {fecha: string, turnoOficialId: string}[]) => Promise<void>,
 *   onCerrar: () => void,
 * }} props
 */
export default function SubirCuadrante({ catalogoTurnos, año: añoInicial, temaOscuro, onGuardarLote, onCerrar }) {
  const tema = construirTema(temaOscuro);
  const listaTurnos = Object.values(catalogoTurnos);
  const siglasValidas = listaTurnos.map((t) => t.sigla);

  const [año, setAño] = useState(añoInicial);
  const [procesando, setProcesando] = useState(false);
  const [progreso, setProgreso] = useState('');
  const [error, setError] = useState('');
  const [avisoMeses, setAvisoMeses] = useState([]); // nombres de mes que el modelo no reconoció
  const [filas, setFilas] = useState([]); // [{fecha, siglaDetectada, turnoOficialId}]
  const [guardando, setGuardando] = useState(false);

  function siglaATurnoId(sigla) {
    const encontrado = listaTurnos.find((t) => t.sigla === sigla);
    return encontrado ? encontrado.id : '';
  }

  async function procesarArchivo(e) {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    setError('');
    setAvisoMeses([]);
    setFilas([]);
    setProcesando(true);

    try {
      let imagenes;
      if (archivo.type === 'application/pdf') {
        setProgreso('Convirtiendo PDF a imágenes…');
        imagenes = await pdfArchivoAImagenes(archivo);
      } else {
        imagenes = [await imagenArchivoADataUrl(archivo)];
      }

      const filasAcumuladas = [];
      const mesesNoReconocidosTotal = [];

      for (let i = 0; i < imagenes.length; i++) {
        setProgreso(imagenes.length > 1 ? `Leyendo página ${i + 1} de ${imagenes.length}…` : 'Leyendo el cuadrante…');

        const mesesDetectados = await leerImagenCuadrante(imagenes[i], siglasValidas);
        const { filas: filasPagina, mesesNoReconocidos } = procesarMesesDetectados(mesesDetectados, año);

        for (const f of filasPagina) {
          filasAcumuladas.push({
            fecha: f.fecha,
            siglaDetectada: f.siglaDetectada,
            turnoOficialId: siglaATurnoId(f.siglaDetectada),
          });
        }
        mesesNoReconocidosTotal.push(...mesesNoReconocidos);
      }

      // Si el mismo día aparece dos veces (p. ej. dos fotos solapadas), nos quedamos con la última lectura.
      const porFecha = new Map();
      for (const f of filasAcumuladas) porFecha.set(f.fecha, f);
      const filasFinal = Array.from(porFecha.values()).sort((a, b) => a.fecha.localeCompare(b.fecha));

      setFilas(filasFinal);
      setAvisoMeses([...new Set(mesesNoReconocidosTotal)]);
      setProgreso('');
    } catch (err) {
      setError(err.message || 'Error procesando el archivo');
      setProgreso('');
    } finally {
      setProcesando(false);
    }
  }

  function cambiarTurnoFila(fecha, nuevoTurnoId) {
    setFilas((prev) => prev.map((f) => (f.fecha === fecha ? { ...f, turnoOficialId: nuevoTurnoId } : f)));
  }

  function quitarFila(fecha) {
    setFilas((prev) => prev.filter((f) => f.fecha !== fecha));
  }

  async function confirmarGuardado() {
    const validas = filas.filter((f) => f.turnoOficialId);
    if (validas.length === 0) return;
    setGuardando(true);
    try {
      await onGuardarLote(validas.map((f) => ({ fecha: f.fecha, turnoOficialId: f.turnoOficialId })));
      onCerrar();
    } catch (err) {
      setError(err.message || 'Error guardando el cuadrante');
    } finally {
      setGuardando(false);
    }
  }

  const sinReconocer = filas.filter((f) => !f.turnoOficialId).length;

  return (
    <div onClick={onCerrar} style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', padding: '1rem', fontFamily: font }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '520px', maxHeight: '85vh', overflowY: 'auto', background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '16px', padding: '1.5rem', boxShadow: tema.SHADOW }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3 style={{ color: tema.TEXT, fontWeight: 800, fontSize: '17px', margin: 0 }}>Importar cuadrante</h3>
          <button onClick={onCerrar} style={{ background: 'transparent', border: 'none', color: tema.TEXT2, fontSize: '16px', cursor: 'pointer' }}>✕</button>
        </div>

        {filas.length === 0 && (
          <>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>Año del cuadrante</label>
            <input
              type="number"
              value={año}
              onChange={(e) => setAño(Number(e.target.value))}
              style={{ ...estiloInput(tema), marginBottom: '14px' }}
            />
            <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '16px' }}>
              El modelo detecta el mes de cada bloque leyendo su nombre en la imagen; tú solo confirmas el año. Puedes subir una foto con los 12 meses en una sola hoja o un PDF de varias páginas.
            </p>

            <label
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px',
                border: `2px dashed ${tema.BORDER}`, borderRadius: '12px', padding: '28px 12px', cursor: 'pointer',
                color: tema.TEXT2, fontSize: '13px', textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px' }}>📷</span>
              {procesando ? (progreso || 'Procesando…') : 'Toca para subir una foto o PDF del cuadrante'}
              <input type="file" accept="image/*,application/pdf" onChange={procesarArchivo} disabled={procesando} style={{ display: 'none' }} />
            </label>
          </>
        )}

        {error && (
          <div style={{ marginTop: '12px', fontSize: '12px', color: '#ff6b6b', background: tema.BG3, borderRadius: '8px', padding: '8px 12px' }}>{error}</div>
        )}

        {avisoMeses.length > 0 && (
          <div style={{ marginTop: '12px', fontSize: '12px', color: '#f5a524', background: tema.BG3, borderRadius: '8px', padding: '8px 12px' }}>
            No reconocí el nombre de mes: {avisoMeses.join(', ')}. Esos bloques no se han incluido.
          </div>
        )}

        {filas.length > 0 && (
          <>
            <p style={{ fontSize: '12px', color: tema.TEXT2, marginTop: 0, marginBottom: '10px' }}>
              {filas.length} día(s) detectado(s){sinReconocer > 0 ? ` · ${sinReconocer} sin reconocer (revísalos abajo)` : ''}. Nada se ha guardado todavía.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
              {filas.map((f) => (
                <div key={f.fecha} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: tema.BG3, borderRadius: '10px', padding: '8px 10px' }}>
                  <span style={{ fontSize: '12px', color: tema.TEXT, width: '78px', flexShrink: 0 }}>{f.fecha}</span>
                  <select
                    value={f.turnoOficialId}
                    onChange={(e) => cambiarTurnoFila(f.fecha, e.target.value)}
                    style={{ flex: 1, padding: '6px 8px', background: tema.BG2, border: `1px solid ${!f.turnoOficialId ? '#f59e0b' : tema.BORDER}`, borderRadius: '8px', color: tema.TEXT, fontSize: '12px' }}
                  >
                    <option value="">— sin reconocer ({f.siglaDetectada}) —</option>
                    {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.sigla} · {t.nombre}</option>)}
                  </select>
                  <button onClick={() => quitarFila(f.fecha)} style={{ background: 'transparent', border: 'none', color: tema.TEXT2, fontSize: '14px', cursor: 'pointer', flexShrink: 0 }}>✕</button>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setFilas([]); setAvisoMeses([]); }} style={{ ...estiloBotonSecundario(tema), flex: 1 }}>Volver a subir</button>
              <button onClick={confirmarGuardado} disabled={guardando || filas.filter((f) => f.turnoOficialId).length === 0} style={{ ...estiloBotonPrimario(guardando || filas.filter((f) => f.turnoOficialId).length === 0), flex: 1 }}>
                {guardando ? 'Guardando…' : `Guardar ${filas.filter((f) => f.turnoOficialId).length} turno(s)`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
