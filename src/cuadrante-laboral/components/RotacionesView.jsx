import { useState, useEffect, useMemo } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { GRUPOS_CICLOS, previsualizarRotacion, generarRotacion, calcularCicloAgenteMovilidad, obtenerVariantes, varianteDefecto, filaGLParaMostrar } from '../utils/rotaciones';
import { asegurarPlantillasBase } from '../utils/sincronizarPlantillas';
import { construirCatalogoTurnos } from '../constants/turnosDefault';
import { CATEGORIAS_HORARIO_FIJO } from '../utils/convenioHorarios';
import AplicarHorarioFijo from './AplicarHorarioFijo';

const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESES_LARGOS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

// Una quincena de vacaciones son 15 días naturales: fin = inicio + 14.
const DIAS_QUINCENA = 15;
const QUINCENA_VACIA = { inicio: '', fin: '' };

// Nombres que se muestran para las dos versiones del ciclo. Las claves internas
// ('actual' y 'nuevo') NO cambian: son las que se guardan en la base de datos.
const NOMBRE_VERSION_ACTUAL = 'Ciclo convenio';
const NOMBRE_VERSION_NUEVO = 'Ciclo nuevo V5.2';
const NOMBRES_VERSION = { actual: NOMBRE_VERSION_ACTUAL, nuevo: NOMBRE_VERSION_NUEVO };

function nombreVersion(clave, nombreOriginal) {
  return NOMBRES_VERSION[clave] ?? nombreOriginal;
}

function aYMD(fecha) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function sumarDias(ymd, n) {
  if (!ymd) return '';
  const d = new Date(ymd + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return aYMD(d);
}

function fechaCorta(ymd) {
  if (!ymd) return '';
  const [, m, d] = ymd.split('-').map(Number);
  return `${d} ${MESES_CORTOS[m - 1]}`;
}

function etiquetaGL(n) {
  return `GL${String(n).padStart(2, '0')}`;
}

// Resumen de una rotación guardada: "GL08 · ciclo nuevo V5.2 · vacaciones 1 jun–15 jun / 1 dic–15 dic"
function describirRotacion(r) {
  const p = r?.patron ?? {};
  const ciclo = p.grupoKey === 'custom' ? 'Personalizado' : (p.cicloInicial != null ? etiquetaGL(p.cicloInicial) : '—');
  // En los grupos con dos versiones, a partir de 2027 se indica siempre cuál está aplicada
  // (un ciclo guardado sin versión es el del convenio: se calculó antes de existir el nuevo).
  const añoDelRegistro = Number((r?.fecha_inicio ?? '').slice(0, 4));
  const tieneVersiones = !!obtenerVariantes(p.grupoKey);
  const version = p.variante === 'nuevo'
    ? ` · ${NOMBRE_VERSION_NUEVO.toLowerCase()}`
    : tieneVersiones && añoDelRegistro >= 2027
    ? ` · ${NOMBRE_VERSION_ACTUAL.toLowerCase()}`
    : '';
  const vacaciones = (p.vacaciones ?? [])
    .map((v) => `${fechaCorta(v.inicio)}–${fechaCorta(v.fin)}`)
    .join(' / ');
  return vacaciones ? `${ciclo}${version} · vacaciones ${vacaciones}` : `${ciclo}${version} · sin vacaciones`;
}

// `añoInicial` (opcional): año que debe aparecer seleccionado al abrir la pantalla, por
// ejemplo el año siguiente cuando se llega desde el aviso "configura tu próximo cuadrante".
export default function RotacionesView({ perfil, temaOscuro, catalogoTurnos, categoriaId, cuadranteId, onRotacionAplicada, añoInicial = null }) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);
  // Campo de fecha que nunca se sale de su columna en móvil (los <input type="date">
  // tienen un ancho mínimo propio que, sin esto, empuja el contenido fuera de la tarjeta).
  const estiloFecha = {
    ...inputStyle,
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: '10px 8px',
    minHeight: '40px',
    fontSize: '13px',
    WebkitAppearance: 'none',
    appearance: 'none',
  };
  const userId = perfil?.id;

  const grupoKeys = Object.keys(GRUPOS_CICLOS);
  const [grupoKey, setGrupoKey] = useState(grupoKeys[0]);
  const ordenDelGrupo = grupoKey === 'custom' ? [] : GRUPOS_CICLOS[grupoKey]?.orden ?? [];
  // `orden` es el orden en que avanza el ciclo semana a semana y NO se toca: solo se ordena
  // la lista que se muestra en el desplegable (GL01, GL02, GL03…).
  const glOrdenados = [...ordenDelGrupo].sort((a, b) => a - b);
  const [agenteMovilidadId, setAgenteMovilidadId] = useState('');
  // '' = todavía sin elegir (así nunca se aplica un GL por defecto sin querer).
  const [cicloInicial, setCicloInicial] = useState('');
  const [cicloCustom, setCicloCustom] = useState(['M', 'M', 'M', 'M', 'D', 'D', 'D']);
  const faltaGL = grupoKey === 'custom'
    ? false
    : grupoKey === 'movilidad-control'
    ? !agenteMovilidadId
    : cicloInicial === '';

  const añoActual = new Date().getFullYear();
  // Rango de años seleccionable: 1 año atrás hasta 5 años por delante del actual.
  const AÑO_MIN = añoActual - 1;
  const AÑO_MAX = añoActual + 5;
  const [añoSeleccionado, setAñoSeleccionado] = useState(añoInicial ?? añoActual);
  const fechaInicio = `${añoSeleccionado}-01-01`;
  const fechaFin = `${añoSeleccionado}-12-31`;

  // Versión del ciclo (solo grupos con variantes, p. ej. agentes únicos oficial primera):
  // 'actual' = matriz del convenio de siempre, 'nuevo' = ciclo nuevo V5.2 de 32 semanas desde el 1-ene-2027.
  const variantesGrupo = grupoKey === 'custom' ? null : obtenerVariantes(grupoKey);
  const añoDesdeNuevo = variantesGrupo?.nuevo?.desde ? Number(variantesGrupo.nuevo.desde.slice(0, 4)) : null;
  const [variante, setVariante] = useState(() => varianteDefecto(grupoKeys[0], añoInicial ?? añoActual) ?? 'actual');
  // Antes del año de entrada del ciclo nuevo solo existe el del convenio (las horas de 2026 no cambian).
  const permiteElegirVersion = !!variantesGrupo && añoDesdeNuevo != null && añoSeleccionado >= añoDesdeNuevo;
  const varianteEfectiva = variantesGrupo ? (permiteElegirVersion ? variante : 'actual') : null;

  const [vacaciones, setVacaciones] = useState([{ ...QUINCENA_VACIA }]);
  const [vistaPrevia, setVistaPrevia] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [rotacionesGuardadas, setRotacionesGuardadas] = useState([]);
  const [rotacionesCargadas, setRotacionesCargadas] = useState(false);
  const [error, setError] = useState('');
  const [mensajeOk, setMensajeOk] = useState('');

  // Quitar cambios manuales: 'm0'…'m11' = un mes del año seleccionado, 'anio' = el año completo.
  const [ambitoReset, setAmbitoReset] = useState(() => `m${(añoInicial ?? añoActual) === añoActual ? new Date().getMonth() : 0}`);
  const [conservarVacaciones, setConservarVacaciones] = useState(false);
  const [confirmacionReset, setConfirmacionReset] = useState(null);
  const [reseteando, setReseteando] = useState(false);
  const [mensajeReset, setMensajeReset] = useState({ tipo: '', texto: '' });

  // Cualquier cambio de año, mes o cuadrante anula una confirmación pendiente.
  useEffect(() => { setConfirmacionReset(null); }, [añoSeleccionado, ambitoReset, cuadranteId]);

  useEffect(() => { cargarRotaciones(); }, [userId]);

  // Si llegamos desde el aviso del próximo cuadrante, se preselecciona ese año.
  useEffect(() => {
    if (añoInicial) {
      setAñoSeleccionado(añoInicial);
      setVistaPrevia(null);
    }
  }, [añoInicial]);

  async function cargarRotaciones() {
    if (!userId) return;
    const { data } = await supabase.from('rotaciones').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    setRotacionesGuardadas(data || []);
    setRotacionesCargadas(true);
  }

  // Rotaciones de ESTE cuadrante (las antiguas, guardadas sin cuadrante, se muestran en todos).
  const rotacionesDelCuadrante = useMemo(
    () => rotacionesGuardadas.filter((r) => !r.patron?.cuadranteId || r.patron.cuadranteId === cuadranteId),
    [rotacionesGuardadas, cuadranteId]
  );

  // Ciclo ya aplicado para el año que se está viendo (la más reciente, ya vienen de nueva a antigua).
  const guardadaDelAño = useMemo(
    () => rotacionesDelCuadrante.find((r) => r.fecha_inicio === fechaInicio) ?? null,
    [rotacionesDelCuadrante, fechaInicio]
  );

  // Un resumen por año (el más reciente), de más nuevo a más antiguo.
  const resumenPorAño = useMemo(() => {
    const vistos = new Set();
    const lista = [];
    for (const r of rotacionesDelCuadrante) {
      if (vistos.has(r.fecha_inicio)) continue;
      vistos.add(r.fecha_inicio);
      lista.push(r);
    }
    return lista.sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  }, [rotacionesDelCuadrante]);

  // Al abrir un año que ya tiene ciclo aplicado, el formulario se rellena con lo guardado
  // para cambiar solo lo que haga falta (p. ej. las vacaciones). En un año sin ciclo se
  // vacían las vacaciones y el GL, para no aplicar por error los datos de otro año.
  useEffect(() => {
    if (!rotacionesCargadas) return;
    if (guardadaDelAño) {
      const p = guardadaDelAño.patron ?? {};
      if (p.grupoKey === 'custom' || GRUPOS_CICLOS[p.grupoKey]) setGrupoKey(p.grupoKey);
      setAgenteMovilidadId(p.agenteMovilidadId ?? '');
      setCicloInicial(p.grupoKey === 'custom' ? '' : (p.cicloInicial ?? ''));
      if (p.grupoKey === 'custom' && Array.isArray(p.cicloCustom)) setCicloCustom(p.cicloCustom);
      // Un ciclo guardado sin versión se generó con la matriz del convenio. Desde 2027 se propone el
      // ciclo nuevo para que, al pulsar Actualizar, no se quede con la tabla antigua sin querer.
      setVariante(p.variante ?? varianteDefecto(p.grupoKey, añoSeleccionado) ?? 'actual');
      setVacaciones(
        p.vacaciones?.length
          ? p.vacaciones.map((v) => ({ inicio: v.inicio, fin: v.fin }))
          : [{ ...QUINCENA_VACIA }]
      );
    } else {
      setAgenteMovilidadId('');
      setCicloInicial('');
      setVariante(varianteDefecto(grupoKey, añoSeleccionado) ?? 'actual');
      setVacaciones([{ ...QUINCENA_VACIA }]);
    }
    setVistaPrevia(null);
  }, [rotacionesCargadas, guardadaDelAño?.id, añoSeleccionado]);

  function cambiarAño(delta) {
    setAñoSeleccionado((a) => Math.min(AÑO_MAX, Math.max(AÑO_MIN, a + delta)));
    setMensajeOk('');
    setError('');
  }

  function irAAño(año) {
    setAñoSeleccionado(año);
    setMensajeOk('');
    setError('');
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  }

  function cambiarGrupo(clave) {
    setGrupoKey(clave);
    setAgenteMovilidadId('');
    setCicloInicial('');
    setVariante(varianteDefecto(clave, añoSeleccionado) ?? 'actual');
    setVistaPrevia(null);
  }

  function cambiarVariante(clave) {
    setVariante(clave);
    setVistaPrevia(null);
    setMensajeOk('');
    setError('');
  }

  // Al elegir el inicio de una quincena, el fin se coloca solo (inicio + 14 días) para que el
  // selector se abra en el mes correcto. Si el fin ya lo había ajustado el usuario a mano, se respeta.
  function cambiarInicioQuincena(i, nuevoInicio) {
    setVacaciones((prev) => prev.map((v, idx) => {
      if (idx !== i) return v;
      const finAutomatico = v.inicio ? sumarDias(v.inicio, DIAS_QUINCENA - 1) : '';
      const reajustarFin = !v.fin || v.fin < nuevoInicio || v.fin === finAutomatico;
      return {
        ...v,
        inicio: nuevoInicio,
        fin: reajustarFin && nuevoInicio ? sumarDias(nuevoInicio, DIAS_QUINCENA - 1) : v.fin,
      };
    }));
  }

  function cambiarFinQuincena(i, nuevoFin) {
    setVacaciones((prev) => prev.map((v, idx) => (idx === i ? { ...v, fin: nuevoFin } : v)));
  }

  function quitarQuincena(i) {
    setVacaciones((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== i) : [{ ...QUINCENA_VACIA }]));
  }

  function rangosVacacionesValidos() {
    return vacaciones
      .filter((v) => v.inicio && v.fin)
      .map((v) => ({ inicio: new Date(v.inicio + 'T00:00:00'), fin: new Date(v.fin + 'T00:00:00') }));
  }

  function manejarVistaPrevia() {
    setError('');
    setMensajeOk('');
    if (faltaGL) { setError('Elige tu GL para ver la vista previa.'); return; }
    try {
      const previa = previsualizarRotacion(
        new Date(fechaInicio + 'T00:00:00'), new Date(fechaFin + 'T00:00:00'),
        grupoKey, cicloInicial, catalogoTurnos, 14, cicloCustom, rangosVacacionesValidos(), varianteEfectiva
      );
      setVistaPrevia(previa);
    } catch (e) {
      setError(e.message);
    }
  }

  async function manejarAplicar() {
    if (!userId || !cuadranteId) return;
    if (faltaGL) { setError('Elige tu GL antes de aplicar el ciclo.'); return; }
    setGuardando(true);
    setError('');
    setMensajeOk('');
    try {
      const generados = generarRotacion(
        new Date(fechaInicio + 'T00:00:00'), new Date(fechaFin + 'T00:00:00'),
        grupoKey, cicloInicial, catalogoTurnos, cicloCustom, rangosVacacionesValidos(), varianteEfectiva
      );

      const sinReconocer = generados.filter((d) => !d.turnoOficialId);
      if (sinReconocer.length > 0) {
        throw new Error(`Alguna sigla (${[...new Set(sinReconocer.map((d) => d.sigla))].join(', ')}) no existe en el catálogo de tu categoría activa.`);
      }

      // Los días que el usuario ha tocado a mano (origen 'manual': cambios con compañeros y
      // sus devoluciones, descansos compensados, permisos, vacaciones puestas a mano, turnos
      // aplicados a varios días…) NO se pisan al volver a aplicar el ciclo. Los días que
      // salieron del propio ciclo (origen 'importado', incluidas sus vacaciones anteriores)
      // sí se regeneran, así que cambiar las vacaciones no deja restos.
      const { data: existentes, error: errLectura } = await supabase
        .from('turnos')
        .select('fecha, origen')
        .eq('cuadrante_id', cuadranteId)
        .gte('fecha', fechaInicio).lte('fecha', fechaFin);
      if (errLectura) throw errLectura;

      const protegidas = new Set(
        (existentes ?? []).filter((t) => t.origen === 'manual').map((t) => t.fecha)
      );
      const nuevos = generados.filter((d) => !protegidas.has(d.fecha));
      const respetados = generados.length - nuevos.length;

      await asegurarPlantillasBase(userId, construirCatalogoTurnos(categoriaId));

      const filas = nuevos.map((d) => ({
        user_id: userId,
        cuadrante_id: cuadranteId,
        fecha: d.fecha,
        turno_oficial_id: d.turnoOficialId,
        turno_generado_id: d.turnoOficialId,
        hora_inicio_manual: null,
        hora_fin_manual: null,
        duracion_manual_minutos: null,
        origen: 'importado',
        updated_at: new Date().toISOString(),
      }));

      if (filas.length > 0) {
        const { error: errUpsert } = await supabase.from('turnos').upsert(filas, { onConflict: 'cuadrante_id,fecha' });
        if (errUpsert) throw errUpsert;
      }

      // Registro del ciclo de este año y cuadrante (sirve para reabrirlo y editarlo después).
      // Se guarda uno solo por año: se inserta el nuevo y se retiran los anteriores del mismo
      // año y cuadrante, en vez de ir acumulando duplicados.
      const nombreGrupo = grupoKey === 'custom' ? 'Personalizado' : GRUPOS_CICLOS[grupoKey]?.nombre;
      const idsAnteriores = rotacionesGuardadas
        .filter((r) => r.fecha_inicio === fechaInicio && r.patron?.cuadranteId === cuadranteId)
        .map((r) => r.id);

      const agInfoGuardar = grupoKey === 'movilidad-control' && agenteMovilidadId
        ? GRUPOS_CICLOS['movilidad-control']?.agentes?.find((a) => a.id === Number(agenteMovilidadId))
        : null;

      const glEseAño = agInfoGuardar
        ? calcularCicloAgenteMovilidad(agInfoGuardar.id, añoSeleccionado)
        : cicloInicial;

      const sufijoVersion = varianteEfectiva === 'nuevo' ? ` · ${NOMBRE_VERSION_NUEVO.toLowerCase()}` : '';
      const nombreRegistro = grupoKey === 'custom'
        ? nombreGrupo
        : agInfoGuardar
        ? `${nombreGrupo} — Empleado Nº ${agInfoGuardar.id} (GL ${glEseAño})`
        : `${nombreGrupo} — desde ${etiquetaGL(cicloInicial)} (${añoSeleccionado})${sufijoVersion}`;

      const { error: errRegistro } = await supabase.from('rotaciones').insert({
        user_id: userId,
        nombre: nombreRegistro,
        patron: {
          grupoKey,
          agenteMovilidadId: agInfoGuardar ? agInfoGuardar.id : null,
          cicloInicial: grupoKey === 'custom' ? null : Number(cicloInicial),
          cicloCustom: grupoKey === 'custom' ? cicloCustom : null,
          vacaciones: vacaciones.filter((v) => v.inicio && v.fin),
          cuadranteId,
          // Versión del ciclo usada (null en los grupos que no tienen variantes).
          variante: varianteEfectiva,
        },
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
      });
      if (!errRegistro && idsAnteriores.length > 0) {
        await supabase.from('rotaciones').delete().in('id', idsAnteriores);
      }

      await cargarRotaciones();
      onRotacionAplicada?.();
      setVistaPrevia(null);

      let texto = guardadaDelAño ? `Ciclo ${añoSeleccionado} actualizado.` : `Ciclo ${añoSeleccionado} aplicado.`;
      if (respetados > 0) texto += ` Se han respetado ${respetados} día(s) editados a mano (cambios, permisos…).`;
      if (errRegistro) texto += ' No se pudo guardar el resumen para reabrirlo después.';
      setMensajeOk(texto);
    } catch (e) {
      setError(e.message || 'Error al aplicar el ciclo.');
    } finally {
      setGuardando(false);
    }
  }

  // Horario fijo semanal (categorías sin ciclo rotativo: Administración, etc.).
  // Escribe el año completo en `turnos`, pero respeta los días con vacaciones (V) y los
  // que el usuario haya editado a mano (origen 'manual'), para no pisarlos.
  async function aplicarHorarioFijo(dias, año) {
    if (!userId || !cuadranteId) throw new Error('No hay ningún cuadrante activo.');

    const { data: existentes, error: errLectura } = await supabase
      .from('turnos')
      .select('fecha, turno_oficial_id, origen')
      .eq('cuadrante_id', cuadranteId)
      .gte('fecha', `${año}-01-01`).lte('fecha', `${año}-12-31`);
    if (errLectura) throw errLectura;

    const protegidas = new Set(
      (existentes ?? [])
        .filter((t) => t.turno_oficial_id === 'V' || t.origen === 'manual')
        .map((t) => t.fecha)
    );
    const nuevos = dias.filter((d) => !protegidas.has(d.fecha));

    await asegurarPlantillasBase(userId, construirCatalogoTurnos(categoriaId));

    const filas = nuevos.map((d) => ({
      user_id: userId,
      cuadrante_id: cuadranteId,
      fecha: d.fecha,
      turno_oficial_id: d.turnoOficialId,
      turno_generado_id: d.turnoOficialId,
      hora_inicio_manual: null,
      hora_fin_manual: null,
      duracion_manual_minutos: null,
      origen: 'importado',
      updated_at: new Date().toISOString(),
    }));

    const { error: errUpsert } = await supabase.from('turnos').upsert(filas, { onConflict: 'cuadrante_id,fecha' });
    if (errUpsert) throw errUpsert;

    onRotacionAplicada?.();
    return { aplicados: nuevos.length, respetados: protegidas.size };
  }

  // --- Quitar cambios manuales: los días editados a mano vuelven al ciclo puro ---------------
  function rangoDelAmbito() {
    if (ambitoReset === 'anio') {
      return { ini: `${añoSeleccionado}-01-01`, fin: `${añoSeleccionado}-12-31`, etiqueta: `todo ${añoSeleccionado}` };
    }
    const m = Number(ambitoReset.slice(1));
    const mm = String(m + 1).padStart(2, '0');
    const ultimo = String(new Date(añoSeleccionado, m + 1, 0).getDate()).padStart(2, '0');
    return { ini: `${añoSeleccionado}-${mm}-01`, fin: `${añoSeleccionado}-${mm}-${ultimo}`, etiqueta: `${MESES_LARGOS[m].toLowerCase()} de ${añoSeleccionado}` };
  }

  // Id con el que el catálogo guarda las vacaciones (sigla V).
  function idTurnoVacaciones() {
    const t = Object.values(catalogoTurnos || {}).find((x) => String(x.sigla).toUpperCase() === 'V');
    return t?.id ?? 'V';
  }

  async function prepararReset() {
    setMensajeReset({ tipo: '', texto: '' });
    if (!cuadranteId) return;
    if (!guardadaDelAño) {
      setMensajeReset({ tipo: 'error', texto: 'Este año aún no tiene ciclo aplicado. Aplícalo primero y después podrás quitar los cambios manuales.' });
      return;
    }
    const { ini, fin, etiqueta } = rangoDelAmbito();
    setReseteando(true);
    try {
      const { data, error: errLectura } = await supabase
        .from('turnos')
        .select('fecha, turno_oficial_id')
        .eq('cuadrante_id', cuadranteId)
        .eq('origen', 'manual')
        .gte('fecha', ini).lte('fecha', fin)
        .order('fecha');
      if (errLectura) throw errLectura;
      const filas = data ?? [];
      if (filas.length === 0) {
        setConfirmacionReset(null);
        setMensajeReset({ tipo: 'ok', texto: `No hay cambios manuales en ${etiqueta}: ya está como el ciclo.` });
        return;
      }
      setConfirmacionReset({ ini, fin, etiqueta, filas });
    } catch (e) {
      setMensajeReset({ tipo: 'error', texto: e.message || 'No se pudieron consultar los cambios manuales.' });
    } finally {
      setReseteando(false);
    }
  }

  async function ejecutarReset() {
    const conf = confirmacionReset;
    if (!conf || !userId || !cuadranteId || !guardadaDelAño) return;
    setReseteando(true);
    setMensajeReset({ tipo: '', texto: '' });
    try {
      // El "ciclo puro" se recalcula con el ciclo guardado de ese año (mismo GL, versión y vacaciones
      // del propio ciclo), sin depender de lo que haya en cada fila.
      const p = guardadaDelAño.patron ?? {};
      const rangos = (p.vacaciones ?? [])
        .filter((x) => x.inicio && x.fin)
        .map((x) => ({ inicio: new Date(x.inicio + 'T00:00:00'), fin: new Date(x.fin + 'T00:00:00') }));
      const variantePatron = p.grupoKey && p.grupoKey !== 'custom' && obtenerVariantes(p.grupoKey) ? (p.variante ?? 'actual') : null;
      const generados = generarRotacion(
        new Date(conf.ini + 'T00:00:00'), new Date(conf.fin + 'T00:00:00'),
        p.grupoKey, p.cicloInicial, catalogoTurnos, p.cicloCustom, rangos, variantePatron
      );
      const porFecha = new Map(generados.map((d) => [d.fecha, d]));

      const idV = idTurnoVacaciones();
      const candidatas = conservarVacaciones ? conf.filas.filter((f) => f.turno_oficial_id !== idV) : conf.filas;

      const sinCiclo = [];
      const ahora = new Date().toISOString();
      const filas = [];
      for (const f of candidatas) {
        const g = porFecha.get(f.fecha);
        if (!g || !g.turnoOficialId) { sinCiclo.push(f.fecha); continue; }
        filas.push({
          user_id: userId,
          cuadrante_id: cuadranteId,
          fecha: f.fecha,
          turno_oficial_id: g.turnoOficialId,
          turno_generado_id: g.turnoOficialId,
          hora_inicio_manual: null,
          hora_fin_manual: null,
          duracion_manual_minutos: null,
          origen: 'importado',
          updated_at: ahora,
        });
      }

      if (filas.length > 0) {
        await asegurarPlantillasBase(userId, construirCatalogoTurnos(categoriaId));
        const TAM_LOTE = 400;
        for (let i = 0; i < filas.length; i += TAM_LOTE) {
          const lote = filas.slice(i, i + TAM_LOTE);
          // Se intenta limpiar también el motivo de permiso; si esa columna no existe en la tabla,
          // se repite el guardado sin ella.
          let { error: errUpsert } = await supabase
            .from('turnos')
            .upsert(lote.map((f) => ({ ...f, motivo_permiso: null })), { onConflict: 'cuadrante_id,fecha' });
          if (errUpsert && (errUpsert.code === 'PGRST204' || /motivo_permiso/i.test(errUpsert.message || ''))) {
            ({ error: errUpsert } = await supabase.from('turnos').upsert(lote, { onConflict: 'cuadrante_id,fecha' }));
          }
          if (errUpsert) throw errUpsert;
        }
      }

      onRotacionAplicada?.();
      setConfirmacionReset(null);
      const conservadas = conservarVacaciones ? conf.filas.length - candidatas.length : 0;
      let texto = `${filas.length} día(s) de ${conf.etiqueta} han vuelto al ciclo.`;
      if (conservadas > 0) texto += ` Se han conservado ${conservadas} día(s) de vacaciones.`;
      if (sinCiclo.length > 0) texto += ` ${sinCiclo.length} día(s) no se han tocado porque el ciclo no les asigna un turno del catálogo.`;
      setMensajeReset({ tipo: sinCiclo.length > 0 ? 'aviso' : 'ok', texto });
    } catch (e) {
      setMensajeReset({ tipo: 'error', texto: e.message || 'No se pudieron quitar los cambios manuales.' });
    } finally {
      setReseteando(false);
    }
  }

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
  });

  const agInfo = grupoKey === 'movilidad-control' && agenteMovilidadId
    ? GRUPOS_CICLOS['movilidad-control']?.agentes?.find((a) => a.id === Number(agenteMovilidadId))
    : null;
  const textoGL = grupoKey === 'custom'
    ? 'ciclo'
    : agInfo
    ? `ciclo de Empleado Nº ${agInfo.id}`
    : faltaGL
    ? ''
    : etiquetaGL(cicloInicial);
  const textoBotonAplicar = guardando
    ? 'Aplicando…'
    : `${guardadaDelAño ? 'Actualizar' : 'Aplicar'}${textoGL ? ' ' + textoGL : ''} ${guardadaDelAño ? 'en' : 'a'} ${añoSeleccionado}`;


  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      {CATEGORIAS_HORARIO_FIJO.has(categoriaId) ? (
        <AplicarHorarioFijo
          categoriaId={categoriaId}
          temaOscuro={temaOscuro}
          onAplicar={aplicarHorarioFijo}
        />
      ) : (
      <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '15px', textAlign: 'center' }}>🔄 Aplicar ciclo GL</h3>

        {/* Año que se está editando: es lo primero que se ve y lo que más importa. */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <p style={{ margin: '0 0 6px', fontSize: '11px', fontWeight: 700, color: tema.TEXT2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Año del ciclo
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
            <button
              type="button"
              aria-label="Año anterior"
              disabled={añoSeleccionado <= AÑO_MIN}
              onClick={() => cambiarAño(-1)}
              style={estiloFlechaAño(añoSeleccionado <= AÑO_MIN)}
            >
              ‹
            </button>
            <span style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', color: tema.R, minWidth: '104px', textAlign: 'center', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
              {añoSeleccionado}
            </span>
            <button
              type="button"
              aria-label="Año siguiente"
              disabled={añoSeleccionado >= AÑO_MAX}
              onClick={() => cambiarAño(1)}
              style={estiloFlechaAño(añoSeleccionado >= AÑO_MAX)}
            >
              ›
            </button>
          </div>
          <div style={{ fontSize: '12px', marginTop: '6px', color: guardadaDelAño ? '#4ade80' : tema.TEXT2 }}>
            {guardadaDelAño ? `✓ Ciclo aplicado · ${describirRotacion(guardadaDelAño)}` : 'Sin ciclo aplicado en este año'}
          </div>
          {guardadaDelAño && (
            <div style={{ fontSize: '11px', marginTop: '4px', color: tema.TEXT2 }}>
              Cambia solo lo que necesites y pulsa Actualizar. Los días editados a mano (cambios, permisos…) se respetan.
            </div>
          )}
        </div>

        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem', textAlign: 'center' }}>
          Elige el año y el GL que te han asignado.
        </p>

        <label style={{ fontSize: '12px', color: tema.TEXT2 }}>Categoría / grupo de ciclo GL</label>
        <select style={{ ...inputStyle, marginBottom: '.75rem' }} value={grupoKey} onChange={(e) => cambiarGrupo(e.target.value)}>
          {grupoKeys.map((k) => <option key={k} value={k}>{GRUPOS_CICLOS[k].nombre}</option>)}
          <option value="custom">Personalizado (una sola semana, se repite igual)</option>
        </select>

        {/* Versión del ciclo: solo aparece en los grupos que tienen dos matrices y a partir del año
            en que entra el ciclo nuevo. Cambiar de versión y volver a aplicar regenera los días
            del ciclo; los editados a mano se respetan. */}
        {permiteElegirVersion && (
          <div style={{ marginBottom: '.75rem' }}>
            <label style={{ fontSize: '12px', color: tema.TEXT2, display: 'block', marginBottom: '4px' }}>
              Versión del ciclo
            </label>
            <div style={{ display: 'flex', gap: '.5rem' }}>
              {Object.entries(variantesGrupo).map(([clave, v]) => (
                <button
                  key={clave}
                  type="button"
                  onClick={() => cambiarVariante(clave)}
                  style={{
                    ...(varianteEfectiva === clave ? estiloBotonPrimario(false) : estiloBotonSecundario(tema)),
                    flex: 1,
                    minWidth: 0,
                    fontSize: '12px',
                    padding: '10px 6px',
                  }}
                >
                  {nombreVersion(clave, v.nombre)}
                </button>
              ))}
            </div>
            <div style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '4px' }}>
              Con el mismo GL, el cambio de ciclo cae en la misma fecha en las dos versiones; solo cambian 3 días por ciclo.
            </div>
          </div>
        )}

        {grupoKey === 'movilidad-control' ? (
          <div style={{ marginBottom: '.75rem' }}>
            <label style={{ fontSize: '12px', color: tema.TEXT2, display: 'block', marginBottom: '4px' }}>
              Código de empleado
            </label>
            <select
              style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }}
              value={agenteMovilidadId}
              onChange={(e) => {
                const id = e.target.value === '' ? '' : Number(e.target.value);
                setAgenteMovilidadId(id);
                if (id) {
                  const ag = GRUPOS_CICLOS['movilidad-control']?.agentes?.find((a) => a.id === id);
                  setCicloInicial(ag ? ag.ciclo2027 : '');
                } else {
                  setCicloInicial('');
                }
                setVistaPrevia(null);
              }}
            >
              <option value="">Selecciona tu código de empleado…</option>
              {GRUPOS_CICLOS['movilidad-control'].agentes.map((ag) => (
                <option key={ag.id} value={ag.id}>
                  Nº {ag.id}
                </option>
              ))}
            </select>

            {agenteMovilidadId && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: tema.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                  border: `1px solid ${tema.BORDER}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                }}
              >
                <span style={{ color: tema.TEXT2 }}>
                  Ciclo asignado automáticamente para <strong>{añoSeleccionado}</strong>:
                </span>
                <span style={{ color: tema.R, fontWeight: 800, fontSize: '13px' }}>
                  GL {calcularCicloAgenteMovilidad(agenteMovilidadId, añoSeleccionado)}
                </span>
              </div>
            )}
          </div>
        ) : grupoKey !== 'custom' ? (
          <>
            <label style={{ fontSize: '12px', color: tema.TEXT2, display: 'block', marginBottom: '4px' }}>
              GL asignado
            </label>
            <select
              style={{ ...inputStyle, marginBottom: '.75rem' }}
              value={cicloInicial}
              onChange={(e) => { setCicloInicial(e.target.value === '' ? '' : Number(e.target.value)); setVistaPrevia(null); }}
            >
              <option value="">Elige tu GL…</option>
              {glOrdenados.map((n) => (
                <option key={n} value={n}>
                  {etiquetaGL(n)} — {filaGLParaMostrar(grupoKey, varianteEfectiva, añoSeleccionado, n).join(' ')}
                </option>
              ))}
            </select>
          </>
        ) : (
          <div style={{ marginBottom: '.75rem' }}>
            <label style={{ fontSize: '12px', color: tema.TEXT2 }}>Ciclo semanal (Lu → Do), igual todas las semanas</label>
            <div style={{ display: 'flex', gap: '.4rem', marginTop: '.4rem', flexWrap: 'wrap' }}>
              {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((letra, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '10px', color: tema.TEXT2, marginBottom: '2px' }}>{letra}</div>
                  <input
                    style={{ ...inputStyle, width: '48px', textAlign: 'center', padding: '8px 4px' }}
                    value={cicloCustom[i]}
                    onChange={(e) => { const c = [...cicloCustom]; c[i] = e.target.value.toUpperCase(); setCicloCustom(c); }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <label style={{ display: 'block', fontSize: '12px', color: tema.TEXT2 }}>Vacaciones (opcional) — esos días se marcan como V en vez de calcularse por el ciclo GL</label>
        {vacaciones.map((v, i) => (
          <div
            key={i}
            style={{
              marginTop: '.5rem', padding: '.6rem', background: tema.BG3, border: '1px solid ' + tema.BORDER,
              borderRadius: '12px', boxSizing: 'border-box', maxWidth: '100%', minWidth: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '.4rem' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: tema.TEXT }}>
                {i === 0 ? 'Primera quincena' : 'Segunda quincena'}
              </span>
              {(vacaciones.length > 1 || v.inicio || v.fin) && (
                <button
                  style={{ ...estiloBotonSecundario(tema), padding: '4px 10px', fontSize: '12px', flexShrink: 0 }}
                  onClick={() => quitarQuincena(i)}
                  title="Quitar esta quincena"
                >
                  ✕
                </button>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '.5rem' }}>
              <div style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: '11px', color: tema.TEXT2, marginBottom: '3px' }}>Desde</span>
                <input style={estiloFecha} type="date" value={v.inicio}
                  onChange={(e) => cambiarInicioQuincena(i, e.target.value)} />
              </div>
              <div style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: '11px', color: tema.TEXT2, marginBottom: '3px' }}>Hasta</span>
                <input style={estiloFecha} type="date" value={v.fin} min={v.inicio || undefined}
                  onChange={(e) => cambiarFinQuincena(i, e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        {vacaciones.length < 2 && (
          <button style={{ ...estiloBotonSecundario(tema), marginTop: '.5rem' }} onClick={() => setVacaciones([...vacaciones, { ...QUINCENA_VACIA }])}>
            + Añadir segunda quincena
          </button>
        )}

        {error && <p style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '.75rem' }}>{error}</p>}
        {mensajeOk && <p style={{ color: '#4ade80', fontSize: '13px', marginTop: '.75rem' }}>{mensajeOk}</p>}

        <div style={{ display: 'flex', gap: '.5rem', marginTop: '.75rem' }}>
          <button
            style={{ ...estiloBotonSecundario(tema), opacity: faltaGL ? 0.5 : 1 }}
            disabled={faltaGL}
            onClick={manejarVistaPrevia}
          >
            Vista previa
          </button>
          <button style={estiloBotonPrimario(guardando || faltaGL)} disabled={guardando || faltaGL} onClick={manejarAplicar}>
            {textoBotonAplicar}
          </button>
        </div>

        {vistaPrevia && (
          <div style={{ marginTop: '1rem', background: tema.BG3, borderRadius: '10px', padding: '.75rem' }}>
            <p style={{ fontSize: '11px', color: tema.TEXT2, margin: '0 0 .5rem' }}>Primeros 14 días generados:</p>
            {vistaPrevia.map((d) => (
              <div key={d.fecha} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '2px 0' }}>
                <span>{d.fecha}</span>
                <span style={{ fontWeight: 700, color: d.turnoOficialId ? tema.TEXT : '#f59e0b' }}>{d.sigla}{!d.turnoOficialId && ' (no existe en el catálogo)'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {!CATEGORIAS_HORARIO_FIJO.has(categoriaId) && (
        <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem', marginBottom: '1rem' }}>
          <h3 style={{ margin: '0 0 .25rem', fontSize: '15px' }}>🧹 Quitar cambios manuales</h3>
          <p style={{ fontSize: '12px', color: tema.TEXT2, margin: '0 0 .75rem' }}>
            Los días editados a mano vuelven al ciclo puro de tu GL.
          </p>

          <select
            style={{ ...inputStyle, marginBottom: '.6rem' }}
            value={ambitoReset}
            onChange={(e) => { setAmbitoReset(e.target.value); setMensajeReset({ tipo: '', texto: '' }); }}
          >
            {MESES_LARGOS.map((m, i) => <option key={i} value={`m${i}`}>{m} {añoSeleccionado}</option>)}
            <option value="anio">Todo el año {añoSeleccionado}</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: tema.TEXT2, marginBottom: '.75rem' }}>
            <input type="checkbox" checked={conservarVacaciones} onChange={(e) => setConservarVacaciones(e.target.checked)} />
            Conservar mis vacaciones (V)
          </label>

          {!guardadaDelAño && (
            <p style={{ fontSize: '12px', color: tema.TEXT2, margin: '0 0 .6rem' }}>
              Aplica antes el ciclo de {añoSeleccionado} (arriba).
            </p>
          )}

          <button
            style={{ ...estiloBotonSecundario(tema), opacity: (reseteando || !guardadaDelAño) ? 0.5 : 1 }}
            disabled={reseteando || !guardadaDelAño}
            onClick={prepararReset}
          >
            {reseteando && !confirmacionReset ? 'Buscando…' : 'Quitar cambios manuales'}
          </button>

          {confirmacionReset && (
            <div style={{ marginTop: '.75rem', background: tema.BG3, border: '1px solid ' + tema.BORDER, borderRadius: '12px', padding: '.75rem' }}>
              <p style={{ margin: '0 0 .5rem', fontSize: '13px', fontWeight: 700, color: tema.TEXT }}>
                {confirmacionReset.filas.length} día(s) con cambios manuales en {confirmacionReset.etiqueta}
              </p>
              <p style={{ margin: '0 0 .6rem', fontSize: '12px', color: tema.TEXT2 }}>
                Volverán al turno del ciclo
                {(() => {
                  const idV = idTurnoVacaciones();
                  const nV = confirmacionReset.filas.filter((f) => f.turno_oficial_id === idV).length;
                  return nV > 0 && !conservarVacaciones ? `, incluidos ${nV} día(s) de vacaciones puestos a mano` : '';
                })()}
                . También se quitan permisos y descansos editados a mano en esos días. Los registros de la pestaña Cambios y las horas extra no se borran desde aquí.
              </p>
              <div style={{ display: 'flex', gap: '.5rem' }}>
                <button style={estiloBotonSecundario(tema)} disabled={reseteando} onClick={() => setConfirmacionReset(null)}>
                  Cancelar
                </button>
                <button style={estiloBotonPrimario(reseteando)} disabled={reseteando} onClick={ejecutarReset}>
                  {reseteando ? 'Quitando…' : 'Sí, quitar'}
                </button>
              </div>
            </div>
          )}

          {mensajeReset.texto && (
            <p style={{
              fontSize: '13px', marginTop: '.75rem', marginBottom: 0,
              color: mensajeReset.tipo === 'error' ? '#ff6b6b' : mensajeReset.tipo === 'aviso' ? '#f59e0b' : '#4ade80',
            }}>
              {mensajeReset.texto}
            </p>
          )}
        </div>
      )}

      {!CATEGORIAS_HORARIO_FIJO.has(categoriaId) && resumenPorAño.length > 0 && (
        <div style={{ background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px', boxShadow: tema.SHADOW, padding: '1rem' }}>
          <h3 style={{ margin: '0 0 .5rem', fontSize: '15px' }}>Años configurados</h3>
          {resumenPorAño.map((r) => {
            const año = Number(r.fecha_inicio.slice(0, 4));
            const enPantalla = año === añoSeleccionado;
            return (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', padding: '.5rem 0', borderBottom: '1px solid ' + tema.BORDER }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>{año}</div>
                  <div style={{ fontSize: '12px', color: tema.TEXT2 }}>{describirRotacion(r)}</div>
                </div>
                {enPantalla ? (
                  <span style={{ fontSize: '12px', color: tema.TEXT2, flexShrink: 0 }}>En pantalla</span>
                ) : (
                  <button style={{ ...estiloBotonSecundario(tema), flexShrink: 0 }} onClick={() => irAAño(año)}>Editar</button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
