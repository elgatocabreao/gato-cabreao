import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { supabase } from '../../supabase';
import CalendarioGrid from './CalendarioGrid';
import CalendarioSemanal from './CalendarioSemanal';
import CalendarioAnual from './CalendarioAnual';
import DiaModal from './DiaModal';
import DiaResumen from './DiaResumen';
import InformesView from './InformesView';
import RotacionesView from './RotacionesView';
import PlantillasEditor from './PlantillasEditor';
import CambiosVoluntarios from './CambiosVoluntarios';
import GestionCuadrantes from './GestionCuadrantes';
import ControlLineasVacaciones from './ControlLineasVacaciones';
import PanelInicioAno from './PanelInicioAno';
import AplicarTurnoMultiple from './AplicarTurnoMultiple';
import { construirCatalogoTurnos } from '../constants/turnosDefault';
import { CATEGORIAS } from '../utils/convenioHorarios';
import { CATEGORIAS_CON_ELECCIONES } from '../utils/categoriasElecciones';
import { jornadaAnualMinutos, topeMinutosComplementarias, calcularHorasPorRango } from '../utils/hoursCalculator';
import { construirTema, font } from '../constants/theme';
import { asegurarPlantillasBase, IDS_SISTEMA } from '../utils/sincronizarPlantillas';
import {
  FaCalendarAlt,
  FaCalendarWeek,
  FaChartBar,
  FaSyncAlt,
  FaTags,
  FaHandshake,
  FaFolderOpen,
  FaBars,
  FaPencilAlt,
  FaCalendar,
  FaCheck
} from 'react-icons/fa';

const NOMBRES_MES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

// Alto aproximado de la barra de navegación inferior de la app (App.jsx), para que la
// pantalla de calendario termine justo encima de ella sin taparla.
const ALTO_BARRA_INFERIOR = 86; // barra inferior (74) + un pequeño margen para que el calendario no quede justo

// Opciones del selector de vista (botón flotante junto a "Editar días")
const OPCIONES_VISTA = [
  { id: 'mes', label: 'Mes', Icono: FaCalendarAlt },
  { id: 'semana', label: 'Semana', Icono: FaCalendarWeek },
  { id: 'año', label: 'Año', Icono: FaCalendar },
];

const PREFERENCIAS_DEFAULT = {
  tema: 'vibrante',
  celdaLinea1: 'titulo',
  celdaLinea2: 'duracion',
  destacadoHoy: 'grande',
};

function filaPlantillaACatalogo(fila) {
  return {
    id: fila.id,
    sigla: fila.sigla,
    nombre: fila.nombre,
    colorHex: fila.color_hex,
    icono: fila.icono,
    todoElDia: fila.todo_el_dia,
    duracionMinutos: fila.duracion_minutos,
  };
}

// Convierte una fila de la tabla `turnos` en el objeto "día" que usa el calendario.
// (Solo se usa para los días de margen entre un año y otro; el resto del archivo
// conserva su propia conversión.)
function filaTurnoADia(fila) {
  return {
    fecha: fila.fecha,
    turnoOficialId: fila.turno_oficial_id,
    turnoGeneradoId: fila.turno_generado_id,
    turnoRealId: fila.turno_real_id,
    turnoExtraId: fila.turno_extra_id ?? null,
    motivoPermiso: fila.motivo_permiso ?? null,
    numeroBus: fila.numero_bus ?? null,
    duracionManualMinutos: fila.duracion_manual_minutos,
    notas: fila.notas,
    origen: fila.origen,
    esHorasExtraordinarias: fila.es_horas_extraordinarias ?? false,
  };
}

// Horas de un día concreto que cuenten como "horas extraordinarias", a partir del
// turno marcado (no de lo que haya en servidor). Misma fórmula que se usa al guardar,
// así el total en pantalla se puede recalcular en el cliente sin volver a preguntar a Supabase.
function horasDeExtra(dia, catalogoTurnos) {
  if (!dia?.esHorasExtraordinarias || !dia?.turnoExtraId) return 0;
  const turno = catalogoTurnos[dia.turnoExtraId];
  return turno ? Math.round((turno.duracionMinutos / 60) * 100) / 100 : 0;
}

// Texto oscuro sobre colores claros (amarillos) y blanco sobre el resto, para que las siglas se lean bien.
function colorTextoSobre(hex) {
  const limpio = (hex || '').replace('#', '');
  if (limpio.length !== 6) return '#ffffff';
  const r = parseInt(limpio.slice(0, 2), 16);
  const g = parseInt(limpio.slice(2, 4), 16);
  const b = parseInt(limpio.slice(4, 6), 16);
  const luminancia = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminancia > 0.65 ? '#111827' : '#ffffff';
}

const CuadranteLaboral = React.memo(({ perfil, temaOscuro }) => {
  const tema = construirTema(temaOscuro);
  const userId = perfil?.id;

  const [subtab, setSubtab] = useState('calendario');
  const [vistaCalendario, setVistaCalendario] = useState('mes'); // mes | semana | año
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [diasPorFecha, setDiasPorFecha] = useState({});
  const [cuadrantes, setCuadrantes] = useState([]);
  const [cuadranteActivoId, setCuadranteActivoId] = useState(null);
  const [customPlantillas, setCustomPlantillas] = useState([]);
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [diaResumen, setDiaResumen] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const [horasExtraAcumuladasAnio, setHorasExtraAcumuladasAnio] = useState(0);

  // Menú ⋯ de la pantalla de calendario (hoja que sube desde abajo).
  const [menuAbierto, setMenuAbierto] = useState(false);
  // Punto donde empezó el dedo, para detectar el deslizamiento lateral que cambia de mes.
  const toqueInicio = useRef(null);

  // Edición rápida: se elige un turno en el carrusel de abajo y se toca cada día para ponerlo.
  const [edicionRapida, setEdicionRapida] = useState(false);
  const [turnoPincel, setTurnoPincel] = useState(null);
  // Pequeño menú flotante para elegir Mes / Semana / Año.
  const [menuVistaAbierto, setMenuVistaAbierto] = useState(false);

  // Días de margen: los 7 últimos días del año anterior y los 7 primeros del siguiente al
  // que se está mirando. Sirven para que, en el calendario mensual, los días de la semana
  // que cae a caballo entre dos años salgan apagados con su turno (igual que los de otro
  // mes del mismo año) en vez de en blanco. Se guardan aparte de `diasPorFecha` para no
  // alterar lo que ven el resto de paneles (checklist del año, informes, etc.).
  const [diasMargen, setDiasMargen] = useState({});
  const [refrescoMargen, setRefrescoMargen] = useState(0);

  // Días cargados al vuelo para la vista semanal cuando la semana mostrada cae fuera
  // del año cargado (p. ej. en 2027 o en la semana a caballo entre dos años).
  const [diasSemanaExtra, setDiasSemanaExtra] = useState({});

  // Año que debe aparecer preseleccionado en "Ciclo GL" (lo fija el aviso de
  // "configura tu próximo cuadrante"). null = el año en curso de siempre.
  const [añoRotarInicial, setAñoRotarInicial] = useState(null);

  // Estado del formulario de creación de cuadrante nuevo. Se pide nombre Y categoría
  // de forma explícita en el mismo paso, para que no quede nunca una categoría heredada
  // en silencio (esa fue la causa del desfase de +36h en el cómputo anual).
  const [creandoCuadrante, setCreandoCuadrante] = useState(false);
  const [nombreNuevoCuadrante, setNombreNuevoCuadrante] = useState('');
  const [categoriaNuevoCuadrante, setCategoriaNuevoCuadrante] = useState('agente-unico');
  // Aviso de validación del formulario (nombre vacío). Se muestra dentro de la propia
  // ventana y no en el aviso general de la pantalla, para que no se quede pegado detrás.
  const [errorCreacionCuadrante, setErrorCreacionCuadrante] = useState('');

  // Selección múltiple de días en el calendario mensual, para aplicar un mismo
  // turno a varios días de golpe (ej. 3 días seguidos de PL, o varios Descanso).
  const [modoSeleccionMultiple, setModoSeleccionMultiple] = useState(false);
  const [diasSeleccionados, setDiasSeleccionados] = useState(new Set());

  const diasParaGrid = useMemo(
    () => ({ ...diasMargen, ...diasSemanaExtra, ...diasPorFecha }),
    [diasMargen, diasSemanaExtra, diasPorFecha]
  );

  const cuadranteActivo = useMemo(
    () => cuadrantes.find((c) => c.id === cuadranteActivoId) ?? null,
    [cuadrantes, cuadranteActivoId]
  );
  const categoriaActivaId = cuadranteActivo?.categoria_id ?? 'agente-unico';
  const nombreCategoriaActiva = useMemo(
    () => CATEGORIAS.find((c) => c.id === categoriaActivaId)?.nombre ?? categoriaActivaId,
    [categoriaActivaId]
  );

  const catalogoBase = useMemo(
    () => construirCatalogoTurnos(categoriaActivaId),
    [categoriaActivaId]
  );

  const catalogoTurnos = useMemo(() => {
    const catalogo = { ...catalogoBase };
    customPlantillas.forEach((fila) => {
      if (catalogo[fila.id]) {
        if (fila.color_hex) {
          catalogo[fila.id] = {
            ...catalogo[fila.id],
            colorHex: fila.color_hex,
            icono: fila.icono || catalogo[fila.id].icono,
          };
        }
      } else {
        catalogo[fila.id] = filaPlantillaACatalogo(fila);
      }
    });
    return catalogo;
  }, [catalogoBase, customPlantillas]);

  // Categorías con horas complementarias (agente único de fin de semana/festivo): todo lo
  // que las horas ordinarias del año superen la jornada anual (760 h) cuenta también como
  // horas complementarias. Se calcula aquí a partir del turno oficial de cada día (igual que
  // el cómputo), así que si se mete un descanso compensatorio como turno oficial D el exceso
  // baja solo. Para el resto de categorías vale siempre 0.
  const horasExcesoJornadaAnio = useMemo(() => {
    if (topeMinutosComplementarias(categoriaActivaId) <= 0) return 0;
    const { totalMinutos } = calcularHorasPorRango(
      diasPorFecha, catalogoTurnos, categoriaActivaId, `${year}-01-01`, `${year}-12-31`
    );
    const exceso = (totalMinutos - jornadaAnualMinutos(categoriaActivaId)) / 60;
    return Math.max(0, Math.round(exceso * 100) / 100);
  }, [diasPorFecha, catalogoTurnos, categoriaActivaId, year]);

  // Horas extra/complementarias del año que cuentan para el tope (80 h o 456 h): las
  // marcadas a mano más, si aplica, el exceso sobre la jornada ordinaria.
  const horasTopeUsadasAnio = Math.round((horasExtraAcumuladasAnio + horasExcesoJornadaAnio) * 100) / 100;

  // Carga inicial de datos
  useEffect(() => {
    if (!userId) {
      setCargando(false);
      setMensaje('No se ha podido identificar tu usuario (perfil vacío). Prueba a recargar la página.');
      return;
    }
    let cancelado = false;

    async function cargar() {
      setCargando(true);
      setMensaje('');

      try {
        const [prefsRes, cuadrantesRes, plantillasRes] = await Promise.all([
          supabase.from('preferencias_cuadrante').select('*').eq('user_id', userId).maybeSingle(),
          supabase.from('cuadrantes').select('*').eq('user_id', userId).order('created_at'),
          supabase.from('turnos_plantilla').select('*').eq('user_id', userId),
        ]);

        if (cancelado) return;

        if (prefsRes.error) {
          setMensaje('Error cargando preferencias: ' + prefsRes.error.message);
        }

        let listaCuadrantes = cuadrantesRes.data ?? [];
        if (cuadrantesRes.error) {
          setMensaje('Error cargando cuadrantes: ' + cuadrantesRes.error.message);
        } else if (listaCuadrantes.length === 0) {
          const { data: nuevo, error } = await supabase.from('cuadrantes')
            .insert({ user_id: userId, nombre: 'Principal', categoria_id: 'agente-unico' })
            .select().single();
          if (!error && nuevo) listaCuadrantes = [nuevo];
        }
        if (!cancelado) setCuadrantes(listaCuadrantes);

        const activoId = prefsRes.data?.cuadrante_activo_id
          && listaCuadrantes.some((c) => c.id === prefsRes.data.cuadrante_activo_id)
          ? prefsRes.data.cuadrante_activo_id
          : listaCuadrantes[0]?.id ?? null;
        if (!cancelado) setCuadranteActivoId(activoId);

        if (!plantillasRes.error) setCustomPlantillas(plantillasRes.data ?? []);
      } catch (err) {
        if (!cancelado) setMensaje('Error inesperado cargando el cuadrante: ' + err.message);
      } finally {
        if (!cancelado) setCargando(false);
      }
    }

    cargar();
    return () => { cancelado = true; };
  }, [userId]);

  // Carga de turnos y horas extra del año
  // (antes se pedía "horas_extraordinarias" dos veces seguidas para el mismo rango:
  // una para el mapa por fecha y otra solo para sumar el total. Ahora se pide una vez
  // y el total se calcula a partir del mismo resultado, sin round-trip extra)
  useEffect(() => {
    if (!userId || !cuadranteActivoId) return;
    let cancelado = false;

    async function cargarDatos() {
      const [turnosRes, extrasRes] = await Promise.all([
        supabase.from('turnos').select('*')
          .eq('cuadrante_id', cuadranteActivoId)
          .gte('fecha', `${year}-01-01`).lte('fecha', `${year}-12-31`),
        supabase.from('horas_extraordinarias')
          .select('fecha, turno_id, horas')
          .eq('user_id', userId)
          .gte('fecha', `${year}-01-01`).lte('fecha', `${year}-12-31`),
      ]);

      if (cancelado) return;
      if (turnosRes.error) { setMensaje('Error cargando el cuadrante: ' + turnosRes.error.message); return; }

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
      setDiasPorFecha(mapa);

      const totalExtras = (extrasRes.data ?? []).reduce((s, e) => s + (e.horas || 0), 0);
      setHorasExtraAcumuladasAnio(totalExtras);
    }

    cargarDatos();
    return () => { cancelado = true; };
  }, [userId, cuadranteActivoId, year]);

  // Días de margen entre años (ver comentario en el estado `diasMargen`).
  useEffect(() => {
    if (!cuadranteActivoId) return;
    let cancelado = false;

    async function cargarMargen() {
      const [antesRes, despuesRes] = await Promise.all([
        supabase.from('turnos').select('*')
          .eq('cuadrante_id', cuadranteActivoId)
          .gte('fecha', `${year - 1}-12-25`).lte('fecha', `${year - 1}-12-31`),
        supabase.from('turnos').select('*')
          .eq('cuadrante_id', cuadranteActivoId)
          .gte('fecha', `${year + 1}-01-01`).lte('fecha', `${year + 1}-01-07`),
      ]);

      if (cancelado) return;

      const mapa = {};
      for (const fila of [...(antesRes.data ?? []), ...(despuesRes.data ?? [])]) {
        mapa[fila.fecha] = filaTurnoADia(fila);
      }
      setDiasMargen(mapa);
    }

    cargarMargen();
    return () => { cancelado = true; };
  }, [cuadranteActivoId, year, refrescoMargen]);

  // Recarga ligera (solo se usa para refrescar después de acciones externas, no en guardar/borrar)
  const recargarLigero = useCallback(async () => {
    if (!userId || !cuadranteActivoId) return;
    const [turnosRes, plantillasRes, extrasRes] = await Promise.all([
      supabase.from('turnos').select('*').eq('cuadrante_id', cuadranteActivoId).gte('fecha', `${year}-01-01`).lte('fecha', `${year}-12-31`),
      supabase.from('turnos_plantilla').select('*').eq('user_id', userId),
      supabase.from('horas_extraordinarias')
        .select('fecha, turno_id, horas')
        .eq('user_id', userId)
        .gte('fecha', `${year}-01-01`).lte('fecha', `${year}-12-31`),
    ]);

    const extrasPorFecha = {};
    (extrasRes.data ?? []).forEach((e) => { extrasPorFecha[e.fecha] = e.turno_id; });

    if (!turnosRes.error) {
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
      setDiasPorFecha(mapa);
    }
    if (!plantillasRes.error) setCustomPlantillas(plantillasRes.data ?? []);

    const totalExtras = (extrasRes.data ?? []).reduce((s, e) => s + (e.horas || 0), 0);
    setHorasExtraAcumuladasAnio(totalExtras);

    // Refresca también los días de margen (p. ej. tras aplicar el ciclo del año siguiente).
    setRefrescoMargen((n) => n + 1);
  }, [userId, cuadranteActivoId, year]);

  useEffect(() => {
    if (userId) asegurarPlantillasBase(userId, catalogoBase);
  }, [userId, catalogoBase]);

  // Carga al vuelo los turnos de la semana visible en la vista semanal cuando cae fuera
  // del año cargado (p. ej. navegando por 2027 mientras el calendario sigue en 2026).
  const manejarSemanaVisible = useCallback(async (desde, hasta) => {
    if (!userId || !cuadranteActivoId || !desde || !hasta) return;
    const añoDesde = parseInt(desde.split('-')[0], 10);
    const añoHasta = parseInt(hasta.split('-')[0], 10);

    // Si toda la semana cae en el año que ya tiene cargado el padre, diasPorFecha ya tiene los datos.
    if (añoDesde === year && añoHasta === year) return;

    try {
      const [turnosRes, extrasRes] = await Promise.all([
        supabase
          .from('turnos')
          .select('*')
          .eq('user_id', userId)
          .eq('cuadrante_id', cuadranteActivoId)
          .gte('fecha', desde)
          .lte('fecha', hasta),
        supabase
          .from('horas_extraordinarias')
          .select('fecha, turno_id, horas')
          .eq('user_id', userId)
          .gte('fecha', desde)
          .lte('fecha', hasta),
      ]);

      if (turnosRes.error) {
        console.error('Error cargando semana extra:', turnosRes.error);
        return;
      }

      const extrasPorFecha = {};
      (extrasRes.data ?? []).forEach((e) => { extrasPorFecha[e.fecha] = e.turno_id; });

      const nuevosDias = {};
      for (const fila of turnosRes.data ?? []) {
        nuevosDias[fila.fecha] = {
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

      setDiasSemanaExtra((prev) => ({ ...prev, ...nuevosDias }));
    } catch (err) {
      console.error('Error en manejarSemanaVisible:', err);
    }
  }, [userId, cuadranteActivoId, year]);

  // Guardar día (optimizado: no recarga todo, y el total de horas extra del año se
  // recalcula en el cliente con el delta antiguo→nuevo en vez de volver a preguntar a Supabase)
  const guardarDia = useCallback(async (dia) => {
    const diaAnterior = diasParaGrid[dia.fecha];
    setDiasPorFecha((prev) => ({ ...prev, [dia.fecha]: { ...prev[dia.fecha], ...dia } }));
    setDiasSemanaExtra((prev) => ({ ...prev, [dia.fecha]: { ...prev[dia.fecha], ...dia } }));
    if (IDS_SISTEMA.has(dia.turnoOficialId)) await asegurarPlantillasBase(userId, catalogoBase);

    if (dia.esHorasExtraordinarias && dia.turnoExtraId) {
      const turno = catalogoTurnos[dia.turnoExtraId];
      const horas = turno ? Math.round((turno.duracionMinutos / 60) * 100) / 100 : 0;
      await supabase.from('horas_extraordinarias').upsert({
        user_id: userId,
        cuadrante_id: cuadranteActivoId,
        fecha: dia.fecha,
        turno_id: dia.turnoExtraId,
        horas,
        notas: dia.notas || null,
      }, { onConflict: 'user_id,fecha' });
    } else {
      await supabase.from('horas_extraordinarias')
        .delete()
        .eq('user_id', userId)
        .eq('fecha', dia.fecha);
    }

    const { error } = await supabase.from('turnos').upsert({
      user_id: userId,
      cuadrante_id: cuadranteActivoId,
      fecha: dia.fecha,
      turno_oficial_id: dia.turnoOficialId,
      turno_real_id: dia.turnoRealId || null,
      turno_generado_id: dia.turnoGeneradoId ?? dia.turnoOficialId,
      turno_extra_id: dia.turnoExtraId || null,
      motivo_permiso: dia.motivoPermiso || null,
      numero_bus: dia.numeroBus ?? null,
      duracion_manual_minutos: dia.duracionManualMinutos || null,
      notas: dia.notas || null,
      origen: dia.origen ?? 'manual',
      es_horas_extraordinarias: dia.esHorasExtraordinarias ?? false,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'cuadrante_id,fecha' });

    if (error) {
      setMensaje('Error guardando el día: ' + error.message);
      return;
    }
    setDiaSeleccionado(null);

    // Ajuste local del acumulado anual (sin round-trip): resta lo que tenía este día
    // antes y suma lo que tiene ahora. Solo si el día cae en el año cargado: un día de
    // margen (de otro año) no debe sumarse al total de este año.
    const horasAntiguas = horasDeExtra(diaAnterior, catalogoTurnos);
    const horasNuevas = horasDeExtra(dia, catalogoTurnos);
    if (dia.fecha.startsWith(`${year}-`) && horasAntiguas !== horasNuevas) {
      setHorasExtraAcumuladasAnio((prev) => Math.round((prev - horasAntiguas + horasNuevas) * 100) / 100);
    }
  }, [userId, cuadranteActivoId, catalogoBase, catalogoTurnos, diasPorFecha, year]);

  // Guardar varios días a la vez (permiso PL en rango continuo o en días sueltos no
  // consecutivos, o aplicación masiva de un turno desde el modo de selección múltiple
  // del calendario). Mismo patrón que guardarDia pero en lote: un único upsert a `turnos`
  // con todas las filas, y limpieza de horas_extraordinarias para esas fechas.
  const guardarDiasMultiple = useCallback(async (dias) => {
    if (!dias || dias.length === 0) return;

    let sumaHorasAntiguas = 0;
    for (const d of dias) {
      if (d.fecha.startsWith(`${year}-`)) {
        sumaHorasAntiguas += horasDeExtra(diasPorFecha[d.fecha], catalogoTurnos);
      }
    }

    setDiasPorFecha((prev) => {
      const copia = { ...prev };
      for (const d of dias) {
        copia[d.fecha] = { ...(copia[d.fecha] || {}), ...d };
      }
      return copia;
    });
    setDiasSemanaExtra((prev) => {
      const copia = { ...prev };
      for (const d of dias) {
        copia[d.fecha] = { ...(copia[d.fecha] || {}), ...d };
      }
      return copia;
    });

    await asegurarPlantillasBase(userId, catalogoBase);

    const fechas = dias.map((d) => d.fecha);
    await supabase.from('horas_extraordinarias').delete().eq('user_id', userId).in('fecha', fechas);

    const filas = dias.map((d) => ({
      user_id: userId,
      cuadrante_id: cuadranteActivoId,
      fecha: d.fecha,
      turno_oficial_id: d.turnoOficialId,
      turno_real_id: d.turnoRealId || null,
      turno_generado_id: d.turnoGeneradoId ?? d.turnoOficialId,
      turno_extra_id: null,
      motivo_permiso: d.motivoPermiso || null,
      numero_bus: d.numeroBus ?? null,
      duracion_manual_minutos: d.duracionManualMinutos || null,
      notas: d.notas || null,
      origen: d.origen ?? 'manual',
      es_horas_extraordinarias: false,
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase.from('turnos').upsert(filas, { onConflict: 'cuadrante_id,fecha' });
    if (error) {
      setMensaje('Error guardando los días de permiso: ' + error.message);
      return;
    }
    setDiaSeleccionado(null);

    if (sumaHorasAntiguas > 0) {
      setHorasExtraAcumuladasAnio((prev) => Math.max(0, Math.round((prev - sumaHorasAntiguas) * 100) / 100));
    }
  }, [userId, cuadranteActivoId, catalogoBase, catalogoTurnos, diasPorFecha, year]);

  // Borrar día (optimizado: no recarga todo ni vuelve a pedir el total de extras al servidor)
  const borrarDia = useCallback(async (fechaStr) => {
    const dia = diasParaGrid[fechaStr];
    const horasAntiguas = horasDeExtra(dia, catalogoTurnos);
    await supabase.from('horas_extraordinarias').delete().eq('user_id', userId).eq('fecha', fechaStr);

    if (dia?.origen === 'manual' && dia?.turnoOficialId) {
      const turnoOriginal = dia.turnoGeneradoId ?? dia.turnoOficialId;
      const diaRestaurado = {
        fecha: fechaStr,
        turnoOficialId: turnoOriginal,
        turnoGeneradoId: turnoOriginal,
        turnoRealId: null,
        turnoExtraId: null,
        motivoPermiso: null,
        duracionManualMinutos: null,
        notas: null,
        origen: 'importado',
        esHorasExtraordinarias: false,
      };
      setDiasPorFecha((prev) => ({ ...prev, [fechaStr]: diaRestaurado }));
      setDiasSemanaExtra((prev) => ({ ...prev, [fechaStr]: diaRestaurado }));
      const { error } = await supabase.from('turnos').upsert({
        user_id: userId,
        cuadrante_id: cuadranteActivoId,
        fecha: fechaStr,
        turno_oficial_id: turnoOriginal,
        turno_generado_id: turnoOriginal,
        turno_real_id: null,
        turno_extra_id: null,
        motivo_permiso: null,
        numero_bus: null,
        duracion_manual_minutos: null,
        notas: null,
        origen: 'importado',
        es_horas_extraordinarias: false,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'cuadrante_id,fecha' });
      if (error) setMensaje('Error restaurando el día: ' + error.message);
    } else {
      setDiasPorFecha((prev) => {
        const copia = { ...prev };
        delete copia[fechaStr];
        return copia;
      });
      setDiasSemanaExtra((prev) => {
        const copia = { ...prev };
        delete copia[fechaStr];
        return copia;
      });
      const { error } = await supabase.from('turnos').delete().eq('cuadrante_id', cuadranteActivoId).eq('fecha', fechaStr);
      if (error) setMensaje('Error borrando el día: ' + error.message);
    }

    // Ajuste local del acumulado anual (el día ya no tiene horas extra tras borrarlo)
    if (fechaStr.startsWith(`${year}-`) && horasAntiguas > 0) {
      setHorasExtraAcumuladasAnio((prev) => Math.max(0, Math.round((prev - horasAntiguas) * 100) / 100));
    }
    setDiaSeleccionado(null);
    setDiaResumen(null);
  }, [cuadranteActivoId, userId, diasPorFecha, catalogoTurnos, year]);

  const crearCuadrante = useCallback(async (nombre, categoriaId) => {
    const { data, error } = await supabase.from('cuadrantes')
      .insert({ user_id: userId, nombre, categoria_id: categoriaId })
      .select().single();
    if (error) { setMensaje('Error creando cuadrante: ' + error.message); return; }
    setCuadrantes((prev) => [...prev, data]);
    seleccionarCuadrante(data.id);
  }, [userId]);

  // Abre el formulario de creación con la categoría precargada a la del cuadrante
  // activo (punto de partida cómodo), pero SIEMPRE editable y visible antes de crear:
  // ya no se hereda en silencio como antes. Limpia avisos anteriores para que no se
  // queden pegados.
  const abrirCreacionCuadrante = useCallback(() => {
    setNombreNuevoCuadrante('');
    setCategoriaNuevoCuadrante(categoriaActivaId);
    setErrorCreacionCuadrante('');
    setMensaje('');
    setCreandoCuadrante(true);
  }, [categoriaActivaId]);

  const confirmarCreacionCuadrante = useCallback(() => {
    const nombre = nombreNuevoCuadrante.trim();
    if (!nombre) {
      setErrorCreacionCuadrante('Ponle un nombre al cuadrante antes de crearlo.');
      return;
    }
    setErrorCreacionCuadrante('');
    setMensaje('');
    crearCuadrante(nombre, categoriaNuevoCuadrante);
    setCreandoCuadrante(false);
  }, [nombreNuevoCuadrante, categoriaNuevoCuadrante, crearCuadrante]);

  const seleccionarCuadrante = useCallback(async (id) => {
    setMensaje('');
    setCuadranteActivoId(id);
    await supabase.from('preferencias_cuadrante').upsert({
      user_id: userId, cuadrante_activo_id: id, updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' });
  }, [userId]);

  // Cambio de categoría de CUALQUIER cuadrante (se hace desde la pestaña "Cuadrantes").
  // Si el cuadrante ya tiene días guardados (en cualquier año) pide confirmación explícita,
  // porque cambia la duración de turno por día y descuadra el cómputo de horas.
  const cambiarCategoriaCuadrante = useCallback(async (cuadranteId, nuevaCategoria) => {
    const { count, error: errorConteo } = await supabase
      .from('turnos')
      .select('id', { count: 'exact', head: true })
      .eq('cuadrante_id', cuadranteId);
    if (errorConteo) { setMensaje('Error comprobando el cuadrante: ' + errorConteo.message); return false; }

    const diasGuardados = count ?? 0;
    if (diasGuardados > 0) {
      const nombreNueva = CATEGORIAS.find((c) => c.id === nuevaCategoria)?.nombre ?? nuevaCategoria;
      const ok = window.confirm(
        `Este cuadrante ya tiene ${diasGuardados} día(s) registrados.\n\n` +
        `Cambiar la categoría a "${nombreNueva}" cambia la duración de turno por día y ` +
        `afectará al cómputo de horas de todos esos días.\n\n¿Confirmas el cambio?`
      );
      if (!ok) return false;
    }
    const { error } = await supabase.from('cuadrantes').update({ categoria_id: nuevaCategoria }).eq('id', cuadranteId);
    if (error) { setMensaje('Error cambiando la categoría: ' + error.message); return false; }
    setCuadrantes((prev) => prev.map((c) => c.id === cuadranteId ? { ...c, categoria_id: nuevaCategoria } : c));
    return true;
  }, []);

  const recargarCuadrantes = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase.from('cuadrantes').select('*').eq('user_id', userId).order('created_at');
    if (error) { setMensaje('Error recargando cuadrantes: ' + error.message); return; }
    const lista = data ?? [];
    setCuadrantes(lista);
    if (!lista.some((c) => c.id === cuadranteActivoId)) {
      const nuevoActivo = lista[0]?.id ?? null;
      setCuadranteActivoId(nuevoActivo);
      if (nuevoActivo) {
        await supabase.from('preferencias_cuadrante').upsert({
          user_id: userId, cuadrante_activo_id: nuevoActivo, updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });
      }
    }
  }, [userId, cuadranteActivoId]);

  function cambiarMes(delta) {
    let m = month + delta, y = year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth(m); setYear(y);
  }

  // Navegación desde el checklist del año (PanelInicioAno). Con `{ año }` se abre
  // "Ciclo GL" con ese año ya seleccionado (aviso de "configura tu próximo cuadrante").
  const irA = useCallback((destino, opciones) => {
    setAñoRotarInicial(destino === 'rotar' && opciones?.año ? opciones.año : null);
    setSubtab(destino);
  }, []);

  const abrirDia = useCallback((fechaStr) => {
    const dia = diasParaGrid[fechaStr];
    if (dia?.notas) {
      setDiaResumen(fechaStr);
    } else {
      setDiaSeleccionado(fechaStr);
    }
  }, [diasParaGrid]);

  // Modo de selección múltiple: activa/desactiva y limpia la selección al salir.
  const toggleModoSeleccion = useCallback(() => {
    setModoSeleccionMultiple((prev) => {
      if (prev) setDiasSeleccionados(new Set());
      return !prev;
    });
  }, []);

  const toggleDiaSeleccionado = useCallback((fechaStr) => {
    setDiasSeleccionados((prev) => {
      const copia = new Set(prev);
      if (copia.has(fechaStr)) copia.delete(fechaStr); else copia.add(fechaStr);
      return copia;
    });
  }, []);

  // Aplica un turno cualquiera a todos los días seleccionados en modo múltiple,
  // reutilizando guardarDiasMultiple (mismo camino que ya usa el permiso PL).
  const aplicarTurnoAVarios = useCallback(async (turnoId) => {
    const dias = Array.from(diasSeleccionados).map((fechaStr) => {
      const existente = diasPorFecha[fechaStr];
      const original = existente?.turnoGeneradoId ?? existente?.turnoOficialId ?? turnoId;
      return {
        fecha: fechaStr,
        turnoOficialId: turnoId,
        turnoGeneradoId: original,
        turnoRealId: null,
        turnoExtraId: null,
        motivoPermiso: null,
        numeroBus: null,
        duracionManualMinutos: null,
        notas: null,
        origen: 'manual',
        esHorasExtraordinarias: false,
      };
    });
    await guardarDiasMultiple(dias);
    setDiasSeleccionados(new Set());
    setModoSeleccionMultiple(false);
  }, [diasSeleccionados, diasPorFecha, guardarDiasMultiple]);

  // ----- Edición rápida de días desde el propio calendario -----
  const paletaTurnos = useMemo(
    () => Object.values(catalogoTurnos).filter((t) => t && t.sigla),
    [catalogoTurnos]
  );

  // Pone un turno en un día (mismo camino que "Seleccionar varios días", pero de uno en uno).
  const aplicarTurnoADia = useCallback(async (fechaStr, turnoId) => {
    const existente = diasParaGrid[fechaStr];
    if (existente?.turnoOficialId === turnoId && !existente?.turnoRealId && !existente?.esHorasExtraordinarias) return;
    const original = existente?.turnoGeneradoId ?? existente?.turnoOficialId ?? turnoId;
    await guardarDiasMultiple([{
      fecha: fechaStr,
      turnoOficialId: turnoId,
      turnoGeneradoId: original,
      turnoRealId: null,
      turnoExtraId: null,
      motivoPermiso: null,
      numeroBus: null,
      duracionManualMinutos: null,
      notas: existente?.notas ?? null,
      origen: 'manual',
      esHorasExtraordinarias: false,
    }]);
  }, [diasParaGrid, guardarDiasMultiple]);

  // Al tocar un día: con un turno elegido en el carrusel lo pone directamente;
  // si no, abre el modal de siempre.
  const alTocarDia = useCallback((fechaStr) => {
    if (edicionRapida && turnoPincel) aplicarTurnoADia(fechaStr, turnoPincel);
    else abrirDia(fechaStr);
  }, [edicionRapida, turnoPincel, aplicarTurnoADia, abrirDia]);

  // Con "Varios días" activado en la edición rápida: se marcan días y al elegir un turno
  // en el carrusel se pone a todos los marcados de golpe (conserva las notas de cada día).
  const aplicarTurnoAMarcados = useCallback(async (turnoId) => {
    if (diasSeleccionados.size === 0) return;
    const dias = Array.from(diasSeleccionados).map((fechaStr) => {
      const existente = diasParaGrid[fechaStr];
      const original = existente?.turnoGeneradoId ?? existente?.turnoOficialId ?? turnoId;
      return {
        fecha: fechaStr,
        turnoOficialId: turnoId,
        turnoGeneradoId: original,
        turnoRealId: null,
        turnoExtraId: null,
        motivoPermiso: null,
        numeroBus: null,
        duracionManualMinutos: null,
        notas: existente?.notas ?? null,
        origen: 'manual',
        esHorasExtraordinarias: false,
      };
    });
    await guardarDiasMultiple(dias);
    setDiasSeleccionados(new Set());
  }, [diasSeleccionados, diasParaGrid, guardarDiasMultiple]);

  const cerrarEdicionRapida = () => {
    setEdicionRapida(false);
    setTurnoPincel(null);
    setModoSeleccionMultiple(false);
    setDiasSeleccionados(new Set());
  };

  // La edición rápida solo existe en el calendario mensual.
  useEffect(() => {
    if (subtab !== 'calendario' || vistaCalendario !== 'mes') {
      setEdicionRapida(false);
      setTurnoPincel(null);
    }
  }, [subtab, vistaCalendario]);

  // Orden de pestañas. La pestaña "Exportar" se unifica dentro de "Informes".
  const subtabs = [
    { id: 'calendario', label: 'Calendario', icon: <FaCalendarAlt size={16} /> },
    { id: 'cambios', label: 'Cambios', icon: <FaHandshake size={16} /> },
    { id: 'informes', label: 'Informes', icon: <FaChartBar size={16} /> },
    { id: 'rotar', label: 'Generar cuadrante (aplicar ciclo GL)', icon: <FaSyncAlt size={16} /> },
    { id: 'turnos', label: 'Turnos', icon: <FaTags size={16} /> },
    { id: 'cuadrantes', label: 'Cuadrantes', icon: <FaFolderOpen size={16} /> },
  ];

  // ---------- Pantalla de calendario a pantalla completa ----------
  const esPantallaCalendario = subtab === 'calendario';
  const hoyReal = new Date();
  const esMesActual = year === hoyReal.getFullYear() && month === hoyReal.getMonth();
  const irAHoy = () => { setYear(hoyReal.getFullYear()); setMonth(hoyReal.getMonth()); };
  const FONDO_PANTALLA = temaOscuro ? '#0a0204' : '#eef0f3';

  const estiloBotonIcono = {
    flexShrink: 0,
    height: '40px',
    minWidth: '40px',
    padding: 0,
    borderRadius: '12px',
    background: tema.BG3,
    color: tema.TEXT,
    border: `1px solid ${tema.BORDER}`,
    cursor: 'pointer',
    fontSize: '20px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
  };

  const estiloBotonTexto = {
    flexShrink: 0,
    height: '40px',
    padding: '0 14px',
    borderRadius: '12px',
    background: tema.BG3,
    color: tema.TEXT,
    border: `1px solid ${tema.BORDER}`,
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 700,
    fontFamily: 'inherit',
  };

  // Deslizar hacia arriba (mes siguiente) o hacia abajo (mes anterior) sobre el calendario cambia de mes.
  // También funciona con gestos claramente horizontales.
  const alEmpezarToque = (e) => {
    const t = e.touches[0];
    toqueInicio.current = { x: t.clientX, y: t.clientY };
  };
  const alTerminarToque = (e) => {
    const inicio = toqueInicio.current;
    toqueInicio.current = null;
    if (!inicio) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - inicio.x;
    const dy = t.clientY - inicio.y;
    if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.5) {
      cambiarMes(dy < 0 ? 1 : -1);
    } else if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      cambiarMes(dx < 0 ? 1 : -1);
    }
  };

  const cerrarMenu = () => setMenuAbierto(false);

  const vistaActual = OPCIONES_VISTA.find((o) => o.id === vistaCalendario) ?? OPCIONES_VISTA[0];
  const cambiarVista = (id) => {
    if (modoSeleccionMultiple) toggleModoSeleccion();
    setVistaCalendario(id);
    setMenuVistaAbierto(false);
  };

  // Desde cualquier sección, la flecha vuelve a la pantalla de opciones (el menú ⋯), no a una barra de pestañas.
  const volverAlMenu = () => {
    setAñoRotarInicial(null);
    setSubtab('calendario');
    setMenuAbierto(true);
  };
  const seccionActual = subtabs.find((t) => t.id === subtab);

  const tituloBarra = vistaCalendario === 'mes' ? (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: 0, justifyContent: 'center', flex: 1 }}>
      <span style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', color: tema.TEXT, whiteSpace: 'nowrap' }}>
        {NOMBRES_MES[month]}
      </span>
      <span style={{ fontSize: '16px', fontWeight: 600, color: tema.TEXT2, whiteSpace: 'nowrap' }}>{year}</span>
    </div>
  ) : vistaCalendario === 'semana' ? (
    <div style={{ flex: 1, fontSize: '18px', fontWeight: 800, color: tema.TEXT, paddingLeft: '4px' }}>Vista semanal</div>
  ) : (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
      <span style={{ fontSize: '20px', fontWeight: 800, color: tema.TEXT }}>Año {year}</span>
    </div>
  );

  return (
    <>
      {/* Estilos de la fila "Categoría": una sola línea siempre. En móvil se usa la
          etiqueta corta y se reduce un punto la fuente; si aun así no cabe, la píldora
          se recorta con "…" en vez de saltar de línea. */}
      <style>{`
        .cat-fila {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 1.1rem;
          min-width: 0;
          flex-wrap: nowrap;
        }
        .cat-etiqueta {
          font-size: 11px;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cat-etiqueta-corta { display: none; }
        .cat-pildora {
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
          flex: 0 1 auto;
          border-radius: 999px;
          padding: 2px 10px;
        }
        @media (max-width: 480px) {
          .cat-etiqueta-larga { display: none; }
          .cat-etiqueta-corta { display: inline; }
          .cat-etiqueta { font-size: 10px; }
          .cat-pildora { font-size: 10px; padding: 2px 8px; }
        }
        .carrusel-pincel {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .carrusel-pincel::-webkit-scrollbar {
          display: none;
        }
        @keyframes subirHoja {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      {esPantallaCalendario ? (
        // ===== Calendario a pantalla completa: solo barra mínima + mes, hasta la barra inferior =====
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: `calc(env(safe-area-inset-bottom) + ${ALTO_BARRA_INFERIOR}px)`,
            zIndex: 51,
            background: FONDO_PANTALLA,
            display: 'flex',
            flexDirection: 'column',
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 16px)',
            boxSizing: 'border-box',
            fontFamily: font,
            color: tema.TEXT,
            overscrollBehavior: 'contain',
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: 0,
              width: '100%',
              maxWidth: '760px',
              margin: '0 auto',
              padding: '0 8px 8px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
            }}
          >
            {/* Barra superior mínima */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '8px', flexShrink: 0 }}>
              {modoSeleccionMultiple && vistaCalendario === 'mes' && !edicionRapida ? (
                <>
                  <div style={{ flex: 1, fontSize: '16px', fontWeight: 800, color: tema.TEXT, paddingLeft: '4px' }}>
                    {diasSeleccionados.size === 0
                      ? 'Toca los días'
                      : `${diasSeleccionados.size} día(s) seleccionado(s)`}
                  </div>
                  <button onClick={toggleModoSeleccion} style={{ ...estiloBotonTexto, background: tema.R, color: '#fff', border: 'none' }}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  {vistaCalendario === 'mes' && (
                    <button onClick={() => cambiarMes(-1)} aria-label="Mes anterior" style={estiloBotonIcono}>‹</button>
                  )}
                  {vistaCalendario === 'año' && (
                    <button onClick={() => setYear((y) => y - 1)} aria-label="Año anterior" style={estiloBotonIcono}>‹</button>
                  )}
                  {tituloBarra}
                  {vistaCalendario === 'mes' && (
                    <button onClick={() => cambiarMes(1)} aria-label="Mes siguiente" style={estiloBotonIcono}>›</button>
                  )}
                  {vistaCalendario === 'año' && (
                    <button onClick={() => setYear((y) => y + 1)} aria-label="Año siguiente" style={estiloBotonIcono}>›</button>
                  )}
                  {vistaCalendario === 'mes' && !esMesActual && (
                    <button onClick={irAHoy} style={{ ...estiloBotonTexto, color: tema.R }}>Hoy</button>
                  )}
                  <button onClick={() => setMenuAbierto(true)} aria-label="Menú del cuadrante" title="Menú del cuadrante" style={estiloBotonIcono}>
                    <FaBars size={17} />
                  </button>
                </>
              )}
            </div>

            {mensaje && (
              <div style={{ marginBottom: '8px', fontSize: '12px', color: '#ff6b6b', background: tema.BG3, borderRadius: '8px', padding: '8px 12px', flexShrink: 0 }}>
                {mensaje}
              </div>
            )}

            {/* Contenido: el mes se estira hasta abajo; semana y año se desplazan dentro de su caja */}
            {cargando ? (
              <p style={{ color: tema.TEXT2, fontSize: '13px', padding: '0 4px' }}>Cargando cuadrante…</p>
            ) : vistaCalendario === 'mes' ? (
              <div
                onTouchStart={alEmpezarToque}
                onTouchEnd={alTerminarToque}
                style={{ flex: 1, minHeight: 0, touchAction: 'none' }}
              >
                <CalendarioGrid
                  year={year} month={month}
                  diasPorFecha={diasParaGrid}
                  catalogoTurnos={catalogoTurnos}
                  categoriaId={categoriaActivaId}
                  preferencias={PREFERENCIAS_DEFAULT}
                  temaOscuro={temaOscuro}
                  onDayClick={alTocarDia}
                  modoSeleccion={modoSeleccionMultiple}
                  diasSeleccionados={diasSeleccionados}
                  onToggleDia={toggleDiaSeleccionado}
                  ocupar
                />
              </div>
            ) : vistaCalendario === 'semana' ? (
              <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingBottom: '72px' }}>
                <CalendarioSemanal
                  diasPorFecha={diasParaGrid}
                  catalogoTurnos={catalogoTurnos}
                  temaOscuro={temaOscuro}
                  onSeleccionarDia={abrirDia}
                  onSemanaVisible={manejarSemanaVisible}
                />
              </div>
            ) : (
              <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingBottom: '72px' }}>
                <CalendarioAnual
                  year={year}
                  diasPorFecha={diasPorFecha}
                  catalogoTurnos={catalogoTurnos}
                  temaOscuro={temaOscuro}
                  onDayClick={abrirDia}
                />
              </div>
            )}

            {/* Carrusel de turnos (edición rápida): se elige un turno y se tocan los días */}
            {edicionRapida && vistaCalendario === 'mes' && !cargando && (
              <div style={{ position: 'relative', flexShrink: 0, marginTop: '14px' }}>
                <button
                  onClick={cerrarEdicionRapida}
                  aria-label="Cerrar edición"
                  style={{
                    position: 'absolute', top: '-22px', right: '8px', zIndex: 3,
                    width: '38px', height: '38px', borderRadius: '50%', padding: 0,
                    border: `1px solid ${tema.BORDER}`, background: tema.BG2, color: tema.TEXT,
                    fontSize: '16px', fontWeight: 800, cursor: 'pointer', boxShadow: tema.SHADOW,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'inherit',
                  }}
                >
                  ✕
                </button>
                <div style={{ background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '24px', padding: '10px 4px 6px', boxShadow: tema.SHADOW }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 52px 4px 10px' }}>
                    <button
                      onClick={() => { setTurnoPincel(null); toggleModoSeleccion(); }}
                      style={{
                        flexShrink: 0, padding: '7px 12px', borderRadius: '999px', cursor: 'pointer', fontFamily: 'inherit',
                        border: `1px solid ${modoSeleccionMultiple ? tema.R : tema.BORDER}`,
                        background: modoSeleccionMultiple ? tema.R : tema.BG3,
                        color: modoSeleccionMultiple ? '#fff' : tema.TEXT,
                        fontSize: '12px', fontWeight: 700,
                      }}
                    >
                      {modoSeleccionMultiple ? '☑' : '☐'} Varios días
                    </button>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: tema.TEXT2, minWidth: 0, lineHeight: 1.3 }}>
                      {modoSeleccionMultiple
                        ? (diasSeleccionados.size === 0
                            ? 'Marca los días'
                            : `${diasSeleccionados.size} marcado(s) · elige el turno`)
                        : (turnoPincel
                            ? `Toca los días para poner «${paletaTurnos.find((t) => t.id === turnoPincel)?.nombre ?? ''}»`
                            : 'Elige un turno y toca los días')}
                    </span>
                  </div>
                  <div
                    className="carrusel-pincel"
                    style={{ display: 'flex', gap: '2px', overflowX: 'auto', WebkitOverflowScrolling: 'touch', padding: '0 6px 2px', scrollSnapType: 'x proximity' }}
                  >
                    {paletaTurnos.map((t) => {
                      const activo = !modoSeleccionMultiple && turnoPincel === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            if (modoSeleccionMultiple) aplicarTurnoAMarcados(t.id);
                            else setTurnoPincel((prev) => (prev === t.id ? null : t.id));
                          }}
                          style={{
                            flex: '0 0 auto', width: '68px', display: 'flex', flexDirection: 'column', alignItems: 'center',
                            gap: '5px', padding: '9px 2px 6px', background: 'transparent', border: 'none',
                            cursor: 'pointer', fontFamily: 'inherit', scrollSnapAlign: 'start',
                          }}
                        >
                          <span
                            style={{
                              width: '46px', height: '46px', borderRadius: '50%',
                              background: t.colorHex || '#64748b', color: colorTextoSobre(t.colorHex),
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: String(t.sigla).length > 2 ? '12px' : '15px', fontWeight: 800,
                              boxShadow: activo ? `0 0 0 3px ${tema.BG2}, 0 0 0 6px ${tema.R}` : 'none',
                            }}
                          >
                            {t.sigla}
                          </span>
                          <span style={{ fontSize: '11px', fontWeight: activo ? 800 : 500, color: activo ? tema.TEXT : tema.TEXT2, maxWidth: '64px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {t.nombre || t.sigla}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Botones flotantes: cambiar la vista (Mes / Semana / Año) y editar días */}
            {!cargando && !modoSeleccionMultiple && !edicionRapida && (
              <>
                {menuVistaAbierto && (
                  <div onClick={() => setMenuVistaAbierto(false)} style={{ position: 'fixed', inset: 0, zIndex: 4 }} />
                )}
                <div style={{ position: 'absolute', right: '16px', bottom: '18px', zIndex: 5, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {menuVistaAbierto && (
                    <div
                      role="menu"
                      style={{
                        position: 'absolute', right: 0, bottom: '58px', minWidth: '172px',
                        background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '16px',
                        boxShadow: tema.SHADOW, padding: '6px', animation: 'subirHoja 0.15s ease-out',
                      }}
                    >
                      {OPCIONES_VISTA.map(({ id, label, Icono }) => {
                        const activo = vistaCalendario === id;
                        return (
                          <button
                            key={id}
                            role="menuitemradio"
                            aria-checked={activo}
                            onClick={() => cambiarVista(id)}
                            style={{
                              width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
                              padding: '12px 14px', border: 'none', borderRadius: '12px', cursor: 'pointer',
                              background: activo ? tema.BG3 : 'transparent',
                              color: activo ? tema.R : tema.TEXT,
                              fontSize: '15px', fontWeight: activo ? 800 : 600, fontFamily: 'inherit', textAlign: 'left',
                            }}
                          >
                            <Icono size={17} />
                            <span style={{ flex: 1 }}>{label}</span>
                            {activo && <FaCheck size={13} />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <button
                    onClick={() => setMenuVistaAbierto((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuVistaAbierto}
                    aria-label="Cambiar la vista del calendario"
                    style={{
                      height: '48px', padding: '0 16px', borderRadius: '999px',
                      border: `1px solid ${tema.BORDER}`, background: tema.BG2, color: tema.TEXT,
                      fontSize: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px',
                      cursor: 'pointer', boxShadow: tema.SHADOW, fontFamily: 'inherit',
                    }}
                  >
                    <vistaActual.Icono size={15} /> {vistaActual.label}
                  </button>

                  {vistaCalendario === 'mes' && (
                    <button
                      onClick={() => { setMenuVistaAbierto(false); setEdicionRapida(true); }}
                      aria-label="Editar días"
                      style={{
                        height: '48px', padding: '0 18px', borderRadius: '999px', border: 'none',
                        background: tema.R, color: '#fff', fontSize: '14px', fontWeight: 700,
                        display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
                        boxShadow: tema.SHADOW, fontFamily: 'inherit',
                      }}
                    >
                      <FaPencilAlt size={14} /> Editar días
                    </button>
                  )}
                </div>
              </>
            )}

            {/* Botón flotante para aplicar un turno a los días marcados */}
            {modoSeleccionMultiple && !edicionRapida && vistaCalendario === 'mes' && diasSeleccionados.size > 0 && (
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: '18px', display: 'flex', justifyContent: 'center', zIndex: 5, pointerEvents: 'none' }}>
                <button
                  onClick={() => setDiaSeleccionado('__multiple__')}
                  style={{
                    pointerEvents: 'auto',
                    padding: '12px 22px', borderRadius: '999px', border: 'none', background: tema.R, color: 'white',
                    fontSize: '14px', fontWeight: 700, cursor: 'pointer', boxShadow: tema.SHADOW, fontFamily: 'inherit',
                  }}
                >
                  Aplicar turno a {diasSeleccionados.size} día(s)
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        // ===== Resto de secciones (Cambios, Informes, Ciclo GL, Turnos, Cuadrantes) =====
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '1.25rem', paddingBottom: '130px', fontFamily: font, color: tema.TEXT }}>
          {/* Cabecera de sección: solo una flecha para volver a la pantalla de opciones */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <button onClick={volverAlMenu} aria-label="Volver a las opciones" style={estiloBotonIcono}>‹</button>
            <span style={{ display: 'flex', color: tema.R }}>{seccionActual?.icon}</span>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800, lineHeight: 1.25, color: tema.TEXT }}>
              {seccionActual?.label}
            </h2>
          </div>
          <div style={{ fontSize: '12px', color: tema.TEXT2, marginBottom: '1.1rem', paddingLeft: '2px' }}>
            {cuadranteActivo?.nombre ? `Cuadrante: ${cuadranteActivo.nombre} · ` : ''}{nombreCategoriaActiva}
          </div>

          {mensaje && (
            <div style={{ marginBottom: '12px', fontSize: '12px', color: '#ff6b6b', background: tema.BG3, borderRadius: '8px', padding: '8px 12px' }}>{mensaje}</div>
          )}

          {cargando ? (
            <p style={{ color: tema.TEXT2, fontSize: '13px' }}>Cargando cuadrante…</p>
          ) : (
            <>
              {subtab === 'cambios' && (
                <CambiosVoluntarios
                  perfil={perfil}
                  temaOscuro={temaOscuro}
                  cuadranteId={cuadranteActivoId}
                  categoriaId={categoriaActivaId}
                  catalogoTurnos={catalogoTurnos}
                  diasPorFecha={diasPorFecha}
                  onGuardarDia={guardarDia}
                  horasExtra={{ acumuladas: horasTopeUsadasAnio, anio: year }}
                />
              )}

              {subtab === 'informes' && (
                <InformesView
                  perfil={perfil}
                  userId={userId}
                  cuadranteId={cuadranteActivoId}
                  catalogoTurnos={catalogoTurnos}
                  categoriaId={categoriaActivaId}
                  temaOscuro={temaOscuro}
                />
              )}

              {subtab === 'rotar' && (
                <>
                  <RotacionesView
                    perfil={perfil}
                    temaOscuro={temaOscuro}
                    catalogoTurnos={catalogoTurnos}
                    categoriaId={categoriaActivaId}
                    cuadranteId={cuadranteActivoId}
                    onRotacionAplicada={recargarLigero}
                    añoInicial={añoRotarInicial}
                  />
                  {CATEGORIAS_CON_ELECCIONES.has(categoriaActivaId) && (
                    <ControlLineasVacaciones
                      perfil={perfil}
                      temaOscuro={temaOscuro}
                    />
                  )}
                </>
              )}

              {subtab === 'turnos' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <PlantillasEditor
                    perfil={perfil}
                    temaOscuro={temaOscuro}
                    catalogoTurnos={catalogoTurnos}
                    onCambio={recargarLigero}
                  />
                </div>
              )}

              {subtab === 'cuadrantes' && (
                <GestionCuadrantes
                  cuadrantes={cuadrantes}
                  cuadranteActivoId={cuadranteActivoId}
                  temaOscuro={temaOscuro}
                  onCambio={recargarCuadrantes}
                  onCambiarCategoria={cambiarCategoriaCuadrante}
                />
              )}
            </>
          )}
        </div>
      )}

      {/* ===== Menú ⋯ del calendario: todo lo que antes ocupaba la parte de arriba ===== */}
      {menuAbierto && esPantallaCalendario && (
        <div
          onClick={cerrarMenu}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 60,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: '760px', maxHeight: '85vh', overflowY: 'auto',
              background: tema.BG2, border: `1px solid ${tema.BORDER}`,
              borderTopLeftRadius: '22px', borderTopRightRadius: '22px',
              padding: '10px 16px calc(env(safe-area-inset-bottom) + 18px)',
              boxSizing: 'border-box', fontFamily: font, color: tema.TEXT,
              animation: 'subirHoja 0.18s ease-out',
            }}
          >
            <div style={{ width: '40px', height: '4px', borderRadius: '999px', background: tema.BORDER, margin: '0 auto 12px' }} />

            <div style={{ fontSize: '17px', fontWeight: 800, color: tema.TEXT, margin: '0 2px 14px' }}>Opciones del cuadrante</div>

            {/* Cuadrante activo */}
            <div style={{ fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' }}>Cuadrante</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <select
                value={cuadranteActivoId ?? ''}
                onChange={(e) => seleccionarCuadrante(e.target.value)}
                style={{ flex: 1, minWidth: 0, padding: '10px', background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '10px', color: tema.TEXT, fontSize: '14px', fontWeight: 600 }}
              >
                {cuadrantes.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
              <button
                onClick={() => { cerrarMenu(); abrirCreacionCuadrante(); }}
                style={{ padding: '10px 12px', background: tema.R, color: 'white', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                ＋ Nuevo
              </button>
            </div>
            <div className="cat-fila" style={{ marginBottom: '16px' }}>
              <span className="cat-etiqueta" style={{ color: tema.TEXT2 }}>Categoría:</span>
              <span
                className="cat-pildora"
                title={nombreCategoriaActiva}
                style={{ color: tema.R, background: tema.BG3, border: `1px solid ${tema.BORDER}` }}
              >
                {nombreCategoriaActiva}
              </span>
            </div>

            {/* Seleccionar varios días (solo vista mensual) */}
            {vistaCalendario === 'mes' && (
              <button
                onClick={() => { setEdicionRapida(false); setTurnoPincel(null); setModoSeleccionMultiple(true); cerrarMenu(); }}
                style={{
                  width: '100%', textAlign: 'left', padding: '13px 14px', marginBottom: '16px',
                  background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '12px',
                  color: tema.TEXT, fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                ☐ Seleccionar varios días
                <div style={{ fontSize: '12px', fontWeight: 500, color: tema.TEXT2, marginTop: '2px' }}>
                  Para poner el mismo turno a varios días de golpe
                </div>
              </button>
            )}

            {/* Otras secciones */}
            <div style={{ fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' }}>Secciones</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
              {subtabs.filter((t) => t.id !== 'calendario').map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    if (modoSeleccionMultiple) toggleModoSeleccion();
                    setAñoRotarInicial(null);
                    setSubtab(t.id);
                    cerrarMenu();
                  }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
                    padding: '13px 14px', background: tema.BG3, border: `1px solid ${tema.BORDER}`,
                    borderRadius: '12px', color: tema.TEXT, fontSize: '14px', fontWeight: 700,
                    cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                  }}
                >
                  <span style={{ display: 'flex', color: tema.R }}>{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Checklist del año */}
            {!cargando && (
              <PanelInicioAno
                perfil={perfil}
                categoriaId={categoriaActivaId}
                cuadranteId={cuadranteActivoId}
                year={year}
                diasPorFecha={diasPorFecha}
                temaOscuro={temaOscuro}
                onIrA={(destino, opciones) => { irA(destino, opciones); cerrarMenu(); }}
              />
            )}
          </div>
        </div>
      )}

      {creandoCuadrante && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
        }}>
          <div style={{
            background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '16px',
            padding: '18px', width: '100%', maxWidth: '360px', boxShadow: tema.SHADOW,
          }}>
            <h3 style={{ margin: '0 0 .9rem', fontSize: '15px', fontWeight: 700 }}>Nuevo cuadrante</h3>

            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' }}>Nombre</label>
            <input
              type="text"
              value={nombreNuevoCuadrante}
              onChange={(e) => {
                setNombreNuevoCuadrante(e.target.value);
                if (errorCreacionCuadrante) setErrorCreacionCuadrante('');
              }}
              placeholder="Ej: Principal, Suplencia..."
              autoFocus
              style={{ width: '100%', boxSizing: 'border-box', padding: '10px', background: tema.BG3, border: `1px solid ${errorCreacionCuadrante ? '#ff6b6b' : tema.BORDER}`, borderRadius: '10px', color: tema.TEXT, fontSize: '13px', marginBottom: errorCreacionCuadrante ? '6px' : '14px' }}
            />
            {errorCreacionCuadrante && (
              <p style={{ fontSize: '12px', color: '#ff6b6b', margin: '0 0 14px' }}>{errorCreacionCuadrante}</p>
            )}

            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' }}>Categoría profesional</label>
            <select
              value={categoriaNuevoCuadrante}
              onChange={(e) => setCategoriaNuevoCuadrante(e.target.value)}
              style={{ width: '100%', padding: '10px', background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '10px', color: tema.TEXT, fontSize: '13px', marginBottom: '6px' }}
            >
              {CATEGORIAS.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
            <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '18px' }}>
              Elige la categoría real de este cuadrante: determina la duración de cada turno y el cómputo de horas. Se puede cambiar luego, pero si el cuadrante ya tiene días guardados se te pedirá confirmarlo.
            </p>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setCreandoCuadrante(false)}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: `1px solid ${tema.BORDER}`, background: 'transparent', color: tema.TEXT2, fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
              >
                Cancelar
              </button>
              <button
                onClick={confirmarCreacionCuadrante}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: tema.R, color: 'white', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
              >
                Crear
              </button>
            </div>
          </div>
        </div>
      )}

      {diaResumen && (
        <DiaResumen
          fecha={diaResumen}
          dia={diasParaGrid[diaResumen] ?? null}
          catalogoTurnos={catalogoTurnos}
          temaOscuro={temaOscuro}
          onEditar={() => { setDiaSeleccionado(diaResumen); setDiaResumen(null); }}
          onCerrar={() => setDiaResumen(null)}
        />
      )}

      {diaSeleccionado === '__multiple__' && (
        <AplicarTurnoMultiple
          fechas={Array.from(diasSeleccionados)}
          catalogoTurnos={catalogoTurnos}
          temaOscuro={temaOscuro}
          onAplicar={async (turnoId) => { await aplicarTurnoAVarios(turnoId); setDiaSeleccionado(null); }}
          onCerrar={() => setDiaSeleccionado(null)}
        />
      )}

      {diaSeleccionado && diaSeleccionado !== '__multiple__' && (
        <DiaModal
          fecha={diaSeleccionado}
          diaActual={diasParaGrid[diaSeleccionado] ?? null}
          catalogoTurnos={catalogoTurnos}
          categoriaId={categoriaActivaId}
          temaOscuro={temaOscuro}
          diasPorFecha={diasPorFecha}
          onGuardar={guardarDia}
          onGuardarMultiple={guardarDiasMultiple}
          onBorrar={borrarDia}
          onCerrar={() => setDiaSeleccionado(null)}
          horasExtraAcumuladasAnio={horasTopeUsadasAnio}
        />
      )}
    </>
  );
});

export default CuadranteLaboral;
