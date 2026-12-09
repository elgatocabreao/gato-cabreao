// src/libro-horarios/components/AvisarError.jsx
//
// Botón «Avisar de un error» + hoja inferior con el formulario.
// - Estilos inline, recibe la paleta `c` del componente padre (LibroHorarios).
// - Envía a Supabase con utils/avisosError.js; sin cobertura guarda el aviso y lo manda al volver la conexión.
// - `contexto` = dónde estaba mirando el compañero (línea, día, orden, vista…); se adjunta solo.

import { useState, useEffect, useRef } from 'react';
import { enviarAviso } from '../utils/avisosError';

const R = '#E30613';
const FUENTE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const TIPOS = [
  { id: 'hora', texto: 'Una hora está mal' },
  { id: 'parada', texto: 'Una parada está mal' },
  { id: 'falta', texto: 'Falta algo' },
  { id: 'otro', texto: 'Otro' },
];

export default function AvisarError({ c, contexto, onEnviado, alEnviar = enviarAviso }) {
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState(null);
  const [dato, setDato] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState('editando'); // editando | enviando | enviado | pendiente | error
  const [error, setError] = useState('');
  const titulo = useRef(null);

  const terminado = estado === 'enviado' || estado === 'pendiente';
  const valido = !!tipo && mensaje.trim().length >= 5;

  const cerrar = () => {
    if (estado === 'enviando') return;
    setAbierto(false);
    if (terminado) {
      // aviso ya enviado o guardado: el formulario vuelve a estar limpio la próxima vez
      setTipo(null);
      setDato('');
      setMensaje('');
    }
    setEstado('editando');
    setError('');
  };

  useEffect(() => {
    if (!abierto) return undefined;
    titulo.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') cerrar();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto, estado]);

  const enviar = async () => {
    if (!valido || estado === 'enviando') return;
    setEstado('enviando');
    setError('');
    const donde = { ...contexto };
    delete donde.descripcion;
    try {
      const r = await alEnviar({ ...donde, tipo, dato: dato.trim() || null, mensaje: mensaje.trim() });
      setEstado(r.estado);
      onEnviado?.(r.estado);
    } catch (e) {
      setEstado('error');
      setError(e?.message || 'No se ha podido enviar el aviso.');
    }
  };

  const campo = {
    width: '100%',
    boxSizing: 'border-box',
    borderRadius: 10,
    border: `1.5px solid ${c.BORDER}`,
    background: c.BG,
    color: c.TEXT,
    padding: '10px 12px',
    fontSize: 16,
    fontFamily: FUENTE,
  };
  const etiqueta = { fontSize: 13, fontWeight: 700, color: c.MUTED, margin: '14px 0 6px', display: 'block' };

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        style={{
          minHeight: 44,
          padding: '0 12px',
          borderRadius: 10,
          border: `1.5px solid ${c.BORDER}`,
          background: c.CARD,
          color: c.TEXT,
          fontSize: 14,
          fontWeight: 700,
          fontFamily: FUENTE,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span aria-hidden="true" style={{ color: '#F59E0B', fontSize: 15 }}>⚠️</span>
        <span>Avisar de un error</span>
      </button>

      {abierto && (
        <div
          onClick={cerrar}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="avisar-error-titulo"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 560,
              maxHeight: '92vh',
              overflowY: 'auto',
              boxSizing: 'border-box',
              background: c.CARD,
              color: c.TEXT,
              fontFamily: FUENTE,
              borderRadius: '18px 18px 0 0',
              padding: '18px 16px calc(env(safe-area-inset-bottom, 0px) + 18px)',
              boxShadow: '0 -10px 30px rgba(0,0,0,0.35)',
            }}
          >
            <h3 id="avisar-error-titulo" ref={titulo} tabIndex={-1} style={{ margin: 0, fontSize: 20, fontWeight: 800, outline: 'none' }}>
              Avisar de un error
            </h3>
            {contexto?.descripcion && (
              <p style={{ margin: '4px 0 0', fontSize: 14, color: c.MUTED }}>Estás viendo: {contexto.descripcion}</p>
            )}

            {terminado ? (
              <div style={{ marginTop: 18 }}>
                <div
                  role="status"
                  style={{
                    borderRadius: 12,
                    padding: '14px 14px',
                    border: `1.5px solid ${estado === 'enviado' ? c.VERDE : c.AVISO}`,
                    color: c.TEXT,
                    fontSize: 16,
                    lineHeight: 1.4,
                  }}
                >
                  {estado === 'enviado'
                    ? '✓ Gracias, aviso enviado. La Sección Sindical lo revisará.'
                    : 'Guardado en tu móvil. Se enviará solo cuando tengas cobertura.'}
                </div>
                <button
                  type="button"
                  onClick={cerrar}
                  style={{ width: '100%', minHeight: 48, marginTop: 14, borderRadius: 12, border: `2px solid ${R}`, background: R, color: '#fff', fontSize: 16, fontWeight: 800, fontFamily: FUENTE, cursor: 'pointer' }}
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <>
                <span style={etiqueta}>¿Qué falla?</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Tipo de error">
                  {TIPOS.map((t) => {
                    const activo = tipo === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={activo}
                        onClick={() => setTipo(t.id)}
                        style={{
                          minHeight: 44,
                          padding: '0 14px',
                          borderRadius: 22,
                          border: `1.5px solid ${activo ? R : c.BORDER}`,
                          background: activo ? R : c.BG,
                          color: activo ? '#fff' : c.TEXT,
                          fontSize: 15,
                          fontWeight: 700,
                          fontFamily: FUENTE,
                          cursor: 'pointer',
                        }}
                      >
                        {t.texto}
                      </button>
                    );
                  })}
                </div>

                <label style={etiqueta} htmlFor="avisar-error-dato">
                  Hora o parada afectada (opcional)
                </label>
                <input
                  id="avisar-error-dato"
                  value={dato}
                  onChange={(e) => setDato(e.target.value)}
                  maxLength={120}
                  placeholder="Ej.: 15:40 en Gran Vía"
                  style={campo}
                />

                <label style={etiqueta} htmlFor="avisar-error-mensaje">
                  Cuéntanos qué has visto
                </label>
                <textarea
                  id="avisar-error-mensaje"
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  maxLength={1000}
                  rows={4}
                  placeholder="Qué pone en la app y qué debería poner"
                  style={{ ...campo, resize: 'vertical' }}
                />

                {estado === 'error' && (
                  <div role="alert" style={{ marginTop: 10, fontSize: 14, color: c.ROJO ?? '#c80010', fontWeight: 700, lineHeight: 1.35 }}>
                    {error} Tu texto sigue aquí: puedes volver a intentarlo.
                  </div>
                )}

                <p style={{ margin: '12px 0 0', fontSize: 12, color: c.MUTED, lineHeight: 1.4 }}>
                  Sin cobertura se guarda en tu móvil y se envía al volver la conexión. No pongas datos personales.
                </p>

                <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                  <button
                    type="button"
                    onClick={cerrar}
                    disabled={estado === 'enviando'}
                    style={{ flex: '0 0 auto', minHeight: 48, padding: '0 18px', borderRadius: 12, border: `1.5px solid ${c.BORDER}`, background: 'transparent', color: c.TEXT, fontSize: 16, fontWeight: 700, fontFamily: FUENTE, cursor: 'pointer' }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={enviar}
                    disabled={!valido || estado === 'enviando'}
                    style={{
                      flex: 1,
                      minHeight: 48,
                      borderRadius: 12,
                      border: `2px solid ${R}`,
                      background: R,
                      color: '#fff',
                      fontSize: 16,
                      fontWeight: 800,
                      fontFamily: FUENTE,
                      cursor: valido && estado !== 'enviando' ? 'pointer' : 'not-allowed',
                      opacity: valido && estado !== 'enviando' ? 1 : 0.5,
                    }}
                  >
                    {estado === 'enviando' ? 'Enviando…' : 'Enviar aviso'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
