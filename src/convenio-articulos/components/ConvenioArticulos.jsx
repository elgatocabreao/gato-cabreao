import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaSearch, FaTimes, FaChevronDown, FaChevronRight, FaChevronLeft,
  FaBalanceScale, FaLightbulb, FaRobot, FaCopy, FaCheck, FaHandPointer,
} from 'react-icons/fa';
import { construirTema, R } from '../../cuadrante-laboral/constants/theme';
import { CAPITULOS } from '../constants/convenioData';
import { NOTAS } from '../constants/convenioNotas';
import { TITULOS_CAPITULO, CORRECCIONES_ARTICULO } from '../constants/convenioCorrecciones';

// Alto aproximado de la cabecera fija de la app, para que el contenido no quede tapado al hacer scroll.
const OFFSET_CABECERA = 130;

// Accesos rápidos (se ocultan solos si el id no existe en los datos).
const ACCESOS_RAPIDOS = [
  ['Jornada', 'art-14'],
  ['Descansos', 'art-15'],
  ['Horas extra', 'art-16'],
  ['Vacaciones', 'art-17'],
  ['Permisos', 'art-18'],
  ['Pagas extra', 'art-29'],
  ['Baja por enfermedad', 'art-32'],
  ['Faltas graves', 'art-50'],
  ['Sanciones', 'art-52'],
];

const ORD = { primera: '1ª', segunda: '2ª', tercera: '3ª', cuarta: '4ª', quinta: '5ª', sexta: '6ª', septima: '7ª', octava: '8ª' };

const norm = (s = '') => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const esMayus = (s) => s === s.toUpperCase() && s !== s.toLowerCase();
const frase = (s = '') => {
  const x = s.trim();
  if (!esMayus(x)) return x;
  const l = x.toLowerCase();
  return l.charAt(0).toUpperCase() + l.slice(1);
};

const corta = (a) =>
  a.id.startsWith('art-') ? `Art. ${a.num}` : `Disp. ${ORD[a.id.split('-').pop()] || ''}`.trim();

// ───────── Datos preparados una sola vez ─────────
const DATOS = CAPITULOS.map((cap) => ({
  ...cap,
  titulo: cap.num === 'Disp.' ? 'Disposiciones adicionales' : frase(TITULOS_CAPITULO[cap.id] || cap.titulo),
  articulos: cap.articulos.map((a) => {
    const c = CORRECCIONES_ARTICULO[a.id] || {};
    let texto = a.texto;
    if (c.quitarPrimerParrafo) texto = texto.split(/\n{2,}/).slice(1).join('\n\n');
    return { ...a, titulo: frase(c.titulo || a.titulo), texto };
  }),
}));

const PLANO = DATOS.flatMap((cap, capIdx) =>
  cap.articulos.map((a) => ({
    ...a,
    capIdx,
    capNum: cap.num,
    capTitulo: cap.titulo,
    normTitulo: norm(`${corta(a)} ${a.etiqueta} ${a.titulo}`),
    normTexto: norm(a.texto),
    normTodo: norm(`${corta(a)} ${a.etiqueta} ${a.titulo} ${a.texto}`),
  }))
);
const POR_ID = Object.fromEntries(PLANO.map((a) => [a.id, a]));

const rango = (cap) => {
  const nums = cap.articulos.filter((a) => a.id.startsWith('art-')).map((a) => parseInt(a.num, 10));
  if (!nums.length) return `${cap.articulos.length} disposiciones`;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  return min === max ? `Art. ${min}` : `Arts. ${min}–${max}`;
};

// ───────── Utilidades de resaltado ─────────
function Resaltar({ texto, terminos, fondo }) {
  if (!terminos.length) return texto;
  const n = norm(texto);
  if (n.length !== texto.length) return texto;
  const rangos = [];
  for (const term of terminos) {
    let i = n.indexOf(term);
    while (i !== -1) {
      rangos.push([i, i + term.length]);
      i = n.indexOf(term, i + term.length);
    }
  }
  if (!rangos.length) return texto;
  rangos.sort((a, b) => a[0] - b[0]);
  const fus = [rangos[0].slice()];
  for (const [a, b] of rangos.slice(1)) {
    const u = fus[fus.length - 1];
    if (a <= u[1]) u[1] = Math.max(u[1], b);
    else fus.push([a, b]);
  }
  const out = [];
  let pos = 0;
  fus.forEach(([a, b], k) => {
    if (a > pos) out.push(texto.slice(pos, a));
    out.push(
      <mark key={k} style={{ background: fondo, color: 'inherit', borderRadius: 3, padding: '0 1px' }}>
        {texto.slice(a, b)}
      </mark>
    );
    pos = b;
  });
  if (pos < texto.length) out.push(texto.slice(pos));
  return <>{out}</>;
}

function fragmento(item, terminos) {
  const txt = item.texto;
  for (const term of terminos) {
    const i = item.normTexto.indexOf(term);
    if (i >= 0) {
      const ini = Math.max(0, i - 60);
      return (ini > 0 ? '…' : '') + txt.slice(ini, ini + 200) + '…';
    }
  }
  return txt.slice(0, 160) + (txt.length > 160 ? '…' : '');
}

// ───────── Insignia "Art. 17" ─────────
function Insignia({ a, t }) {
  return (
    <span
      style={{
        minWidth: '62px', textAlign: 'center', flexShrink: 0, whiteSpace: 'nowrap',
        background: t.isDark ? 'rgba(227,6,19,0.18)' : 'rgba(227,6,19,0.09)',
        color: R, fontWeight: 800, fontSize: '11.5px', padding: '5px 8px', borderRadius: '8px',
      }}
    >
      {corta(a)}
    </span>
  );
}

function IconosNota({ id }) {
  const nota = NOTAS[id];
  if (!nota) return null;
  return (
    <>
      {nota.leyes?.length > 0 && <FaBalanceScale size={12} color="#2f5d9e" title="Incluye nota de ley superior" />}
      {nota.ejemplos?.length > 0 && <FaLightbulb size={12} color="#3d8b4a" title="Incluye ejemplo práctico" />}
    </>
  );
}

// ───────── Vista de lectura de un artículo ─────────
function Lector({ a, idx, t, terminos, onVolver, onIr, onPreguntar }) {
  const nota = NOTAS[a.id];
  const [copiado, setCopiado] = useState(false);
  const marca = t.isDark ? 'rgba(255,214,0,0.28)' : '#ffe58a';
  const azul = '#2f5d9e';
  const verde = '#3d8b4a';
  const prev = PLANO[idx - 1];
  const next = PLANO[idx + 1];

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(`${a.etiqueta}. ${a.titulo}\n\n${a.texto}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* sin permiso de portapapeles: no hacemos nada */
    }
  };

  const botonSec = {
    padding: '10px 14px', borderRadius: '10px', border: `1px solid ${t.BORDER}`, background: t.BG2,
    color: t.TEXT, fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
    display: 'inline-flex', alignItems: 'center', gap: '8px',
  };

  const botonNav = (item, sentido) => (
    <button
      type="button"
      onClick={() => item && onIr(item.id)}
      disabled={!item}
      style={{
        flex: 1, minWidth: 0, padding: '10px 12px', borderRadius: '12px', border: `1px solid ${t.BORDER}`,
        background: t.BG2, color: t.TEXT, cursor: item ? 'pointer' : 'default', opacity: item ? 1 : 0.35,
        textAlign: sentido === 'prev' ? 'left' : 'right', fontFamily: 'inherit',
      }}
    >
      <div style={{ fontSize: '10.5px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {sentido === 'prev' ? '← Anterior' : 'Siguiente →'}
      </div>
      <div style={{ fontSize: '12.5px', fontWeight: 600, marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {item ? `${corta(item)} · ${item.titulo}` : '—'}
      </div>
    </button>
  );

  return (
    <section>
      <button
        type="button"
        onClick={onVolver}
        style={{ ...botonSec, marginBottom: '14px', padding: '8px 12px', fontSize: '12.5px' }}
      >
        <FaChevronLeft size={11} /> Volver al índice
      </button>

      <article style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '18px', padding: '1.1rem 1.25rem', boxShadow: t.SHADOW }}>
        <div style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {a.capNum === 'Disp.' ? 'Disposiciones' : `Capítulo ${a.capNum}`} · {a.capTitulo}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', margin: '10px 0 14px' }}>
          <Insignia a={a} t={t} />
          <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: t.TEXT, lineHeight: 1.3, overflowWrap: 'break-word', minWidth: 0 }}>
            <Resaltar texto={a.titulo || '(sin título)'} terminos={terminos} fondo={marca} />
          </h2>
        </div>

        <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.TEXT2, marginBottom: '8px' }}>
          Texto literal del convenio
        </div>
        {a.texto.split(/\n{2,}/).map((p, i) => (
          <p key={i} style={{ margin: '0 0 12px', fontSize: '15px', lineHeight: 1.65, color: t.TEXT, whiteSpace: 'pre-line', overflowWrap: 'break-word' }}>
            <Resaltar texto={p} terminos={terminos} fondo={marca} />
          </p>
        ))}

        {nota?.leyes?.length > 0 && (
          <details open style={{ background: t.isDark ? 'rgba(47,93,158,0.18)' : '#eaf1fc', borderLeft: `4px solid ${azul}`, borderRadius: '10px', padding: '10px 14px', marginTop: '16px' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '13.5px', color: t.TEXT, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaBalanceScale size={13} color={azul} /> Ley superior
            </summary>
            <div style={{ fontSize: '11px', color: t.TEXT2, margin: '6px 0' }}>Nota informativa. No forma parte del convenio.</div>
            {nota.leyes.map((l, i) => (
              <div key={i} style={{ margin: '10px 0', fontSize: '14px', lineHeight: 1.55, color: t.TEXT }}>
                <strong>{l.norma}</strong>
                {l.mejora && (
                  <span style={{ marginLeft: '8px', fontSize: '10.5px', fontWeight: 800, background: azul, color: '#fff', padding: '2px 8px', borderRadius: '6px' }}>
                    Mejora el convenio
                  </span>
                )}
                <div style={{ whiteSpace: 'pre-line', marginTop: '2px' }}>{l.texto}</div>
              </div>
            ))}
            {nota.revisado && <div style={{ fontSize: '11px', color: t.TEXT2 }}>Revisado: {nota.revisado}</div>}
          </details>
        )}

        {nota?.ejemplos?.length > 0 && (
          <details open style={{ background: t.isDark ? 'rgba(61,139,74,0.18)' : '#eaf7ec', borderLeft: `4px solid ${verde}`, borderRadius: '10px', padding: '10px 14px', marginTop: '10px' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '13.5px', color: t.TEXT, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaLightbulb size={13} color={verde} /> Ejemplo práctico
            </summary>
            {nota.ejemplos.map((e, i) => (
              <div key={i} style={{ margin: '10px 0', fontSize: '14px', lineHeight: 1.55, color: t.TEXT }}>
                {e.titulo && <strong>{e.titulo}. </strong>}
                <span style={{ whiteSpace: 'pre-line' }}>{e.texto}</span>
              </div>
            ))}
          </details>
        )}

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '18px' }}>
          {onPreguntar && (
            <button type="button" onClick={() => onPreguntar(`¿Qué dice el ${a.etiqueta.toLowerCase()} del convenio?`)} style={botonSec}>
              <FaRobot size={13} color={R} /> Preguntar al Gato
            </button>
          )}
          <button type="button" onClick={copiar} style={botonSec}>
            {copiado ? <FaCheck size={12} color="#22c55e" /> : <FaCopy size={12} />} {copiado ? 'Copiado' : 'Copiar texto'}
          </button>
        </div>
      </article>

      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
        {botonNav(prev, 'prev')}
        {botonNav(next, 'next')}
      </div>
    </section>
  );
}

// ───────── Componente principal ─────────
export default function ConvenioArticulos({ temaOscuro, onPreguntar }) {
  const t = useMemo(() => construirTema(temaOscuro), [temaOscuro]);
  const [q, setQ] = useState('');
  const [abiertoId, setAbiertoId] = useState(null);
  const [plegados, setPlegados] = useState(() => new Set());
  const topRef = useRef(null);
  const filaRefs = useRef({});
  const ultimoId = useRef(null);

  const busqueda = useMemo(() => {
    const qn = norm(q).trim();
    if (qn.length < 2) return null;
    const m = qn.match(/^art(?:iculo)?s?\.?\s*(\d+)\s*(bis|ter)?$/);
    if (m) {
      const id = `art-${m[1]}${m[2] ? '-' + m[2] : ''}`;
      if (POR_ID[id]) return { terminos: [], lista: [POR_ID[id]] };
    }
    const terminos = qn.split(/\s+/);
    const lista = PLANO
      .filter((x) => terminos.every((term) => x.normTodo.includes(term)))
      .map((x) => ({ x, p: terminos.every((term) => x.normTitulo.includes(term)) ? 2 : 1 }))
      .sort((a, b) => b.p - a.p || a.x.capIdx - b.x.capIdx)
      .slice(0, 40)
      .map((r) => r.x);
    return { terminos, lista };
  }, [q]);

  // Al abrir un artículo, subir al inicio; al volver, recolocar la lista donde estaba.
  useEffect(() => {
    if (abiertoId) {
      const id = setTimeout(() => topRef.current?.scrollIntoView({ block: 'start' }), 30);
      return () => clearTimeout(id);
    }
    if (ultimoId.current) {
      const id = setTimeout(() => filaRefs.current[ultimoId.current]?.scrollIntoView({ block: 'center' }), 30);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [abiertoId]);

  if (!DATOS.length) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: t.TEXT2, fontSize: '14px' }}>
        Aún no hay artículos cargados. Falta generar convenioData.js con el script de extracción.
      </div>
    );
  }

  const abrir = (id) => {
    const a = POR_ID[id];
    ultimoId.current = id;
    if (a) {
      setPlegados((prev) => {
        const n = new Set(prev);
        n.delete(DATOS[a.capIdx].id);
        return n;
      });
    }
    setAbiertoId(id);
  };

  const toggleCapitulo = (id) =>
    setPlegados((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const hayPlegados = plegados.size > 0;
  const marca = t.isDark ? 'rgba(255,214,0,0.28)' : '#ffe58a';
  const terminosActuales = busqueda?.terminos || [];

  // ── Vista de lectura ──
  if (abiertoId && POR_ID[abiertoId]) {
    const idx = PLANO.findIndex((x) => x.id === abiertoId);
    return (
      <div ref={topRef} style={{ scrollMarginTop: OFFSET_CABECERA }}>
        <Lector
          a={POR_ID[abiertoId]}
          idx={idx}
          t={t}
          terminos={terminosActuales}
          onVolver={() => setAbiertoId(null)}
          onIr={abrir}
          onPreguntar={onPreguntar}
        />
      </div>
    );
  }

  // ── Vista de índice ──
  return (
    <section>
      {/* Buscador */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '12px', border: `1px solid ${t.BORDER}`, background: t.BG2, marginBottom: '12px' }}>
        <FaSearch color={t.TEXT2} size={14} />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar en el convenio: vacaciones, baja, art 18…"
          aria-label="Buscar en el convenio"
          style={{ border: 'none', background: 'transparent', fontSize: '14px', color: t.TEXT, width: '100%', outline: 'none', fontFamily: 'inherit' }}
        />
        {q && (
          <button type="button" onClick={() => setQ('')} aria-label="Limpiar búsqueda" style={{ background: 'none', border: 'none', color: t.TEXT2, cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0 4px' }}>
            <FaTimes />
          </button>
        )}
      </div>

      {busqueda ? (
        <>
          <h2 style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em', margin: '0 0 10px' }}>
            {busqueda.lista.length ? `${busqueda.lista.length} RESULTADO(S)` : 'SIN RESULTADOS. PRUEBA CON OTRA PALABRA.'}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {busqueda.lista.map((r) => (
              <button
                key={r.id}
                type="button"
                ref={(el) => { filaRefs.current[r.id] = el; }}
                onClick={() => abrir(r.id)}
                style={{ textAlign: 'left', background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '12px', padding: '12px 14px', cursor: 'pointer', color: t.TEXT, font: 'inherit' }}
              >
                <div style={{ fontSize: '11.5px', color: R, fontWeight: 700 }}>
                  {corta(r)} · {r.capNum === 'Disp.' ? 'Disposiciones' : `Capítulo ${r.capNum}`}
                </div>
                <div style={{ fontWeight: 700, fontSize: '14px', margin: '2px 0 4px' }}>
                  <Resaltar texto={r.titulo} terminos={busqueda.terminos} fondo={marca} />
                </div>
                <div style={{ fontSize: '12.5px', color: t.TEXT2, lineHeight: 1.45 }}>
                  <Resaltar texto={fragmento(r, busqueda.terminos)} terminos={busqueda.terminos} fondo={marca} />
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Ayuda: que se entienda que se puede tocar */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '10px 14px', borderRadius: '12px', background: t.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)', border: `1px solid ${t.BORDER}`, marginBottom: '14px' }}>
            <FaHandPointer size={14} color={R} style={{ marginTop: '2px', flexShrink: 0 }} />
            <div style={{ fontSize: '12.5px', color: t.TEXT, lineHeight: 1.5 }}>
              <strong>Toca cualquier artículo</strong> para leer su texto literal.{' '}
              <span style={{ color: t.TEXT2 }}>
                Los marcados con <FaBalanceScale size={11} color="#2f5d9e" style={{ verticalAlign: '-1px' }} /> incluyen nota de ley superior y con{' '}
                <FaLightbulb size={11} color="#3d8b4a" style={{ verticalAlign: '-1px' }} /> un ejemplo práctico.
              </span>
            </div>
          </div>

          {/* Accesos rápidos */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em', marginBottom: '8px' }}>ACCESOS RÁPIDOS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {ACCESOS_RAPIDOS.filter(([, id]) => POR_ID[id]).map(([etiqueta, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => abrir(id)}
                  style={{ padding: '7px 12px', borderRadius: '999px', border: `1px solid ${t.BORDER}`, background: t.BG2, color: t.TEXT, fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  {etiqueta}
                </button>
              ))}
            </div>
          </div>

          {/* Plegar / desplegar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ fontSize: '11px', color: t.TEXT2, fontWeight: 700, letterSpacing: '0.08em' }}>
              {DATOS.length} CAPÍTULOS · {PLANO.length} ARTÍCULOS
            </div>
            <button
              type="button"
              onClick={() => setPlegados(hayPlegados ? new Set() : new Set(DATOS.map((c) => c.id)))}
              style={{ background: 'none', border: 'none', color: R, fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', padding: '4px 0' }}
            >
              {hayPlegados ? 'Desplegar todo' : 'Plegar todo'}
            </button>
          </div>

          {/* Capítulos con sus artículos, todo a la vista */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {DATOS.map((cap) => {
              const plegado = plegados.has(cap.id);
              return (
                <div key={cap.id} style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '16px', overflow: 'hidden', boxShadow: t.SHADOW }}>
                  <button
                    type="button"
                    onClick={() => toggleCapitulo(cap.id)}
                    aria-expanded={!plegado}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', background: t.isDark ? 'rgba(255,255,255,0.03)' : '#fafafa', border: 'none', color: t.TEXT, font: 'inherit', textAlign: 'left', cursor: 'pointer' }}
                  >
                    <span style={{ width: '34px', height: '34px', borderRadius: '50%', background: R, color: '#fff', fontWeight: 800, fontSize: cap.num === 'Disp.' ? '10px' : '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {cap.num === 'Disp.' ? 'D' : cap.num}
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontWeight: 800, fontSize: '14px', lineHeight: 1.25 }}>{cap.titulo}</span>
                      <span style={{ display: 'block', fontSize: '11.5px', color: t.TEXT2, marginTop: '2px' }}>
                        {rango(cap)} · {cap.articulos.length} {cap.articulos.length === 1 ? 'artículo' : 'artículos'}
                      </span>
                    </span>
                    <FaChevronDown size={12} color={t.TEXT2} style={{ transition: 'transform 0.2s', transform: plegado ? 'none' : 'rotate(180deg)', flexShrink: 0 }} />
                  </button>

                  {!plegado && cap.articulos.map((a) => {
                    const item = POR_ID[a.id];
                    return (
                      <button
                        key={a.id}
                        type="button"
                        ref={(el) => { filaRefs.current[a.id] = el; }}
                        onClick={() => abrir(a.id)}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 14px', background: 'transparent', border: 'none', borderTop: `1px solid ${t.BORDER}`, color: t.TEXT, font: 'inherit', textAlign: 'left', cursor: 'pointer', scrollMarginTop: OFFSET_CABECERA }}
                      >
                        <Insignia a={item} t={t} />
                        <span style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: '13.5px', lineHeight: 1.3, overflowWrap: 'break-word' }}>
                          {a.titulo}
                        </span>
                        <IconosNota id={a.id} />
                        <FaChevronRight size={11} color={t.TEXT2} style={{ flexShrink: 0 }} />
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}