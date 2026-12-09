import { useEffect, useState, useCallback, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const R = '#E30613';

export default function PDFViewer({ url, titulo, downloadName, onCerrar, temaOscuro = true }) {
  const isDark = temaOscuro;
  const BG = isDark ? '#090909' : '#ffffff';
  const BG2 = isDark ? 'rgba(18,18,20,0.95)' : '#ffffff';
  const BG3 = isDark ? 'rgba(32,32,36,0.96)' : '#f8fafc';
  const BORDER = isDark ? 'rgba(255,255,255,0.10)' : '#e5e7eb';
  const TEXT = isDark ? '#f9fafb' : '#111827';
  const TEXT2 = isDark ? '#d1d5db' : '#6b7280';

  const [numPages, setNumPages] = useState(null);
  const [pagina, setPagina] = useState(1);
  const [error, setError] = useState(null);
  const [baseWidth, setBaseWidth] = useState(0);
  const [zoom, setZoom] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const contenedorRef = useRef(null);
  const touchStartRef = useRef(null);
  const lastUpdateRef = useRef(0);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const medir = () => {
      if (contenedorRef.current) {
        setBaseWidth(contenedorRef.current.clientWidth - 16);
      }
    };
    medir();
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, []);

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
    setError(null);
  }, []);

  const onDocumentLoadError = useCallback((err) => {
    console.error('PDF load error:', err);
    setError('No se pudo cargar el PDF.');
  }, []);

  const irAnterior = () => setPagina((p) => Math.max(1, p - 1));
  const irSiguiente = () => setPagina((p) => Math.min(numPages || 1, p + 1));

  const zoomMas = () => setZoom((z) => Math.min(10, z + 0.25));
  const zoomMenos = () => setZoom((z) => Math.max(0.5, z - 0.25));
  const resetZoom = () => setZoom(1.0);

  const rotarDerecha = () => setRotation((r) => (r + 90) % 360);
  const rotarIzquierda = () => setRotation((r) => (r - 90 + 360) % 360);
  const resetRotation = () => setRotation(0);

  const handleTouchStart = useCallback((e) => {
    if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      touchStartRef.current = { dist, zoom };
    }
  }, [zoom]);

  const handleTouchMove = useCallback((e) => {
    if (e.touches.length === 2 && touchStartRef.current) {
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const newDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      const delta = newDist - touchStartRef.current.dist;
      const newZoom = Math.min(10, Math.max(0.5, touchStartRef.current.zoom + delta * 0.008));

      const now = Date.now();
      if (now - lastUpdateRef.current > 30) {
        setZoom(newZoom);
        lastUpdateRef.current = now;
      }
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    touchStartRef.current = null;
  }, []);

  const pageWidth = baseWidth * zoom;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: BG,
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        animation: 'fadein 0.2s ease',
        overscrollBehavior: 'none',
      }}
    >
      <div
        style={{
          background: BG2,
          borderBottom: '1px solid ' + BORDER,
          padding: 'calc(env(safe-area-inset-top) + 10px) 12px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backdropFilter: 'blur(14px)',
          flexShrink: 0,
          flexWrap: 'wrap',
        }}
      >
        <button
          onClick={onCerrar}
          aria-label="Volver"
          style={{
            width: '40px', height: '40px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: BG3, border: '1px solid ' + BORDER, borderRadius: '10px',
            color: TEXT, fontSize: '18px', cursor: 'pointer', flexShrink: 0,
          }}
        >
          ←
        </button>
        <div
          style={{
            fontWeight: 800, fontSize: '13px', color: TEXT,
            flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            minWidth: 0,
          }}
        >
          {titulo}
        </div>
        <a
          href={url}
          download={downloadName || true}
          aria-label="Descargar PDF"
          style={{
            width: '40px', height: '40px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: R, color: 'white', borderRadius: '10px',
            fontSize: '18px', textDecoration: 'none', flexShrink: 0,
          }}
        >
          ⬇
        </a>
      </div>

      <div
        ref={contenedorRef}
        style={{
          flex: 1,
          background: isDark ? '#1a1a1a' : '#525659',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          padding: '8px',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-x pan-y',
          overscrollBehavior: 'contain',
          position: 'relative',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {error ? (
          <div style={{ color: TEXT, padding: '2rem', textAlign: 'center', alignSelf: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚠️</div>
            <div style={{ fontWeight: 700, marginBottom: '8px' }}>{error}</div>
            <div style={{ fontSize: '13px', color: TEXT2, marginBottom: '16px' }}>
              Pulsa el botón ⬇ de descarga para abrir el PDF en tu dispositivo.
            </div>
            <a
              href={url}
              download={downloadName || true}
              style={{
                display: 'inline-block', padding: '10px 16px',
                background: R, color: 'white', borderRadius: '10px',
                fontSize: '13px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              ⬇ Descargar PDF
            </a>
          </div>
        ) : (
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div style={{ color: TEXT, padding: '2rem', textAlign: 'center', alignSelf: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>📄</div>
                <div style={{ fontSize: '13px' }}>Cargando PDF…</div>
              </div>
            }
          >
            {baseWidth > 0 && (
              <Page
                pageNumber={pagina}
                width={pageWidth}
                rotate={rotation}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                loading={
                  <div style={{ color: TEXT, padding: '1rem' }}>
                    Cargando página {pagina}…
                  </div>
                }
              />
            )}
          </Document>
        )}
      </div>

      {numPages && !error && (
        <div
          style={{
            background: BG2,
            borderTop: '1px solid ' + BORDER,
            padding: '8px 12px calc(env(safe-area-inset-bottom) + 8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexShrink: 0,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={irAnterior}
              disabled={pagina <= 1}
              aria-label="Página anterior"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: pagina <= 1 ? TEXT2 : TEXT, fontSize: '16px',
                cursor: pagina <= 1 ? 'default' : 'pointer',
                opacity: pagina <= 1 ? 0.5 : 1,
              }}
            >
              ‹
            </button>
            <span style={{ fontSize: '12px', color: TEXT, minWidth: '64px', textAlign: 'center', fontWeight: 700 }}>
              {pagina} / {numPages}
            </span>
            <button
              onClick={irSiguiente}
              disabled={pagina >= numPages}
              aria-label="Página siguiente"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: pagina >= numPages ? TEXT2 : TEXT, fontSize: '16px',
                cursor: pagina >= numPages ? 'default' : 'pointer',
                opacity: pagina >= numPages ? 0.5 : 1,
              }}
            >
              ›
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <button
              onClick={zoomMenos}
              aria-label="Reducir zoom"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '16px', cursor: 'pointer',
              }}
            >
              −
            </button>
            <button
              onClick={resetZoom}
              aria-label="Ajustar al ancho"
              style={{
                padding: '4px 10px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              Ajustar
            </button>
            <span style={{ fontSize: '12px', color: TEXT2, minWidth: '40px', textAlign: 'center' }}>
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={zoomMas}
              aria-label="Aumentar zoom"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '16px', cursor: 'pointer',
              }}
            >
              +
            </button>

            <span style={{ color: BORDER, margin: '0 4px' }}>|</span>

            <button
              onClick={rotarIzquierda}
              aria-label="Rotar izquierda"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '16px', cursor: 'pointer',
              }}
            >
              ↺
            </button>
            <button
              onClick={resetRotation}
              aria-label="Resetear rotación"
              style={{
                padding: '4px 10px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {rotation}°
            </button>
            <button
              onClick={rotarDerecha}
              aria-label="Rotar derecha"
              style={{
                width: '36px', height: '36px',
                background: BG3, border: '1px solid ' + BORDER, borderRadius: '8px',
                color: TEXT, fontSize: '16px', cursor: 'pointer',
              }}
            >
              ↻
            </button>
          </div>
        </div>
      )}
    </div>
  );
}