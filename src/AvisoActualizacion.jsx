// src/AvisoActualizacion.jsx
// Aviso discreto "Hay una versión nueva". Solo sale si la actualización llega cuando el usuario
// ya llevaba un rato usando la app; si llega nada más abrirla, se aplica sola sin avisos.
import { useEffect, useState } from 'react';

const ROJO = '#E30613';

export default function AvisoActualizacion({ onActualizar }) {
  const [visible, setVisible] = useState(() => !!window.__pwaPendiente);
  const [aplicando, setAplicando] = useState(false);

  useEffect(() => {
    const alAvisar = () => setVisible(true);
    window.addEventListener('pwa-actualizacion', alAvisar);
    return () => window.removeEventListener('pwa-actualizacion', alAvisar);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      style={{
        position: 'fixed', left: 12, right: 12, zIndex: 100000,
        top: 'calc(env(safe-area-inset-top, 0px) + 10px)',
        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
        background: '#1e1e1e', color: '#f2f2f2', borderRadius: 12,
        border: `1px solid ${ROJO}`, boxShadow: '0 6px 20px rgba(0,0,0,.45)',
        fontFamily: 'system-ui, sans-serif', fontSize: 14,
      }}
    >
      <span style={{ flex: 1 }}>Hay una versión nueva de la app.</span>
      <button
        type="button"
        onClick={() => setVisible(false)}
        style={{
          padding: '8px 10px', border: 'none', background: 'transparent',
          color: '#a0a0a0', fontSize: 13, cursor: 'pointer',
        }}
      >
        Más tarde
      </button>
      <button
        type="button"
        disabled={aplicando}
        onClick={() => { setAplicando(true); onActualizar(); }}
        style={{
          padding: '8px 14px', border: 'none', borderRadius: 8, background: ROJO,
          color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer', opacity: aplicando ? 0.6 : 1,
        }}
      >
        {aplicando ? 'Actualizando…' : 'Actualizar'}
      </button>
    </div>
  );
}
