// src/HorariosYRutas.jsx
import { useState, useMemo, useCallback, lazy, Suspense } from 'react';
import { construirTema, R } from './cuadrante-laboral/constants/theme';
import { DIAS_SEMANA, DIA_A_NUMERO, rutasActivasParaDia, buscarParadas } from './rutasBusData';
import {
  FaClock, FaFileAlt, FaBus,
  FaMapMarkerAlt, FaDownload, FaEye,
  FaArrowRight, FaSearch, FaTimes, FaChevronDown,
  FaCalendarAlt, FaMapMarkedAlt, FaRoute
} from 'react-icons/fa';
import PDFViewer from './PDFViewer';
import { ErrorBoundary } from './ErrorBoundary';
import { esFestivo } from './cuadrante-laboral/constants/holidays';

const LibroHorarios = lazy(() => import('./libro-horarios/components/LibroHorarios'));
const BusEnVivo = lazy(() => import('./BusEnVivo'));

const BASE_URL = import.meta.env.BASE_URL || '/';

const DOCUMENTOS = {
  LIBRO_HORARIOS: {
    url: `${BASE_URL}LIBRO_HORARIOS_junio_2026.pdf`,
    downloadName: 'LIBRO_HORARIOS_junio_2026.pdf',
    fecha: 'Actualización junio 2026',
    color: R,
  },
};

// Nombre que se ve en el primer acceso de Inicio. Pon 'Horarios' si prefieres el nombre corto.
const NOMBRE_ACCESO_HORARIOS = 'Horarios líneas';

const TITULOS_VISTA = {
  libro: 'Libro de horarios',
  vivo: 'Bus en vivo',
  rutas: 'Rutas bus de personal',
};

// Pantalla de entrada estilo Driver Bus Madrid: tres botones grandes y una sola decisión.
// `cabecera` es opcional: App.jsx le pasa aquí la tarjeta "Tu turno" (solo se ve en la pantalla de entrada).
// `densidad` (0.78 a 1) encoge un poco los accesos en pantallas bajas para que Inicio quepa sin hacer scroll.
export default function HorariosyRutas({ temaOscuro, cabecera = null, pie = null, densidad = 1 }) {
  const px = (n) => Math.round(n * densidad);
  const t = useMemo(() => construirTema(temaOscuro), [temaOscuro]);
  const [vista, setVista] = useState('inicio'); // 'inicio' | 'libro' | 'vivo' | 'rutas'
  const [verPdf, setVerPdf] = useState(false);

  const esFestivoHoy = useMemo(() => {
    try {
      return esFestivo(new Date());
    } catch {
      return false;
    }
  }, []);

  const volver = () => {
    setVista('inicio');
    setVerPdf(false);
  };

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '6px 1rem calc(env(safe-area-inset-bottom) + 100px)', animation: 'fadein 0.3s ease' }}>
      {/* Estilos de los accesos rápidos: al tocar, la tarjeta se hunde un poco; foco visible para teclado. */}
      <style>{`
        .home-btn {
          transition: transform 0.12s ease, box-shadow 0.12s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .home-btn:active { transform: scale(0.96); }
        .home-btn:focus-visible { outline: 2px solid ${R}; outline-offset: 2px; }
        @keyframes pulsoVivo {
          0%   { box-shadow: 0 0 0 0 rgba(34,197,94,0.6); }
          70%  { box-shadow: 0 0 0 8px rgba(34,197,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
        }
        .punto-vivo { animation: pulsoVivo 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .home-btn { transition: none; }
          .punto-vivo { animation: none; }
        }
      `}</style>

      {vista === 'inicio' && (
        <>
          {cabecera}

          <section style={{ marginTop: `${px(14)}px` }}>
            <TituloSeccion t={t} linea>Accesos rápidos</TituloSeccion>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }}>
              <BotonHome
                icono={<FaCalendarAlt aria-hidden="true" />}
                titulo={NOMBRE_ACCESO_HORARIOS}
                onClick={() => setVista('libro')}
                t={t}
                e={densidad}
              />
              <BotonHome
                icono={<FaMapMarkedAlt aria-hidden="true" />}
                titulo="Bus en vivo"
                enVivo
                onClick={() => setVista('vivo')}
                t={t}
                e={densidad}
              />
              <BotonHome
                icono={<FaRoute aria-hidden="true" />}
                titulo="Rutas de personal"
                onClick={() => setVista('rutas')}
                t={t}
                e={densidad}
              />
            </div>
          </section>

          {pie && <div style={{ marginTop: `${px(14)}px` }}>{pie}</div>}
        </>
      )}

      {vista !== 'inicio' && (
        <BarraVista
          titulo={TITULOS_VISTA[vista]}
          onVolver={volver}
          t={t}
          extra={vista === 'libro' ? (
            <button
              type="button"
              onClick={() => setVerPdf((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '10px',
                background: verPdf ? R : (t.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'),
                border: `1px solid ${verPdf ? R : t.BORDER}`,
                color: verPdf ? '#ffffff' : t.TEXT,
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.15s ease',
              }}
              title="Ver o descargar el Libro oficial completo en PDF"
            >
              <FaFileAlt size={12} color={verPdf ? '#ffffff' : R} />
              <span>{verPdf ? 'Cerrar PDF' : 'Libro PDF'}</span>
            </button>
          ) : null}
        />
      )}

      {vista === 'libro' && (
        verPdf ? (
          <PanelHorarios t={t} temaOscuro={temaOscuro} />
        ) : (
          <ErrorBoundary temaOscuro={temaOscuro}>
            <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: t.TEXT2 }}>Cargando libro de horarios...</div>}>
              <LibroHorarios temaOscuro={temaOscuro} esFestivoHoy={esFestivoHoy} />
            </Suspense>
          </ErrorBoundary>
        )
      )}
      {vista === 'vivo' && (
        <ErrorBoundary temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: t.TEXT2 }}>Cargando Bus en Vivo...</div>}>
            <BusEnVivo temaOscuro={temaOscuro} />
          </Suspense>
        </ErrorBoundary>
      )}
      {vista === 'rutas' && <PanelRutas t={t} />}
    </main>
  );
}

// Título de sección como en el diseño de Inicio: barra roja, título en mayúsculas y, si se pide,
// una línea roja fina que ocupa el resto del ancho.
function TituloSeccion({ children, t, linea = false }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 2px 8px' }}>
      <span aria-hidden="true" style={{ width: '5px', height: '22px', borderRadius: '3px', background: R, boxShadow: '0 0 10px rgba(227,6,19,0.8)', flexShrink: 0 }} />
      <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase', color: t.TEXT, whiteSpace: 'nowrap' }}>{children}</h2>
      {linea && <span aria-hidden="true" style={{ flex: 1, height: '2px', borderRadius: '2px', background: 'linear-gradient(90deg, rgba(227,6,19,0.95) 0%, rgba(227,6,19,0.55) 60%, rgba(227,6,19,0.25) 100%)', boxShadow: '0 0 8px rgba(227,6,19,0.4)' }} />}
    </div>
  );
}

// Flecha fina (›) como la del diseño.
function FlechaFina({ color = R, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <polyline points="9 4 17 12 9 20" />
    </svg>
  );
}

// Acceso rápido con acabado premium: borde degradado con reflejo, fondo con brillo superior y
// resplandor rojo inferior, icono en anillo con reflejo de cristal y flecha dentro de un círculo.
function BotonHome({ icono, titulo, onClick, t, enVivo = false, e = 1 }) {
  const oscuro = t.isDark;
  const p = (n) => Math.round(n * e);
  return (
    <button
      type="button"
      className="home-btn"
      onClick={onClick}
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        minWidth: 0,
        padding: '1.5px',
        border: 'none',
        borderRadius: '26px',
        cursor: 'pointer',
        fontFamily: 'inherit',
        textAlign: 'center',
        background: oscuro
          ? 'linear-gradient(150deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.07) 38%, rgba(227,6,19,0.22) 62%, rgba(227,6,19,0.8) 100%)'
          : 'linear-gradient(150deg, #ffffff 0%, rgba(15,23,42,0.10) 50%, rgba(227,6,19,0.45) 100%)',
        boxShadow: oscuro
          ? '0 14px 28px rgba(0,0,0,0.6), 0 6px 22px rgba(227,6,19,0.16)'
          : '0 12px 26px rgba(15,23,42,0.12)',
      }}
    >
      <span style={{
        position: 'relative',
        flex: 1,
        minWidth: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: `${p(8)}px`,
        padding: `${p(12)}px 8px ${p(10)}px 10px`,
        borderRadius: '24.5px',
        background: oscuro
          ? 'radial-gradient(120% 70% at 50% -5%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 60%), radial-gradient(90% 55% at 50% 112%, rgba(227,6,19,0.34) 0%, rgba(227,6,19,0) 70%), linear-gradient(180deg, #171719 0%, #09090a 100%)'
          : 'radial-gradient(120% 70% at 50% -5%, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 60%), radial-gradient(90% 55% at 50% 112%, rgba(227,6,19,0.14) 0%, rgba(227,6,19,0) 70%), linear-gradient(180deg, #ffffff 0%, #f1f3f6 100%)',
        boxShadow: oscuro
          ? 'inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -18px 28px -18px rgba(227,6,19,0.4)'
          : 'inset 0 1px 0 #ffffff',
      }}>
        {enVivo && (
          <span
            className="punto-vivo"
            aria-hidden="true"
            title="En directo"
            style={{ position: 'absolute', top: '11px', right: '12px', width: '9px', height: '9px', borderRadius: '50%', background: '#22c55e' }}
          />
        )}

        {/* Icono: anillo exterior + esfera roja con reflejo de cristal */}
        <span style={{ position: 'relative', width: `${p(58)}px`, height: `${p(58)}px`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(227,6,19,0.6)', boxShadow: '0 0 20px rgba(227,6,19,0.4), inset 0 0 14px rgba(227,6,19,0.28)' }} />
          <span style={{
            position: 'relative',
            width: `${p(47)}px`,
            height: `${p(47)}px`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: `${p(20)}px`,
            color: '#ffffff',
            background: 'radial-gradient(circle at 35% 22%, #ff7468 0%, #e5201b 42%, #a80b10 100%)',
            boxShadow: '0 7px 16px rgba(227,6,19,0.55), inset 0 2px 3px rgba(255,255,255,0.4), inset 0 -6px 10px rgba(0,0,0,0.32)',
          }}>
            <span aria-hidden="true" style={{ position: 'absolute', top: '3px', left: '12%', width: '76%', height: '44%', borderRadius: '50% 50% 60% 60% / 85% 85% 40% 40%', background: 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%)', pointerEvents: 'none' }} />
            <span style={{ position: 'relative', display: 'flex', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))' }}>{icono}</span>
          </span>
        </span>

        <span style={{ display: 'flex', alignItems: 'center', width: '100%', minWidth: 0, gap: '6px' }}>
          <span style={{ flex: 1, minWidth: 0, fontSize: `${p(14)}px`, fontWeight: 700, color: t.TEXT, textAlign: 'center', lineHeight: 1.15 }}>{titulo}</span>
          <span aria-hidden="true" style={{ width: `${p(22)}px`, height: `${p(22)}px`, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(227,6,19,0.14)', border: '1px solid rgba(227,6,19,0.55)', boxShadow: '0 0 8px rgba(227,6,19,0.25)' }}>
            <FlechaFina color={R} size={13} />
          </span>
        </span>
      </span>
    </button>
  );
}

function BarraVista({ titulo, onVolver, extra, t }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
      <button
        type="button"
        onClick={onVolver}
        aria-label="Volver a Inicio"
        style={{ width: '38px', height: '38px', borderRadius: '12px', border: `1px solid ${t.BORDER}`, background: t.BG2, color: t.TEXT, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '18px', flexShrink: 0 }}
      >
        ←
      </button>
      <h1 style={{ flex: 1, minWidth: 0, margin: 0, fontWeight: 900, fontSize: '16px', color: t.TEXT }}>{titulo}</h1>
      {extra}
    </div>
  );
}

function PanelHorarios({ t, temaOscuro }) {
  const [documentoAbierto, setDocumentoAbierto] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
        <DocumentoCard
          icon={<FaFileAlt />}
          color={DOCUMENTOS.LIBRO_HORARIOS.color}
          titulo="Libro de Horarios"
          subtitulo={DOCUMENTOS.LIBRO_HORARIOS.fecha}
          url={DOCUMENTOS.LIBRO_HORARIOS.url}
          downloadName={DOCUMENTOS.LIBRO_HORARIOS.downloadName}
          onVer={() => setDocumentoAbierto({ titulo: 'Libro de Horarios', ...DOCUMENTOS.LIBRO_HORARIOS })}
          t={t}
        />
      </section>

      {documentoAbierto && (
        <PDFViewer
          url={documentoAbierto.url}
          titulo={documentoAbierto.titulo}
          downloadName={documentoAbierto.downloadName}
          onCerrar={() => setDocumentoAbierto(null)}
          temaOscuro={temaOscuro}
        />
      )}
    </div>
  );
}

function DocumentoCard({ icon, color, titulo, subtitulo, url, downloadName, onVer, t }) {
  return (
    <div style={{
      background: t.BG2,
      border: `1px solid ${t.BORDER}`,
      borderRadius: '20px',
      padding: '1.25rem',
      boxShadow: t.SHADOW,
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          background: t.isDark ? `${color}22` : `${color}12`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color,
          fontSize: '22px',
        }}>
          {icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: '15px', color: t.TEXT }}>{titulo}</span>
            <span style={{
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.04em',
              color,
              background: t.isDark ? `${color}20` : `${color}14`,
              padding: '2px 8px',
              borderRadius: '6px',
            }}>PDF</span>
          </div>
          <div style={{ fontSize: '12px', color: t.TEXT2, marginTop: '2px' }}>{subtitulo}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="button"
          onClick={onVer}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '12px',
            border: 'none',
            background: color,
            color: 'white',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          <FaEye size={13} /> Ver documento
        </button>
        <a
          href={url}
          download={downloadName}
          aria-label={`Descargar ${titulo}`}
          style={{
            width: '44px',
            flexShrink: 0,
            borderRadius: '12px',
            border: `1px solid ${t.BORDER}`,
            background: t.isDark ? 'rgba(255,255,255,0.06)' : '#f3f4f6',
            color: t.TEXT,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
          }}
        >
          <FaDownload size={14} />
        </a>
      </div>
    </div>
  );
}

function PanelRutas({ t }) {
  const hoy = useMemo(() => new Date(), []);
  const hoyNum = useMemo(() => (hoy.getDay() + 6) % 7, [hoy]);
  const diaActualId = DIAS_SEMANA[hoyNum].id;

  const [diaSeleccionado, setDiaSeleccionado] = useState(diaActualId);
  const [busqueda, setBusqueda] = useState('');
  const [rutaExpandida, setRutaExpandida] = useState(null);
  const [mostrarMapa, setMostrarMapa] = useState(null);

  const rutasDelDia = useMemo(() => rutasActivasParaDia(diaSeleccionado), [diaSeleccionado]);
  const resultadosBusqueda = useMemo(() => buscarParadas(busqueda), [busqueda]);
  const estaBuscando = busqueda.trim().length > 0;

  const fechaParaDia = useCallback((diaId) => {
    const targetNum = DIA_A_NUMERO[diaId];
    const diff = (targetNum - hoyNum + 7) % 7;
    const fecha = new Date(hoy);
    fecha.setDate(hoy.getDate() + diff);
    return fecha.getDate();
  }, [hoy, hoyNum]);

  const obtenerHoraParaParada = useCallback((ruta, orden, dia) => {
    const horasArray = dia === 'sabado' ? ruta.horasSab : (dia === 'domingo' ? ruta.horasDom : ruta.horasLV);
    if (!horasArray || horasArray.length === 0) return null;
    const idx = orden - 1;
    return (idx >= 0 && idx < horasArray.length) ? horasArray[idx] : null;
  }, []);

  return (
    <section>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', overflowX: 'auto', paddingBottom: '4px' }}>
        {DIAS_SEMANA.map((d) => {
          const activo = d.id === diaSeleccionado;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => { setDiaSeleccionado(d.id); setBusqueda(''); setRutaExpandida(null); }}
              style={{
                minWidth: '52px',
                padding: '8px 10px',
                borderRadius: '12px',
                border: `1px solid ${activo ? R : t.BORDER}`,
                background: activo ? R : t.BG2,
                color: activo ? 'white' : t.TEXT2,
                fontSize: '12px',
                fontWeight: 600,
                textAlign: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.15s',
              }}
            >
              <span style={{ display: 'block', fontSize: '10px', opacity: 0.75, marginBottom: '2px' }}>{d.label}</span>
              <span style={{ display: 'block', fontSize: '14px', fontWeight: 700 }}>{fechaParaDia(d.id)}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '12px', border: `1px solid ${t.BORDER}`, background: t.BG2, marginBottom: '16px' }}>
        <FaSearch color={t.TEXT2} size={14} />
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar parada..."
          aria-label="Buscar parada"
          style={{ border: 'none', background: 'transparent', fontSize: '14px', color: t.TEXT, width: '100%', outline: 'none', fontFamily: 'inherit' }}
        />
        {busqueda && (
          <button
            type="button"
            onClick={() => setBusqueda('')}
            aria-label="Limpiar búsqueda"
            style={{ background: 'none', border: 'none', color: t.TEXT2, cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0 4px' }}
          >
            <FaTimes />
          </button>
        )}
      </div>

      {estaBuscando ? (
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em', marginBottom: '10px', margin: 0 }}>
            RESULTADOS DE BÚSQUEDA
          </h2>
          {resultadosBusqueda.length === 0 ? (
            <div style={{ fontSize: '13px', color: t.TEXT2, padding: '12px 0' }}>No se encontró ninguna parada con ese nombre.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {resultadosBusqueda.map((res, idx) => {
                const hora = obtenerHoraParaParada(res.ruta, res.orden, diaSeleccionado);
                return (
                  <div
                    key={`${res.ruta.id}-${idx}`}
                    onClick={() => { setDiaSeleccionado(res.ruta.diasActiva[0]); setRutaExpandida(res.ruta.id); setBusqueda(''); }}
                    style={{
                      background: t.BG2,
                      border: `1px solid ${t.BORDER}`,
                      borderRadius: '12px',
                      padding: '12px 16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: res.ruta.color, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: t.TEXT }}>
                        {res.parada}
                        {hora && <span style={{ fontSize: '12px', fontWeight: 400, color: t.TEXT2, marginLeft: '8px' }}>({hora})</span>}
                      </div>
                      <div style={{ fontSize: '12px', color: t.TEXT2 }}>
                        Parada nº {res.orden} · {res.ruta.nombre}
                      </div>
                    </div>
                    <FaArrowRight color={t.TEXT2} size={14} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <>
          <h2 style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em', marginBottom: '10px', margin: 0 }}>
            RUTAS ACTIVAS — {DIAS_SEMANA.find((d) => d.id === diaSeleccionado)?.labelLargo.toUpperCase()}
          </h2>

          {rutasDelDia.length === 0 ? (
            <div style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '18px', padding: '2rem', textAlign: 'center', boxShadow: t.SHADOW, marginTop: '10px' }}>
              <div style={{ fontSize: '32px', marginBottom: '8px', color: R, display: 'flex', justifyContent: 'center' }}><FaBus /></div>
              <div style={{ fontSize: '14px', color: t.TEXT2 }}>No hay rutas de recogida programadas para este día.</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
              {rutasDelDia.map((ruta) => (
                <ItemRuta
                  key={ruta.id}
                  ruta={ruta}
                  diaSeleccionado={diaSeleccionado}
                  expandida={rutaExpandida === ruta.id}
                  onToggle={() => setRutaExpandida(rutaExpandida === ruta.id ? null : ruta.id)}
                  onMostrarMapa={(r) => setMostrarMapa(r)}
                  t={t}
                />
              ))}
            </div>
          )}
        </>
      )}

      {mostrarMapa && (
        <ModalRuta
          ruta={mostrarMapa}
          diaSeleccionado={diaSeleccionado}
          onCerrar={() => setMostrarMapa(null)}
          t={t}
        />
      )}
    </section>
  );
}

function ItemRuta({ ruta, diaSeleccionado, expandida, onToggle, onMostrarMapa, t }) {
  const horas = useMemo(() => {
    if (diaSeleccionado === 'sabado' && ruta.horasSab) return ruta.horasSab;
    if (diaSeleccionado === 'domingo' && ruta.horasDom) return ruta.horasDom;
    return ruta.horasLV || [];
  }, [diaSeleccionado, ruta]);

  const primeraHora = horas.length > 0 ? horas[0] : null;
  const ultimaHora = horas.length > 0 ? horas[horas.length - 1] : null;

  return (
    <div style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '18px', overflow: 'hidden', boxShadow: t.SHADOW }}>
      <div onClick={onToggle} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: t.isDark ? `${ruta.color}22` : `${ruta.color}14`,
        }}>
          <FaBus size={20} color={ruta.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '15px', fontWeight: 700, color: t.TEXT, marginBottom: '4px' }}>{ruta.nombre}</div>
          <div style={{ fontSize: '13px', color: t.TEXT2, display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            {ruta.horarioLV && diaSeleccionado !== 'sabado' && diaSeleccionado !== 'domingo' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaClock size={11} /> {ruta.horarioLV} h</span>
            )}
            {ruta.horarioSab && diaSeleccionado === 'sabado' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaClock size={11} /> {ruta.horarioSab} h</span>
            )}
            {ruta.horarioDom && diaSeleccionado === 'domingo' && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaClock size={11} /> {ruta.horarioDom} h</span>
            )}
            {ruta.distanciaKm && <span>{ruta.distanciaKm} km</span>}
            <span>{ruta.paradas.length} paradas</span>
          </div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '8px',
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '11px',
            fontWeight: 700,
            background: t.isDark ? `${ruta.color}18` : `${ruta.color}12`,
            color: ruta.color,
          }}>
            {ruta.tipo === 'entrada' ? '↑ Recogida (Entrada)' : '↓ Reparto (Salida)'}
          </div>
        </div>
        <FaChevronDown style={{ color: t.TEXT2, transition: 'transform 0.2s', transform: expandida ? 'rotate(180deg)' : 'none', marginTop: '4px' }} />
      </div>

      {expandida && (
        <div style={{ borderTop: `1px solid ${t.BORDER}`, background: t.isDark ? 'rgba(255,255,255,0.02)' : '#fafafa', padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', fontSize: '13px', color: t.TEXT2, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, color: t.TEXT }}>{ruta.paradas[0]}</span>
            {primeraHora && <span style={{ fontSize: '11px', color: t.TEXT2 }}>({primeraHora})</span>}
            <span>→</span>
            <span>... {ruta.paradas.length - 2} paradas</span>
            <span>→</span>
            <span style={{ fontWeight: 700, color: t.TEXT }}>{ruta.paradas[ruta.paradas.length - 1]}</span>
            {ultimaHora && <span style={{ fontSize: '11px', color: t.TEXT2 }}>({ultimaHora})</span>}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => onMostrarMapa(ruta)}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '10px',
                border: `1px solid ${t.BORDER}`,
                background: t.BG2,
                color: t.TEXT,
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <FaMapMarkerAlt size={13} /> Ver mapa
            </button>
            <button
              type="button"
              onClick={() => onMostrarMapa({ ...ruta, modo: 'paradas' })}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '10px',
                border: `1px solid ${t.BORDER}`,
                background: t.BG2,
                color: t.TEXT,
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <FaBus size={13} /> Ver paradas
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ModalRuta({ ruta, diaSeleccionado, onCerrar, t }) {
  const esMapa = !ruta.modo || ruta.modo !== 'paradas';
  const [errorImagen, setErrorImagen] = useState(false);

  const horas = useMemo(() => {
    if (diaSeleccionado === 'sabado' && ruta.horasSab) return ruta.horasSab;
    if (diaSeleccionado === 'domingo' && ruta.horasDom) return ruta.horasDom;
    return ruta.horasLV || [];
  }, [diaSeleccionado, ruta]);

  return (
    <div
      onClick={onCerrar}
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.65)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        animation: 'fadein 0.2s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: t.BG2,
          borderRadius: '20px 20px 0 0',
          width: '100%',
          maxWidth: '760px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${t.BORDER}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar modal"
            style={{ width: '32px', height: '32px', borderRadius: '10px', border: `1px solid ${t.BORDER}`, background: t.BG3, color: t.TEXT, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '16px' }}
          >
            ←
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: '16px', color: t.TEXT }}>{ruta.nombre}</div>
            <div style={{ fontSize: '12px', color: t.TEXT2 }}>
              {ruta.distanciaKm ? `${ruta.distanciaKm} km · ` : ''}{ruta.paradas.length} paradas
            </div>
          </div>
          <div style={{
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '11px',
            fontWeight: 700,
            background: t.isDark ? `${ruta.color}20` : `${ruta.color}12`,
            color: ruta.color,
          }}>
            {ruta.tipo === 'entrada' ? 'Recogida' : 'Reparto'}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 24px' }}>
          {esMapa ? (
            <div style={{
              background: t.BG3,
              borderRadius: '16px',
              border: `1px solid ${t.BORDER}`,
              overflow: 'hidden',
              minHeight: '300px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column'
            }}>
              {!errorImagen ? (
                <img
                  src={ruta.mapa}
                  alt={`Mapa de ruta ${ruta.nombre}`}
                  onError={() => setErrorImagen(true)}
                  style={{ width: '100%', height: 'auto', maxHeight: '60vh', objectFit: 'contain', display: 'block' }}
                />
              ) : (
                <div style={{ padding: '40px 20px', textAlign: 'center', color: t.TEXT2 }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                    <FaMapMarkerAlt />
                  </div>
                  <div style={{ fontSize: '14px', marginBottom: '8px' }}>No se encontró la imagen del mapa</div>
                  <code style={{ fontSize: '12px', background: t.BG2, padding: '4px 8px', borderRadius: '6px', color: t.TEXT }}>{ruta.mapa}</code>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {ruta.paradas.map((parada, idx) => {
                const esInicio = idx === 0;
                const esFinal = idx === ruta.paradas.length - 1;
                const hora = horas.length > idx ? horas[idx] : null;
                return (
                  <div key={`${parada}-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '10px 0', position: 'relative' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '28px', flexShrink: 0 }}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 800,
                        background: esInicio ? '#22c55e' : esFinal ? R : t.BG3,
                        color: esInicio || esFinal ? 'white' : t.TEXT2,
                        border: `1px solid ${esInicio || esFinal ? 'transparent' : t.BORDER}`,
                        zIndex: 2,
                      }}>
                        {idx + 1}
                      </div>
                      {idx < ruta.paradas.length - 1 && (
                        <div style={{ width: '2px', flex: 1, background: t.BORDER, marginTop: '4px', minHeight: '20px' }} />
                      )}
                    </div>
                    <div style={{ fontSize: '14px', color: t.TEXT, fontWeight: esInicio || esFinal ? 700 : 400, display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span>{parada}</span>
                      {hora && <span style={{ fontSize: '12px', color: t.TEXT2, fontWeight: 400 }}>({hora})</span>}
                      {esInicio && <span style={{ fontSize: '11px', color: '#22c55e', fontWeight: 600 }}>INICIO</span>}
                      {esFinal && <span style={{ fontSize: '11px', color: R, fontWeight: 600 }}>FIN</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
