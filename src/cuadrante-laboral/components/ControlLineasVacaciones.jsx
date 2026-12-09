import { useState, useEffect } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font, estiloInput, estiloBotonPrimario, estiloBotonSecundario } from '../constants/theme';
import { calcularOrdenYPuesto } from '../utils/ordenElecciones';

const GRUPOS = [1, 2, 3, 4, 5, 6];
const LETRAS = ['A', 'B', 'C'];

// Orden de línea elegido: o un número del 1 al 8, o una letra de la A a la E (alternativas).
const ORDENES_NUMERICOS = ['1', '2', '3', '4', '5', '6', '7', '8'];
const ORDENES_LETRA = ['A', 'B', 'C', 'D', 'E'];

const tieneGrupo = (fila) => fila && fila.grupo !== null && fila.grupo !== undefined && !!fila.letra;

// Grupo y letra son siempre los mismos para cada trabajador, así que un año sin datos
// propios los hereda del año guardado más cercano por detrás (o, si no hay ninguno, del
// primero guardado por delante). Cada año sigue guardando su propio grupo/letra, para que
// el histórico de Informes conserve lo que había en cada momento.
function filaDeReferencia(filas, anio) {
  const validas = filas.filter(tieneGrupo);
  const anteriores = validas.filter((f) => f.anio < anio).sort((a, b) => b.anio - a.anio);
  if (anteriores.length > 0) return anteriores[0];
  const posteriores = validas.filter((f) => f.anio > anio).sort((a, b) => a.anio - b.anio);
  return posteriores[0] ?? null;
}

export default function ControlLineasVacaciones({ perfil, temaOscuro }) {
  const tema = construirTema(temaOscuro);
  const inputStyle = estiloInput(tema);
  const userId = perfil?.id;

  const añoActual = new Date().getFullYear();
  const AÑOS_DISPONIBLES = Array.from({ length: 8 }, (_, i) => añoActual - 1 + i);
  const [añoSeleccionado, setAñoSeleccionado] = useState(añoActual);

  // Grupo y letra (fijos de un año a otro; solo se editan con el botón "Cambiar").
  const [grupoLinea, setGrupoLinea] = useState(1);
  const [letraLinea, setLetraLinea] = useState('A');
  const [grupoVacaciones, setGrupoVacaciones] = useState(1);
  const [letraVacaciones, setLetraVacaciones] = useState('A');
  const [editandoGrupo, setEditandoGrupo] = useState(false);

  // Datos propios de cada año.
  const [lineaElegida, setLineaElegida] = useState('');
  const [ordenLineaElegido, setOrdenLineaElegido] = useState('');
  const [puestoAsignadoLinea, setPuestoAsignadoLinea] = useState('');
  const [ordenVacacionesElegido, setOrdenVacacionesElegido] = useState('');

  const [guardandoLinea, setGuardandoLinea] = useState(false);
  const [guardandoVacaciones, setGuardandoVacaciones] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => { if (userId) cargarAño(añoSeleccionado); }, [userId, añoSeleccionado]);

  async function cargarAño(anio) {
    setError(''); setMensaje('');
    const [lineasRes, vacacionesRes] = await Promise.all([
      supabase.from('elecciones_lineas').select('*').eq('user_id', userId),
      supabase.from('elecciones_vacaciones').select('*').eq('user_id', userId),
    ]);

    if (lineasRes.error || vacacionesRes.error) {
      setError('Error cargando los datos: ' + (lineasRes.error?.message || vacacionesRes.error?.message));
      return;
    }

    const lineas = lineasRes.data ?? [];
    const vacaciones = vacacionesRes.data ?? [];

    const lineaDelAño = lineas.find((f) => f.anio === anio) ?? null;
    const vacacionesDelAño = vacaciones.find((f) => f.anio === anio) ?? null;

    // Grupo y letra: los de ese año si los hay; si no, los heredados de otro año.
    const refLinea = tieneGrupo(lineaDelAño) ? lineaDelAño : filaDeReferencia(lineas, anio);
    const refVacaciones = tieneGrupo(vacacionesDelAño) ? vacacionesDelAño : filaDeReferencia(vacaciones, anio);

    setGrupoLinea(refLinea?.grupo ?? 1);
    setLetraLinea(refLinea?.letra ?? 'A');
    setGrupoVacaciones(refVacaciones?.grupo ?? 1);
    setLetraVacaciones(refVacaciones?.letra ?? 'A');
    // Solo se pide editar el grupo si todavía no hay ninguno guardado (primera vez).
    setEditandoGrupo(!refLinea || !refVacaciones);

    if (lineaDelAño) {
      // `linea` guarda la línea elegida (1-15); `puesto_linea` guarda el puesto
      // asignado manual, columna separada de `linea` (antes se confundían).
      setLineaElegida(lineaDelAño.linea ?? '');
      setPuestoAsignadoLinea(lineaDelAño.puesto_linea ?? '');
      // `orden_linea` es texto: número "1"-"8" o letra "A"-"E".
      setOrdenLineaElegido(
        lineaDelAño.orden_linea === null || lineaDelAño.orden_linea === undefined
          ? ''
          : String(lineaDelAño.orden_linea)
      );
    } else {
      setLineaElegida(''); setPuestoAsignadoLinea(''); setOrdenLineaElegido('');
    }

    setOrdenVacacionesElegido(vacacionesDelAño?.orden_vacaciones ?? '');
  }

  const estimacionLinea = calcularOrdenYPuesto(añoSeleccionado, grupoLinea, letraLinea, 'lineas');
  const estimacionVacaciones = calcularOrdenYPuesto(añoSeleccionado, grupoVacaciones, letraVacaciones, 'vacaciones');

  async function guardarLinea() {
    if (!userId) return;
    setGuardandoLinea(true); setError(''); setMensaje('');
    const { error: err } = await supabase.from('elecciones_lineas').upsert({
      user_id: userId,
      anio: añoSeleccionado,
      grupo: grupoLinea,
      letra: letraLinea,
      linea: lineaElegida || null,
      puesto_linea: puestoAsignadoLinea === '' ? null : Number(puestoAsignadoLinea),
      orden_linea: ordenLineaElegido === '' ? null : String(ordenLineaElegido),
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,anio' });
    setGuardandoLinea(false);
    if (err) { setError('Error guardando la línea: ' + err.message); return; }
    setMensaje('Línea guardada.');
  }

  async function guardarVacaciones() {
    if (!userId) return;
    setGuardandoVacaciones(true); setError(''); setMensaje('');
    const { error: err } = await supabase.from('elecciones_vacaciones').upsert({
      user_id: userId,
      anio: añoSeleccionado,
      grupo: grupoVacaciones,
      letra: letraVacaciones,
      orden_vacaciones: ordenVacacionesElegido === '' ? null : Number(ordenVacacionesElegido),
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,anio' });
    setGuardandoVacaciones(false);
    if (err) { setError('Error guardando las vacaciones: ' + err.message); return; }
    setMensaje('Vacaciones guardadas.');
  }

  // ---- Estilos reutilizables ----
  const tarjeta = {
    background: tema.BG2, border: '1px solid ' + tema.BORDER, borderRadius: '16px',
    boxShadow: tema.SHADOW, padding: '1rem', marginBottom: '1rem',
  };
  const etiqueta = { display: 'block', fontSize: '12px', color: tema.TEXT2, marginBottom: '3px' };
  const rejilla2 = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '.5rem' };
  const pildora = {
    display: 'inline-block', padding: '3px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 700,
    background: tema.BG3, border: '1px solid ' + tema.BORDER, color: tema.TEXT, whiteSpace: 'nowrap',
  };

  return (
    <div style={{ fontFamily: font, color: tema.TEXT }}>
      <div style={tarjeta}>
        <h3 style={{ margin: '0 0 .5rem', fontSize: '15px' }}>📋 Control de líneas y vacaciones</h3>
        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem' }}>
          El orden sale exacto según el ciclo de rotación de 18 años; el puesto es un rango aproximado.
        </p>
        <label style={etiqueta}>Año</label>
        <select style={{ ...inputStyle, marginBottom: '.25rem' }} value={añoSeleccionado} onChange={(e) => setAñoSeleccionado(Number(e.target.value))}>
          {AÑOS_DISPONIBLES.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      {error && <p style={{ color: '#ff6b6b', fontSize: '13px', marginBottom: '.75rem' }}>{error}</p>}
      {mensaje && <p style={{ color: '#4ade80', fontSize: '13px', marginBottom: '.75rem' }}>{mensaje}</p>}

      {/* MI GRUPO (fijo de un año a otro) */}
      <div style={tarjeta}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '.6rem' }}>
          <h3 style={{ margin: 0, fontSize: '14px' }}>👤 Mi grupo</h3>
          <button
            style={{ ...estiloBotonSecundario(tema), padding: '5px 12px', fontSize: '12px', flexShrink: 0 }}
            onClick={() => setEditandoGrupo((v) => !v)}
          >
            {editandoGrupo ? 'Listo' : 'Cambiar'}
          </button>
        </div>

        {!editandoGrupo ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '6px 0', borderBottom: '1px solid ' + tema.BORDER }}>
              <span style={{ fontSize: '13px' }}>🚌 Líneas</span>
              <span style={pildora}>Grupo {grupoLinea} · Letra {letraLinea}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '6px 0' }}>
              <span style={{ fontSize: '13px' }}>🏖️ Vacaciones</span>
              <span style={pildora}>Grupo {grupoVacaciones} · Letra {letraVacaciones}</span>
            </div>
            <p style={{ fontSize: '11px', color: tema.TEXT2, margin: '.4rem 0 0' }}>
              Se mantiene igual de un año a otro. Solo cámbialo si te cambias con un compañero.
            </p>
          </>
        ) : (
          <>
            <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem' }}>
              Solo hace falta indicarlo la primera vez, o si te cambias con un compañero. Se guarda al pulsar
              «Guardar línea» y «Guardar vacaciones».
            </p>

            <p style={{ margin: '0 0 .35rem', fontSize: '13px', fontWeight: 700 }}>🚌 Líneas</p>
            <div style={{ ...rejilla2, marginBottom: '.75rem' }}>
              <div style={{ minWidth: 0 }}>
                <label style={etiqueta}>Grupo</label>
                <select style={inputStyle} value={grupoLinea} onChange={(e) => setGrupoLinea(Number(e.target.value))}>
                  {GRUPOS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div style={{ minWidth: 0 }}>
                <label style={etiqueta}>Letra</label>
                <select style={inputStyle} value={letraLinea} onChange={(e) => setLetraLinea(e.target.value)}>
                  {LETRAS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <p style={{ margin: '0 0 .35rem', fontSize: '13px', fontWeight: 700 }}>🏖️ Vacaciones</p>
            <div style={rejilla2}>
              <div style={{ minWidth: 0 }}>
                <label style={etiqueta}>Grupo</label>
                <select style={inputStyle} value={grupoVacaciones} onChange={(e) => setGrupoVacaciones(Number(e.target.value))}>
                  {GRUPOS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div style={{ minWidth: 0 }}>
                <label style={etiqueta}>Letra</label>
                <select style={inputStyle} value={letraVacaciones} onChange={(e) => setLetraVacaciones(e.target.value)}>
                  {LETRAS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
          </>
        )}
      </div>

      {/* LÍNEAS */}
      <div style={tarjeta}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '14px' }}>🚌 Líneas {añoSeleccionado}</h3>

        {estimacionLinea && (
          <div style={{ background: tema.BG3, borderRadius: '10px', padding: '.75rem', marginBottom: '.75rem' }}>
            <p style={{ margin: 0, fontSize: '13px' }}>Orden: <strong>{estimacionLinea.orden} / 18</strong></p>
            <p style={{ margin: '4px 0 0', fontSize: '13px' }}>
              Puesto aproximado: <strong>entre {estimacionLinea.puestoInicio} y {estimacionLinea.puestoFin}</strong>
            </p>
          </div>
        )}

        <label style={etiqueta}>Línea elegida</label>
        <select style={{ ...inputStyle, marginBottom: '.5rem' }} value={lineaElegida} onChange={(e) => setLineaElegida(e.target.value)}>
          <option value="">—</option>
          {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={String(n)}>{n}</option>
          ))}
        </select>

        <label style={etiqueta}>Orden de línea (número o letra)</label>
        <select style={{ ...inputStyle, marginBottom: '.5rem' }} value={ordenLineaElegido} onChange={(e) => setOrdenLineaElegido(e.target.value)}>
          <option value="">—</option>
          <optgroup label="Número">
            {ORDENES_NUMERICOS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </optgroup>
          <optgroup label="Letra">
            {ORDENES_LETRA.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </optgroup>
        </select>

        <label style={etiqueta}>Puesto asignado de elección de línea</label>
        <input style={inputStyle} type="number" value={puestoAsignadoLinea}
          onChange={(e) => setPuestoAsignadoLinea(e.target.value)} />

        <button style={{ ...estiloBotonPrimario(guardandoLinea), marginTop: '.75rem' }} disabled={guardandoLinea} onClick={guardarLinea}>
          {guardandoLinea ? 'Guardando…' : 'Guardar línea'}
        </button>
      </div>

      {/* VACACIONES */}
      <div style={{ ...tarjeta, marginBottom: 0 }}>
        <h3 style={{ margin: '0 0 .75rem', fontSize: '14px' }}>🏖️ Vacaciones {añoSeleccionado}</h3>
        <p style={{ fontSize: '11px', color: tema.TEXT2, marginTop: 0, marginBottom: '.75rem' }}>
          Las quincenas elegidas ya quedan registradas al aplicar el ciclo GL de arriba; aquí solo se guarda el grupo/orden.
        </p>

        {estimacionVacaciones && (
          <div style={{ background: tema.BG3, borderRadius: '10px', padding: '.75rem', marginBottom: '.75rem' }}>
            <p style={{ margin: 0, fontSize: '13px' }}>Orden: <strong>{estimacionVacaciones.orden} / 18</strong></p>
            <p style={{ margin: '4px 0 0', fontSize: '13px' }}>
              Puesto aproximado: <strong>entre {estimacionVacaciones.puestoInicio} y {estimacionVacaciones.puestoFin}</strong>
            </p>
          </div>
        )}

        <label style={etiqueta}>Puesto de elección de vacaciones</label>
        <input style={inputStyle} type="number" value={ordenVacacionesElegido}
          onChange={(e) => setOrdenVacacionesElegido(e.target.value)} />

        <button style={{ ...estiloBotonPrimario(guardandoVacaciones), marginTop: '.75rem' }} disabled={guardandoVacaciones} onClick={guardarVacaciones}>
          {guardandoVacaciones ? 'Guardando…' : 'Guardar vacaciones'}
        </button>
      </div>
    </div>
  );
}