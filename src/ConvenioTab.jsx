import { useState, useMemo, memo, lazy, Suspense } from 'react';
import { FaEye, FaDownload, FaRobot, FaInfoCircle, FaMoneyBillWave, FaFilePdf } from 'react-icons/fa';
import PDFViewer from './PDFViewer';
import { ErrorBoundary } from './ErrorBoundary';
import { construirTema, R } from './cuadrante-laboral/constants/theme';

const ConvenioArticulos = lazy(() => import('./convenio-articulos/components/ConvenioArticulos'));
const TablasSalariales = lazy(() => import('./convenio-articulos/components/TablasSalariales'));

const PDF_URL = '/CONVENIO_COLECTIVO_ST_2024-2027.pdf';
const PDF_NOMBRE = 'CONVENIO_COLECTIVO_ST_2024-2027.pdf';

// Preguntas concretas, cada una apunta a un solo artículo (el RAG solo detecta uno por pregunta).
const PREGUNTAS_FRECUENTES = [
  {
    tema: 'Ámbito y duración',
    preguntas: [
      '¿A quién se aplica el convenio y en qué ámbito territorial?',
      '¿Cuánto dura el convenio y cómo se prorroga?',
    ],
  },
  {
    tema: 'Jornada laboral',
    preguntas: [
      '¿Cuál es mi jornada anual y cómo se computa por cuatrimestres?',
      '¿Cuáles son mis horarios de turno según mi categoría?',
      '¿Cuánto descanso tengo entre una jornada y otra?',
      '¿Qué son las horas extraordinarias y cómo se pagan?',
    ],
  },
  {
    tema: 'Vacaciones, permisos y excedencias',
    preguntas: [
      '¿Cuántos días de vacaciones tengo y cómo se abonan?',
      '¿Cuántos días de permiso tengo por matrimonio?',
      '¿Qué permiso tengo si hospitalizan a un familiar?',
      '¿Cuántos días tengo por fallecimiento de un familiar?',
      '¿Qué derechos tengo por lactancia?',
      '¿Cuánto dura el permiso por nacimiento de un hijo/a?',
      '¿Cómo funciona la excedencia voluntaria?',
    ],
  },
  {
    tema: 'Retribuciones',
    preguntas: [
      '¿Cómo se calcula mi salario base?',
      '¿Qué es el plus de actividad?',
      '¿Qué es el quebranto de moneda y a quién se paga?',
      '¿Qué plus me corresponde por trabajar de noche?',
      '¿Cómo se pagan las pagas extraordinarias?',
      '¿Cómo se retribuye la antigüedad (bienios y quinquenios)?',
    ],
  },
  {
    tema: 'Bajas y acción social',
    preguntas: [
      '¿Desde cuándo me paga la empresa el 100% si estoy de baja?',
      '¿Qué seguro de accidentes tiene la empresa?',
      '¿Tengo derecho a pases gratuitos del autobús?',
      '¿Qué ayuda hay para renovar el carnet de conducir?',
    ],
  },
  {
    tema: 'Condiciones de trabajo',
    preguntas: [
      '¿Qué pasa si me retiran el carnet de conducir?',
      '¿Quién es responsable si tengo un accidente con el autobús de la empresa?',
    ],
  },
  {
    tema: 'Régimen disciplinario',
    preguntas: [
      '¿Qué se considera falta leve, grave o muy grave?',
      '¿Qué sanciones puede imponer la empresa?',
      '¿Cuánto preaviso tengo que dar si dejo la empresa?',
    ],
  },
  {
    tema: 'Subrogación',
    preguntas: ['¿Qué pasa con mi puesto si cambia la empresa adjudicataria?'],
  },
];

export default function ConvenioTab({ temaOscuro, onPreguntar }) {
  const t = useMemo(() => construirTema(temaOscuro), [temaOscuro]);
  const [segmento, setSegmento] = useState('capitulos');
  const [pdfData, setPdfData] = useState(null);

  const esMesDeBolsaVacaciones = new Date().getMonth() === 7;
  const subtle = t.isDark ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.02)';

  const verPdfCompleto = () =>
    setPdfData({ url: PDF_URL, titulo: 'Convenio Colectivo 2024-2027', downloadName: PDF_NOMBRE });

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '1.25rem', paddingBottom: '130px', animation: 'fadein 0.3s ease' }}>
      {/* CABECERA */}
      <header style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '18px', padding: '1.25rem 1.5rem', marginBottom: '1.25rem', boxShadow: t.SHADOW }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <img src="/LOGO_CGT.png" alt="CGT" style={{ height: '40px', opacity: t.isDark ? 0.9 : 1, filter: t.isDark ? 'brightness(1.1)' : 'none' }} />
          <div style={{ flex: 1, minWidth: '180px' }}>
            <h1 style={{ fontWeight: 800, fontSize: '18px', letterSpacing: '-0.3px', color: t.TEXT, margin: 0 }}>
              Convenio Colectivo <span style={{ color: R }}>2024–2027</span>
            </h1>
            <div style={{ fontSize: '13px', color: t.TEXT2, marginTop: '2px' }}>Salamanca de Transportes SA · Grupo Ruiz</div>
          </div>
        </div>
        <p style={{ margin: '12px 0 0', fontSize: '13px', color: t.TEXT2, lineHeight: 1.5 }}>
          Consulta el texto íntegro del convenio por capítulos y artículos, las tablas salariales y las dudas más frecuentes.
        </p>

        {esMesDeBolsaVacaciones && (
          <div style={{ marginTop: '14px', padding: '12px 16px', borderRadius: '10px', background: subtle, border: `1px solid ${t.BORDER}`, display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <FaMoneyBillWave size={14} color={R} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '13.5px', color: t.TEXT, fontWeight: 500 }}>
              Bolsa de vacaciones: <strong style={{ fontWeight: 800 }}>665,89 €</strong>
            </span>
          </div>
        )}
      </header>

      {/* SEGMENTOS: Capítulos · Tablas Salariales · Preguntas Frecuentes */}
      <nav
        aria-label="Secciones del convenio"
        style={{ display: 'flex', background: t.isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6', borderRadius: '12px', padding: '4px', marginBottom: '1.25rem', gap: '4px' }}
      >
        <SegmentBtn label="Indice" activo={segmento === 'capitulos'} onClick={() => setSegmento('capitulos')} t={t} />
        <SegmentBtn label="Tablas Salariales" activo={segmento === 'salarios'} onClick={() => setSegmento('salarios')} t={t} />
        <SegmentBtn label="Preguntas Frecuentes" activo={segmento === 'preguntas'} onClick={() => setSegmento('preguntas')} t={t} />
      </nav>

      {segmento === 'capitulos' && (
        <ErrorBoundary temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: t.TEXT2, fontSize: '14px' }}>Cargando el convenio…</div>}>
            <ConvenioArticulos temaOscuro={temaOscuro} onPreguntar={onPreguntar} />
          </Suspense>
        </ErrorBoundary>
      )}

      {segmento === 'salarios' && (
        <ErrorBoundary temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: t.TEXT2, fontSize: '14px' }}>Cargando tablas salariales…</div>}>
            <TablasSalariales temaOscuro={temaOscuro} />
          </Suspense>
        </ErrorBoundary>
      )}

      {segmento === 'preguntas' && <PanelPreguntas t={t} onPreguntar={onPreguntar} />}

      {/* CONVENIO COMPLETO EN PDF (abajo, para todas las pestañas) */}
      <section style={{ marginTop: '28px', background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '18px', padding: '1.1rem 1.25rem', boxShadow: t.SHADOW }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: t.isDark ? 'rgba(227,6,19,0.18)' : 'rgba(227,6,19,0.08)', color: R, fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <FaFilePdf />
          </div>
          <div style={{ flex: 1, minWidth: '190px' }}>
            <div style={{ fontWeight: 700, fontSize: '15px', color: t.TEXT }}>Convenio completo en PDF</div>
            <div style={{ fontSize: '12.5px', color: t.TEXT2, marginTop: '2px' }}>El documento oficial íntegro, con sus anexos.</div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <button
              type="button"
              onClick={verPdfCompleto}
              style={{ padding: '9px 16px', background: 'transparent', color: t.TEXT, border: `1px solid ${t.BORDER}`, borderRadius: '10px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px', fontFamily: 'inherit' }}
            >
              <FaEye size={13} /> Ver PDF
            </button>
            <a
              href={PDF_URL}
              download={PDF_NOMBRE}
              style={{ padding: '9px 16px', background: R, color: '#fff', borderRadius: '10px', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '7px', textDecoration: 'none' }}
            >
              <FaDownload size={13} /> Descargar
            </a>
          </div>
        </div>
      </section>

      {/* PIE INFORMATIVO */}
      <div style={{ marginTop: '16px', padding: '14px 18px', borderRadius: '12px', textAlign: 'center', fontSize: '12.5px', color: t.TEXT2, border: `1px solid ${t.BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <FaInfoCircle size={12} style={{ opacity: 0.7, flexShrink: 0 }} />
        El asistente de IA CGT BUS responde con base en el Convenio Colectivo.
      </div>

      {pdfData && (
        <PDFViewer
          url={pdfData.url}
          titulo={pdfData.titulo}
          downloadName={pdfData.downloadName}
          onCerrar={() => setPdfData(null)}
          temaOscuro={temaOscuro}
        />
      )}
    </main>
  );
}

const SegmentBtn = memo(({ label, activo, onClick, t }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={activo}
    style={{
      flex: 1, minWidth: 0, padding: '10px 4px', borderRadius: '10px', border: 'none',
      fontSize: 'clamp(11px, 2.9vw, 13.5px)', fontWeight: activo ? 700 : 500, cursor: 'pointer',
      background: activo ? (t.isDark ? 'rgba(255,255,255,0.12)' : '#ffffff') : 'transparent',
      color: activo ? t.TEXT : t.TEXT2,
      boxShadow: activo ? (t.isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.06)') : 'none',
      transition: 'all 0.2s', textAlign: 'center', lineHeight: 1.2, fontFamily: 'inherit',
    }}
  >
    {label}
  </button>
));
SegmentBtn.displayName = 'SegmentBtn';

function PanelPreguntas({ t, onPreguntar }) {
  return (
    <section>
      <p style={{ fontSize: '13px', color: t.TEXT2, margin: '0 0 16px', lineHeight: 1.5 }}>
        Toca una pregunta y el Gato Cabreado te responde con base en el convenio.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {PREGUNTAS_FRECUENTES.map((g) => (
          <div key={g.tema}>
            <h2 style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em', margin: '0 0 8px', textTransform: 'uppercase' }}>
              {g.tema}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {g.preguntas.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPreguntar(p)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left',
                    background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '12px',
                    padding: '12px 14px', fontSize: '13.5px', color: t.TEXT, cursor: 'pointer',
                    fontWeight: 500, fontFamily: 'inherit', boxShadow: t.SHADOW,
                  }}
                >
                  <FaRobot size={13} color={R} style={{ flexShrink: 0 }} />
                  {p}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}