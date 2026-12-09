import React, { useState, useEffect, useMemo } from 'react';
import {
  FaBolt, FaRegCalendarCheck, FaRegCalendarAlt, FaFlag,
  FaArchive, FaBus, FaUmbrellaBeach, FaRegClock, FaShareSquare,
} from 'react-icons/fa';
import { supabase } from '../../supabase';
import {
  calcularHorasPorRango, formatearHM, duracionDelDia,
  jornadaAnualMinutos, topeMinutosComplementarias,
} from '../utils/hoursCalculator';
import { calcularComputoCuatrimestral, margenRecuperableHoras } from '../utils/computoCuatrimestral';
import { construirTema, GREEN, AMBER, font, estiloInput, COLOR_TURNO } from '../constants/theme';
import { CATEGORIAS_CON_ELECCIONES } from '../utils/categoriasElecciones';
import ExportarView from './ExportarView';

// Debe coincidir con los ids usados en el desplegable "Motivo" de DiaModal.jsx
const MOTIVOS_PL_LABELS = {
  nacimiento_cuidado_menor: 'Nacimiento y cuidado de menor',
  matrimonio: 'Matrimonio',
  fallecimiento_enfermedad_familiar: 'Fallecimiento/enfermedad grave de familiar',
  traslado_domicilio: 'Traslado de domicilio',
  deber_inexcusable: 'Deber inexcusable',
  otro: 'Otro',
};

// Id del turno de vacaciones tal como está en el catálogo de turnos.
const TURNO_ID_VACACIONES = 'V';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Convierte un hex (#rrggbb o #rgb) en una cadena rgba con la opacidad dada. */
function hexToRgba(hex, alpha) {
  if (!hex || typeof hex !== 'string') return `rgba(148,163,184,${alpha})`;
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const bigint = parseInt(full, 16);
  if (Number.isNaN(bigint)) return `rgba(148,163,184,${alpha})`;
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** 1780 → "1.780" (el separador de miles de es-ES no se aplica a 4 cifras). */
function conPuntosMiles(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Agrupa una lista de fechas ISO (YYYY-MM-DD) ordenadas ascendentemente en
 * periodos de días consecutivos. Se usa para reconstruir las quincenas de
 * vacaciones a partir de los días reales marcados con turno "V" en el cuadrante.
 */
function agruparFechasConsecutivas(fechasOrdenadas) {
  const periodos = [];
  let inicio = null;
  let anterior = null;

  for (const fecha of fechasOrdenadas) {
    if (inicio === null) {
      inicio = fecha;
    } else {
      const siguiente = new Date(anterior + 'T00:00:00');
      siguiente.setDate(siguiente.getDate() + 1);
      const siguienteEsperada = siguiente.toISOString().slice(0, 10);
      if (fecha !== siguienteEsperada) {
        periodos.push({ inicio, fin: anterior });
        inicio = fecha;
      }
    }
    anterior = fecha;
  }
  if (inicio !== null) periodos.push({ inicio, fin: anterior });
  return periodos;
}

/** "2026-04-02" → "02 abr 2026" (corto, para que quepa en una línea en móvil). */
function fechaCorta(fechaStr) {
  return new Date(fechaStr + 'T00:00:00')
    .toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
    .replace(/\./g, '');
}

/** Acorta los nombres de festivo largos: "(trasladado desde domingo)" → "(trasl.)". */
function abreviarFestivo(nombre = '') {
  return nombre.replace(/\s*\(trasladado desde [^)]+\)/i, ' (trasl.)');
}

// ---------------------------------------------------------------------------
// Componentes visuales
// ---------------------------------------------------------------------------

/** Píldora de turno con efecto cristal (fondo translúcido del color del turno). */
function PildoraTurno({ sigla, colorHex, tema, nombre }) {
  if (!sigla) return null;
  const color = colorHex || (tema?.TEXT2 ?? '#94a3b8');
  return (
    <span
      title={nombre || undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        padding: '3px 9px', borderRadius: '999px', fontSize: '11px', fontWeight: 700,
        letterSpacing: '0.02em', color,
        background: hexToRgba(color, tema?.isDark ? 0.16 : 0.12),
        border: `1px solid ${hexToRgba(color, 0.38)}`,
        boxShadow: `0 2px 6px ${hexToRgba(color, 0.18)}, inset 0 1px 0 rgba(255,255,255,0.14)`,
        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', whiteSpace: 'nowrap',
      }}
    >
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, boxShadow: `0 0 5px ${color}`, flexShrink: 0 }} />
      {sigla}
    </span>
  );
}

/** Tarjeta base: borde fino, sombra suave y un velo de brillo sutil arriba a la izquierda. */
function Panel({ tema, children, style, acento }) {
  return (
    <div
      style={{
        position: 'relative', overflow: 'hidden', borderRadius: '20px', padding: '16px',
        background: tema.BG2,
        border: `1px solid ${acento ? hexToRgba(acento, 0.35) : tema.BORDER}`,
        boxShadow: tema.SHADOW,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: tema.isDark
            ? 'linear-gradient(160deg, rgba(255,255,255,0.05), rgba(255,255,255,0) 55%)'
            : 'linear-gradient(160deg, rgba(255,255,255,0.7), rgba(255,255,255,0) 55%)',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}

/** Título de sección: icono + texto a la izquierda, contenido opcional a la derecha. */
function Titulo({ tema, icono, children, derecha }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0, fontSize: '15px', fontWeight: 800, color: tema.TEXT, letterSpacing: '-0.01em' }}>
        {icono && <span style={{ display: 'flex', color: tema.R, fontSize: '14px' }}>{icono}</span>}
        {children}
      </h2>
      {derecha}
    </div>
  );
}

/** Barra de progreso con pista coloreada visible ("lo que falta" tiene color y borde definido). */
function Barra({ pct, color, tema, alto = 8, sobreOscuro = false }) {
  const clampedPct = Math.max(0, Math.min(100, Number(pct) || 0));
  const colorPista = sobreOscuro
    ? 'rgba(255, 255, 255, 0.22)'
    : hexToRgba(color, tema?.isDark ? 0.22 : 0.16);
  const bordePista = sobreOscuro
    ? 'rgba(255, 255, 255, 0.32)'
    : hexToRgba(color, tema?.isDark ? 0.35 : 0.28);

  return (
    <div
      style={{
        height: `${alto}px`,
        width: '100%',
        borderRadius: '999px',
        background: colorPista,
        border: `1px solid ${bordePista}`,
        overflow: 'hidden',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${clampedPct}%`,
          borderRadius: '999px',
          background: sobreOscuro
            ? 'linear-gradient(90deg, #60a5fa, #38bdf8)'
            : `linear-gradient(90deg, ${hexToRgba(color, 0.85)}, ${color})`,
          boxShadow: clampedPct > 0 ? `0 0 8px ${hexToRgba(color, 0.55)}` : 'none',
          transition: 'width 0.3s ease',
        }}
      />
    </div>
  );
}

/** Campo de fecha con icono de calendario. */
function CampoFecha({ label, value, onChange, tema }) {
  return (
    <div style={{ flex: '1 1 130px', minWidth: 0 }}>
      <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: tema.TEXT2, marginBottom: '5px' }}>{label}</label>
      <div style={{ position: 'relative', width: '100%' }}>
        <FaRegCalendarAlt size={12} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: tema.TEXT2, pointerEvents: 'none', zIndex: 1 }} />
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            ...estiloInput(tema),
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
            paddingLeft: '28px',
            paddingRight: '6px',
            minWidth: 0,
            fontSize: '13px',
            WebkitAppearance: 'none',
          }}
        />
      </div>
    </div>
  );
}

/**
 * @param {{
 *   perfil?: { id?: string, nombre?: string },
 *   userId: string,
 *   cuadranteId: string,
 *   catalogoTurnos: Record<string, {sigla,nombre,colorHex,duracionMinutos}>,
 *   categoriaId: string,
 *   temaOscuro: boolean,
 * }} props
 *
 * Este componente carga sus propios datos por rango de fechas (no depende del
 * `diasPorFecha` del calendario), así el año mostrado en Informes es siempre el
 * que elijas aquí, sin importar qué año esté navegando el calendario.
 */
export default function InformesView({ perfil, userId, cuadranteId, catalogoTurnos, categoriaId, temaOscuro }) {
  const tema = construirTema(temaOscuro);
  const hoy = new Date();
  const añoActual = hoy.getFullYear();
  const primerDiaAnio = `${añoActual}-01-01`;
  const ultimoDiaAnio = `${añoActual}-12-31`;

  const [fechaInicio, setFechaInicio] = useState(primerDiaAnio);
  const [fechaFin, setFechaFin] = useState(ultimoDiaAnio);
  const [mostrarExportar, setMostrarExportar] = useState(false);

  // Rango de años navegable: desde 1 año atrás hasta 5 años por delante (idéntico a la pestaña Ciclo GL).
  const AÑO_MIN = añoActual - 1;
  const AÑO_MAX = añoActual + 5;
  const [añoCuatrimestre, setAñoCuatrimestre] = useState(añoActual);

  function navegarAñoCuatrimestre(delta) {
    const nuevo = Math.min(AÑO_MAX, Math.max(AÑO_MIN, añoCuatrimestre + delta));
    cambiarAñoCuatrimestre(nuevo);
  }

  const CUATRIMESTRES_RANGOS = useMemo(() => ([
    { nombre: '1º Cuatr.', inicio: `${añoCuatrimestre}-01-01`, fin: `${añoCuatrimestre}-04-30` },
    { nombre: '2º Cuatr.', inicio: `${añoCuatrimestre}-05-01`, fin: `${añoCuatrimestre}-08-31` },
    { nombre: '3º Cuatr.', inicio: `${añoCuatrimestre}-09-01`, fin: `${añoCuatrimestre}-12-31` },
  ]), [añoCuatrimestre]);

  function seleccionarCuatrimestre(rango) {
    setFechaInicio(rango.inicio);
    setFechaFin(rango.fin);
  }

  // Al elegir el año del cómputo cuatrimestral, el rango por defecto pasa a ser del
  // 1 de enero al 31 de diciembre de ese año (los campos Desde/Hasta se actualizan solos).
  function cambiarAñoCuatrimestre(nuevoAño) {
    setAñoCuatrimestre(nuevoAño);
    setFechaInicio(`${nuevoAño}-01-01`);
    setFechaFin(`${nuevoAño}-12-31`);
  }

  // Carga propia de datos: desde el más antiguo entre "fechaInicio" y el 1-enero del
  // año cuatrimestral, hasta el más reciente entre "fechaFin" y el 31-diciembre.
  const rangoCargaInicio = useMemo(
    () => [fechaInicio, `${añoCuatrimestre}-01-01`].filter(Boolean).sort()[0],
    [fechaInicio, añoCuatrimestre]
  );
  const rangoCargaFin = useMemo(() => {
    const candidatos = [fechaFin, `${añoCuatrimestre}-12-31`].filter(Boolean).sort();
    return candidatos[candidatos.length - 1];
  }, [fechaFin, añoCuatrimestre]);

  const [diasPorFechaLocal, setDiasPorFechaLocal] = useState({});
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');

  // Histórico completo (todos los años guardados) de líneas y vacaciones.
  const muestraHistoricoElecciones = CATEGORIAS_CON_ELECCIONES.has(categoriaId);
  const [historicoLineas, setHistoricoLineas] = useState([]);
  const [historicoVacaciones, setHistoricoVacaciones] = useState([]);
  const [historicoPeriodosPorAnio, setHistoricoPeriodosPorAnio] = useState({});
  const [historicoVacacionesCalendario, setHistoricoVacacionesCalendario] = useState([]);
  const [cargandoHistorico, setCargandoHistorico] = useState(true);
  const [errorHistorico, setErrorHistorico] = useState('');

  useEffect(() => {
    if (!userId || !cuadranteId) { setCargandoHistorico(false); return; }
    let cancelado = false;

    async function cargarHistorico() {
      setCargandoHistorico(true);
      setErrorHistorico('');

      if (muestraHistoricoElecciones) {
        // Categorías con sistema de elección (agente-unico): carga elecciones_lineas, elecciones_vacaciones y los periodos V
        const [lineasRes, vacRes] = await Promise.all([
          supabase.from('elecciones_lineas').select('*').eq('user_id', userId).order('anio', { ascending: false }),
          supabase.from('elecciones_vacaciones').select('*').eq('user_id', userId).order('anio', { ascending: false }),
        ]);

        if (cancelado) return;

        if (lineasRes.error || vacRes.error) {
          setErrorHistorico('Error cargando el histórico: ' + (lineasRes.error?.message || vacRes.error?.message));
          setCargandoHistorico(false);
          return;
        }

        const lineas = lineasRes.data ?? [];
        const vacaciones = vacRes.data ?? [];
        setHistoricoLineas(lineas);
        setHistoricoVacaciones(vacaciones);

        const añosUnicos = Array.from(new Set([
          ...lineas.map((l) => l.anio),
          ...vacaciones.map((v) => v.anio),
        ]));

        if (añosUnicos.length === 0) {
          setHistoricoPeriodosPorAnio({});
          setCargandoHistorico(false);
          return;
        }

        const resultadosTurnos = await Promise.all(
          añosUnicos.map((anio) =>
            supabase.from('turnos').select('fecha')
              .eq('cuadrante_id', cuadranteId)
              .eq('turno_oficial_id', TURNO_ID_VACACIONES)
              .gte('fecha', `${anio}-01-01`).lte('fecha', `${anio}-12-31`)
              .order('fecha', { ascending: true })
          )
        );

        if (cancelado) return;

        const mapaPeriodos = {};
        añosUnicos.forEach((anio, i) => {
          const fechas = (resultadosTurnos[i]?.data ?? []).map((f) => f.fecha);
          mapaPeriodos[anio] = agruparFechasConsecutivas(fechas);
        });
        setHistoricoPeriodosPorAnio(mapaPeriodos);
      } else {
        // Categorías sin elecciones (movilidad-control, talleres, guardas, etc.):
        // Lee directamente los turnos 'V' guardados en el calendario para todos los años del cuadrante
        const { data: turnosV, error: errV } = await supabase
          .from('turnos')
          .select('fecha')
          .eq('cuadrante_id', cuadranteId)
          .eq('turno_oficial_id', TURNO_ID_VACACIONES)
          .order('fecha', { ascending: true });

        if (cancelado) return;

        if (errV) {
          setErrorHistorico('Error cargando las vacaciones: ' + errV.message);
          setCargandoHistorico(false);
          return;
        }

        const fechas = (turnosV ?? []).map((t) => t.fecha);
        const aniosUnicos = Array.from(new Set(fechas.map((f) => parseInt(f.slice(0, 4), 10)))).sort((a, b) => b - a);

        const lista = aniosUnicos.map((anio) => {
          const fechasDelAnio = fechas.filter((f) => f.startsWith(`${anio}-`));
          return {
            anio,
            periodos: agruparFechasConsecutivas(fechasDelAnio),
            totalDias: fechasDelAnio.length,
          };
        });

        setHistoricoVacacionesCalendario(lista);
      }

      setCargandoHistorico(false);
    }

    cargarHistorico();
    return () => { cancelado = true; };
  }, [userId, cuadranteId, muestraHistoricoElecciones]);

  const historicoPorAnio = useMemo(() => {
    const años = Array.from(new Set([
      ...historicoLineas.map((l) => l.anio),
      ...historicoVacaciones.map((v) => v.anio),
    ])).sort((a, b) => b - a);

    return años.map((anio) => ({
      anio,
      linea: historicoLineas.find((l) => l.anio === anio) || null,
      vacaciones: historicoVacaciones.find((v) => v.anio === anio) || null,
      periodos: historicoPeriodosPorAnio[anio] || [],
    }));
  }, [historicoLineas, historicoVacaciones, historicoPeriodosPorAnio]);

  useEffect(() => {
    if (!userId || !cuadranteId || !rangoCargaInicio || !rangoCargaFin) return;
    let cancelado = false;

    async function cargar() {
      setCargandoDatos(true);
      setErrorCarga('');
      const [turnosRes, extrasRes] = await Promise.all([
        supabase.from('turnos').select('*')
          .eq('cuadrante_id', cuadranteId)
          .gte('fecha', rangoCargaInicio).lte('fecha', rangoCargaFin),
        supabase.from('horas_extraordinarias')
          .select('fecha, turno_id, horas')
          .eq('user_id', userId)
          .gte('fecha', rangoCargaInicio).lte('fecha', rangoCargaFin),
      ]);

      if (cancelado) return;
      if (turnosRes.error) { setErrorCarga('Error cargando el informe: ' + turnosRes.error.message); setCargandoDatos(false); return; }

      const extrasPorFecha = {};
      (extrasRes.data ?? []).forEach((e) => { extrasPorFecha[e.fecha] = e.turno_id; });

      const mapa = {};
      for (const fila of turnosRes.data ?? []) {
        mapa[fila.fecha] = {
          fecha: fila.fecha,
          turnoOficialId: fila.turno_oficial_id,
          turnoGeneradoId: fila.turno_generado_id,
          turnoRealId: fila.turno_real_id,
          turnoExtraId: fila.turno_extra_id ?? extrasPorFecha[fila.fecha] ?? null,
          motivoPermiso: fila.motivo_permiso ?? null,
          numeroBus: fila.numero_bus ?? null,
          duracionManualMinutos: fila.duracion_manual_minutos,
          notas: fila.notas,
          origen: fila.origen,
          esHorasExtraordinarias: fila.es_horas_extraordinarias ?? false,
        };
      }
      setDiasPorFechaLocal(mapa);
      setCargandoDatos(false);
    }

    cargar();
    return () => { cancelado = true; };
  }, [userId, cuadranteId, rangoCargaInicio, rangoCargaFin]);

  const diasPorFecha = diasPorFechaLocal;

  const resultado = useMemo(
    () => calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin),
    [diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin]
  );

  const cuatrimestres = useMemo(
    () => calcularComputoCuatrimestral(diasPorFecha, catalogoTurnos, categoriaId, añoCuatrimestre),
    [diasPorFecha, catalogoTurnos, categoriaId, añoCuatrimestre]
  );

  // Horas de un turno usando duracionDelDia (misma lógica que el resto de la app)
  const horasDeTurno = (turnoId, fechaStr) => {
    if (!turnoId || !categoriaId || !fechaStr) return 0;
    const diaFalso = { turnoOficialId: turnoId, fecha: fechaStr, duracionManualMinutos: null };
    const minutos = duracionDelDia(diaFalso, categoriaId);
    if (!minutos || minutos <= 0) return 0;
    return Math.round((minutos / 60) * 100) / 100;
  };

  // Categorías con tope de horas complementarias (fin de semana/festivo: 60 % sobre 760 h
  // = 456 h) usan "complementarias" (las extraordinarias les están prohibidas); el resto,
  // "extraordinarias" con tope de 80 h.
  const topeComplementariasMin = topeMinutosComplementarias(categoriaId);
  const esComplementarias = topeComplementariasMin > 0;
  const nombreHE = esComplementarias ? 'horas complementarias' : 'horas extraordinarias';
  const limiteExtraAnual = esComplementarias ? Math.round((topeComplementariasMin / 60) * 100) / 100 : 80;

  // Horas extraordinarias/complementarias del año del cómputo cuatrimestral
  const horasExtraAnuales = useMemo(() => {
    let total = 0;
    const inicioAño = `${añoCuatrimestre}-01-01`;
    const finAño = `${añoCuatrimestre}-12-31`;
    for (const [fechaStr, dia] of Object.entries(diasPorFecha)) {
      if (fechaStr < inicioAño || fechaStr > finAño) continue;
      if (dia?.esHorasExtraordinarias && dia?.turnoExtraId) {
        total += horasDeTurno(dia.turnoExtraId, fechaStr);
      }
    }
    return Math.round(total * 100) / 100;
  }, [diasPorFecha, categoriaId, añoCuatrimestre]);

  const horasExtraRestantes = Math.max(0, Math.round((limiteExtraAnual - horasExtraAnuales) * 100) / 100);
  const porcentajeExtraAnual = Math.min(100, Math.round((horasExtraAnuales / limiteExtraAnual) * 100));

  // Horas extraordinarias del período seleccionado
  const horasExtraPeriodo = useMemo(() => {
    let totalHoras = 0;
    let diasExtra = 0;

    for (const [fechaStr, dia] of Object.entries(diasPorFecha)) {
      if (fechaStr >= fechaInicio && fechaStr <= fechaFin) {
        if (dia?.esHorasExtraordinarias && dia?.turnoExtraId) {
          const horas = horasDeTurno(dia.turnoExtraId, fechaStr);
          if (horas > 0) {
            totalHoras += horas;
            diasExtra++;
          }
        }
      }
    }

    return { horas: Math.round(totalHoras * 100) / 100, dias: diasExtra };
  }, [diasPorFecha, categoriaId, fechaInicio, fechaFin]);

  // Detalle de días con horas extra
  const diasConHorasExtra = useMemo(() => {
    const lista = [];

    for (const [fechaStr, dia] of Object.entries(diasPorFecha)) {
      if (fechaStr >= fechaInicio && fechaStr <= fechaFin) {
        if (dia?.esHorasExtraordinarias && dia?.turnoExtraId) {
          const turnoOficial = catalogoTurnos[dia.turnoOficialId];
          const turnoExtra = catalogoTurnos[dia.turnoExtraId];
          const horas = horasDeTurno(dia.turnoExtraId, fechaStr);

          if (horas > 0) {
            lista.push({
              fecha: fechaStr,
              fechaFormateada: fechaCorta(fechaStr),
              turnoOficial: turnoOficial?.sigla || '—',
              turnoOficialNombre: turnoOficial?.nombre || '—',
              turnoOficialColor: turnoOficial?.colorHex || null,
              turnoExtra: turnoExtra?.sigla || '—',
              turnoExtraNombre: turnoExtra?.nombre || '—',
              turnoExtraColor: turnoExtra?.colorHex || null,
              horas,
            });
          }
        }
      }
    }
    return lista;
  }, [diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin]);

  // Días de permiso legal (PL) del período, con desglose por motivo
  const permisosPLPeriodo = useMemo(() => {
    let total = 0;
    const porMotivo = new Map();

    for (const [fechaStr, dia] of Object.entries(diasPorFecha)) {
      if (dia?.turnoOficialId !== 'PL') continue;
      if (fechaStr < fechaInicio || fechaStr > fechaFin) continue;

      total += 1;
      const motivoId = dia.motivoPermiso || null;
      const etiqueta = motivoId ? (MOTIVOS_PL_LABELS[motivoId] || motivoId) : 'Sin motivo indicado';
      porMotivo.set(etiqueta, (porMotivo.get(etiqueta) || 0) + 1);
    }

    return {
      total,
      desglose: Array.from(porMotivo.entries())
        .map(([etiqueta, dias]) => ({ etiqueta, dias }))
        .sort((a, b) => b.dias - a.dias),
    };
  }, [diasPorFecha, fechaInicio, fechaFin]);

  // Jornada anual de la categoría (1.780 h en general, 760 h en fin de semana/festivo)
  const jornadaMinutos = jornadaAnualMinutos(categoriaId);
  const jornadaHorasTxt = conPuntosMiles(jornadaMinutos / 60);
  const porcentajeJornadaAnual = Math.min(100, Math.round((resultado.totalMinutos / jornadaMinutos) * 100));

  // Margen de horas recuperables del cómputo cuatrimestral, ya proporcional a la jornada
  // de la categoría (16 h en general; unas 6,8 h en fin de semana/festivo).
  const margenRecuperable = margenRecuperableHoras(categoriaId);

  const rangoValido = fechaInicio && fechaFin && fechaInicio <= fechaFin;
  const fila = (i) => ({ borderTop: i === 0 ? 'none' : `1px solid ${tema.BORDER}` });
  const numero = { fontVariantNumeric: 'tabular-nums', textAlign: 'right' };

  const estiloFlechaAño = (deshabilitada) => ({
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: tema.BG3,
    color: tema.TEXT,
    border: `1px solid ${tema.BORDER}`,
    fontSize: '20px',
    fontWeight: 700,
    cursor: deshabilitada ? 'default' : 'pointer',
    opacity: deshabilitada ? 0.35 : 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.15s ease',
    boxShadow: tema.isDark ? '0 2px 6px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.05)',
  });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: font }}>
      {/* ------------------------------------------------------------------ */}
      {/* Configuración del informe                                           */}
      {/* ------------------------------------------------------------------ */}
      <Panel tema={tema}>
        <Titulo tema={tema} icono={<FaRegClock />}>
          Periodo a calcular
        </Titulo>

        {/* Año del cómputo cuatrimestral con selector idéntico al de la pestaña Ciclo GL */}
        <div style={{ textAlign: 'center', margin: '4px 0 14px' }}>
          <p style={{ margin: '0 0 6px', fontSize: '11px', fontWeight: 700, color: tema.TEXT2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Año del cómputo cuatrimestral
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
            <button
              type="button"
              aria-label="Año anterior"
              disabled={añoCuatrimestre <= AÑO_MIN}
              onClick={() => navegarAñoCuatrimestre(-1)}
              style={estiloFlechaAño(añoCuatrimestre <= AÑO_MIN)}
            >
              ‹
            </button>
            <span
              style={{
                fontSize: '32px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: tema.R,
                minWidth: '104px',
                textAlign: 'center',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1,
              }}
            >
              {añoCuatrimestre}
            </span>
            <button
              type="button"
              aria-label="Año siguiente"
              disabled={añoCuatrimestre >= AÑO_MAX}
              onClick={() => navegarAñoCuatrimestre(1)}
              style={estiloFlechaAño(añoCuatrimestre >= AÑO_MAX)}
            >
              ›
            </button>
          </div>
        </div>

        {/* Selector segmentado de cuatrimestre (pulsar el activo vuelve al año completo) */}
        <div style={{ display: 'flex', gap: '3px', padding: '3px', borderRadius: '999px', background: tema.BG3, border: `1px solid ${tema.BORDER}`, marginBottom: '12px', width: '100%', boxSizing: 'border-box' }}>
          {CUATRIMESTRES_RANGOS.map((c) => {
            const activo = fechaInicio === c.inicio && fechaFin === c.fin;
            return (
              <button
                key={c.nombre}
                onClick={() => {
                  if (activo) {
                    setFechaInicio(`${añoCuatrimestre}-01-01`);
                    setFechaFin(`${añoCuatrimestre}-12-31`);
                  } else {
                    seleccionarCuatrimestre(c);
                  }
                }}
                style={{
                  flex: 1, minWidth: 0, padding: '7px 2px', borderRadius: '999px', border: 'none', cursor: 'pointer',
                  fontSize: 'clamp(10px, 3.2vw, 12px)', fontWeight: activo ? 800 : 600, whiteSpace: 'nowrap',
                  background: activo ? tema.R : 'transparent',
                  color: activo ? '#ffffff' : tema.TEXT2,
                  boxShadow: activo ? `0 4px 12px ${hexToRgba(tema.R, 0.4)}` : 'none',
                  transition: 'all 0.2s ease',
                  textAlign: 'center',
                }}
              >
                {c.nombre}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <CampoFecha label="Desde" value={fechaInicio} onChange={setFechaInicio} tema={tema} />
          <CampoFecha label="Hasta" value={fechaFin} onChange={setFechaFin} tema={tema} />
        </div>
        {!rangoValido && <p style={{ marginTop: '8px', marginBottom: 0, fontSize: '12px', color: '#ff6b6b' }}>La fecha "Desde" debe ser anterior o igual a "Hasta".</p>}
        {errorCarga && <p style={{ marginTop: '8px', marginBottom: 0, fontSize: '12px', color: '#ff6b6b' }}>{errorCarga}</p>}
        {cargandoDatos && <p style={{ marginTop: '8px', marginBottom: 0, fontSize: '12px', color: tema.TEXT2 }}>Cargando datos del periodo…</p>}

        {/* Botón integrado de Exportación */}
        <button
          onClick={() => setMostrarExportar((prev) => !prev)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            padding: '10px 14px',
            marginTop: '12px',
            borderRadius: '10px',
            background: mostrarExportar ? tema.R : (tema.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'),
            color: mostrarExportar ? '#ffffff' : tema.TEXT,
            border: `1px solid ${mostrarExportar ? tema.R : tema.BORDER}`,
            fontSize: '12.5px',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <FaShareSquare size={13} />
          <span>{mostrarExportar ? 'Ocultar exportación' : 'Exportación de cuadrante e informe de horas'}</span>
        </button>

        {/* Panel de exportación único: solo descargar PDF / ICS por mes o por rango */}
        {mostrarExportar && (
          <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: `1px solid ${tema.BORDER}` }}>
            <ExportarView
              perfil={perfil}
              temaOscuro={temaOscuro}
              diasPorFecha={diasPorFecha}
              catalogoTurnos={catalogoTurnos}
              categoriaId={categoriaId}
              fechaInicioDefault={fechaInicio}
              fechaFinDefault={fechaFin}
              sinContenedor={true}
            />
          </div>
        )}
      </Panel>

      {rangoValido && !cargandoDatos && (
        <>
          {/* ---------------------------------------------------------------- */}
          {/* Resumen (total + progreso de horas extra) uno al lado del otro   */}
          {/* ---------------------------------------------------------------- */}
          <div
            style={{
              position: 'relative', overflow: 'hidden', borderRadius: '22px', padding: '16px',
              background: 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 48%, #6b21a8 100%)',
              border: '1px solid rgba(147,197,253,0.28)',
              boxShadow: '0 18px 40px -16px rgba(79,70,229,0.6), inset 0 1px 0 rgba(255,255,255,0.16)',
            }}
          >
            <div style={{ position: 'absolute', top: '-60%', left: '-15%', width: '70%', height: '200%', background: 'radial-gradient(ellipse at center, rgba(147,197,253,0.28), rgba(147,197,253,0) 65%)', transform: 'rotate(-12deg)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <p style={{ margin: '0 0 12px', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Resumen del periodo
              </p>
              <div style={{ display: 'flex', alignItems: 'stretch', gap: '12px' }}>
                {/* Columna Izquierda: Total acumulado (con la jornada anual de la categoría) */}
                <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <p style={{ margin: 0, fontSize: 'clamp(18px, 5.2vw, 28px)', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', lineHeight: 1.15 }}>
                    {formatearHM(resultado.totalMinutos)}
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                    Total acumulado
                  </p>
                  <p style={{ margin: '3px 0 0', fontSize: '10px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>
                    de {jornadaHorasTxt} h de jornada anual
                  </p>
                </div>

                {/* Separador vertical */}
                <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)', flexShrink: 0 }} />

                {/* Columna Derecha: Horas extra/complementarias anuales con barra */}
                <div style={{ flex: '1.25 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '4px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 'clamp(16px, 4.4vw, 22px)', fontWeight: 800, color: '#ffffff', fontVariantNumeric: 'tabular-nums', lineHeight: 1.15 }}>
                      {horasExtraAnuales} h <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>/ {limiteExtraAnual}h</span>
                    </span>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: porcentajeExtraAnual >= 100 ? '#f87171' : 'rgba(255,255,255,0.85)', fontVariantNumeric: 'tabular-nums' }}>
                      {Math.round(porcentajeExtraAnual)}%
                    </span>
                  </div>
                  <div style={{ margin: '6px 0 5px' }}>
                    <Barra pct={porcentajeExtraAnual} color={porcentajeExtraAnual >= 100 ? '#f87171' : '#38bdf8'} tema={tema} sobreOscuro alto={8} />
                  </div>
                  <p style={{ margin: 0, fontSize: '10px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.2 }}>
                    {horasExtraAnuales >= limiteExtraAnual
                      ? `Límite ${limiteExtraAnual}h alcanzado`
                      : `${esComplementarias ? 'Complementarias' : 'Extra'} ${añoCuatrimestre} · quedan ${horasExtraRestantes}h`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Horas extraordinarias/complementarias del periodo */}
          {horasExtraPeriodo.horas > 0 && (
            <Panel tema={tema} acento="#dc2626">
              <Titulo tema={tema} icono={<FaBolt />} derecha={<span style={{ fontSize: '20px', fontWeight: 800, color: tema.TEXT, ...numero }}>{horasExtraPeriodo.horas}h</span>}>
                {esComplementarias ? 'Horas complementarias del periodo' : 'Horas extra del periodo'}
              </Titulo>
              <p style={{ margin: 0, fontSize: '12px', color: tema.TEXT2 }}>{horasExtraPeriodo.dias} día(s) con {nombreHE}</p>
            </Panel>
          )}

          {/* Detalle de días con horas extra/complementarias */}
          {diasConHorasExtra.length > 0 && (
            <Panel tema={tema}>
              <Titulo tema={tema} icono={<FaBolt />}>{esComplementarias ? 'Detalle de horas complementarias' : 'Detalle de horas extraordinarias'}</Titulo>
              <div>
                {diasConHorasExtra.map((dia, i) => (
                  <div key={dia.fecha} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', padding: '10px 0', flexWrap: 'wrap', ...fila(i) }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: tema.TEXT, whiteSpace: 'nowrap' }}>{dia.fechaFormateada}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <PildoraTurno sigla={dia.turnoOficial} colorHex={dia.turnoOficialColor} nombre={dia.turnoOficialNombre} tema={tema} />
                        <span style={{ fontSize: '11px', color: tema.TEXT2 }}>→</span>
                        <PildoraTurno sigla={dia.turnoExtra} colorHex={dia.turnoExtraColor} nombre={dia.turnoExtraNombre} tema={tema} />
                      </span>
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: '#f87171', ...numero }}>+{dia.horas}h</span>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {/* Días de permiso legal (PL) */}
          {permisosPLPeriodo.total > 0 && (
            <Panel tema={tema}>
              <Titulo tema={tema} icono={<FaRegCalendarCheck />} derecha={<span style={{ fontSize: '15px', fontWeight: 800, color: tema.TEXT, whiteSpace: 'nowrap' }}>{permisosPLPeriodo.total} día(s)</span>}>
                Permiso legal (PL)
              </Titulo>
              <div>
                {permisosPLPeriodo.desglose.map((m, i) => (
                  <div key={m.etiqueta} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', padding: '9px 0', ...fila(i) }}>
                    <span style={{ fontSize: '12px', color: tema.TEXT, minWidth: 0 }}>{m.etiqueta}</span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: tema.TEXT2, whiteSpace: 'nowrap', ...numero }}>{m.dias} día(s)</span>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {/* Jornada anual de convenio */}
          <Panel tema={tema}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: tema.TEXT }}>Jornada anual de convenio</p>
              <p style={{ margin: 0, fontSize: '11px', color: tema.TEXT2, whiteSpace: 'nowrap', ...numero }}>{formatearHM(resultado.totalMinutos)} / {jornadaHorasTxt} h</p>
            </div>
            <Barra pct={porcentajeJornadaAnual} color="#38bdf8" tema={tema} alto={9} />
            <p style={{ marginTop: '8px', marginBottom: 0, fontSize: '10px', color: tema.TEXT2 }}>
              Referencia informativa: compara el total del periodo con las {jornadaHorasTxt} horas efectivas/año de la categoría.
            </p>
          </Panel>

          {/* Cómputo cuatrimestral */}
          <Panel tema={tema}>
            <Titulo tema={tema} icono={<FaRegClock />}>Cómputo cuatrimestral {añoCuatrimestre}</Titulo>
            <div>
              {cuatrimestres.map((c, i) => {
                const objetivo = Number(c.objetivoAjustado) || 0;
                const pct = objetivo > 0 ? (Number(c.horasTrabajadas) / objetivo) * 100 : 0;
                const colorBarra = c.horasPendientes > 0 ? '#ff6b6b' : c.horasRecuperables > 0 ? AMBER : GREEN;
                return (
                  <div key={c.nombre} style={{ padding: '12px 0', ...fila(i) }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                      <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: tema.TEXT }}>{c.nombre}</p>
                      <p style={{ margin: 0, fontSize: '11px', color: tema.TEXT2, ...numero }}>
                        {c.horasTrabajadas} h / objetivo {c.objetivoAjustado} h
                        {c.diasVacaciones > 0 ? ` (${c.diasVacaciones}d vac.)` : ''}
                      </p>
                    </div>
                    <Barra pct={pct} color={colorBarra} tema={tema} />
                    {c.horasExtra > 0 && (
                      <p style={{ margin: '6px 0 0', fontSize: '11px', color: GREEN }}>
                        {esComplementarias
                          ? `+${c.horasExtra} h por encima del objetivo, como horas complementarias`
                          : `+${c.horasExtra} h como horas extraordinarias`}
                      </p>
                    )}
                    {c.horasRecuperables > 0 && (
                      <p style={{ margin: '6px 0 0', fontSize: '11px', color: AMBER }}>
                        -{c.horasRecuperables} h por debajo del objetivo{c.nombre !== '3er cuatrimestre' ? ', recuperables en el siguiente cuatrimestre' : ''}
                      </p>
                    )}
                    {c.horasPendientes > 0 && (
                      <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#ff6b6b' }}>
                        -{c.horasPendientes} h por debajo del margen de {margenRecuperable}h recuperables
                      </p>
                    )}
                    {c.diferencia === 0 && (
                      <p style={{ margin: '6px 0 0', fontSize: '11px', color: tema.TEXT2 }}>Objetivo cumplido exacto.</p>
                    )}
                  </div>
                );
              })}
            </div>
            <p style={{ marginTop: '4px', marginBottom: 0, fontSize: '10px', color: tema.TEXT2 }}>
              Ajustado por los días de vacaciones disfrutados en cada cuatrimestre{esComplementarias ? ` y en proporción a tu jornada de ${jornadaHorasTxt} h anuales` : ''}.
              {' '}Hasta {margenRecuperable}h por debajo se recuperan en el siguiente cuatrimestre; el resto se abona siempre como {nombreHE}.
            </p>
          </Panel>

          {/* Fines de semana trabajados */}
          <Panel tema={tema}>
            <Titulo tema={tema} icono={<FaRegCalendarAlt />}>Fines de semana trabajados</Titulo>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { etiqueta: 'Sábados mañana', dato: resultado.contadoresFinDeSemana?.sabadosManana },
                { etiqueta: 'Sábados tarde', dato: resultado.contadoresFinDeSemana?.sabadosTarde },
                { etiqueta: 'Domingos mañana', dato: resultado.contadoresFinDeSemana?.domingosManana },
                { etiqueta: 'Domingos tarde', dato: resultado.contadoresFinDeSemana?.domingosTarde },
              ].map(({ etiqueta, dato }) => (
                <div key={etiqueta} style={{ background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '14px', padding: '12px 10px', textAlign: 'center' }}>
                  <p style={{ margin: 0, fontSize: '10px', color: tema.TEXT2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{etiqueta}</p>
                  <p style={{ margin: '6px 0 0', fontSize: '18px', fontWeight: 800, color: tema.TEXT }}>{dato?.dias ?? 0} <span style={{ fontSize: '11px', fontWeight: 600, color: tema.TEXT2 }}>días</span></p>
                  <p style={{ margin: '2px 0 0', fontSize: '11px', color: tema.TEXT2, fontVariantNumeric: 'tabular-nums' }}>{formatearHM(dato?.minutos ?? 0)}</p>
                </div>
              ))}
            </div>
          </Panel>

          {/* Festivos trabajados: una sola línea por fila, también en móvil */}
          <Panel tema={tema}>
            <Titulo
              tema={tema}
              icono={<FaFlag />}
              derecha={
                <span style={{ padding: '3px 12px', borderRadius: '999px', background: hexToRgba(tema.R, 0.14), border: `1px solid ${hexToRgba(tema.R, 0.4)}`, color: tema.R, fontSize: '14px', fontWeight: 800, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                  {resultado.festivosTrabajados?.length ?? 0} / 14
                </span>
              }
            >
              Festivos trabajados
            </Titulo>
            <p style={{ margin: '-4px 0 10px', fontSize: '11px', color: tema.TEXT2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              De los 14 festivos anuales
            </p>
            {resultado.festivosTrabajados && resultado.festivosTrabajados.length > 0 ? (
              <div>
                {resultado.festivosTrabajados.map((festivo, i) => {
                  // Turno oficial que se hizo ese festivo → punto con el color del turno
                  const turnoIdFestivo = diasPorFecha[festivo.fecha]?.turnoOficialId || null;
                  const turnoFestivo = turnoIdFestivo ? catalogoTurnos?.[turnoIdFestivo] : null;
                  const colorPunto = turnoFestivo?.colorHex || (turnoIdFestivo ? COLOR_TURNO[turnoIdFestivo] : null) || null;
                  const nombreTurnoPunto = turnoFestivo?.nombre || turnoFestivo?.sigla || turnoIdFestivo || '';

                  return (
                    <div key={festivo.fecha} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', whiteSpace: 'nowrap', ...fila(i) }}>
                      {colorPunto && (
                        <span
                          title={nombreTurnoPunto || undefined}
                          style={{
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            background: colorPunto,
                            boxShadow: `0 0 6px ${hexToRgba(colorPunto, 0.6)}`,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span style={{ flexShrink: 0, fontSize: '12px', fontWeight: 700, color: tema.TEXT, fontVariantNumeric: 'tabular-nums' }}>
                        {fechaCorta(festivo.fecha)}
                      </span>
                      <span title={festivo.nombre} style={{ flex: 1, minWidth: 0, textAlign: 'right', fontSize: '12px', color: tema.TEXT2, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {abreviarFestivo(festivo.nombre)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p style={{ fontSize: '12px', color: tema.TEXT2, margin: 0 }}>No se han trabajado festivos en este periodo.</p>
            )}
          </Panel>

          {/* Desglose por tipo de turno */}
          <Panel tema={tema}>
            <Titulo tema={tema} icono={<FaRegClock />}>Desglose por tipo de turno</Titulo>
            {resultado.desglose.length === 0 ? (
              <p style={{ fontSize: '13px', color: tema.TEXT2, margin: 0 }}>No hay turnos registrados en este periodo.</p>
            ) : (
              <div>
                {resultado.desglose.map((item, i) => (
                  <div key={item.turnoId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', padding: '11px 0', ...fila(i) }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <PildoraTurno sigla={item.turnoId} colorHex={item.colorHex} nombre={item.nombre} tema={tema} />
                      <div style={{ minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: tema.TEXT, overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.nombre}</p>
                        <p style={{ margin: 0, fontSize: '11px', color: tema.TEXT2 }}>{item.dias} día(s)</p>
                      </div>
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: tema.TEXT, whiteSpace: 'nowrap', ...numero }}>{formatearHM(item.minutos)}</span>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          {resultado.diasSinComputoDefinido.length > 0 && (
            <div style={{ borderRadius: '16px', padding: '1rem', background: 'rgba(245,165,36,0.08)', border: '1px solid rgba(245,165,36,0.25)' }}>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: AMBER }}>{resultado.diasSinComputoDefinido.length} día(s) sin cómputo definido por convenio</p>
              <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#d8b467' }}>
                Revísalos manualmente: {resultado.diasSinComputoDefinido.slice(0, 5).join(', ')}{resultado.diasSinComputoDefinido.length > 5 ? '…' : ''}
              </p>
            </div>
          )}

          <p style={{ fontSize: '11px', color: tema.TEXT2, padding: '0 4px', margin: 0 }}>
            El cómputo usa siempre el turno oficial del cuadrante, aunque hubiera una permuta real con un compañero.
          </p>
        </>
      )}

      {/* Histórico de líneas y vacaciones (solo categorías con sistema de elección) */}
      {muestraHistoricoElecciones && (
        <Panel tema={tema}>
          <Titulo tema={tema} icono={<FaArchive />}>Histórico de líneas y vacaciones</Titulo>
          <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '-6px', marginBottom: '12px' }}>
            Todos los años que tienes guardados, de más reciente a más antiguo.
          </p>

          {errorHistorico && <p style={{ fontSize: '12px', color: '#ff6b6b', marginBottom: '.75rem' }}>{errorHistorico}</p>}

          {cargandoHistorico ? (
            <p style={{ fontSize: '12px', color: tema.TEXT2, margin: 0 }}>Cargando histórico…</p>
          ) : historicoPorAnio.length === 0 ? (
            <p style={{ fontSize: '12px', color: tema.TEXT2, margin: 0 }}>Todavía no hay ningún año guardado.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {historicoPorAnio.map(({ anio, linea, vacaciones, periodos }) => {
                const grupoLineaTxt = linea ? `${linea.grupo ?? '-'}${linea.letra || ''}` : '—';
                const grupoVacTxt = vacaciones ? `${vacaciones.grupo ?? '-'}${vacaciones.letra || ''}` : '—';
                const puestoLineaTxt = (linea && linea.puesto_linea !== null && linea.puesto_linea !== undefined && linea.puesto_linea !== '')
                  ? linea.puesto_linea
                  : '—';
                const puestoVacTxt = (vacaciones && vacaciones.orden_vacaciones !== null && vacaciones.orden_vacaciones !== undefined && vacaciones.orden_vacaciones !== '')
                  ? vacaciones.orden_vacaciones
                  : '—';

                // Obtener fechas agrupadas de las quincenas registradas en el cuadrante
                const mesGrupos = {};
                (periodos || []).forEach((p) => {
                  const mes = new Date(p.inicio + 'T00:00:00').getMonth();
                  if (!mesGrupos[mes]) mesGrupos[mes] = { inicio: p.inicio, fin: p.fin };
                  else {
                    if (p.inicio < mesGrupos[mes].inicio) mesGrupos[mes].inicio = p.inicio;
                    if (p.fin > mesGrupos[mes].fin) mesGrupos[mes].fin = p.fin;
                  }
                });
                const meses = Object.entries(mesGrupos).sort((a, b) => Number(a[0]) - Number(b[0])).slice(0, 2);

                return (
                  <div
                    key={anio}
                    style={{
                      background: tema.BG3,
                      border: `1px solid ${tema.BORDER}`,
                      borderRadius: '16px',
                      padding: '14px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                    }}
                  >
                    {/* 1. CABECERA: AÑO Y GRUPOS EN UNA SOLA LÍNEA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${tema.BORDER}`, paddingBottom: '7px', whiteSpace: 'nowrap', overflowX: 'auto' }}>
                      <span
                        style={{
                          background: `linear-gradient(135deg, ${tema.R}, #b91c1c)`,
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '11px',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          letterSpacing: '0.04em',
                          flexShrink: 0,
                          boxShadow: `0 2px 6px ${hexToRgba(tema.R, 0.3)}`,
                        }}
                      >
                        AÑO {anio}
                      </span>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: tema.TEXT, letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
                        GRUPO LÍNEA <span style={{ color: tema.R, fontWeight: 800 }}>{grupoLineaTxt}</span>
                        <span style={{ color: tema.TEXT2, margin: '0 5px' }}>/</span>
                        GRUPO VACACIONES <span style={{ color: '#0284c7', fontWeight: 800 }}>{grupoVacTxt}</span>
                      </span>
                    </div>

                    {/* 2. LÍNEA: ICONO DEL BUS Y TEXTO EN LA MISMA LÍNEA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: tema.TEXT, whiteSpace: 'nowrap', overflowX: 'auto' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', borderRadius: '5px', background: hexToRgba(tema.R, 0.12), color: tema.R, fontSize: '11px', flexShrink: 0 }}>
                        <FaBus />
                      </span>
                      {linea ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}>
                          <span style={{ fontWeight: 800, letterSpacing: '0.01em' }}>
                            LÍNEA {linea.linea || '—'}
                          </span>
                          <span style={{ fontWeight: 700, color: tema.TEXT }}>
                            ORDEN {linea.orden_linea ?? '—'}
                          </span>
                          <span
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: tema.TEXT,
                              background: tema.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                              border: `1px solid ${tema.BORDER}`,
                              padding: '1px 7px',
                              borderRadius: '999px',
                              letterSpacing: '0.01em',
                            }}
                          >
                            (PUESTO ELECCIÓN {puestoLineaTxt})
                          </span>
                        </div>
                      ) : (
                        <span style={{ color: tema.TEXT2, fontSize: '11.5px' }}>Sin línea guardada este año</span>
                      )}
                    </div>

                    {/* 3. VACACIONES: PUESTO ELECCIÓN AL LADO Y TODO EN UNA SOLA LÍNEA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: tema.TEXT, whiteSpace: 'nowrap', overflowX: 'auto' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', borderRadius: '5px', background: 'rgba(2, 132, 199, 0.12)', color: '#0284c7', fontSize: '11px', flexShrink: 0 }}>
                        <FaUmbrellaBeach />
                      </span>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}>
                        <span style={{ fontWeight: 800, letterSpacing: '0.01em', color: tema.TEXT }}>
                          VACACIONES:
                        </span>
                        {vacaciones ? (
                          <span
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: '#0284c7',
                              background: 'rgba(2, 132, 199, 0.08)',
                              border: '1px solid rgba(2, 132, 199, 0.25)',
                              padding: '1px 7px',
                              borderRadius: '999px',
                              letterSpacing: '0.01em',
                            }}
                          >
                            PUESTO ELECCIÓN {puestoVacTxt}
                          </span>
                        ) : (
                          <span style={{ color: tema.TEXT2, fontSize: '11.5px' }}>Sin vacaciones guardadas</span>
                        )}
                        {meses.length > 0 && (
                          <span style={{ fontSize: '11px', color: tema.TEXT2, marginLeft: '2px' }}>
                            ({meses.map(([mes, rango]) => `${new Date(rango.inicio + 'T00:00:00').getDate()}-${new Date(rango.fin + 'T00:00:00').getDate()} ${new Date(rango.inicio + 'T00:00:00').toLocaleString('es-ES', { month: 'short' })}`).join(' · ')})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Panel>
      )}

      {/* Histórico de vacaciones (para categorías sin sistema de elecciones: movilidad, talleres, guardas, etc.) */}
      {!muestraHistoricoElecciones && (
        <Panel tema={tema}>
          <Titulo tema={tema} icono={<FaUmbrellaBeach />}>Histórico de vacaciones</Titulo>
          <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '-6px', marginBottom: '12px' }}>
            Periodos de vacaciones configurados en el calendario de cada año.
          </p>

          {errorHistorico && <p style={{ fontSize: '12px', color: '#ff6b6b', marginBottom: '.75rem' }}>{errorHistorico}</p>}

          {cargandoHistorico ? (
            <p style={{ fontSize: '12px', color: tema.TEXT2, margin: 0 }}>Cargando histórico…</p>
          ) : historicoVacacionesCalendario.length === 0 ? (
            <p style={{ fontSize: '12px', color: tema.TEXT2, margin: 0 }}>
              Todavía no hay días de vacaciones (turno "V") guardados en el calendario de ningún año.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {historicoVacacionesCalendario.map(({ anio, periodos, totalDias }) => {
                const mesGrupos = {};
                (periodos || []).forEach((p) => {
                  const mes = new Date(p.inicio + 'T00:00:00').getMonth();
                  if (!mesGrupos[mes]) mesGrupos[mes] = { inicio: p.inicio, fin: p.fin };
                  else {
                    if (p.inicio < mesGrupos[mes].inicio) mesGrupos[mes].inicio = p.inicio;
                    if (p.fin > mesGrupos[mes].fin) mesGrupos[mes].fin = p.fin;
                  }
                });
                const meses = Object.entries(mesGrupos).sort((a, b) => Number(a[0]) - Number(b[0]));

                return (
                  <div
                    key={anio}
                    style={{
                      background: tema.BG3,
                      border: `1px solid ${tema.BORDER}`,
                      borderRadius: '16px',
                      padding: '14px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '9px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                    }}
                  >
                    {/* Cabecera del año */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderBottom: `1px solid ${tema.BORDER}`, paddingBottom: '7px' }}>
                      <span
                        style={{
                          background: `linear-gradient(135deg, ${tema.R}, #b91c1c)`,
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '11px',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          letterSpacing: '0.04em',
                          boxShadow: `0 2px 6px ${hexToRgba(tema.R, 0.3)}`,
                        }}
                      >
                        AÑO {anio}
                      </span>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#0284c7' }}>
                        {totalDias} día(s) de vacaciones
                      </span>
                    </div>

                    {/* Detalle de quincenas o periodos de vacaciones */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: tema.TEXT, flexWrap: 'wrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(2, 132, 199, 0.12)', color: '#0284c7', fontSize: '11px', flexShrink: 0 }}>
                        <FaUmbrellaBeach />
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 800, color: tema.TEXT }}>VACACIONES:</span>
                        {meses.length > 0 ? (
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {meses.map(([mes, rango], i) => (
                              <span
                                key={mes}
                                style={{
                                  fontSize: '11px',
                                  color: tema.TEXT,
                                  background: tema.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                                  padding: '3px 8px',
                                  borderRadius: '8px',
                                  border: `1px solid ${tema.BORDER}`,
                                  fontWeight: 600,
                                }}
                              >
                                <strong style={{ color: '#0284c7' }}>{i === 0 ? '1ª Quincena:' : i === 1 ? '2ª Quincena:' : `Periodo ${i + 1}:`}</strong>{' '}
                                {new Date(rango.inicio + 'T00:00:00').getDate()} al {new Date(rango.fin + 'T00:00:00').getDate()} de {new Date(rango.inicio + 'T00:00:00').toLocaleString('es-ES', { month: 'long' })}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span style={{ color: tema.TEXT2 }}>Sin periodos continuos</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}