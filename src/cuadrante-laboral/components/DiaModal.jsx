import React, { useState, useEffect, useMemo } from 'react';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { duracionDelDia, topeMinutosComplementarias } from '../utils/hoursCalculator';
// Lectura y escritura del campo `notas`: único punto de verdad (antes DiaModal tenía copias propias
// con otro separador, y las notas guardadas desde aquí se leían mal en DiaResumen/CalendarioGrid).
import { parseNotas, construirNotas } from '../utils/notasDia';

const MOTIVOS_PL = [
  { id: 'nacimiento_cuidado_menor', label: 'Nacimiento y cuidado de menor' },
  { id: 'matrimonio', label: 'Matrimonio' },
  { id: 'fallecimiento_enfermedad_familiar', label: 'Fallecimiento/enfermedad grave de familiar' },
  { id: 'traslado_domicilio', label: 'Traslado de domicilio' },
  { id: 'deber_inexcusable', label: 'Deber inexcusable' },
  { id: 'otro', label: 'Otro' },
];

function horasDeTurno(turnoId, categoriaId, fecha) {
  if (!turnoId || !categoriaId || !fecha) return 0;
  // Usar la MISMA función que el resto de la app para calcular duración
  const diaFalso = { turnoOficialId: turnoId, fecha, duracionManualMinutos: null };
  const minutos = duracionDelDia(diaFalso, categoriaId);
  if (!minutos || minutos <= 0) return 0;
  return Math.round((minutos / 60) * 100) / 100;
}

// Enumera fechas 'YYYY-MM-DD' inclusive entre inicio y fin.
function enumerarRango(inicio, fin) {
  if (!inicio || !fin) return [];
  const resultado = [];
  const cursor = new Date(inicio + 'T00:00:00');
  const limite = new Date(fin + 'T00:00:00');
  if (cursor > limite) return [];
  while (cursor <= limite) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    resultado.push(`${y}-${m}-${d}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return resultado;
}

export default function DiaModal({
  fecha,
  diaActual,
  catalogoTurnos,
  categoriaId,
  temaOscuro,
  diasPorFecha,
  onGuardar,
  onGuardarMultiple,
  onBorrar,
  onCerrar,
  horasExtraAcumuladasAnio,
}) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);

  const listaTurnos = useMemo(() => Object.values(catalogoTurnos), [catalogoTurnos]);

  // Categorías con tope de horas complementarias (fin de semana/festivo: 60 % sobre
  // 760 h = 456 h) usan "complementarias"; el resto, "extraordinarias" con tope de 80 h.
  const topeComplementariasMin = topeMinutosComplementarias(categoriaId);
  const esComplementarias = topeComplementariasMin > 0;
  const nombreHE = esComplementarias ? 'horas complementarias' : 'horas extraordinarias';
  const nombreHECapitalizado = nombreHE.charAt(0).toUpperCase() + nombreHE.slice(1);
  const limiteMaximoExtra = esComplementarias ? Math.round((topeComplementariasMin / 60) * 100) / 100 : 80;

  const [turnoOficialId, setTurnoOficialId] = useState(diaActual?.turnoOficialId || '');
  const [turnoRealId, setTurnoRealId] = useState(diaActual?.turnoRealId || '');
  const [turnoExtraId, setTurnoExtraId] = useState(diaActual?.turnoExtraId || '');
  const [esHorasExtraordinarias, setEsHorasExtraordinarias] = useState(diaActual?.esHorasExtraordinarias || false);

  // FIX: turno original del día, capturado UNA VEZ al abrir el modal (antes de que el
  // usuario cambie el desplegable). Es la referencia que hay que conservar cuando se
  // aplica un moscoso (PM) o un permiso legal (PL), para que el cómputo de horas del día
  // siga siendo el del turno sustituido y no se pierda ni se recalcule sobre el propio PM/PL.
  // No depende de turnoOficialId (el estado que cambia con el select), solo de diaActual.
  const turnoOriginalId = useMemo(
    () => diaActual?.turnoGeneradoId || diaActual?.turnoOficialId || null,
    [diaActual]
  );

  const notasIniciales = useMemo(() => parseNotas(diaActual?.notas), [diaActual?.notas]);
  const [linea, setLinea] = useState(notasIniciales.linea || '');
  const [orden, setOrden] = useState(notasIniciales.orden || '');
  const [relevo, setRelevo] = useState(notasIniciales.relevo || '');
  const [numeroBus, setNumeroBus] = useState(diaActual?.numeroBus ?? '');
  const [observaciones, setObservaciones] = useState(notasIniciales.observaciones || '');

  // --- PL (permiso legal): motivo + selección de fechas en rango o sueltas ---
  const esPL = turnoOficialId === 'PL';
  const [motivoPL, setMotivoPL] = useState(diaActual?.motivoPermiso || '');
  const [modoFechasPL, setModoFechasPL] = useState('rango'); // 'rango' | 'sueltas'
  const [plFechaInicio, setPlFechaInicio] = useState(fecha);
  const [plFechaFin, setPlFechaFin] = useState(fecha);
  const [plNuevoDiaSuelto, setPlNuevoDiaSuelto] = useState(fecha);
  const [plDiasSueltos, setPlDiasSueltos] = useState([fecha]);

  // Turno que le tocaría a una fecha según el ciclo (o el ya guardado si existe).
  // Para la propia fecha abierta usamos turnoOriginalId (ya capturado y fiable);
  // para el resto de fechas del rango miramos diasPorFecha, generado por el ciclo.
  function turnoOriginalDeFecha(f) {
    if (f === fecha) return turnoOriginalId;
    const registro = diasPorFecha?.[f];
    return registro?.turnoGeneradoId || registro?.turnoOficialId || null;
  }

  function duracionPLDeFecha(f) {
    const origen = turnoOriginalDeFecha(f);
    if (!origen || !categoriaId) return 0;
    const diaFalso = { turnoOficialId: 'PL', fecha: f, duracionManualMinutos: null, turnoGeneradoId: origen };
    return duracionDelDia(diaFalso, categoriaId);
  }

  function fechasSeleccionadasPL() {
    return modoFechasPL === 'rango' ? enumerarRango(plFechaInicio, plFechaFin) : plDiasSueltos.filter(Boolean);
  }

  function añadirDiaSuelto() {
    if (!plNuevoDiaSuelto) return;
    setPlDiasSueltos((prev) => (prev.includes(plNuevoDiaSuelto) ? prev : [...prev, plNuevoDiaSuelto].sort()));
  }

  function quitarDiaSuelto(f) {
    setPlDiasSueltos((prev) => prev.filter((x) => x !== f));
  }

  const turnoSeleccionado = useMemo(() => catalogoTurnos[turnoOficialId] || null, [catalogoTurnos, turnoOficialId]);

  // Duración del turno oficial (para guardar en duracionManualMinutos), para el caso normal
  // (no-PL o PL de un único día). FIX: se pasa turnoGeneradoId=turnoOriginalId en el día falso,
  // para que si turnoOficialId es PM o PL, duracionDelDia() pueda heredar la duración del turno
  // original sustituido en vez de devolver 0 por no encontrar de dónde heredar.
  const duracionManualMinutos = useMemo(() => {
    if (!turnoSeleccionado || !categoriaId || !fecha) return null;
    const diaFalso = {
      turnoOficialId,
      fecha,
      duracionManualMinutos: null,
      turnoGeneradoId: turnoOriginalId,
    };
    return duracionDelDia(diaFalso, categoriaId);
  }, [turnoOficialId, categoriaId, fecha, turnoSeleccionado, turnoOriginalId]);

  const horasExtraTurno = horasDeTurno(turnoExtraId, categoriaId, fecha);

  // CORRECCIÓN: restar las horas previas de este mismo día para no contarlas dos veces
  const horasExtraPreviasDelDia = (diaActual?.esHorasExtraordinarias && diaActual?.turnoExtraId)
    ? horasDeTurno(diaActual.turnoExtraId, categoriaId, fecha)
    : 0;
  const horasExtraYaUsadas = (horasExtraAcumuladasAnio || 0);
  const horasExtraEfectivas = esHorasExtraordinarias
    ? (horasExtraYaUsadas - horasExtraPreviasDelDia + horasExtraTurno)
    : (horasExtraYaUsadas - horasExtraPreviasDelDia);

  const superaLimiteExtra = esHorasExtraordinarias && (horasExtraEfectivas > limiteMaximoExtra);

  // Limpiar turno extra si se desmarca el checkbox
  useEffect(() => {
    if (!esHorasExtraordinarias) {
      setTurnoExtraId('');
    }
  }, [esHorasExtraordinarias]);

  const handleGuardar = () => {
    if (!turnoOficialId) return;
    if (!esPL && esHorasExtraordinarias && !turnoExtraId) return;
    if (!esPL && superaLimiteExtra) return;

    // `texto` conserva lo que hubiera antes de los campos (p. ej. "Cambio voluntario con Juan"),
    // para no perderlo al editar un día que viene de un cambio con compañero.
    const notasConstruidas = construirNotas({ texto: notasIniciales.texto, linea, orden, relevo, observaciones });
    const numeroBusValor = numeroBus !== '' && numeroBus !== null ? Number(numeroBus) : null;

    if (esPL) {
      const fechas = fechasSeleccionadasPL();
      if (fechas.length === 0) return;

      const dias = fechas.map((f) => ({
        fecha: f,
        turnoOficialId: 'PL',
        turnoGeneradoId: turnoOriginalDeFecha(f) || 'PL',
        turnoRealId: null,
        turnoExtraId: null,
        motivoPermiso: motivoPL || null,
        notas: f === fecha ? notasConstruidas : null,
        numeroBus: f === fecha ? numeroBusValor : null,
        duracionManualMinutos: duracionPLDeFecha(f),
        origen: 'manual',
        esHorasExtraordinarias: false,
      }));

      if (dias.length === 1) {
        onGuardar(dias[0]);
      } else if (onGuardarMultiple) {
        onGuardarMultiple(dias);
      } else {
        // Fallback si el padre aún no implementa el guardado múltiple:
        // guarda solo el día abierto para no dejar el modal en un estado a medias.
        console.warn('onGuardarMultiple no está implementado: se ha guardado solo el día abierto.');
        onGuardar(dias.find((d) => d.fecha === fecha) || dias[0]);
      }
      return;
    }

    onGuardar({
      fecha,
      turnoOficialId,
      // FIX: se conserva el turno original capturado al abrir el modal (turnoOriginalId),
      // no el turnoOficialId ya cambiado por el usuario. Así un moscoso (PM) o un permiso
      // legal (PL) siempre pueden recuperar de qué turno vienen.
      turnoGeneradoId: turnoOriginalId || turnoOficialId,
      turnoRealId: turnoRealId || null,
      turnoExtraId: esHorasExtraordinarias ? turnoExtraId : null,
      notas: notasConstruidas,
      numeroBus: numeroBusValor,
      duracionManualMinutos,
      origen: 'manual',
      esHorasExtraordinarias,
    });
  };

  const handleRestaurar = () => {
    if (window.confirm('¿Restaurar este día al turno original del ciclo?')) {
      onBorrar(fecha);
    }
  };

  const turnoOriginal = useMemo(() => catalogoTurnos[turnoOficialId] || null, [catalogoTurnos, turnoOficialId]);
  const turnoExtraObj = useMemo(() => catalogoTurnos[turnoExtraId] || null, [catalogoTurnos, turnoExtraId]);

  const mostrarTurnoExtra = esHorasExtraordinarias && turnoExtraId;

  const fechasPLActuales = esPL ? fechasSeleccionadasPL() : [];
  const totalDiasPL = fechasPLActuales.length;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, padding: '20px', backdropFilter: 'blur(2px)',
    }} onClick={onCerrar}>
      <div style={{
        maxWidth: '500px', width: '100%', maxHeight: '95vh', overflowY: 'auto',
        background: tema.BG, borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '1.5rem', fontFamily: font, color: tema.TEXT,
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>📅 {fecha}</h3>
          <button onClick={onCerrar} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: tema.TEXT2 }}>✕</button>
        </div>

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>
          Turno oficial (del ciclo)
        </label>
        <select value={turnoOficialId} onChange={(e) => setTurnoOficialId(e.target.value)} style={{ ...inputStyle, marginBottom: '12px' }}>
          <option value="">— Selecciona —</option>
          {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.sigla} · {t.nombre}</option>)}
        </select>

        {esPL ? (
          <div style={{
            marginBottom: '12px', padding: '12px', borderRadius: '10px',
            background: tema.BG3, border: `1px solid ${tema.BORDER}`,
          }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>
              Motivo
            </label>
            <select value={motivoPL} onChange={(e) => setMotivoPL(e.target.value)} style={{ ...inputStyle, marginBottom: '10px' }}>
              <option value="">— Selecciona —</option>
              {MOTIVOS_PL.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
              <button
                onClick={() => setModoFechasPL('rango')}
                style={{
                  ...estiloBotonSecundario(tema), flex: 1, padding: '6px 8px', fontSize: '12px',
                  fontWeight: modoFechasPL === 'rango' ? 700 : 500,
                  border: modoFechasPL === 'rango' ? `2px solid ${tema.R}` : estiloBotonSecundario(tema).border,
                }}
              >
                Rango continuo
              </button>
              <button
                onClick={() => setModoFechasPL('sueltas')}
                style={{
                  ...estiloBotonSecundario(tema), flex: 1, padding: '6px 8px', fontSize: '12px',
                  fontWeight: modoFechasPL === 'sueltas' ? 700 : 500,
                  border: modoFechasPL === 'sueltas' ? `2px solid ${tema.R}` : estiloBotonSecundario(tema).border,
                }}
              >
                Días sueltos
              </button>
            </div>

            {modoFechasPL === 'rango' ? (
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: tema.TEXT2, marginBottom: '4px' }}>Desde</label>
                  <input type="date" value={plFechaInicio} onChange={(e) => setPlFechaInicio(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: tema.TEXT2, marginBottom: '4px' }}>Hasta</label>
                  <input type="date" value={plFechaFin} onChange={(e) => setPlFechaFin(e.target.value)} style={inputStyle} />
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input type="date" value={plNuevoDiaSuelto} onChange={(e) => setPlNuevoDiaSuelto(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                  <button style={{ ...estiloBotonSecundario(tema), padding: '6px 12px' }} onClick={añadirDiaSuelto}>+ Añadir</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {plDiasSueltos.map((f) => (
                    <span key={f} style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '20px',
                      padding: '3px 10px', fontSize: '12px',
                    }}>
                      {f}
                      <button onClick={() => quitarDiaSuelto(f)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: tema.TEXT2, fontSize: '13px', lineHeight: 1 }}>✕</button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p style={{ marginTop: '10px', marginBottom: 0, fontSize: '11px', color: tema.TEXT2 }}>
              {totalDiasPL} día(s) seleccionado(s). Cada día computará las mismas horas que el turno que sustituye.
            </p>
          </div>
        ) : (
          <>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>
              Turno real (si hay permuta)
            </label>
            <select value={turnoRealId} onChange={(e) => setTurnoRealId(e.target.value)} style={{ ...inputStyle, marginBottom: '12px' }}>
              <option value="">— Sin cambio —</option>
              {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.sigla} · {t.nombre}</option>)}
            </select>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '12px',
              padding: '10px',
              background: esHorasExtraordinarias ? tema.BG3 : 'transparent',
              borderRadius: '8px',
              border: esHorasExtraordinarias ? `1px solid ${tema.BORDER}` : 'none',
            }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: tema.TEXT2, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" checked={esHorasExtraordinarias} onChange={(e) => setEsHorasExtraordinarias(e.target.checked)} />
                {nombreHECapitalizado}
              </label>
              <span style={{ fontSize: '11px', color: tema.TEXT2, background: tema.BG2, padding: '2px 8px', borderRadius: '20px' }}>
                {esHorasExtraordinarias
                  ? `Quedarán: ${Math.round(horasExtraEfectivas * 100) / 100}h / ${limiteMaximoExtra}h`
                  : `${Math.round(horasExtraYaUsadas * 100) / 100}h / ${limiteMaximoExtra}h`
                }
              </span>
            </div>

            {esHorasExtraordinarias && (
              <>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>
                  Turno a realizar (para las {nombreHE})
                </label>
                <select value={turnoExtraId} onChange={(e) => setTurnoExtraId(e.target.value)} style={{ ...inputStyle, marginBottom: '10px' }}>
                  <option value="">— Selecciona —</option>
                  {listaTurnos.map((t) => <option key={t.id} value={t.id}>{t.sigla} · {t.nombre}</option>)}
                </select>

                {turnoExtraId && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px 10px',
                    background: tema.BG2,
                    borderRadius: '6px',
                    marginBottom: '10px',
                  }}>
                    <span style={{ fontSize: '13px' }}>
                      🕐 {turnoExtraObj?.sigla} · {turnoExtraObj?.nombre}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: tema.R }}>
                      +{horasExtraTurno || 0}h (se suman al acumulado)
                    </span>
                  </div>
                )}

                {superaLimiteExtra && (
                  <p style={{ fontSize: '12px', color: '#ff6b6b', marginTop: '-6px', marginBottom: '10px' }}>
                    ⚠️ Este turno supera el límite de {limiteMaximoExtra}h anuales de {nombreHE}.
                    {horasExtraPreviasDelDia > 0 && ' (Se descuentan las horas previas de este día)'}
                  </p>
                )}
              </>
            )}
          </>
        )}

        <hr style={{ border: 'none', borderTop: `1px solid ${tema.BORDER}`, margin: '12px 0' }} />

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px' }}>Línea</label>
        <input style={inputStyle} value={linea} onChange={(e) => setLinea(e.target.value)} placeholder="Ej: 1, 2, 3..." />

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px', marginTop: '8px' }}>Orden</label>
        <input style={inputStyle} value={orden} onChange={(e) => setOrden(e.target.value)} placeholder="Ej: 5, 15, 25..." />

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px', marginTop: '8px' }}>Relevo</label>
        <input style={inputStyle} value={relevo} onChange={(e) => setRelevo(e.target.value)} placeholder="Ej: Juan Pérez (03)" />

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px', marginTop: '8px' }}>Número de bus</label>
        <input
          type="number"
          style={inputStyle}
          value={numeroBus}
          onChange={(e) => setNumeroBus(e.target.value)}
          placeholder="Ej: 12"
        />

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: tema.TEXT2, marginBottom: '4px', marginTop: '8px' }}>Observaciones</label>
        <textarea style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} placeholder="Notas adicionales..." />

        {/* VISTA PREVIA DEL TURNO - MUESTRA AMBOS TURNOS COMO PERMUTA (no aplica en modo PL) */}
        {!esPL && (
          <div style={{
            marginTop: '12px',
            padding: '10px',
            background: tema.BG3,
            borderRadius: '8px',
            fontSize: '13px',
            border: mostrarTurnoExtra ? `2px solid ${tema.R}` : 'none',
          }}>
            {turnoOriginal && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>
                  <span style={{ fontWeight: 600 }}>{turnoOriginal.sigla}</span> · {turnoOriginal.nombre}
                </span>
                <span style={{ fontSize: '11px', color: tema.TEXT2 }}>
                  {(() => {
                    const m = duracionManualMinutos;
                    return m > 0 ? `${Math.round(m / 60)}h` : '—';
                  })()}
                </span>
              </div>
            )}

            {/* Mostrar turno extra DEBAJO del original (como una permuta) */}
            {mostrarTurnoExtra && turnoExtraObj && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '4px',
                paddingTop: '4px',
                borderTop: `1px dashed ${tema.BORDER}`,
              }}>
                <span style={{ color: tema.R, fontSize: '12px', fontWeight: 600 }}>
                  ↳ {turnoExtraObj.sigla} · {turnoExtraObj.nombre}
                  <span style={{ marginLeft: '6px', fontSize: '10px', color: tema.R }}>⚡ {esComplementarias ? 'complementarias' : 'horas extra'}</span>
                </span>
                <span style={{ fontSize: '11px', color: tema.R, fontWeight: 600 }}>
                  +{horasExtraTurno || 0}h
                </span>
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
          <button
            style={estiloBotonPrimario(!turnoOficialId || (!esPL && superaLimiteExtra) || (!esPL && esHorasExtraordinarias && !turnoExtraId) || (esPL && totalDiasPL === 0))}
            disabled={!turnoOficialId || (!esPL && superaLimiteExtra) || (!esPL && esHorasExtraordinarias && !turnoExtraId) || (esPL && totalDiasPL === 0)}
            onClick={handleGuardar}
          >
            💾 Guardar{esPL && totalDiasPL > 1 ? ` (${totalDiasPL} días)` : ''}
          </button>
          <button style={estiloBotonSecundario(tema)} onClick={handleRestaurar}>
            🔄 Restaurar original
          </button>
          <button style={estiloBotonSecundario(tema)} onClick={onCerrar}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}