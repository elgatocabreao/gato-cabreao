import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';
import AccionSindical from './AccionSindical';

export default function Tablon({ perfil, temaOscuro }) {
  const R = '#E30613';
  const BG3 = temaOscuro ? '#1e1e1e' : '#f0f0f0';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';
  const TEXT2 = temaOscuro ? '#777' : '#555';

  const [subTab, setSubTab] = useState('avisos');

  const btnSubTab = (id, label) => {
    const active = subTab === id;
    return (
      <button
        onClick={() => setSubTab(id)}
        style={{
          flex: 1,
          padding: '10px 8px',
          border: 'none',
          borderRadius: '9px',
          background: active ? R : 'transparent',
          color: active ? '#fff' : TEXT2,
          fontSize: '13px',
          fontWeight: 700,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          whiteSpace: 'nowrap'
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '1.25rem', paddingBottom: '130px', animation: 'fadein 0.3s ease' }}>
      {/* Título */}
      <div style={{ fontWeight: 900, fontSize: '20px', color: TEXT, marginBottom: '14px' }}>
        Tablón <span style={{ color: R }}>de Anuncios</span>
      </div>

      {/* Sub-pestañas */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '18px', background: BG3, padding: '4px', borderRadius: '12px' }}>
        {btnSubTab('avisos', '📢 Avisos')}
        {btnSubTab('accion', '✊ Acción Sindical')}
      </div>

      {subTab === 'avisos' && <AvisosTab perfil={perfil} temaOscuro={temaOscuro} />}
      {subTab === 'accion' && <AccionSindical perfil={perfil} temaOscuro={temaOscuro} />}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/* Utilidades de tipo (info / importante / urgente)                 */
/* ─────────────────────────────────────────────────────────────── */

const TIPO_INFO = {
  info: { color: '#3b82f6', label: 'Info', icono: 'ℹ️' },
  importante: { color: '#f59e0b', label: 'Importante', icono: '⚠️' },
  urgente: { color: '#E30613', label: 'Urgente', icono: '🚨' }
};

function datetimeLocalAhora() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function isoDesdeDatetimeLocal(valor) {
  return new Date(valor).toISOString();
}

function datetimeLocalDesdeIso(iso) {
  if (!iso) return datetimeLocalAhora();
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

/* ─────────────────────────────────────────────────────────────── */
/* PESTAÑA AVISOS                                                   */
/* ─────────────────────────────────────────────────────────────── */

function AvisosTab({ perfil, temaOscuro }) {
  const R = '#E30613';
  const BG2 = temaOscuro ? '#141414' : '#ffffff';
  const BG3 = temaOscuro ? '#1e1e1e' : '#f0f0f0';
  const BORDER = temaOscuro ? '#2a2a2a' : '#e0e0e0';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';
  const TEXT2 = temaOscuro ? '#777' : '#555';

  const vacio = {
    titulo: '',
    texto: '',
    tipo: 'info',
    mostrar_popup: true,
    fecha_publicacion: datetimeLocalAhora(),
    fecha_fin: ''
  };

  const [avisos, setAvisos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [nuevo, setNuevo] = useState(vacio);
  const [archivo, setArchivo] = useState(null);
  const [subiendo, setSubiendo] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const fileRef = useRef();

  useEffect(() => {
    if (perfil) cargar();
  }, [perfil]);

  const cargar = async () => {
    setCargando(true);
    setError(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        console.warn("No hay sesión activa. No se cargaron los avisos.");
        setAvisos([]);
        setCargando(false);
        return;
      }

      const { data, error } = await supabase.from('avisos').select('*').order('fecha_publicacion', { ascending: false });
      if (error) throw error;
      setAvisos(data || []);
    } catch (err) {
      console.error('Error cargando avisos:', err);
      setError('No se pudieron cargar los avisos. Revisa tu conexión o los permisos de la tabla en Supabase.');
    } finally {
      setCargando(false);
    }
  };

  const abrirNuevo = () => {
    setEditandoId(null);
    setNuevo(vacio);
    setArchivo(null);
    setMostrarForm(true);
  };

  const abrirEditar = (a) => {
    setEditandoId(a.id);
    setNuevo({
      titulo: a.titulo,
      texto: a.texto,
      tipo: a.tipo || (a.urgente ? 'urgente' : 'info'),
      mostrar_popup: a.mostrar_popup !== false,
      fecha_publicacion: datetimeLocalDesdeIso(a.fecha_publicacion || a.fecha),
      fecha_fin: a.fecha_fin ? datetimeLocalDesdeIso(a.fecha_fin) : ''
    });
    setArchivo(null);
    setMostrarForm(true);
  };

  const publicar = async () => {
    if (!nuevo.titulo || !nuevo.texto) return;
    setSubiendo(true);
    let archivo_url = null;
    let archivo_nombre = null;

    if (archivo) {
      const ext = archivo.name.split('.').pop();
      const nombre = Date.now() + '.' + ext;
      const { error } = await supabase.storage.from('archivos').upload('avisos/' + nombre, archivo);
      if (!error) {
        const { data: urlData } = supabase.storage.from('archivos').getPublicUrl('avisos/' + nombre);
        archivo_url = urlData.publicUrl;
        archivo_nombre = archivo.name;
      }
    }

    const payload = {
      titulo: nuevo.titulo,
      texto: nuevo.texto,
      tipo: nuevo.tipo,
      urgente: nuevo.tipo === 'urgente',
      mostrar_popup: nuevo.mostrar_popup,
      fecha_publicacion: isoDesdeDatetimeLocal(nuevo.fecha_publicacion),
      fecha_fin: nuevo.fecha_fin ? isoDesdeDatetimeLocal(nuevo.fecha_fin) : null
    };
    if (archivo_url) {
      payload.archivo_url = archivo_url;
      payload.archivo_nombre = archivo_nombre;
    }

    if (editandoId) {
      await supabase.from('avisos').update(payload).eq('id', editandoId);
    } else {
      await supabase.from('avisos').insert({
        ...payload,
        autor_email: perfil?.email,
        fecha: new Date().toISOString()
      });
    }

    setNuevo(vacio);
    setArchivo(null);
    setEditandoId(null);
    setMostrarForm(false);
    setSubiendo(false);
    cargar();
  };

  const eliminar = async (id, archivo_url) => {
    if (archivo_url) {
      const path = archivo_url.split('/archivos/')[1];
      if (path) await supabase.storage.from('archivos').remove([path]);
    }
    await supabase.from('avisos').delete().eq('id', id);
    cargar();
  };

  const esFuturo = (a) => a.fecha_publicacion && new Date(a.fecha_publicacion) > new Date();

  return (
    <div>
      {/* Barra de acción superior */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '12px', color: TEXT2, flex: 1, lineHeight: 1.5 }}>
          Comunicados, huelgas, documentos y avisos de la sección sindical.
        </div>
        {perfil?.es_admin && (
          <button
            onClick={() => (mostrarForm ? setMostrarForm(false) : abrirNuevo())}
            style={{ padding: '9px 14px', background: R, color: 'white', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
          >
            {mostrarForm ? 'Cancelar' : '+ Nuevo aviso'}
          </button>
        )}
      </div>

      {/* Formulario nuevo/editar aviso */}
      {mostrarForm && perfil?.es_admin && (
        <div style={{ background: BG2, border: '1px solid ' + R + '66', borderRadius: '14px', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ fontWeight: 700, marginBottom: '12px', color: R }}>
            {editandoId ? 'Editar aviso' : 'Nuevo aviso sindical'}
          </div>
          <input
            value={nuevo.titulo}
            onChange={e => setNuevo(p => ({ ...p, titulo: e.target.value }))}
            placeholder="Titulo del aviso"
            style={{ width: '100%', padding: '10px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px', color: TEXT, fontSize: '14px', marginBottom: '8px', boxSizing: 'border-box' }}
          />
          <textarea
            value={nuevo.texto}
            onChange={e => setNuevo(p => ({ ...p, texto: e.target.value }))}
            placeholder="Texto del aviso..."
            style={{ width: '100%', minHeight: '90px', padding: '10px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px', color: TEXT, fontSize: '14px', marginBottom: '8px', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }}
          />

          <div style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '12px', color: TEXT2, marginBottom: '6px' }}>Adjuntar archivo (PDF, imagen, etc.)</div>
            <input ref={fileRef} type="file" onChange={e => setArchivo(e.target.files[0])} style={{ display: 'none' }} />
            <button onClick={() => fileRef.current.click()} style={{ padding: '8px 14px', background: BG3, color: TEXT2, border: '1px solid ' + BORDER, borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
              {archivo ? '📎 ' + archivo.name : '📎 Seleccionar archivo'}
            </button>
            {archivo && <button onClick={() => setArchivo(null)} style={{ marginLeft: '8px', padding: '8px', background: 'transparent', color: TEXT2, border: 'none', cursor: 'pointer', fontSize: '13px' }}>✕</button>}
          </div>

          {/* Tipo de aviso */}
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '12px', color: TEXT2, marginBottom: '6px' }}>Tipo de aviso</div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {Object.entries(TIPO_INFO).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => setNuevo(p => ({ ...p, tipo: key }))}
                  style={{
                    flex: 1,
                    padding: '8px 6px',
                    borderRadius: '8px',
                    border: '1px solid ' + (nuevo.tipo === key ? t.color : BORDER),
                    background: nuevo.tipo === key ? t.color + '22' : BG3,
                    color: nuevo.tipo === key ? t.color : TEXT2,
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {t.icono} {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Popup + fecha de publicación */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
            <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center', cursor: 'pointer', color: TEXT2 }}>
              <input type="checkbox" checked={nuevo.mostrar_popup} onChange={e => setNuevo(p => ({ ...p, mostrar_popup: e.target.checked }))} />
              Mostrar como aviso emergente
            </label>
            <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center', color: TEXT2 }}>
              Publicar el:
              <input
                type="datetime-local"
                value={nuevo.fecha_publicacion}
                onChange={e => setNuevo(p => ({ ...p, fecha_publicacion: e.target.value }))}
                style={{ padding: '6px 8px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '6px', color: TEXT, fontSize: '13px' }}
              />
            </label>
            <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center', color: TEXT2 }}>
              Mostrar hasta (opcional):
              <input
                type="datetime-local"
                value={nuevo.fecha_fin}
                onChange={e => setNuevo(p => ({ ...p, fecha_fin: e.target.value }))}
                style={{ padding: '6px 8px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '6px', color: TEXT, fontSize: '13px' }}
              />
              {nuevo.fecha_fin && (
                <button onClick={() => setNuevo(p => ({ ...p, fecha_fin: '' }))} style={{ background: 'transparent', border: 'none', color: TEXT2, cursor: 'pointer', fontSize: '13px' }}>✕</button>
              )}
            </label>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={publicar} disabled={subiendo} style={{ flex: 1, padding: '10px', background: subiendo ? BG3 : R, color: subiendo ? TEXT2 : 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 700, cursor: subiendo ? 'not-allowed' : 'pointer' }}>
              {subiendo ? 'Guardando...' : (editandoId ? 'Guardar cambios' : 'Publicar aviso')}
            </button>
            <button onClick={() => { setMostrarForm(false); setEditandoId(null); }} style={{ padding: '10px 16px', background: BG3, color: TEXT2, border: '1px solid ' + BORDER, borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>Cancelar</button>
          </div>
        </div>
      )}

      {error && (
        <div style={{ padding: '12px', background: '#3a0000', border: '1px solid #ff6b6b', borderRadius: '8px', marginBottom: '16px', color: '#ff6b6b', fontSize: '14px', textAlign: 'center' }}>
          ⚠️ {error}
        </div>
      )}

      {cargando && <div style={{ textAlign: 'center', color: TEXT2, padding: '2rem' }}>Cargando...</div>}

      {!cargando && !error && avisos.length === 0 && (
        <div style={{ textAlign: 'center', color: TEXT2, padding: '2rem', background: BG2, borderRadius: '14px', border: '1px solid ' + BORDER }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>📢</div>
          <div>No hay avisos publicados todavia</div>
        </div>
      )}

      {!cargando && !error && avisos
        .filter(a => perfil?.es_admin || !esFuturo(a))
        .map(a => {
          const tipo = TIPO_INFO[a.tipo || (a.urgente ? 'urgente' : 'info')];
          return (
            <div key={a.id} style={{ background: BG2, border: '1px solid ' + (a.tipo === 'urgente' || a.urgente ? R + '55' : BORDER), borderRadius: '14px', padding: '1.25rem', marginBottom: '10px', borderLeft: '3px solid ' + tipo.color }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '15px', color: TEXT }}>
                  <span style={{ marginRight: '6px' }}>{tipo.icono}</span>
                  {a.titulo}
                </div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  {esFuturo(a) && (
                    <span style={{ fontSize: '11px', color: tipo.color, background: tipo.color + '18', padding: '3px 8px', borderRadius: '6px', fontWeight: 700 }}>
                      Programado: {new Date(a.fecha_publicacion).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  )}
                  <span style={{ fontSize: '11px', color: TEXT2, background: BG3, padding: '3px 8px', borderRadius: '6px' }}>
                    {new Date(a.fecha_publicacion || a.fecha).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                  {perfil?.es_admin && (
                    <>
                      <button onClick={() => abrirEditar(a)} style={{ padding: '4px 10px', background: BG3, color: TEXT2, border: '1px solid ' + BORDER, borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>
                        Editar
                      </button>
                      <button onClick={() => eliminar(a.id, a.archivo_url)} style={{ padding: '4px 10px', background: '#3a0000', color: '#ff6b6b', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>
                        Eliminar
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div style={{ fontSize: '14px', color: TEXT2, lineHeight: 1.65, marginBottom: a.archivo_url ? '12px' : '0' }}>{a.texto}</div>
              {a.archivo_url && (
                <a href={a.archivo_url} target="_blank" rel="noreferrer" download style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', background: BG3, color: R, border: '1px solid ' + R + '44', borderRadius: '8px', fontSize: '13px', fontWeight: 600, textDecoration: 'none', marginTop: '8px' }}>
                  📎 {a.archivo_nombre || 'Descargar archivo'}
                </a>
              )}
            </div>
          );
        })}
    </div>
  );
}