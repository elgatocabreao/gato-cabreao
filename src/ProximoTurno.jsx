// src/ProximoTurno.jsx
// Tarjeta "MI TURNO" de la pantalla de Inicio, réplica del diseño:
// borde rojo brillante, pestaña roja con el título, "HOY" con flechas para ir a otros días,
// icono de calendario, píldora con el color del turno, horario y a la derecha la foto del bus.
//
// IMAGEN (carpeta public/): inicio-bus-turno.png  (bus recortado, con fondo transparente)
// Si no se encuentra, se usa bus-header.png.
import { useState, useEffect, useMemo, useRef } from 'react';
import { FaClock, FaBus, FaBed, FaUmbrellaBeach, FaFileAlt, FaGraduationCap, FaMedkit } from 'react-icons/fa';
import { supabase } from './supabase';
import { construirCatalogoTurnos } from './cuadrante-laboral/constants/turnosDefault';
import { IDS_SISTEMA } from './cuadrante-laboral/utils/sincronizarPlantillas';
import { calcularHorarioTurno } from './cuadrante-laboral/utils/convenioHorarios';

const R = '#E30613';
// public/inicio-bus-turno.png = bus recortado con fondo transparente (si falta, se usa bus-header.png)
const FUENTES_IMAGEN = [
  '/inicio-bus-turno.png?v=3',
  '/bus-header.png',
];

/* Días que se pueden recorrer con las flechas: hacia atrás y hacia delante desde hoy */
const DIAS_ATRAS = 90;
const DIAS_ADELANTE = 180;

/* Turno CAP (curso de formación en la empresa): horario fijo */
const HORA_INICIO_CAP = '07:30';
const HORA_FIN_CAP = '15:00';

const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function esTurnoCap(plantilla, id) {
  const sigla = String(plantilla?.sigla || '').trim().toUpperCase();
  const ident = String(id || '').trim().toUpperCase();
  const nombre = String(plantilla?.nombre || '').toLowerCase();
  return sigla === 'CAP' || ident === 'CAP' || /\bcap\b/.test(nombre);
}

/* Nombre corto de los turnos largos para que quepa en la píldora */
function nombreCortoTurno(turno) {
  const sigla = String(turno?.sigla || '').trim().toUpperCase();
  const nombre = String(turno?.nombre || turno?.sigla || '').trim();
  const n = nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (sigla === 'PS ST' || (n.includes('sindical') && (n.includes('convoc') || n.includes('empresa') || /\bst\b/.test(n)))) return 'Permiso Sind. ST';
  if (sigla === 'PS' || (n.includes('permiso') && n.includes('sindical'))) return 'Permiso Sind.';
  return nombre;
}

function formatearFechaLocal(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatearHora(t) {
  return t ? t.slice(0, 5) : '--:--';
}

function expandirHex(hex) {
  const limpio = (hex || '').replace('#', '');
  const expandido = limpio.length === 3 ? limpio.split('').map((c) => c + c).join('') : limpio;
  const n = parseInt(expandido, 16);
  if (expandido.length !== 6 || Number.isNaN(n)) return null;
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function hexARgba(hex, alpha) {
  const c = expandirHex(hex);
  return c ? `rgba(${c.r},${c.g},${c.b},${alpha})` : `rgba(160,160,160,${alpha})`;
}

function oscurecer(hex, factor = 0.6) {
  const c = expandirHex(hex);
  if (!c) return '#333';
  return `rgb(${Math.round(c.r * factor)},${Math.round(c.g * factor)},${Math.round(c.b * factor)})`;
}

// Mezcla el color con blanco (cantidad entre 0 y 1) para el brillo superior de la píldora.
function aclarar(hex, cantidad = 0.25) {
  const c = expandirHex(hex);
  if (!c) return '#999';
  const f = (v) => Math.round(v + (255 - v) * cantidad);
  return `rgb(${f(c.r)},${f(c.g)},${f(c.b)})`;
}

function colorTextoSobre(hex) {
  const c = expandirHex(hex);
  if (!c) return '#ffffff';
  const luminancia = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
  return luminancia > 0.65 ? '#111827' : '#ffffff';
}

// Icono de la píldora según el tipo de día (vacaciones, descanso, permiso, baja, formación o trabajo).
function IconoTurno({ turno, size = 20, color = '#fff' }) {
  const sigla = String(turno?.sigla || '').trim().toUpperCase();
  const nombre = String(turno?.nombre || '').toLowerCase();
  let Icono = FaBus;
  if (esTurnoCap(turno, null)) Icono = FaGraduationCap;
  else if (sigla === 'V' || nombre.includes('vacacion')) Icono = FaUmbrellaBeach;
  else if (nombre.includes('descanso')) Icono = FaBed;
  else if (nombre.includes('permiso')) Icono = FaFileAlt;
  else if (nombre.includes('baja')) Icono = FaMedkit;
  return <Icono size={size} color={color} aria-hidden="true" style={{ flexShrink: 0 }} />;
}

function Chevron({ dir = 'right', color = '#fff', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <polyline points={dir === 'right' ? '9 4 17 12 9 20' : '15 4 7 12 15 20'} />
    </svg>
  );
}

// Calendario grande de la maqueta: marco redondeado, dos anillas y rejilla de puntos.
function IconoCalendarioGrande({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ display: 'block', filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.18))' }}>
      <rect x="7" y="11" width="50" height="46" rx="10" stroke="#e5e7eb" strokeWidth="3.4" />
      <path d="M7 25h50" stroke="#e5e7eb" strokeWidth="3.4" />
      <rect x="19" y="4" width="6" height="14" rx="3" fill="#e5e7eb" />
      <rect x="39" y="4" width="6" height="14" rx="3" fill="#e5e7eb" />
      <g fill="#e5e7eb">
        <circle cx="21" cy="35" r="3.1" /><circle cx="32" cy="35" r="3.1" /><circle cx="43" cy="35" r="3.1" />
        <circle cx="21" cy="46" r="3.1" /><circle cx="32" cy="46" r="3.1" /><circle cx="43" cy="46" r="3.1" />
      </g>
    </svg>
  );
}

function BotonFlecha({ dir, onClick, disabled, tam = 34 }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'left' ? 'Día anterior' : 'Día siguiente'}
      style={{
        width: `${tam}px`,
        height: `${tam}px`,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(227,6,19,0.55)',
        boxShadow: '0 0 10px rgba(227,6,19,0.3)',
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.3 : 1,
        padding: 0,
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <Chevron dir={dir} size={16} />
    </button>
  );
}

// `densidad` (0.78 a 1) encoge un poco todo en pantallas bajas para que la tarjeta de noticias se vea sin hacer scroll.
export default function ProximoTurno({ perfil, onVerTurnos, densidad = 1 }) {
  const p = (n) => Math.round(n * densidad);
  const [filasPorFecha, setFilasPorFecha] = useState({});
  const [catalogo, setCatalogo] = useState({});
  const [categoriaId, setCategoriaId] = useState('agente-unico');
  const [offset, setOffset] = useState(0);
  const [sinCuadrante, setSinCuadrante] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(false);
  const [fuenteImg, setFuenteImg] = useState(0);
  const toqueInicio = useRef(null);

  useEffect(() => {
    if (!perfil?.id) { setCargando(false); return; }
    let activo = true;
    async function cargar() {
      try {
        const { data: prefs } = await supabase.from('preferencias_cuadrante').select('*').eq('user_id', perfil.id).maybeSingle();
        const { data: listaCuadrantes } = await supabase.from('cuadrantes').select('*').eq('user_id', perfil.id).order('created_at');
        if (!activo) return;
        const cuadrantes = listaCuadrantes ?? [];
        if (cuadrantes.length === 0) { setSinCuadrante(true); setCargando(false); return; }
        const cuadranteActivoId = prefs?.cuadrante_activo_id && cuadrantes.some(c => c.id === prefs.cuadrante_activo_id) ? prefs.cuadrante_activo_id : cuadrantes[0].id;
        const cuadranteActivo = cuadrantes.find(c => c.id === cuadranteActivoId);
        const catId = cuadranteActivo?.categoria_id ?? 'agente-unico';
        const catalogoBase = construirCatalogoTurnos(catId);
        const { data: customPlantillas } = await supabase.from('turnos_plantilla').select('*').eq('user_id', perfil.id);
        const cat = { ...catalogoBase };
        (customPlantillas ?? []).forEach(fila => {
          if (cat[fila.id]) {
            if (fila.color_hex) {
              cat[fila.id] = { ...cat[fila.id], colorHex: fila.color_hex, icono: fila.icono || cat[fila.id].icono };
            }
          } else {
            cat[fila.id] = { id: fila.id, sigla: fila.sigla, nombre: fila.nombre, colorHex: fila.color_hex, icono: fila.icono, todoElDia: fila.todo_el_dia, duracionMinutos: fila.duracion_minutos, hora_inicio: fila.hora_inicio, hora_fin: fila.hora_fin };
          }
        });

        const hoy = new Date();
        const desde = new Date(hoy); desde.setDate(hoy.getDate() - DIAS_ATRAS);
        const hasta = new Date(hoy); hasta.setDate(hoy.getDate() + DIAS_ADELANTE);
        const { data: filas, error: errFilas } = await supabase.from('turnos').select('*')
          .eq('cuadrante_id', cuadranteActivoId)
          .gte('fecha', formatearFechaLocal(desde))
          .lte('fecha', formatearFechaLocal(hasta));
        if (errFilas) throw errFilas;

        if (activo) {
          const mapa = {};
          (filas ?? []).forEach((f) => { mapa[f.fecha] = f; });
          setFilasPorFecha(mapa);
          setCatalogo(cat);
          setCategoriaId(catId);
          setSinCuadrante(false);
          setErrorCarga(false);
        }
      } catch (e) {
        console.error('Error cargando el turno de hoy:', e);
        if (activo) setErrorCarga(true);
      } finally { if (activo) setCargando(false); }
    }
    cargar();
    const canal = supabase.channel('turnos-home-widget').on('postgres_changes', { event: '*', schema: 'public', table: 'turnos', filter: `user_id=eq.${perfil.id}` }, () => cargar()).subscribe();
    return () => { activo = false; supabase.removeChannel(canal); };
  }, [perfil?.id]);

  // Día que se está viendo (offset 0 = hoy) y su turno.
  const fechaSel = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d;
  }, [offset]);
  const fechaStr = formatearFechaLocal(fechaSel);

  const turno = useMemo(() => {
    const f = filasPorFecha[fechaStr];
    if (!f) return null;
    const idMostrar = f.turno_real_id || f.turno_oficial_id;
    const plantilla = idMostrar ? catalogo[idMostrar] : null;
    if (!plantilla) return null;
    const color = plantilla.colorHex || '#6B7280';
    const numeroBus = f.numero_bus ?? null;
    const base = { nombre: plantilla.nombre, sigla: plantilla.sigla, color, numeroBus };
    if (f.hora_inicio_manual && f.hora_fin_manual) {
      return { ...base, horaInicio: f.hora_inicio_manual, horaFin: f.hora_fin_manual, todoElDia: plantilla.todoElDia };
    }
    if (esTurnoCap(plantilla, idMostrar)) {
      return { ...base, horaInicio: HORA_INICIO_CAP, horaFin: HORA_FIN_CAP, todoElDia: false };
    }
    if (IDS_SISTEMA.has(idMostrar)) {
      const horario = calcularHorarioTurno(categoriaId, idMostrar, f.fecha);
      if (horario) return { ...base, horaInicio: horario.horaInicio, horaFin: horario.horaFin, todoElDia: plantilla.todoElDia };
    }
    if (plantilla.hora_inicio && plantilla.hora_fin) {
      return { ...base, horaInicio: plantilla.hora_inicio, horaFin: plantilla.hora_fin, todoElDia: plantilla.todoElDia };
    }
    return { ...base, horaInicio: null, horaFin: null, todoElDia: true };
  }, [filasPorFecha, catalogo, categoriaId, fechaStr]);

  const etiquetaDia = offset === 0 ? 'HOY' : offset === -1 ? 'AYER' : offset === 1 ? 'MAÑANA' : DIAS_CORTOS[fechaSel.getDay()].toUpperCase();
  const textoFecha = `${DIAS_CORTOS[fechaSel.getDay()]} ${fechaSel.getDate()} ${MESES_CORTOS[fechaSel.getMonth()]}${fechaSel.getFullYear() !== new Date().getFullYear() ? ' ' + fechaSel.getFullYear() : ''}`;

  const tieneHora = !!(turno && !turno.todoElDia && turno.horaInicio && turno.horaFin);
  const color = turno?.color || '#6B7280';
  const imgFallback = fuenteImg === FUENTES_IMAGEN.length - 1;
  const imgDisponible = fuenteImg < FUENTES_IMAGEN.length;

  const irA = (nuevo) => setOffset(Math.max(-DIAS_ATRAS, Math.min(DIAS_ADELANTE, nuevo)));

  // Deslizar el dedo a izquierda/derecha sobre la tarjeta también cambia de día.
  const alEmpezarToque = (e) => { const t = e.touches[0]; toqueInicio.current = { x: t.clientX, y: t.clientY }; };
  const alTerminarToque = (e) => {
    const ini = toqueInicio.current; toqueInicio.current = null;
    if (!ini) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - ini.x, dy = t.clientY - ini.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) irA(offset + (dx < 0 ? 1 : -1));
  };

  return (
    <div style={{
      padding: '3px',
      borderRadius: '28px',
      background: 'linear-gradient(135deg, #ff4a3d 0%, #d10a14 28%, #5d0a10 62%, #e0101b 100%)',
      boxShadow: '0 0 34px rgba(227,6,19,0.42), 0 14px 34px rgba(0,0,0,0.6)',
    }}>
      <div style={{ position: 'relative', borderRadius: '25px', overflow: 'hidden', background: '#050505', boxShadow: 'inset 0 0 0 1px rgba(255,120,120,0.22)' }}>

        {/* Franja superior: pestaña roja "MI TURNO" + "Ver calendario ›" */}
        <div style={{ display: 'flex', alignItems: 'stretch', height: `${p(44)}px`, background: 'linear-gradient(90deg, #6e0b12 0%, #3b0709 45%, #1c0405 100%)' }}>
          <div style={{ filter: 'drop-shadow(0 0 10px rgba(227,6,19,0.75))', flexShrink: 0 }}>
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: `0 ${p(44)}px 0 ${p(16)}px`,
              background: 'linear-gradient(90deg, #c40511 0%, #f01420 100%)',
              clipPath: 'polygon(0 0, 100% 0, calc(100% - 28px) 100%, 0 100%)',
            }}>
              <svg width={p(24)} height={p(24)} viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect x="7" y="11" width="50" height="46" rx="10" stroke="#fff" strokeWidth="4" />
                <path d="M7 25h50" stroke="#fff" strokeWidth="4" />
                <rect x="19" y="4" width="6" height="14" rx="3" fill="#fff" />
                <rect x="39" y="4" width="6" height="14" rx="3" fill="#fff" />
                <g fill="#fff"><circle cx="21" cy="36" r="3.4" /><circle cx="32" cy="36" r="3.4" /><circle cx="43" cy="36" r="3.4" /><circle cx="21" cy="47" r="3.4" /><circle cx="32" cy="47" r="3.4" /><circle cx="43" cy="47" r="3.4" /></g>
              </svg>
              <span style={{ fontSize: `${p(19)}px`, fontWeight: 800, color: '#fff', letterSpacing: '0.01em', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>Mi turno</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onVerTurnos}
            style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px', padding: '0 16px 0 6px', background: 'transparent', border: 'none', color: '#fff', fontSize: `${p(13.5)}px`, fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Ver calendario <Chevron size={15} />
          </button>
        </div>

        {/* Cuerpo: izquierda día + turno · derecha foto del bus */}
        <div
          onTouchStart={alEmpezarToque}
          onTouchEnd={alTerminarToque}
          style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.75fr 1fr', minHeight: `${p(146)}px`, background: 'radial-gradient(ellipse at 30% 15%, #1a1a1d 0%, #070708 65%)' }}
        >
          {/* Lado izquierdo */}
          <div style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${p(3)}px`, padding: `${p(8)}px 8px ${p(10)}px` }}>
            {cargando && <div style={{ fontSize: '14px', color: '#c4c7cc', padding: '48px 0' }}>Cargando...</div>}
            {!cargando && errorCarga && <div style={{ fontSize: '14px', color: '#c4c7cc', padding: '40px 6px', textAlign: 'center' }}>No se ha podido cargar tu cuadrante.</div>}
            {!cargando && !errorCarga && sinCuadrante && (
              <div style={{ fontSize: '14px', color: '#c4c7cc', padding: '36px 6px', textAlign: 'center', lineHeight: 1.4 }}>Aún no tienes cuadrante. Créalo en Cuadrantes.</div>
            )}

            {!cargando && !errorCarga && !sinCuadrante && (
              <>
                {/* Flechas + día + fecha */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '4px' }}>
                  <BotonFlecha dir="left" tam={p(30)} onClick={() => irA(offset - 1)} disabled={offset <= -DIAS_ATRAS} />
                  <button
                    type="button"
                    onClick={() => setOffset(0)}
                    aria-label="Volver a hoy"
                    style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', padding: 0, cursor: offset === 0 ? 'default' : 'pointer', fontFamily: 'inherit', color: '#fff', textAlign: 'center' }}
                  >
                    <span style={{ display: 'block', fontSize: `${p(21)}px`, fontWeight: 800, letterSpacing: '0.02em', lineHeight: 1.05 }}>{etiquetaDia}</span>
                    <span style={{ display: 'block', fontSize: `${p(12)}px`, fontWeight: 500, color: '#c4c7cc', marginTop: '1px', whiteSpace: 'nowrap' }}>{textoFecha}</span>
                  </button>
                  <BotonFlecha dir="right" tam={p(30)} onClick={() => irA(offset + 1)} disabled={offset >= DIAS_ADELANTE} />
                </div>

                {/* Calendario grande (abre el calendario) */}
                <button type="button" onClick={onVerTurnos} aria-label="Abrir calendario" style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
                  <IconoCalendarioGrande size={p(32)} />
                </button>

                {/* Píldora con el color del turno */}
                {turno ? (
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    width: '100%',
                    maxWidth: '236px',
                    boxSizing: 'border-box',
                    padding: `${p(7)}px 14px`,
                    borderRadius: '999px',
                    background: `linear-gradient(180deg, ${aclarar(color, 0.28)} 0%, ${color} 42%, ${oscurecer(color, 0.72)} 100%)`,
                    border: `1px solid ${aclarar(color, 0.45)}`,
                    boxShadow: `0 0 20px ${hexARgba(color, 0.6)}, inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.25)`,
                    color: colorTextoSobre(color),
                    fontSize: `${p(16)}px`,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}>
                    <IconoTurno turno={turno} size={p(17)} color={colorTextoSobre(color)} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{nombreCortoTurno(turno)}</span>
                  </span>
                ) : (
                  <span style={{ width: '100%', maxWidth: '236px', boxSizing: 'border-box', padding: `${p(7)}px 14px`, borderRadius: '999px', textAlign: 'center', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', color: '#c4c7cc', fontSize: '15px', fontWeight: 700 }}>
                    Sin turno
                  </span>
                )}

                {/* Horario (y bus, si el día lo tiene) */}
                {turno && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '4px 10px', color: '#d1d5db', fontSize: `${p(13)}px`, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <FaClock size={12} aria-hidden="true" />
                      {tieneHora ? `${formatearHora(turno.horaInicio)} → ${formatearHora(turno.horaFin)}` : 'Todo el día'}
                    </span>
                    {turno.numeroBus && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <FaBus size={12} aria-hidden="true" />Bus {turno.numeroBus}
                      </span>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Línea vertical que separa las dos mitades */}
          <span aria-hidden="true" style={{ position: 'absolute', left: '63.6%', top: '14px', bottom: '14px', width: '1px', background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.28) 18%, rgba(255,255,255,0.28) 82%, transparent 100%)', zIndex: 4 }} />

          {/* Lado derecho: bus más pequeño sobre las franjas rojas */}
          <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100%' }}>
            {/* Franjas rojas diagonales (como en el diseño) */}
            <span aria-hidden="true" style={{ position: 'absolute', top: '-30px', right: '-30px', width: '74px', height: '160%', background: 'linear-gradient(180deg, rgba(227,6,19,0) 0%, rgba(227,6,19,0.9) 50%, #7d0510 100%)', transform: 'skewX(-26deg)', boxShadow: '0 0 30px rgba(227,6,19,0.5)' }} />
            <span aria-hidden="true" style={{ position: 'absolute', top: '-30px', right: '40px', width: '14px', height: '160%', background: 'linear-gradient(180deg, rgba(227,6,19,0) 0%, rgba(227,6,19,0.75) 55%, #7d0510 100%)', transform: 'skewX(-26deg)', opacity: 0.8 }} />
            {/* Resplandor rojo bajo el bus */}
            <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '52%', background: 'radial-gradient(ellipse at 60% 100%, rgba(227,6,19,0.65) 0%, rgba(227,6,19,0) 70%)' }} />
            {imgDisponible && (
              <img
                src={FUENTES_IMAGEN[fuenteImg]}
                alt=""
                aria-hidden="true"
                onError={() => setFuenteImg((n) => n + 1)}
                style={{
                  position: 'absolute',
                  right: '-14px',
                  bottom: `${p(22)}px`,
                  width: '116%',
                  height: 'auto',
                  maxWidth: 'none',
                  filter: 'grayscale(1) contrast(1.08) brightness(0.96) drop-shadow(0 10px 14px rgba(0,0,0,0.65))',
                  opacity: imgFallback ? 0.7 : 1,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>

          {/* Brillo rojo del borde inferior */}
          <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '26px', background: 'linear-gradient(0deg, rgba(227,6,19,0.4) 0%, rgba(227,6,19,0) 100%)', pointerEvents: 'none', zIndex: 5 }} />
        </div>
      </div>
    </div>
  );
}
