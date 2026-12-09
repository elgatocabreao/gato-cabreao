import { useState, useEffect, useMemo, useCallback } from 'react';
import { FaStickyNote } from 'react-icons/fa';
import { supabase } from './supabase';
import { construirCatalogoTurnos } from './cuadrante-laboral/constants/turnosDefault';
import { IDS_SISTEMA } from './cuadrante-laboral/utils/sincronizarPlantillas';
import { parseNotas } from './cuadrante-laboral/utils/notasDia';

const AMARILLO = '#FACC15';
const TEXTO_SOBRE_AMARILLO = '#1a1400';

function hoyLocal() {
  const h = new Date();
  return `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, '0')}-${String(h.getDate()).padStart(2, '0')}`;
}

// "lun, 12 oct" (con el año solo si no es el actual)
function formatearDia(fecha) {
  const d = new Date(fecha + 'T00:00:00');
  const opciones = { weekday: 'short', day: 'numeric', month: 'short' };
  if (d.getFullYear() !== new Date().getFullYear()) opciones.year = 'numeric';
  return d.toLocaleDateString('es-ES', opciones);
}

function formatearCreacion(iso) {
  return new Date(iso).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' });
}

/**
 * Vista "Mis notas". Junta dos cosas:
 * - Notas de los días: las que ya se escriben en el calendario (campo `notas` de `turnos`, del
 *   cuadrante activo). Aquí solo se leen; se editan desde Mis Turnos.
 * - Notas libres: recordatorios sueltos del usuario, en la tabla `notas` (se pueden crear,
 *   editar y borrar aquí).
 */
export default function NotasView({ perfil, temaOscuro, onVolver }) {
  const isDark = temaOscuro;
  const userId = perfil?.id;

  const BG3 = isDark ? 'rgba(255,255,255,0.06)' : '#fff0f0';
  const BORDER = isDark ? 'rgba(255,255,255,0.06)' : '#e8b8b8';
  const TEXT = isDark ? '#f9fafb' : '#111827';
  const TEXT2 = isDark ? 'rgba(255,255,255,0.35)' : '#6b7280';
  const ACENTO = isDark ? AMARILLO : '#A16207';
  const GLASS_BG = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.85)';
  const GLASS_BORDER = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.55)';
  const GLASS_SHADOW = isDark
    ? '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
    : '0 8px 32px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.6)';

  const glass = {
    background: GLASS_BG,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid ' + GLASS_BORDER,
    borderRadius: '18px',
    boxShadow: GLASS_SHADOW,
  };

  const estiloTextarea = {
    width: '100%', minHeight: '80px', padding: '10px', background: BG3, border: '1px solid ' + BORDER,
    borderRadius: '10px', color: TEXT, fontSize: '14px', resize: 'vertical', fontFamily: 'inherit',
    boxSizing: 'border-box', outline: 'none',
  };

  const estiloBotonAmarillo = (deshabilitado) => ({
    padding: '10px 18px', borderRadius: '10px', border: 'none', fontSize: '13px', fontWeight: 800,
    background: deshabilitado ? BG3 : AMARILLO,
    color: deshabilitado ? TEXT2 : TEXTO_SOBRE_AMARILLO,
    cursor: deshabilitado ? 'not-allowed' : 'pointer',
  });

  const estiloBotonMini = (color) => ({
    padding: '5px 10px', borderRadius: '8px', background: 'transparent', cursor: 'pointer',
    border: '1px solid ' + BORDER, color: color || TEXT2, fontSize: '12px', fontWeight: 700,
  });

  const [libres, setLibres] = useState([]);
  const [diasNotas, setDiasNotas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [errorLibres, setErrorLibres] = useState('');

  const [nueva, setNueva] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [textoEdicion, setTextoEdicion] = useState('');
  const [eliminandoId, setEliminandoId] = useState(null);
  const [vistaDias, setVistaDias] = useState('proximas'); // 'proximas' | 'anteriores'

  const cargar = useCallback(async () => {
    if (!userId) { setCargando(false); return; }
    setCargando(true);
    setError('');
    setErrorLibres('');
    try {
      const [libresRes, prefsRes, cuadrantesRes, plantillasRes] = await Promise.all([
        supabase.from('notas').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
        supabase.from('preferencias_cuadrante').select('*').eq('user_id', userId).maybeSingle(),
        supabase.from('cuadrantes').select('*').eq('user_id', userId).order('created_at'),
        supabase.from('turnos_plantilla').select('*').eq('user_id', userId),
      ]);

      if (libresRes.error) {
        console.error('Error cargando notas libres:', libresRes.error);
        setErrorLibres('No se han podido cargar tus notas libres.');
        setLibres([]);
      } else {
        setLibres(libresRes.data ?? []);
      }

      // Notas de los días: del cuadrante activo, igual que hace el widget "Tu turno" de Inicio.
      const cuadrantes = cuadrantesRes.data ?? [];
      if (cuadrantes.length === 0) { setDiasNotas([]); return; }

      const activoId = prefsRes.data?.cuadrante_activo_id && cuadrantes.some((c) => c.id === prefsRes.data.cuadrante_activo_id)
        ? prefsRes.data.cuadrante_activo_id
        : cuadrantes[0].id;
      const activo = cuadrantes.find((c) => c.id === activoId);
      const catalogo = { ...construirCatalogoTurnos(activo?.categoria_id ?? 'agente-unico') };
      (plantillasRes.data ?? []).forEach((fila) => {
        if (catalogo[fila.id]) {
          if (fila.color_hex) catalogo[fila.id] = { ...catalogo[fila.id], colorHex: fila.color_hex };
        } else {
          catalogo[fila.id] = { sigla: fila.sigla, nombre: fila.nombre, colorHex: fila.color_hex };
        }
      });

      const { data: filas, error: errTurnos } = await supabase
        .from('turnos')
        .select('fecha, notas, turno_oficial_id, turno_real_id')
        .eq('cuadrante_id', activoId)
        .not('notas', 'is', null)
        .order('fecha', { ascending: true });
      if (errTurnos) throw errTurnos;

      setDiasNotas(
        (filas ?? [])
          .filter((f) => f.notas && f.notas.trim())
          .map((f) => {
            const idTurno = f.turno_real_id || f.turno_oficial_id;
            return { fecha: f.fecha, turno: idTurno ? catalogo[idTurno] ?? null : null, campos: parseNotas(f.notas) };
          })
      );
    } catch (e) {
      console.error('Error cargando notas de los días:', e);
      setError('No se han podido cargar las notas de tus días.');
    } finally {
      setCargando(false);
    }
  }, [userId]);

  useEffect(() => { cargar(); }, [cargar]);

  const hoyStr = hoyLocal();
  const proximas = useMemo(() => diasNotas.filter((d) => d.fecha >= hoyStr), [diasNotas, hoyStr]);
  const anteriores = useMemo(() => diasNotas.filter((d) => d.fecha < hoyStr).reverse(), [diasNotas, hoyStr]);
  const diasMostrados = vistaDias === 'proximas' ? proximas : anteriores;

  async function guardarNueva() {
    const texto = nueva.trim();
    if (!texto || !userId) return;
    setGuardando(true);
    setError('');
    const { data, error: err } = await supabase.from('notas').insert({ user_id: userId, texto }).select().single();
    setGuardando(false);
    if (err) { setError('No se ha podido guardar la nota: ' + err.message); return; }
    setLibres((prev) => [data, ...prev]);
    setNueva('');
  }

  async function guardarEdicion(id) {
    const texto = textoEdicion.trim();
    if (!texto) return;
    setError('');
    const { data, error: err } = await supabase
      .from('notas')
      .update({ texto, updated_at: new Date().toISOString() })
      .eq('id', id).eq('user_id', userId)
      .select().single();
    if (err) { setError('No se ha podido actualizar la nota: ' + err.message); return; }
    setLibres((prev) => prev.map((n) => (n.id === id ? data : n)));
    setEditandoId(null);
  }

  async function eliminar(id) {
    setError('');
    const { error: err } = await supabase.from('notas').delete().eq('id', id).eq('user_id', userId);
    if (err) { setError('No se ha podido eliminar la nota: ' + err.message); return; }
    setLibres((prev) => prev.filter((n) => n.id !== id));
    setEliminandoId(null);
  }

  const encabezado = (texto, color) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
      <span style={{ width: '4px', height: '18px', background: color, borderRadius: '2px', display: 'block' }} />
      <span style={{ fontSize: '15px', fontWeight: 900, color: TEXT, letterSpacing: '0.05em' }}>{texto}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '1.25rem', paddingBottom: '130px', animation: 'fadein 0.3s ease' }}>
      {/* Cabecera */}
      <div style={{ ...glass, padding: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: AMARILLO, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <FaStickyNote size={20} color={TEXTO_SOBRE_AMARILLO} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 900, fontSize: '16px', color: TEXT }}>Mis <span style={{ color: ACENTO }}>notas</span></div>
          <div style={{ fontSize: '12px', color: TEXT2 }}>Recordatorios tuyos y notas de tus días</div>
        </div>
        <button onClick={onVolver} style={{ padding: '7px 12px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '10px', color: TEXT2, fontSize: '12px', cursor: 'pointer' }}>← Volver</button>
      </div>

      {error && (
        <div style={{ marginBottom: '12px', fontSize: '12px', color: '#ff6b6b', background: BG3, borderRadius: '8px', padding: '8px 12px' }}>{error}</div>
      )}

      {/* Notas libres */}
      {encabezado('NOTAS LIBRES', AMARILLO)}
      <div style={{ ...glass, padding: '14px 16px', marginBottom: '12px' }}>
        <textarea
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          placeholder="Escribe un recordatorio…"
          style={estiloTextarea}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button onClick={guardarNueva} disabled={guardando || !nueva.trim()} style={estiloBotonAmarillo(guardando || !nueva.trim())}>
            {guardando ? 'Guardando…' : 'Guardar nota'}
          </button>
        </div>
      </div>

      {errorLibres && (
        <div style={{ marginBottom: '12px', fontSize: '12px', color: '#ff6b6b', background: BG3, borderRadius: '8px', padding: '8px 12px' }}>{errorLibres}</div>
      )}
      {!cargando && !errorLibres && libres.length === 0 && (
        <div style={{ ...glass, padding: '1.25rem', textAlign: 'center', color: TEXT2, fontSize: '13px', marginBottom: '10px' }}>
          Todavía no tienes notas libres. Escribe la primera arriba.
        </div>
      )}
      {libres.map((n) => (
        <div key={n.id} style={{ ...glass, borderLeft: `4px solid ${AMARILLO}`, padding: '14px 16px', marginBottom: '10px' }}>
          {editandoId === n.id ? (
            <>
              <textarea value={textoEdicion} onChange={(e) => setTextoEdicion(e.target.value)} style={estiloTextarea} autoFocus />
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button onClick={() => guardarEdicion(n.id)} disabled={!textoEdicion.trim()} style={estiloBotonAmarillo(!textoEdicion.trim())}>Guardar</button>
                <button onClick={() => setEditandoId(null)} style={estiloBotonMini()}>Cancelar</button>
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: '14px', color: TEXT, lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{n.texto}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', color: TEXT2 }}>{formatearCreacion(n.created_at)}</span>
                {eliminandoId === n.id ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '12px', color: '#ff6b6b', fontWeight: 700 }}>¿Eliminar?</span>
                    <button onClick={() => eliminar(n.id)} style={estiloBotonMini('#ff6b6b')}>Sí</button>
                    <button onClick={() => setEliminandoId(null)} style={estiloBotonMini()}>No</button>
                  </span>
                ) : (
                  <span style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => { setEditandoId(n.id); setTextoEdicion(n.texto); setEliminandoId(null); }} style={estiloBotonMini()}>Editar</button>
                    <button onClick={() => { setEliminandoId(n.id); setEditandoId(null); }} style={estiloBotonMini('#ff6b6b')}>Eliminar</button>
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      ))}

      {/* Notas de los días */}
      <div style={{ marginTop: '1.5rem' }}>{encabezado('NOTAS DE TUS DÍAS', TEXT2)}</div>
      <div style={{ display: 'flex', gap: '2px', background: BG3, border: '1px solid ' + BORDER, borderRadius: '12px', padding: '3px', marginBottom: '12px' }}>
        {[
          { id: 'proximas', etiqueta: `Próximas (${proximas.length})` },
          { id: 'anteriores', etiqueta: `Anteriores (${anteriores.length})` },
        ].map((v) => {
          const activo = vistaDias === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setVistaDias(v.id)}
              style={{
                flex: 1, padding: '8px 6px', border: 'none', borderRadius: '9px', cursor: 'pointer', fontSize: '12px',
                fontWeight: activo ? 800 : 600,
                background: activo ? AMARILLO : 'transparent',
                color: activo ? TEXTO_SOBRE_AMARILLO : TEXT2,
              }}
            >
              {v.etiqueta}
            </button>
          );
        })}
      </div>

      {cargando && <div style={{ textAlign: 'center', color: TEXT2, padding: '1.5rem', fontSize: '13px' }}>Cargando notas…</div>}

      {!cargando && diasMostrados.length === 0 && (
        <div style={{ ...glass, padding: '1.25rem', textAlign: 'center', color: TEXT2, fontSize: '13px', lineHeight: 1.6 }}>
          {vistaDias === 'proximas' ? 'No tienes notas en los próximos días.' : 'No hay notas en días anteriores.'}
          <br />
          Las notas de un día se escriben desde el calendario de Mis Turnos.
        </div>
      )}

      {diasMostrados.map((d) => {
        const filas = [['Línea', d.campos.linea], ['Orden', d.campos.orden], ['Relevo', d.campos.relevo]].filter(([, valor]) => valor);
        return (
          <div key={d.fecha} style={{ ...glass, padding: '12px 16px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 800, color: TEXT, textTransform: 'capitalize' }}>{formatearDia(d.fecha)}</span>
              {d.turno && (
                <span style={{ background: d.turno.colorHex || '#6B7280', color: '#fff', borderRadius: '999px', padding: '3px 10px', fontSize: '11px', fontWeight: 800 }}>
                  {d.turno.sigla}
                </span>
              )}
            </div>
            {d.campos.texto && (
              <div style={{ fontSize: '13px', color: TEXT, marginBottom: '6px', wordBreak: 'break-word' }}>{d.campos.texto}</div>
            )}
            {filas.map(([etiqueta, valor]) => (
              <div key={etiqueta} style={{ display: 'flex', gap: '8px', fontSize: '13px', marginBottom: '2px' }}>
                <span style={{ color: TEXT2, minWidth: '64px' }}>{etiqueta}</span>
                <span style={{ color: TEXT, wordBreak: 'break-word' }}>{valor}</span>
              </div>
            ))}
            {d.campos.observaciones && (
              <div style={{ fontSize: '13px', color: TEXT, marginTop: '4px', lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {d.campos.observaciones}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
