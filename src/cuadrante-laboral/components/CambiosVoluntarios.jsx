import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font } from '../constants/theme';
import { topeMinutosComplementarias } from '../utils/hoursCalculator';

// El turno oficial de un día determina las dos únicas opciones sensatas
// para un cambio voluntario: descansar ese día, o trabajar el turno
// contrario. Si el turno oficial no está en este mapa (turnos especiales,
// categorías con horarios propios, día sin turno asignado…) se recurre al
// selector completo como alternativa segura.
const OPUESTO_TURNO = { M: 'T', T: 'M' };

// La dirección del cambio ("quién cubre a quién") se deduce del turno
// elegido para ese día: si el resultado es Descanso, es el compañero quien
// cubre el puesto (yo le debo un turno); si es un turno de trabajo, soy yo
// quien cubre (mi compañero me debe un turno). Para cambios con la empresa
// (tipo 'empresa') aplica el mismo criterio: si trabajas, la empresa te debe
// el día (me_deben).
function derivarDireccion(turnoId) {
  return turnoId === 'D' ? 'companero_cubre' : 'yo_cubro';
}
const RESULTADO_POR_DIRECCION = {
  yo_cubro: 'me_deben',
  companero_cubre: 'debo',
};

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatearFecha(fechaStr) {
  if (!fechaStr) return '';
  const [y, m, d] = fechaStr.split('-');
  return `${d}/${m}/${y}`;
}

const r2 = (n) => Math.round(n * 100) / 100;

// Horas (decimal, 2 decimales) de un turno del catálogo. Misma fórmula que usa
// guardarDia en CuadranteLaboral.jsx para registrar las horas extraordinarias.
function horasDeTurno(catalogoTurnos, turnoId) {
  const minutos = catalogoTurnos?.[turnoId]?.duracionMinutos;
  return minutos ? r2(minutos / 60) : 0;
}

// Tipo de cambio ('companero' | 'empresa'). 'empresa' es el cambio con la
// empresa: trabajas un día de tu descanso y, o bien la empresa te debe otro
// día (a veces con fecha ya fijada, a veces pendiente), o bien se te paga
// como horas extraordinarias/complementarias (anotarComoHE). No lleva datos
// de compañero.
const FORM_VACIO = {
  tipo: 'companero',
  companeroNombre: '',
  companeroCodigo: '',
  fecha: toYMD(new Date()),
  turnoId: '',
  tieneDevolucion: false,
  fechaDevolucion: '',
  turnoDevolucionId: '',
  anotarComoHE: false,
};

// Selector de turno para un cambio voluntario: si el día tiene turno
// oficial asignado con contrario conocido (M/T), muestra solo Descanso y
// el turno contrario. En cualquier otro caso, cae de vuelta al desplegable
// completo del catálogo.
function SelectorTurnoCambio({
  etiqueta, fecha, turnoId, onChange, catalogoTurnos, diasPorFecha, tema, estiloLabel, estiloInput,
}) {
  const turnoOficial = fecha ? diasPorFecha?.[fecha]?.turnoOficialId ?? null : null;
  const opuestoId = turnoOficial ? OPUESTO_TURNO[turnoOficial] : null;
  const modoSimplificado = !!turnoOficial && turnoOficial !== 'D' && !!opuestoId
    && !!catalogoTurnos?.D && !!catalogoTurnos?.[opuestoId];

  if (modoSimplificado) {
    const opciones = [
      { id: 'D', plantilla: catalogoTurnos.D },
      { id: opuestoId, plantilla: catalogoTurnos[opuestoId] },
    ];
    return (
      <div>
        <label style={estiloLabel}>{etiqueta}</label>
        <div style={{ display: 'flex', gap: '8px' }}>
          {opciones.map((op) => {
            const activo = turnoId === op.id;
            const color = op.plantilla.colorHex || tema.R;
            return (
              <button
                type="button"
                key={op.id}
                onClick={() => onChange(op.id)}
                style={{
                  flex: 1, padding: '10px 6px', borderRadius: '10px', fontSize: '13px', fontWeight: 700,
                  cursor: 'pointer', border: `1.5px solid ${activo ? color : tema.BORDER}`,
                  background: activo ? color : tema.BG3, color: activo ? '#fff' : tema.TEXT,
                }}
              >
                {op.plantilla.sigla} — {op.plantilla.nombre}
              </button>
            );
          })}
        </div>
        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '6px', marginBottom: 0 }}>
          Turno oficial ese día: {catalogoTurnos?.[turnoOficial]?.sigla || turnoOficial}
        </p>
      </div>
    );
  }

  return (
    <div>
      <label style={estiloLabel}>{etiqueta}</label>
      <select value={turnoId} onChange={(e) => onChange(e.target.value)} style={estiloInput}>
        <option value="">Selecciona…</option>
        {Object.values(catalogoTurnos || {}).map((t) => (
          <option key={t.id} value={t.id}>{t.sigla} — {t.nombre}</option>
        ))}
      </select>
    </div>
  );
}

// Selector de tipo de cambio (la "pestaña" que distingue si es un cambio con
// un compañero o un cambio con la empresa).
function SelectorTipoCambio({ tipo, onChange, tema, nombreHE }) {
  const opciones = [
    { id: 'companero', etiqueta: '🤝 Con compañero' },
    { id: 'empresa', etiqueta: '🏢 Con empresa' },
  ];
  return (
    <div style={{ marginBottom: '4px' }}>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' }}>
        Tipo de cambio
      </label>
      <div style={{ display: 'flex', gap: '8px' }}>
        {opciones.map((op) => {
          const activo = tipo === op.id;
          return (
            <button
              type="button"
              key={op.id}
              onClick={() => onChange(op.id)}
              style={{
                flex: 1, padding: '10px 6px', borderRadius: '10px', fontSize: '13px', fontWeight: 700,
                cursor: 'pointer', border: `1.5px solid ${activo ? tema.R : tema.BORDER}`,
                background: activo ? tema.R : tema.BG3, color: activo ? '#fff' : tema.TEXT,
              }}
            >
              {op.etiqueta}
            </button>
          );
        })}
      </div>
      {tipo === 'empresa' && (
        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: '6px', marginBottom: 0 }}>
          Trabajas un día de tu descanso y la empresa te lo devuelve con otro día, o te lo paga como {nombreHE}.
        </p>
      )}
    </div>
  );
}

export default function CambiosVoluntarios({
  perfil, temaOscuro, cuadranteId, categoriaId, catalogoTurnos, diasPorFecha, onGuardarDia,
  horasExtra = null, // { acumuladas, anio }: horas extra/complementarias ya anotadas en el año cargado en el calendario
}) {
  const tema = construirTema(temaOscuro);
  const userId = perfil?.id;

  // Categorías con tope de horas complementarias (fin de semana/festivo: 60 % sobre
  // 760 h) usan "complementarias"; el resto, "extraordinarias" con tope de 80 h.
  const topeCompMin = topeMinutosComplementarias(categoriaId);
  const esComplementarias = topeCompMin > 0;
  const limiteHoras = esComplementarias ? r2(topeCompMin / 60) : 80;
  const nombreHE = esComplementarias ? 'horas complementarias' : 'horas extraordinarias';

  const [vista, setVista] = useState('menu');
  const [cambios, setCambios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const [form, setForm] = useState(FORM_VACIO);
  const [guardando, setGuardando] = useState(false);
  const [completandoId, setCompletandoId] = useState(null);
  const [formDevolucion, setFormDevolucion] = useState({ fechaDevolucion: '', turnoDevolucionId: '' });

  // 🗑️ Estado para confirmación visual de eliminación
  const [eliminandoId, setEliminandoId] = useState(null);
  const [eliminandoCargando, setEliminandoCargando] = useState(false);

  const cargarCambios = useCallback(async () => {
    if (!cuadranteId) return;
    setCargando(true);
    const { data, error } = await supabase
      .from('cambios_voluntarios')
      .select('*')
      .eq('cuadrante_id', cuadranteId)
      .order('fecha', { ascending: false });
    if (error) setMensaje('Error cargando cambios voluntarios: ' + error.message);
    else setCambios(data ?? []);
    setCargando(false);
  }, [cuadranteId]);

  useEffect(() => { cargarCambios(); }, [cargarCambios]);

  // Cuántas horas llevarías en el año si anotases este turno ese día como horas
  // extra/complementarias. Resta las horas que ese mismo día ya tuviera anotadas
  // (igual que hace DiaModal) para no contarlas dos veces. Devuelve null si el día
  // cae fuera del año cargado en el calendario: ahí no se puede comprobar el tope.
  const totalHEconEsteCambio = useCallback((fechaStr, turnoId) => {
    if (!horasExtra || !fechaStr || !fechaStr.startsWith(`${horasExtra.anio}-`)) return null;
    const dia = diasPorFecha?.[fechaStr];
    const previas = (dia?.esHorasExtraordinarias && dia?.turnoExtraId)
      ? horasDeTurno(catalogoTurnos, dia.turnoExtraId)
      : 0;
    return r2((horasExtra.acumuladas || 0) - previas + horasDeTurno(catalogoTurnos, turnoId));
  }, [horasExtra, diasPorFecha, catalogoTurnos]);

  // Aplica un turno concreto a una fecha del cuadrante, conservando el
  // turno oficial de ese día.
  //
  // - Caso normal (cambio con compañero, o con empresa sin horas extra): el
  //   turno se guarda como turno "real" para que se vea como permuta (badge
  //   fantasma del oficial + badge del turno del cambio). Al usar turnoRealId
  //   (nunca turnoOficialId), el cómputo de horas no se ve afectado — la
  //   "regla de oro" de hoursCalculator.js solo lee turnoOficialId.
  //
  // - Caso horas extraordinarias/complementarias (comoHorasExtra = true): el
  //   día se guarda igual que un día con horas extra marcado a mano: turno
  //   oficial intacto (Descanso), turno trabajado en turnoExtraId y
  //   esHorasExtraordinarias. guardarDia (CuadranteLaboral.jsx) crea entonces
  //   el registro en `horas_extraordinarias`. Como el turno oficial sigue
  //   siendo D, esas horas no entran en el cómputo anual.
  const aplicarTurnoAFecha = useCallback((fechaStr, turnoId, notasTexto, comoHorasExtra = false) => {
    const diaExistente = diasPorFecha?.[fechaStr];
    onGuardarDia({
      fecha: fechaStr,
      turnoOficialId: diaExistente?.turnoOficialId ?? (comoHorasExtra ? 'D' : null),
      turnoRealId: comoHorasExtra ? null : turnoId,
      turnoExtraId: comoHorasExtra ? turnoId : null,
      esHorasExtraordinarias: comoHorasExtra,
      duracionManualMinutos: diaExistente?.duracionManualMinutos ?? null,
      notas: notasTexto,
      origen: 'manual',
    });
  }, [diasPorFecha, onGuardarDia]);

  // Revierte una fecha del cuadrante a su estado original (quita el turno
  // "real" o las horas extra aplicadas por un cambio y las notas asociadas,
  // conservando el turno oficial tal cual estaba). Al guardar con
  // esHorasExtraordinarias a false, guardarDia también borra el registro de
  // `horas_extraordinarias` de ese día.
  const revertirFecha = useCallback((fechaStr) => {
    const diaExistente = diasPorFecha?.[fechaStr];
    if (!diaExistente) return;
    onGuardarDia({
      fecha: fechaStr,
      turnoOficialId: diaExistente.turnoOficialId ?? null,
      turnoRealId: null,
      turnoExtraId: null,
      esHorasExtraordinarias: false,
      duracionManualMinutos: diaExistente.duracionManualMinutos ?? null,
      notas: null,
      origen: diaExistente.origen === 'manual' ? 'importado' : (diaExistente.origen ?? 'importado'),
    });
  }, [diasPorFecha, onGuardarDia]);

  const crearCambio = useCallback(async (e) => {
    e.preventDefault();
    const esEmpresa = form.tipo === 'empresa';
    const anotarHE = esEmpresa && form.anotarComoHE;

    if (!esEmpresa && (!form.companeroNombre.trim() || !form.companeroCodigo.trim())) {
      setMensaje('Completa nombre, código de empleado, turno y fecha.');
      return;
    }
    if (!form.turnoId || !form.fecha) {
      setMensaje('Completa turno y fecha.');
      return;
    }
    if (form.tieneDevolucion && (!form.fechaDevolucion || !form.turnoDevolucionId)) {
      setMensaje('Si marcas "Ya sé el día a devolver", indica la fecha y el turno de devolución.');
      return;
    }
    if (anotarHE) {
      if (form.turnoId === 'D' || form.turnoId === 'V') {
        setMensaje(`Para anotar ${nombreHE} el turno de ese día tiene que ser un turno de trabajo.`);
        return;
      }
      if (horasDeTurno(catalogoTurnos, form.turnoId) <= 0) {
        setMensaje(`Ese turno no tiene una duración definida en el catálogo, así que no se pueden calcular las ${nombreHE}.`);
        return;
      }
      const totalConCambio = totalHEconEsteCambio(form.fecha, form.turnoId);
      if (totalConCambio !== null && totalConCambio > limiteHoras) {
        setMensaje(`Con este cambio llegarías a ${totalConCambio} h de ${nombreHE} al año y el máximo es ${limiteHoras} h.`);
        return;
      }
    }

    setGuardando(true);
    setMensaje('');

    const direccion = derivarDireccion(form.turnoId);
    const resultado = RESULTADO_POR_DIRECCION[direccion];

    const fila = {
      user_id: userId,
      cuadrante_id: cuadranteId,
      tipo: form.tipo,
      companero_nombre: esEmpresa ? null : form.companeroNombre.trim(),
      companero_codigo: esEmpresa ? null : form.companeroCodigo.trim(),
      direccion,
      resultado,
      fecha: form.fecha,
      turno_id: form.turnoId,
      fecha_devolucion: form.tieneDevolucion ? form.fechaDevolucion : null,
      turno_devolucion_id: form.tieneDevolucion ? form.turnoDevolucionId : null,
      // Si se paga como horas extra no hay nada que devolver: el cambio nace
      // ya cerrado y va directo al historial.
      estado: anotarHE ? 'completado' : 'pendiente',
      // La columna horas_extra solo se envía cuando hace falta, así el resto de
      // cambios siguen guardándose aunque aún no exista en la base de datos.
      ...(anotarHE ? { horas_extra: true, completed_at: new Date().toISOString() } : {}),
    };

    const { data, error } = await supabase.from('cambios_voluntarios').insert(fila).select().single();
    setGuardando(false);

    if (error) { setMensaje('Error guardando el cambio: ' + error.message); return; }

    setCambios((prev) => [data, ...prev]);

    const notasTexto = esEmpresa
      ? (anotarHE ? `Con empresa · ${nombreHE.charAt(0).toUpperCase()}${nombreHE.slice(1)}` : 'Cambio con empresa')
      : `Cambio voluntario con ${form.companeroNombre.trim()} · Relevo: ${form.companeroCodigo.trim()}`;
    aplicarTurnoAFecha(form.fecha, form.turnoId, notasTexto, anotarHE);

    // Si ya se conoce el día de devolución, se refleja en el cuadrante de
    // inmediato — no hace falta esperar a marcar el cambio como completado.
    if (form.tieneDevolucion) {
      const notasDevolucion = esEmpresa
        ? 'Devolución de cambio con empresa'
        : `Devolución de cambio voluntario a ${form.companeroNombre.trim()} · Relevo: ${form.companeroCodigo.trim()}`;
      aplicarTurnoAFecha(form.fechaDevolucion, form.turnoDevolucionId, notasDevolucion);
    }

    setForm(FORM_VACIO);
    setVista(anotarHE ? 'completados' : 'pendientes');
  }, [form, userId, cuadranteId, aplicarTurnoAFecha, catalogoTurnos, nombreHE, limiteHoras, totalHEconEsteCambio]);

  const iniciarCompletar = useCallback((cambio) => {
    setCompletandoId(cambio.id);
    setFormDevolucion({
      fechaDevolucion: cambio.fecha_devolucion || toYMD(new Date()),
      turnoDevolucionId: cambio.turno_devolucion_id || '',
    });
  }, []);

  const confirmarCompletar = useCallback(async (cambio) => {
    if (!formDevolucion.turnoDevolucionId) {
      setMensaje('Selecciona el turno del día de devolución.');
      return;
    }

    const { error } = await supabase.from('cambios_voluntarios').update({
      estado: 'completado',
      fecha_devolucion: formDevolucion.fechaDevolucion,
      turno_devolucion_id: formDevolucion.turnoDevolucionId,
      completed_at: new Date().toISOString(),
    }).eq('id', cambio.id);

    if (error) { setMensaje('Error al completar el cambio: ' + error.message); return; }

    setCambios((prev) => prev.map((c) => c.id === cambio.id ? {
      ...c, estado: 'completado', fecha_devolucion: formDevolucion.fechaDevolucion, turno_devolucion_id: formDevolucion.turnoDevolucionId,
    } : c));

    const notasTexto = cambio.tipo === 'empresa'
      ? 'Devolución de cambio con empresa'
      : `Devolución de cambio voluntario a ${cambio.companero_nombre} · Relevo: ${cambio.companero_codigo}`;
    aplicarTurnoAFecha(formDevolucion.fechaDevolucion, formDevolucion.turnoDevolucionId, notasTexto);

    setCompletandoId(null);
  }, [formDevolucion, aplicarTurnoAFecha]);

  // 🗑️ Inicia el modo confirmación visual
  const iniciarEliminar = useCallback((cambio) => {
    setEliminandoId(cambio.id);
    setMensaje('');
  }, []);

  // 🗑️ Cancela la confirmación visual
  const cancelarEliminar = useCallback(() => {
    setEliminandoId(null);
  }, []);

  // 🗑️ Ejecuta el borrado tras confirmación visual y revierte el cuadrante
  const confirmarEliminar = useCallback(async (cambio) => {
    setEliminandoCargando(true);
    const { error } = await supabase.from('cambios_voluntarios').delete().eq('id', cambio.id);

    if (error) {
      setEliminandoCargando(false);
      setMensaje('Error eliminando: ' + error.message);
      setEliminandoId(null);
      return;
    }

    // Devuelve el cuadrante a como estaba: se revierte tanto el día del
    // cambio (quitando también las horas extra si las tenía) como, si
    // existe, el día de devolución.
    revertirFecha(cambio.fecha);
    if (cambio.fecha_devolucion) revertirFecha(cambio.fecha_devolucion);

    setCambios((prev) => prev.filter((c) => c.id !== cambio.id));
    setEliminandoCargando(false);
    setEliminandoId(null);
  }, [revertirFecha]);

  const pendientes = cambios.filter((c) => c.estado === 'pendiente');
  const completados = cambios.filter((c) => c.estado === 'completado');
  const pendientesProgramados = pendientes.filter((c) => c.fecha_devolucion);
  const pendientesDebo = pendientes.filter((c) => !c.fecha_devolucion && c.resultado === 'debo');
  const pendientesMeDeben = pendientes.filter((c) => !c.fecha_devolucion && c.resultado === 'me_deben');

  const estiloCard = {
    background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '18px',
    padding: '1.25rem', boxShadow: tema.SHADOW, marginBottom: '12px',
  };
  const estiloInput = {
    width: '100%', padding: '10px', background: tema.BG3, border: `1px solid ${tema.BORDER}`,
    borderRadius: '10px', color: tema.TEXT, fontSize: '13px', boxSizing: 'border-box',
  };
  const estiloLabel = { display: 'block', fontSize: '12px', fontWeight: 700, color: tema.TEXT2, marginBottom: '6px' };
  const estiloBotonVolver = {
    padding: '7px 12px', background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '10px',
    color: tema.TEXT2, fontSize: '12px', cursor: 'pointer', marginBottom: '14px',
  };

  function TarjetaTurno({ item, mostrarBotonCompletar }) {
    const plantilla = catalogoTurnos[item.turno_id];
    const plantillaDevolucion = item.turno_devolucion_id ? catalogoTurnos[item.turno_devolucion_id] : null;
    const enEdicion = completandoId === item.id;
    const enEliminacion = eliminandoId === item.id;
    const esEmpresa = item.tipo === 'empresa';
    const esHE = esEmpresa && !!item.horas_extra;
    const horasHE = esHE ? horasDeTurno(catalogoTurnos, item.turno_id) : 0;

    let textoEstado;
    if (esEmpresa) {
      if (esHE) {
        textoEstado = `Pagado como ${nombreHE}${horasHE > 0 ? ` (${horasHE} h)` : ''} · Trabajado el ${formatearFecha(item.fecha)}`;
      } else {
        textoEstado = `${item.resultado === 'debo' ? 'Debes un día' : 'Te debe un día la empresa'} · Cambio del ${formatearFecha(item.fecha)}`;
      }
    } else {
      textoEstado = `${item.resultado === 'debo' ? 'Le debo un turno' : 'Me debe un turno'} · Cambio del ${formatearFecha(item.fecha)}`;
    }

    return (
      <div style={{ background: tema.BG3, border: `1px solid ${tema.BORDER}`, borderRadius: '14px', padding: '12px 14px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: '14px', color: tema.TEXT }}>
              {esEmpresa ? (esHE ? `🏢 Con empresa · ${esComplementarias ? 'Complementarias' : 'Horas extra'}` : '🏢 Con empresa') : item.companero_nombre}
            </div>
            {!esEmpresa && (
              <div style={{ fontSize: '11px', color: tema.TEXT2 }}>Código: {item.companero_codigo}</div>
            )}
          </div>
          <div style={{
            padding: '3px 10px', borderRadius: '999px', fontSize: '11px', fontWeight: 800, flexShrink: 0,
            background: plantilla?.colorHex || '#64748b', color: '#fff',
          }}>
            {plantilla?.sigla || item.turno_id}
          </div>
        </div>

        <div style={{ fontSize: '12px', color: tema.TEXT2, marginTop: '8px' }}>
          {textoEstado}
        </div>

        {item.fecha_devolucion && (
          <div style={{ fontSize: '12px', color: tema.TEXT2, marginTop: '2px' }}>
            {item.estado === 'completado' ? 'Devuelto el' : 'A devolver el'} {formatearFecha(item.fecha_devolucion)}
            {plantillaDevolucion && ` · ${plantillaDevolucion.sigla}`}
          </div>
        )}

        {mostrarBotonCompletar && !enEdicion && (
          <button
            onClick={() => iniciarCompletar(item)}
            style={{ marginTop: '10px', padding: '7px 12px', background: tema.R, color: 'white', border: 'none', borderRadius: '9px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
          >
            Marcar como completado
          </button>
        )}

        {mostrarBotonCompletar && enEdicion && (
          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <label style={{ ...estiloLabel, marginBottom: '4px' }}>Fecha de devolución</label>
              <input
                type="date"
                value={formDevolucion.fechaDevolucion}
                onChange={(e) => setFormDevolucion((f) => ({ ...f, fechaDevolucion: e.target.value }))}
                style={estiloInput}
              />
            </div>
            <SelectorTurnoCambio
              etiqueta="Turno que trabajas ese día"
              fecha={formDevolucion.fechaDevolucion}
              turnoId={formDevolucion.turnoDevolucionId}
              onChange={(id) => setFormDevolucion((f) => ({ ...f, turnoDevolucionId: id }))}
              catalogoTurnos={catalogoTurnos}
              diasPorFecha={diasPorFecha}
              tema={tema}
              estiloLabel={{ ...estiloLabel, marginBottom: '4px' }}
              estiloInput={estiloInput}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => confirmarCompletar(item)} style={{ flex: 1, padding: '8px', background: tema.R, color: 'white', border: 'none', borderRadius: '9px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>Confirmar</button>
              <button onClick={() => setCompletandoId(null)} style={{ padding: '8px 12px', background: 'transparent', color: tema.TEXT2, border: `1px solid ${tema.BORDER}`, borderRadius: '9px', fontSize: '12px', cursor: 'pointer' }}>Cancelar</button>
            </div>
          </div>
        )}

        {/* 🗑️ BOTÓN ELIMINAR + CONFIRMACIÓN VISUAL */}
        {!enEdicion && !enEliminacion && (
          <button
            onClick={() => iniciarEliminar(item)}
            style={{
              marginTop: mostrarBotonCompletar ? '8px' : '10px',
              marginLeft: mostrarBotonCompletar ? '8px' : '0',
              padding: '7px 10px',
              background: 'transparent',
              color: '#ff6b6b',
              border: `1px solid ${tema.BORDER}`,
              borderRadius: '9px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            🗑️ Eliminar
          </button>
        )}

        {/* 🗑️ PANEL DE CONFIRMACIÓN VISUAL INLINE */}
        {enEliminacion && (
          <div style={{
            marginTop: '10px',
            padding: '10px 12px',
            background: 'rgba(255, 107, 107, 0.08)',
            border: '1px solid rgba(255, 107, 107, 0.3)',
            borderRadius: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#ff6b6b' }}>
              ¿Seguro que quieres eliminar este cambio?
            </div>
            <div style={{ fontSize: '11px', color: tema.TEXT2 }}>
              Esta acción no se puede deshacer. El cuadrante volverá a mostrar el turno original de esta fecha
              {item.fecha_devolucion ? ' y de la fecha de devolución' : ''}
              {esHE ? `, y se quitarán las ${nombreHE} anotadas.` : '.'}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => confirmarEliminar(item)}
                disabled={eliminandoCargando}
                style={{
                  flex: 1,
                  padding: '8px',
                  background: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  borderRadius: '9px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: eliminandoCargando ? 'wait' : 'pointer',
                }}
              >
                {eliminandoCargando ? 'Eliminando…' : 'Sí, eliminar'}
              </button>
              <button
                onClick={cancelarEliminar}
                disabled={eliminandoCargando}
                style={{
                  padding: '8px 12px',
                  background: 'transparent',
                  color: tema.TEXT2,
                  border: `1px solid ${tema.BORDER}`,
                  borderRadius: '9px',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------- VISTA: MENÚ PRINCIPAL ----------------
  if (vista === 'menu') {
    return (
      <div style={{ fontFamily: font, color: tema.TEXT }}>
        <button
          onClick={() => setVista('nuevo')}
          style={{ width: '100%', padding: '13px', background: tema.R, color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', marginBottom: '16px' }}
        >
          ＋ Nuevo cambio
        </button>

        <div style={estiloCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '22px' }}>🕐</span>
            <div style={{ fontWeight: 800, fontSize: '17px' }}>Cambios pendientes</div>
          </div>
          <p style={{ fontSize: '13px', color: tema.TEXT2, lineHeight: 1.6, marginBottom: '16px' }}>
            Consulta los cambios (con compañeros o con la empresa) que todavía no tienen fecha de devolución y accede directamente al día para completarlos.
          </p>
          <button
            onClick={() => setVista('pendientes')}
            style={{ width: '100%', padding: '12px', background: tema.R, color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}
          >
            Ver cambios pendientes {pendientes.length > 0 ? `(${pendientes.length})` : ''}
          </button>
        </div>

        <div style={estiloCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '22px' }}>✅</span>
            <div style={{ fontWeight: 800, fontSize: '17px' }}>Cambios completados</div>
          </div>
          <p style={{ fontSize: '13px', color: tema.TEXT2, lineHeight: 1.6, marginBottom: '16px' }}>
            Revisa el historial con la fecha inicial y la fecha en la que se cerró cada cambio.
          </p>
          <button
            onClick={() => setVista('completados')}
            style={{ width: '100%', padding: '12px', background: 'transparent', color: tema.R, border: `1.5px solid ${tema.R}`, borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}
          >
            Ver historial {completados.length > 0 ? `(${completados.length})` : ''}
          </button>
        </div>

        {mensaje && <div style={{ fontSize: '12px', color: '#ff6b6b', marginTop: '4px' }}>{mensaje}</div>}
      </div>
    );
  }

  // ---------------- VISTA: NUEVO CAMBIO ----------------
  if (vista === 'nuevo') {
    const esEmpresa = form.tipo === 'empresa';
    const horasHEForm = horasDeTurno(catalogoTurnos, form.turnoId);
    const turnoOficialFecha = diasPorFecha?.[form.fecha]?.turnoOficialId ?? null;
    const totalConCambioForm = (form.anotarComoHE && form.turnoId) ? totalHEconEsteCambio(form.fecha, form.turnoId) : null;
    const superaTopeForm = totalConCambioForm !== null && totalConCambioForm > limiteHoras;

    return (
      <div style={{ fontFamily: font, color: tema.TEXT }}>
        <button onClick={() => setVista('menu')} style={estiloBotonVolver}>← Volver</button>
        <div style={estiloCard}>
          <div style={{ fontWeight: 800, fontSize: '16px', marginBottom: '14px' }}>Nuevo cambio</div>

          <form onSubmit={crearCambio} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <SelectorTipoCambio
              tipo={form.tipo}
              onChange={(tipo) => setForm((f) => ({ ...f, tipo, anotarComoHE: tipo === 'empresa' ? f.anotarComoHE : false }))}
              tema={tema}
              nombreHE={nombreHE}
            />

            {!esEmpresa && (
              <>
                <div>
                  <label style={estiloLabel}>Nombre del compañero</label>
                  <input value={form.companeroNombre} onChange={(e) => setForm((f) => ({ ...f, companeroNombre: e.target.value }))} style={estiloInput} placeholder="Nombre y apellido" />
                </div>

                <div>
                  <label style={estiloLabel}>Código de empleado del compañero</label>
                  <input value={form.companeroCodigo} onChange={(e) => setForm((f) => ({ ...f, companeroCodigo: e.target.value }))} style={estiloInput} placeholder="Ej. 316" />
                </div>
              </>
            )}

            <div>
              <label style={estiloLabel}>{esEmpresa ? 'Fecha del día trabajado' : 'Fecha del cambio'}</label>
              <input
                type="date"
                value={form.fecha}
                onChange={(e) => setForm((f) => ({ ...f, fecha: e.target.value, turnoId: '' }))}
                style={estiloInput}
              />
            </div>

            <SelectorTurnoCambio
              etiqueta={esEmpresa ? 'Turno que trabajas ese día' : '¿Descansas o trabajas el turno contrario?'}
              fecha={form.fecha}
              turnoId={form.turnoId}
              onChange={(id) => setForm((f) => ({ ...f, turnoId: id }))}
              catalogoTurnos={catalogoTurnos}
              diasPorFecha={diasPorFecha}
              tema={tema}
              estiloLabel={estiloLabel}
              estiloInput={estiloInput}
            />

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', marginTop: '4px' }}>
              <input
                type="checkbox"
                checked={form.tieneDevolucion}
                onChange={(e) => {
                  const marcado = e.target.checked;
                  // Si se marca devolución, deja de tener sentido pagarlo como horas extra.
                  setForm((f) => ({
                    ...f,
                    tieneDevolucion: marcado,
                    turnoDevolucionId: '',
                    anotarComoHE: marcado ? false : f.anotarComoHE,
                  }));
                }}
              />
              Ya sé el día a devolver
            </label>
            {!form.tieneDevolucion && !form.anotarComoHE && (
              <p style={{ fontSize: '11px', color: tema.TEXT2, margin: '-6px 0 0' }}>
                Pendiente de fijar — podrás añadir la fecha más adelante desde "Marcar como completado".
              </p>
            )}

            {form.tieneDevolucion && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '10px', borderLeft: `2px solid ${tema.BORDER}` }}>
                <div>
                  <label style={estiloLabel}>Fecha de devolución</label>
                  <input
                    type="date"
                    value={form.fechaDevolucion}
                    onChange={(e) => setForm((f) => ({ ...f, fechaDevolucion: e.target.value, turnoDevolucionId: '' }))}
                    style={estiloInput}
                  />
                </div>
                <SelectorTurnoCambio
                  etiqueta="Turno ese día"
                  fecha={form.fechaDevolucion}
                  turnoId={form.turnoDevolucionId}
                  onChange={(id) => setForm((f) => ({ ...f, turnoDevolucionId: id }))}
                  catalogoTurnos={catalogoTurnos}
                  diasPorFecha={diasPorFecha}
                  tema={tema}
                  estiloLabel={estiloLabel}
                  estiloInput={estiloInput}
                />
                <p style={{ fontSize: '11px', color: tema.TEXT2, margin: 0 }}>
                  Se reflejará en el cuadrante en cuanto guardes el cambio, sin esperar a marcarlo como completado.
                </p>
              </div>
            )}

            {esEmpresa && (
              <>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', marginTop: '2px' }}>
                  <input
                    type="checkbox"
                    checked={form.anotarComoHE}
                    onChange={(e) => {
                      const marcado = e.target.checked;
                      // Si se marca como horas extra no hay día que devolver.
                      setForm((f) => ({
                        ...f,
                        anotarComoHE: marcado,
                        tieneDevolucion: marcado ? false : f.tieneDevolucion,
                        fechaDevolucion: marcado ? '' : f.fechaDevolucion,
                        turnoDevolucionId: marcado ? '' : f.turnoDevolucionId,
                      }));
                    }}
                  />
                  Anotar como {nombreHE}
                </label>

                {form.anotarComoHE && (
                  <div style={{
                    display: 'flex', flexDirection: 'column', gap: '6px',
                    paddingLeft: '10px', borderLeft: `2px solid ${tema.BORDER}`,
                  }}>
                    <p style={{ fontSize: '11px', color: tema.TEXT2, margin: 0 }}>
                      Se anotarán{horasHEForm > 0 ? ` ${horasHEForm} h` : ' las horas'} como {nombreHE} el {formatearFecha(form.fecha)}.
                      Se pagan aparte: suman al máximo de {limiteHoras} h anuales, pero no al cómputo anual.
                      Al no haber día que devolver, el cambio pasa directamente al historial.
                    </p>
                    {totalConCambioForm !== null && (
                      <p style={{ fontSize: '11px', margin: 0, color: superaTopeForm ? '#ff6b6b' : tema.TEXT2, fontWeight: superaTopeForm ? 700 : 400 }}>
                        {superaTopeForm
                          ? `⚠️ Con este cambio llegarías a ${totalConCambioForm} h y el máximo es ${limiteHoras} h al año.`
                          : `Con este cambio llevarías ${totalConCambioForm} h de ${limiteHoras} h al año.`}
                      </p>
                    )}
                    {turnoOficialFecha && turnoOficialFecha !== 'D' && (
                      <p style={{ fontSize: '11px', color: '#e0a800', margin: 0 }}>
                        Ojo: ese día figura en tu cuadrante como {catalogoTurnos?.[turnoOficialFecha]?.sigla || turnoOficialFecha}, no como descanso.
                        Las {nombreHE} de este tipo son para trabajar un día de descanso.
                      </p>
                    )}
                  </div>
                )}
              </>
            )}

            {mensaje && <div style={{ fontSize: '12px', color: '#ff6b6b' }}>{mensaje}</div>}

            <button type="submit" disabled={guardando} style={{ padding: '12px', background: tema.R, color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: guardando ? 'wait' : 'pointer', marginTop: '6px' }}>
              {guardando ? 'Guardando…' : 'Guardar cambio'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ---------------- VISTA: PENDIENTES ----------------
  if (vista === 'pendientes') {
    return (
      <div style={{ fontFamily: font, color: tema.TEXT }}>
        <button onClick={() => setVista('menu')} style={estiloBotonVolver}>← Volver</button>

        {cargando && <p style={{ fontSize: '13px', color: tema.TEXT2 }}>Cargando…</p>}

        {!cargando && pendientes.length === 0 && (
          <p style={{ fontSize: '13px', color: tema.TEXT2 }}>No tienes cambios pendientes.</p>
        )}

        {pendientesProgramados.length > 0 && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: tema.TEXT2, letterSpacing: '0.06em', marginBottom: '8px' }}>DEVOLUCIÓN PROGRAMADA</div>
            {pendientesProgramados.map((c) => <TarjetaTurno key={c.id} item={c} mostrarBotonCompletar />)}
          </>
        )}

        {pendientesDebo.length > 0 && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: tema.TEXT2, letterSpacing: '0.06em', margin: '14px 0 8px' }}>DEBO</div>
            {pendientesDebo.map((c) => <TarjetaTurno key={c.id} item={c} mostrarBotonCompletar />)}
          </>
        )}

        {pendientesMeDeben.length > 0 && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: tema.TEXT2, letterSpacing: '0.06em', margin: '14px 0 8px' }}>ME DEBEN</div>
            {pendientesMeDeben.map((c) => <TarjetaTurno key={c.id} item={c} mostrarBotonCompletar />)}
          </>
        )}

        {mensaje && <div style={{ fontSize: '12px', color: '#ff6b6b', marginTop: '10px' }}>{mensaje}</div>}
      </div>
    );
  }

  // ---------------- VISTA: COMPLETADOS ----------------
  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <button onClick={() => setVista('menu')} style={estiloBotonVolver}>← Volver</button>

      {cargando && <p style={{ fontSize: '13px', color: tema.TEXT2 }}>Cargando…</p>}
      {!cargando && completados.length === 0 && (
        <p style={{ fontSize: '13px', color: tema.TEXT2 }}>Aún no has completado ningún cambio.</p>
      )}
      {completados.map((c) => <TarjetaTurno key={c.id} item={c} mostrarBotonCompletar={false} />)}
    </div>
  );
}