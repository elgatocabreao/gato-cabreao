import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from '../../supabase';
import { construirTema, font } from '../constants/theme';
import { CATEGORIAS_HORARIO_FIJO } from '../utils/convenioHorarios';
// Categorías con sistema de elección de línea/vacaciones por grupo-letra-orden. Es el mismo
// conjunto que usan CuadranteLaboral e InformesView (único punto de mantenimiento).
import { CATEGORIAS_CON_ELECCIONES } from '../utils/categoriasElecciones';

// Desde esta fecha de cada año (mes 10 = noviembre, día 20) hasta el 31 de diciembre se
// avisa de que hay que configurar el cuadrante del año siguiente si todavía no está hecho.
const AVISO_MES = 10;
const AVISO_DIA = 20;

// Aplicar un ciclo GL escribe el año completo en `turnos` (≈365 filas). Se da por aplicado
// cuando el cuadrante tiene al menos este número de días guardados ese año: así el checklist
// refleja lo que se ve en el calendario y no depende del registro de la tabla `rotaciones`
// (que antes se podía borrar dejando el cuadrante intacto, y descuadraba el checklist).
const MIN_DIAS_CICLO = 28;

// Nº de días guardados en un cuadrante durante un año.
async function contarDiasGuardados(cuadranteId, año) {
  const { count } = await supabase.from('turnos').select('id', { count: 'exact', head: true })
    .eq('cuadrante_id', cuadranteId)
    .gte('fecha', `${año}-01-01`).lte('fecha', `${año}-12-31`);
  return count ?? 0;
}

/**
 * Checklist de configuración del año activo para el cuadrante activo. Los pasos que
 * aplican dependen de la categoría profesional:
 * - Categorías de horario fijo (oficina, ventas-interrumpido): no piden Ciclo GL.
 * - Solo agente-unico-oficial-primera pide línea/vacaciones por grupo-letra-orden.
 * El resto de categorías con GL (movilidad, guardas, ventas-ininterrumpido, fin de
 * semana/festivo por ahora) solo necesitan categoría + ciclo + vacaciones en calendario.
 *
 * Aviso del próximo cuadrante: del 20 de noviembre al 31 de diciembre, si el año
 * navegado es el año en curso y el año siguiente aún no está configurado, aparece un
 * punto más del checklist ("Recuerda configurar tu próximo cuadrante") que lleva a
 * Ciclo GL con el año siguiente ya seleccionado (onIrA('rotar', { año })).
 * En enero ya lo cubre el panel normal "Configura tu {año}".
 */
export default function PanelInicioAno({ perfil, categoriaId, cuadranteId, year, diasPorFecha, temaOscuro, onIrA }) {
  const tema = construirTema(temaOscuro);
  const userId = perfil?.id;

  const necesitaCicloGL = !CATEGORIAS_HORARIO_FIJO.has(categoriaId);
  const necesitaEleccionLinea = CATEGORIAS_CON_ELECCIONES.has(categoriaId);

  const [cicloAplicado, setCicloAplicado] = useState(null); // null = todavía cargando
  const [lineaAsignada, setLineaAsignada] = useState(null);
  const [colapsadoManual, setColapsadoManual] = useState(false);

  // ----- Aviso del próximo cuadrante -----
  const hoy = new Date();
  const añoReal = hoy.getFullYear();
  const añoProximo = añoReal + 1;
  const enVentanaAviso = hoy.getMonth() === 11 || (hoy.getMonth() === AVISO_MES && hoy.getDate() >= AVISO_DIA);
  const mostrarAviso = enVentanaAviso && year === añoReal;
  const [proximoConfigurado, setProximoConfigurado] = useState(null);

  useEffect(() => {
    if (!userId) return;
    let cancelado = false;

    async function cargar() {
      const [diasCiclo, lineaRes] = await Promise.all([
        necesitaCicloGL && cuadranteId ? contarDiasGuardados(cuadranteId, year) : Promise.resolve(0),
        necesitaEleccionLinea
          ? supabase.from('elecciones_lineas').select('id').eq('user_id', userId).eq('anio', year).maybeSingle()
          : Promise.resolve({ data: null }),
      ]);

      if (cancelado) return;
      setCicloAplicado(diasCiclo >= MIN_DIAS_CICLO);
      setLineaAsignada(!!lineaRes.data);
    }

    cargar();
    return () => { cancelado = true; };
  }, [userId, cuadranteId, year, necesitaCicloGL, necesitaEleccionLinea]);

  // ¿Ya está configurado el año siguiente? Se mira el cuadrante activo: con Ciclo GL, que tenga
  // el año siguiente casi completo (ciclo aplicado); en categorías de horario fijo, que tenga
  // algún día guardado ese año.
  useEffect(() => {
    if (!userId || !mostrarAviso) return;
    let cancelado = false;

    async function comprobarProximo() {
      let configurado = true; // si no hay forma de comprobarlo, no molestar
      if (cuadranteId) {
        const dias = await contarDiasGuardados(cuadranteId, añoProximo);
        configurado = necesitaCicloGL ? dias >= MIN_DIAS_CICLO : dias > 0;
      }
      if (!cancelado) setProximoConfigurado(configurado);
    }

    comprobarProximo();
    return () => { cancelado = true; };
  }, [userId, mostrarAviso, necesitaCicloGL, cuadranteId, añoProximo]);

  const vacacionesAsignadas = useMemo(
    () => Object.values(diasPorFecha).some((d) => d.turnoOficialId === 'V'),
    [diasPorFecha]
  );

  const pasos = [
    // La categoría se cambia en la pestaña "Cuadrantes".
    { id: 'categoria', label: 'Categoría profesional asignada', hecho: !!categoriaId, ir: () => onIrA('cuadrantes') },
    necesitaCicloGL && { id: 'ciclo', label: 'Ciclo GL aplicado este año', hecho: cicloAplicado, ir: () => onIrA('rotar') },
    { id: 'vacaciones', label: 'Vacaciones marcadas en el calendario', hecho: vacacionesAsignadas, ir: () => onIrA('rotar') },
    necesitaEleccionLinea && { id: 'linea', label: 'Línea y orden de elección guardados', hecho: lineaAsignada, ir: () => onIrA('rotar') },
  ].filter(Boolean);

  const cargando = pasos.some((p) => p.hecho === null);
  if (cargando) return null; // evita parpadeo mientras llegan los datos

  const pendientes = pasos.filter((p) => p.hecho === false);
  const todoListo = pendientes.length === 0;

  const avisoProximo = mostrarAviso && proximoConfigurado === false;
  const irAProximo = () => onIrA('rotar', { año: añoProximo });

  if (todoListo || colapsadoManual) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 12px', marginBottom: '10px', fontFamily: font }}>
        <button
          onClick={() => setColapsadoManual(false)}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px', textAlign: 'left',
            background: 'transparent', border: 'none', cursor: 'pointer', padding: '2px 2px',
            fontFamily: font,
          }}
        >
          <span style={{ fontSize: '12px', color: todoListo ? '#4ade80' : tema.TEXT2 }}>
            {todoListo ? `✓ Año ${year} configurado` : `${pendientes.length} paso(s) pendiente(s) del ${year} — ver`}
          </span>
        </button>
        {avisoProximo && (
          <button
            onClick={irAProximo}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
              padding: '4px 10px', borderRadius: '999px', background: 'transparent',
              border: `1px solid ${tema.R}`, color: tema.R,
              font: 'inherit', fontSize: '12px', fontWeight: 700,
            }}
          >
            <span>⬜</span>
            <span>Recuerda configurar tu próximo cuadrante ({añoProximo})</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{
      background: tema.BG2, border: `1px solid ${tema.BORDER}`, borderRadius: '14px',
      padding: '14px', marginBottom: '14px', boxShadow: tema.SHADOW, fontFamily: font,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: tema.TEXT }}>
          Configura tu {year}
        </h3>
        <button
          onClick={() => setColapsadoManual(true)}
          style={{ background: 'transparent', border: 'none', color: tema.TEXT2, fontSize: '12px', cursor: 'pointer' }}
        >
          Ocultar
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {pasos.map((p) => (
          <button
            key={p.id}
            onClick={p.ir}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px', width: '100%', textAlign: 'left',
              padding: '8px 10px', borderRadius: '9px', border: `1px solid ${tema.BORDER}`,
              background: p.hecho ? 'transparent' : tema.BG3, cursor: 'pointer', font: 'inherit',
            }}
          >
            <span style={{ fontSize: '14px' }}>{p.hecho ? '✅' : '⬜'}</span>
            <span style={{ fontSize: '13px', color: p.hecho ? tema.TEXT2 : tema.TEXT, textDecoration: p.hecho ? 'line-through' : 'none' }}>
              {p.label}
            </span>
          </button>
        ))}
        {avisoProximo && (
          <button
            onClick={irAProximo}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px', width: '100%', textAlign: 'left',
              padding: '8px 10px', borderRadius: '9px', border: `1px solid ${tema.R}`,
              background: tema.BG3, cursor: 'pointer', font: 'inherit',
            }}
          >
            <span style={{ fontSize: '14px' }}>⬜</span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: tema.R }}>
              Recuerda configurar tu próximo cuadrante ({añoProximo})
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
