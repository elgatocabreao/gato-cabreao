import { useState, useEffect } from 'react';
import { supabase } from './supabase';

const R = '#E30613';
const BUCKET = 'accion-sindical';

/**
 * Acción Sindical — versión embebida dentro del Tablón.
 * No tiene título propio ni botón de volver: la pestaña superior ya lo indica.
 */
export default function AccionSindical({ perfil, temaOscuro }) {
  const isDark = temaOscuro;
  const BG2 = isDark ? 'rgba(18,18,20,0.88)' : '#ffffff';
  const BG3 = isDark ? 'rgba(32,32,36,0.96)' : '#f8fafc';
  const BORDER = isDark ? 'rgba(255,255,255,0.10)' : '#e5e7eb';
  const TEXT = isDark ? '#f9fafb' : '#111827';
  const TEXT2 = isDark ? '#d1d5db' : '#6b7280';
  const SHADOW = isDark ? '0 14px 38px rgba(0,0,0,0.34)' : '0 10px 30px rgba(15,23,42,0.05)';

  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [archivos, setArchivos] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const [progreso, setProgreso] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setCargando(true);
    const { data, error } = await supabase
      .from('acciones_sindicales')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) console.error('Error cargando acciones:', error);
    setItems(data || []);
    setCargando(false);
  };

  const handleArchivos = (e) => {
    setArchivos(Array.from(e.target.files || []));
  };

  const subirArchivo = async (file) => {
    const ext = file.name.split('.').pop();
    const nombreUnico = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const path = `publicaciones/${nombreUnico}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (uploadError) throw uploadError;

    const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return {
      nombre: file.name,
      url: pub.publicUrl,
      path,
      tipo: file.type,
      size: file.size
    };
  };

  const publicar = async () => {
    if (!titulo.trim() || !descripcion.trim()) {
      setMensaje('Completa al menos título y descripción.');
      return;
    }
    setSubiendo(true);
    setMensaje('');
    try {
      const archivosSubidos = [];
      for (let i = 0; i < archivos.length; i++) {
        setProgreso(`Subiendo ${i + 1} de ${archivos.length}...`);
        const meta = await subirArchivo(archivos[i]);
        archivosSubidos.push(meta);
      }
      setProgreso('Guardando publicación...');
      const { error } = await supabase.from('acciones_sindicales').insert({
        titulo,
        descripcion,
        archivos: archivosSubidos,
        created_at: new Date().toISOString()
      });
      if (error) throw error;
      setTitulo('');
      setDescripcion('');
      setArchivos([]);
      setMostrarForm(false);
      setMensaje('Publicación creada correctamente.');
      cargar();
    } catch (err) {
      console.error('Error publicando:', err);
      setMensaje('Error: ' + (err.message || 'no se pudo publicar.'));
    } finally {
      setSubiendo(false);
      setProgreso('');
    }
  };

  const eliminar = async (item) => {
    if (!confirm('¿Eliminar esta publicación?')) return;
    try {
      if (Array.isArray(item.archivos) && item.archivos.length) {
        const paths = item.archivos.map(a => a.path).filter(Boolean);
        if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
      }
      await supabase.from('acciones_sindicales').delete().eq('id', item.id);
      cargar();
    } catch (err) {
      console.error('Error eliminando:', err);
      alert('No se pudo eliminar.');
    }
  };

  const esImagen = (tipo = '') => tipo.startsWith('image/');
  const esPDF = (tipo = '') => tipo === 'application/pdf';

  const formatSize = (bytes = 0) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  };

  return (
    <div>
      {/* Barra de acción superior (misma estética que la pestaña Avisos) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '12px', color: TEXT2, flex: 1, lineHeight: 1.5 }}>
          Movilizaciones, comunicados y materiales de la sección sindical.
        </div>
        {perfil?.es_admin && (
          <button
            onClick={() => setMostrarForm(!mostrarForm)}
            style={{ padding: '9px 14px', background: R, color: 'white', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
          >
            {mostrarForm ? 'Cancelar' : '+ Nueva publicación'}
          </button>
        )}
      </div>

      {/* Formulario nueva publicación */}
      {mostrarForm && perfil?.es_admin && (
        <div style={{ background: BG2, border: '1px solid ' + R + '66', borderRadius: '16px', padding: '1.25rem', marginBottom: '1.25rem', boxShadow: SHADOW }}>
          <div style={{ fontWeight: 800, marginBottom: '12px', color: R, fontSize: '15px' }}>Nueva publicación</div>

          <input
            value={titulo}
            onChange={e => setTitulo(e.target.value)}
            placeholder="Título (ej. Concentración 30 de junio)"
            style={{ width: '100%', padding: '10px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '10px', color: TEXT, fontSize: '14px', marginBottom: '8px', boxSizing: 'border-box', fontFamily: 'inherit' }}
          />

          <textarea
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            placeholder="Descripción de la movilización, motivo, fecha, lugar..."
            style={{ width: '100%', minHeight: '120px', padding: '10px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '10px', color: TEXT, fontSize: '14px', marginBottom: '8px', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit' }}
          />

          <div style={{ marginBottom: '8px' }}>
            <label
              htmlFor="archivos-input-accion"
              style={{ display: 'inline-block', padding: '10px 14px', background: BG3, border: '1px dashed ' + BORDER, borderRadius: '10px', color: TEXT, fontSize: '13px', cursor: 'pointer', fontWeight: 600 }}
            >
              📎 Adjuntar archivos (PDF, JPG, PNG...)
            </label>
            <input
              id="archivos-input-accion"
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.doc,.docx"
              onChange={handleArchivos}
              style={{ display: 'none' }}
            />
            {archivos.length > 0 && (
              <div style={{ marginTop: '8px', fontSize: '12px', color: TEXT2 }}>
                {archivos.length} archivo(s) seleccionado(s): {archivos.map(f => f.name).join(', ')}
              </div>
            )}
          </div>

          {progreso && (
            <div style={{ fontSize: '13px', color: TEXT2, marginBottom: '8px' }}>{progreso}</div>
          )}

          {mensaje && (
            <div style={{ fontSize: '13px', color: mensaje.startsWith('Error') ? '#fca5a5' : '#86efac', marginBottom: '8px' }}>
              {mensaje}
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={publicar}
              disabled={subiendo || !titulo.trim() || !descripcion.trim()}
              style={{ flex: 1, padding: '11px', background: subiendo || !titulo.trim() || !descripcion.trim() ? BG3 : R, color: subiendo || !titulo.trim() || !descripcion.trim() ? TEXT2 : 'white', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: subiendo ? 'wait' : 'pointer' }}
            >
              {subiendo ? 'Publicando...' : 'Publicar'}
            </button>
          </div>
        </div>
      )}

      {cargando && <div style={{ textAlign: 'center', color: TEXT2, padding: '2rem' }}>Cargando...</div>}

      {!cargando && items.length === 0 && (
        <div style={{ textAlign: 'center', color: TEXT2, padding: '2.5rem', background: BG2, border: '1px solid ' + BORDER, borderRadius: '16px' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>✊</div>
          <div style={{ fontSize: '14px', fontWeight: 600, color: TEXT, marginBottom: '4px' }}>Aún no hay publicaciones</div>
          <div style={{ fontSize: '12px' }}>
            {perfil?.es_admin ? 'Pulsa "+ Nueva publicación" para empezar.' : 'Vuelve pronto: aquí aparecerán las próximas movilizaciones y comunicados.'}
          </div>
        </div>
      )}

      {items.map(item => (
        <div
          key={item.id}
          style={{ background: BG2, border: '1px solid ' + BORDER, borderRadius: '16px', padding: '1.25rem', marginBottom: '12px', boxShadow: SHADOW }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <div style={{ fontWeight: 800, fontSize: '16px', color: TEXT, flex: 1, minWidth: 0 }}>
              {item.titulo}
            </div>
            {perfil?.es_admin && (
              <button
                onClick={() => eliminar(item)}
                style={{ padding: '5px 10px', background: 'transparent', color: '#fca5a5', border: '1px solid #fca5a566', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', flexShrink: 0 }}
              >
                Eliminar
              </button>
            )}
          </div>

          <div style={{ fontSize: '14px', color: TEXT2, lineHeight: 1.7, whiteSpace: 'pre-wrap', marginBottom: '10px' }}>
            {item.descripcion}
          </div>

          {Array.isArray(item.archivos) && item.archivos.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
              {item.archivos.map((a, i) => (
                <div
                  key={i}
                  style={{ background: BG3, border: '1px solid ' + BORDER, borderRadius: '10px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}
                >
                  {esImagen(a.tipo) ? (
                    <img
                      src={a.url}
                      alt={a.nombre}
                      style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                    />
                  ) : (
                    <div style={{ fontSize: '28px', flexShrink: 0 }}>{esPDF(a.tipo) ? '📄' : '📎'}</div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: TEXT, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {a.nombre}
                    </div>
                    <div style={{ fontSize: '11px', color: TEXT2 }}>{formatSize(a.size)}</div>
                  </div>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ padding: '6px 10px', background: BG2, color: TEXT, border: '1px solid ' + BORDER, borderRadius: '8px', fontSize: '12px', textDecoration: 'none', fontWeight: 600 }}
                  >
                    Ver
                  </a>
                  <a
                    href={a.url}
                    download={a.nombre}
                    style={{ padding: '6px 10px', background: R, color: 'white', borderRadius: '8px', fontSize: '12px', textDecoration: 'none', fontWeight: 600 }}
                  >
                    ⬇
                  </a>
                </div>
              ))}
            </div>
          )}

          <div style={{ fontSize: '11px', color: TEXT2, marginTop: '12px' }}>
            {new Date(item.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}
          </div>
        </div>
      ))}
    </div>
  );
}