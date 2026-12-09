import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';

const TIPO_INFO = {
  info: { color: '#3b82f6', icono: 'ℹ️' },
  importante: { color: '#f59e0b', icono: '⚠️' },
  urgente: { color: '#E30613', icono: '🚨' }
};

const DURACION_MS = 6000;

export default function NovedadesPopup({ perfil, temaOscuro }) {
  const [aviso, setAviso] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (perfil?.id) cargarUltimo();
    return () => clearTimeout(timerRef.current);
  }, [perfil?.id]);

  const cargarUltimo = async () => {
    try {
      const ahora = new Date().toISOString();
      const { data: avisos, error: errAvisos } = await supabase
        .from('avisos')
        .select('id,titulo,texto,tipo,fecha_publicacion,fecha_fin')
        .eq('mostrar_popup', true)
        .lte('fecha_publicacion', ahora)
        .or(`fecha_fin.is.null,fecha_fin.gte.${ahora}`)
        .order('fecha_publicacion', { ascending: false })
        .limit(1);

      if (errAvisos || !avisos?.length) return;
      const ultimo = avisos[0];

      const { data: visto, error: errVisto } = await supabase
        .from('avisos_vistos')
        .select('visto_at')
        .eq('user_id', perfil.id)
        .eq('aviso_id', ultimo.id)
        .maybeSingle();

      if (errVisto) return;

      const hoy = new Date().toDateString();
      const vistoHoy = visto && new Date(visto.visto_at).toDateString() === hoy;
      if (vistoHoy) return;

      setAviso(ultimo);

      await supabase.from('avisos_vistos').upsert(
        { user_id: perfil.id, aviso_id: ultimo.id, visto_at: new Date().toISOString() },
        { onConflict: 'user_id,aviso_id' }
      );
    } catch (err) {
      console.error('Error cargando novedad:', err);
    }
  };

  const cerrar = () => {
    clearTimeout(timerRef.current);
    setAviso(null);
  };

  useEffect(() => {
    if (!aviso) return;
    timerRef.current = setTimeout(() => setAviso(null), DURACION_MS);
    return () => clearTimeout(timerRef.current);
  }, [aviso]);

  if (!aviso) return null;

  const tipo = TIPO_INFO[aviso.tipo] || TIPO_INFO.info;
  const BG = temaOscuro ? '#141414' : '#ffffff';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';
  const TEXT2 = temaOscuro ? '#999' : '#555';

  return (
    <>
      <style>{`
        @keyframes novedadEntrada {
          from { transform: translateY(-24px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes novedadBarra {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
      <div
        style={{
          position: 'fixed',
          top: 'calc(env(safe-area-inset-top, 0px) + 90px)',
          left: '14px',
          right: '14px',
          maxWidth: '460px',
          margin: '0 auto',
          zIndex: 9999,
          background: BG,
          border: '1px solid ' + tipo.color + '55',
          borderLeft: '4px solid ' + tipo.color,
          borderRadius: '14px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          padding: '14px 16px',
          animation: 'novedadEntrada 0.35s ease',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <div style={{ fontSize: '20px', lineHeight: 1 }}>{tipo.icono}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: '14px', color: TEXT, marginBottom: '4px' }}>
              {aviso.titulo}
            </div>
            <div style={{ fontSize: '13px', color: TEXT2, lineHeight: 1.5 }}>
              {aviso.texto}
            </div>
          </div>
          <button
            onClick={cerrar}
            aria-label="Cerrar"
            style={{ background: 'transparent', border: 'none', color: TEXT2, fontSize: '16px', cursor: 'pointer', padding: '0 0 0 8px', lineHeight: 1, flexShrink: 0 }}
          >
            ✕
          </button>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, height: '3px', background: tipo.color, animation: `novedadBarra ${DURACION_MS}ms linear` }} />
      </div>
    </>
  );
}