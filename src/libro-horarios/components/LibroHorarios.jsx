// src/libro-horarios/components/LibroHorarios.jsx
//
// Vista interactiva del Libro de Horarios de Referencia.
// - Estilos 100 % inline (objetos JS), sin Tailwind ni CSS Modules.
// - Recibe `temaOscuro` y define su paleta al principio del componente.
// - Pantallas dentro del componente (sin router): lista de líneas → línea (Horarios | Recorrido) o servicio especial.
// - Estado propio: línea, tipo de día, periodo escolar, servicio (variante), orden y turno.
// - Cada línea se descarga bajo demanda (un chunk por línea).
// - Timeline vertical mobile-first; descansos, hora límite de relevo y «Fin de línea» destacados.
// - Buscador por código SC, botón «Mi turno actual» y «Media regulación».
// - Periodo lectivo / no lectivo (líneas 4, 5, 9 y 11) y parada «Glorieta del Hospital» (líneas 5 y 11).

import { useState, useEffect, useMemo, useRef } from 'react';
import {
  LINEAS_META,
  cargarLinea,
  INDICE_SC,
  LIMITE_RELEVO,
  PARADAS_RELEVO,
  RELEVOS_DOMINGO,
  RECORRIDOS,
  SERVICIOS_ESPECIALES,
} from '../constants/horariosData';
import { LINEAS_INFO, INFO_POR_DEFECTO } from '../constants/lineasInfo';
import { LINEAS_EXTRA, cargarLineaExtra } from '../constants/ecoRaya';
import AvisarError from './AvisarError';

const R = '#E30613'; // rojo CGT (igual en tema claro y oscuro)
const AMARILLO = '#FFD43B';
const CLAVE_GUARDADO = 'libroHorarios.seleccion';
const CLAVE_PERIODO = 'libroHorarios.periodo';
const TEXTO_FIN_LINEA = 'Fin de línea'; // marca «C» del libro: la línea acaba aquí, no hay más servicio
const FUENTE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const ALTO_PESTANA = 48; // alto único de todas las pestañas/botones de selección (móvil y PC)

/* ───────────── periodo escolar (lectivo / junio / no lectivo) ─────────────
 * Solo afecta a lunes-viernes. En el libro hay celdas marcadas con color:
 *   rosa → hora de periodo lectivo (rige también en junio, que sigue siendo lectivo)
 *   azul → hora que solo rige en el mes de junio
 * Cada entrada: clave `línea|orden|hora del libro`, con
 *   rige:  periodos en los que vale la hora del libro
 *   alt:   hora que rige en el resto de periodos (si no hay, la fila se atenúa)
 *   ocultar: fuera de `rige` ese paso (parada de la glorieta del Hospital) no existe
 *   sinRegulacion: fuera de `rige` el paso se hace igual, pero no se regula ahí
 * Los servicios con menos coches NO dependen del periodo: son ajustes por falta de personal.
 */
const LINEAS_CON_PERIODO = [4, 5, 9, 11, 12];
const LECTIVO_Y_JUNIO = ['lectivo', 'junio'];
const NOTAS_PERIODO = {
  '4|4|08:28': { rige: LECTIVO_Y_JUNIO, alt: '08:25' },
  '5|1|08:03': { rige: LECTIVO_Y_JUNIO, alt: '08:00' },
  '5|2|08:18': { rige: LECTIVO_Y_JUNIO, alt: '08:15' },
  '5|1|12:45': { rige: ['junio'], alt: '12:48' },
  '5|1|13:03': { rige: ['junio'], sinRegulacion: true }, // glorieta del Hospital: fuera de junio no se regula aquí
  '5|1|14:03': { rige: LECTIVO_Y_JUNIO, ocultar: true }, // glorieta del Hospital: sin lectivo no hay parada
  '9|1|08:14': { rige: LECTIVO_Y_JUNIO, alt: '08:12' },
  '9|4|07:51': { rige: LECTIVO_Y_JUNIO, alt: '07:48' },
  '11|2|13:52': { rige: LECTIVO_Y_JUNIO, alt: '13:50' },
  '11|2|14:08': { rige: LECTIVO_Y_JUNIO, ocultar: true }, // glorieta del Hospital: sin lectivo se elimina
  '12|1|14:23': { rige: LECTIVO_Y_JUNIO, alt: '14:20' },
};
const tipoDeNota = (e) => (e.rige.includes('lectivo') ? 'lectivo' : 'junio');

// Sustituye/oculta las horas marcadas según el periodo elegido y anota cada paso afectado en `p.nota`
function aplicarPeriodo(bloques, linea, orden, periodo) {
  return bloques.map((b) => {
    if (b.tipo !== 'viaje') return b;
    return {
      ...b,
      pasos: b.pasos
        .map((p) => {
          if (!p.hora) return p;
          const e = NOTAS_PERIODO[`${linea}|${orden}|${p.hora}`];
          if (!e) return p;
          const tipo = tipoDeNota(e);
          if (e.rige.includes(periodo)) return { ...p, nota: { tipo, aplica: true } };
          if (e.ocultar) return null;
          if (e.alt) return { ...p, hora: e.alt, horaLibro: p.hora, nota: { tipo: tipo === 'junio' ? 'fueraJunio' : 'noLectivo', cambia: true, aplica: true } };
          if (e.sinRegulacion) return { ...p, nota: { tipo, aplica: true, sinReg: true } };
          return { ...p, nota: { tipo, aplica: false } };
        })
        .filter(Boolean),
    };
  });
}

// Solo Los Santos (96): la última hora antes de un descanso es la de LLEGADA; se muestra la de SALIDA (fin del descanso)
// para que no se confunda con la salida, y la de llegada queda como texto pequeño.
function marcarSalidaTrasDescanso(bloques) {
  return bloques.map((b, i) => {
    const sig = bloques[i + 1];
    if (b.tipo !== 'viaje' || !sig || sig.tipo !== 'descanso') return b;
    const k = b.pasos.length - 1;
    if (b.pasos[k].parada !== sig.parada) return b;
    return { ...b, pasos: b.pasos.map((p, j) => (j === k ? { ...p, salida: sig.hasta } : p)) };
  });
}
// Líneas cuyo «Fin de línea (C)» se muestra siempre en una parada concreta (la 99 acaba en Plaza San Julián)
const FIN_DE_LINEA_EN = { 99: 'Plaza San Julián' };
const LINEAS_HOSPITAL = [5, 11]; // líneas con parada en la Glorieta del Hospital solo a determinadas horas

/* ───────────────────────── utilidades puras ───────────────────────── */

const aMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// Si un dato tuviera una posible errata, `horaProbable` es la hora que encaja por secuencia
const horaDe = (paso) => paso.horaProbable || paso.hora;

const duracion = (min) => {
  const m = Math.max(0, Math.round(min));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
};

const ahoraEnMin = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

const tipoDiaDeHoy = (esFestivo) => {
  if (esFestivo) return 'Dom/Fest';
  const dia = new Date().getDay(); // 0 domingo … 6 sábado
  if (dia === 0) return 'Dom/Fest';
  if (dia === 6) return 'Sábados';
  return 'L-V';
};

const metaDe = (id) => LINEAS_META.find((l) => l.id === id) ?? LINEAS_EXTRA.find((l) => l.id === id);

// En la Feria Agropecuaria (99) el servicio es de lunes a domingo
const textoDia = (linea, clave) => (linea === 99 && clave === 'L-V' ? 'L-D' : clave);

// Aspecto de una línea (colores y nombres); los nombres que falten salen del título del libro
function infoDe(clave) {
  const m = metaDe(clave);
  const [origen, destino] = (m?.nombre ?? '').split(' - ');
  return { ...INFO_POR_DEFECTO, origen, destino, ...(LINEAS_INFO[clave] ?? {}) };
}

// Entradas de la lista de líneas: los búhos del libro (línea «N») son la 91 (orden 1) y la 92 (orden 2) en la app
const ENTRADAS = LINEAS_META.flatMap((l) =>
  l.id === 'N' ? [{ clave: 91, linea: 'N', orden: 1 }, { clave: 92, linea: 'N', orden: 2 }] : [{ clave: l.id, linea: l.id }]
).filter((e) => typeof e.clave === 'number' ? (e.clave <= 15 || e.clave === 91 || e.clave === 92) : true).sort((a, b) => a.clave - b.clave); // 1-15, 91, 92

// Servicios especiales que se muestran como una línea más (con horarios por orden): 96, 97, 99 y 699
const ESPECIALES_COMO_LINEA = [96, 97, 99, 699];

// Servicios especiales. Los que no tienen número de línea (id null) se identifican por `clave` y salen al final.
const ESPECIALES_LISTA = [
  ...ESPECIALES_COMO_LINEA.map((id) => ({ id })),
  ...SERVICIOS_ESPECIALES.filter((e) => !ESPECIALES_COMO_LINEA.includes(e.id))
].sort((a, b) => (a.id ?? 99999) - (b.id ?? 99999));

// Texto de la clave de día del Plan Director
const CLAVE_PLAN = { 'L-V': 'laborables', Sábados: 'sabados', 'Dom/Fest': 'festivos' };

// Clave de día que corresponde a hoy en una línea (los búhos usan otros grupos de días)
function claveDiaDeHoy(meta, esFestivo) {
  const dias = meta.dias;
  const conSemana = dias.filter((d) => d.semana);
  if (conSemana.length) {
    const festivo = esFestivo ? conSemana.find((d) => d.festivo) : null;
    const porSemana = conSemana.find((d) => d.semana.includes(new Date().getDay()));
    return (festivo ?? porSemana ?? dias[0]).clave;
  }
  const buscado = tipoDiaDeHoy(esFestivo);
  return (dias.find((d) => d.clave === buscado) ?? dias[0]).clave;
}

const leerGuardado = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || {};
  } catch {
    return {};
  }
};

// Periodo escolar por defecto (aproximado): junio hasta el 22 → 'junio'; 23 jun–14 sep → 'noLectivo'; resto → 'lectivo'
const periodoPorDefecto = () => {
  const d = new Date();
  const m = d.getMonth() + 1;
  const dia = d.getDate();
  if (m === 6 && dia <= 22) return 'junio';
  if (m === 7 || m === 8 || (m === 6 && dia > 22) || (m === 9 && dia < 15)) return 'noLectivo';
  return 'lectivo';
};

const leerPeriodo = () => {
  try {
    const v = localStorage.getItem(CLAVE_PERIODO);
    if (v === 'lectivo' || v === 'junio' || v === 'noLectivo') return v;
  } catch {
    /* almacenamiento no disponible */
  }
  return periodoPorDefecto();
};

const limpiarParentesis = (s) => s.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');

/* ───────── parada «Glorieta del Hospital» (líneas 5 y 11) y regulaciones de mitad de línea ───────── */

// ¿Es la parada del hospital? (solo en las líneas 5 y 11; se detecta por clave o nombre)
const esParadaHospital = (linea, clave, nombre) => LINEAS_HOSPITAL.includes(linea) && /hosp|glorieta/i.test(`${clave} ${nombre ?? ''}`);
const hospDe = (datos, linea) => (clave) => esParadaHospital(linea, clave, datos?.paradas?.[clave]?.nombre);

// Paradas del hospital (Pº de la Transición Española) habilitadas solo de 8:00 a 8:30 y de 14:30 a 15:00 (líneas 5 y 11).
// No son las de «centro de línea» (Pº San Vicente 106), que son los puntos de regulación de la columna Hosp.
const VENTANAS_HOSPITAL = [[480, 510], [870, 900]];
const enVentanaHospital = (hora) => {
  const m = aMin(hora);
  return VENTANAS_HOSPITAL.some(([a, b]) => m >= a && m <= b);
};

/**
 * Paradas que son terminales de la línea: la cabecera más las dos que más veces aparecen
 * como primera o última hora de un viaje. Cualquier otra parada con hora es una regulación de mitad de línea.
 */
function calcularTerminales(ordenes, cabecera, esHosp) {
  const cuenta = {};
  ordenes.forEach((o) =>
    o.bloques.forEach((b) => {
      if (b.tipo !== 'viaje') return;
      const t = b.pasos.filter((p) => p.hora);
      if (t.length < 2) return;
      [t[0], t[t.length - 1]].forEach((p) => {
        if (!esHosp(p.parada)) cuenta[p.parada] = (cuenta[p.parada] || 0) + 1;
      });
    })
  );
  const top = Object.entries(cuenta)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([k]) => k);
  const terminales = new Set(top);
  if (cabecera) terminales.add(cabecera);
  return terminales;
}

/**
 * Minutos de inicio/fin de cada bloque. Si las horas «dan la vuelta» (búhos: 23:00 → 00:00)
 * se suman 24 h a las posteriores para que la comparación siga siendo coherente.
 */
function calcularLimites(bloques) {
  let previo = -1;
  let desfase = 0;
  let cruza = false;
  const normalizar = (m) => {
    let v = m + desfase;
    if (previo >= 0 && v < previo - 120) {
      desfase += 1440;
      v = m + desfase;
      cruza = true;
    }
    previo = Math.max(previo, v);
    return v;
  };
  const limites = bloques.map((b) => {
    if (b.tipo === 'viaje') {
      const pasos = b.pasos
        .map((p, k) => ({ p, k }))
        .filter(({ p }) => p.hora)
        .map(({ p, k }) => ({ k, m: normalizar(aMin(horaDe(p))) }));
      if (!pasos.length) return { ini: null, fin: null, pasos: [] };
      const ms = pasos.map((x) => x.m);
      return { ini: Math.min(...ms), fin: Math.max(...ms), pasos };
    }
    if (b.tipo === 'descanso') {
      const ini = normalizar(aMin(b.desde));
      let fin = aMin(b.hasta) + desfase;
      if (fin < ini) fin += 1440;
      return { ini, fin, pasos: [] };
    }
    return { ini: null, fin: null, pasos: [] }; // nota, trayecto, marca: sin hora propia
  });
  return { limites, cruza };
}

/** Zona de cada bloque respecto a la hora límite de relevo: 'manana' (sale antes) | 'tarde' (desde el límite). */
function calcularZonas(bloques, limites, limiteRelevo) {
  if (!limiteRelevo) return null;
  const corte = aMin(limiteRelevo);
  const zonas = bloques.map((_, i) => (limites[i].ini !== null ? (limites[i].ini < corte ? 'manana' : 'tarde') : null));
  // marcas y trayectos heredan la zona anterior; las notas, la del siguiente bloque con hora
  let anterior = 'manana';
  for (let i = 0; i < zonas.length; i += 1) {
    if (zonas[i]) anterior = zonas[i];
    else if (bloques[i].tipo !== 'nota') zonas[i] = anterior;
  }
  for (let i = zonas.length - 1; i >= 0; i -= 1) {
    if (!zonas[i]) zonas[i] = zonas.slice(i + 1).find(Boolean) ?? anterior;
  }
  return zonas;
}

/**
 * Compara la hora actual con los bloques de una orden.
 * Estados: 'antes' | 'ruta' | 'descanso' | 'entre' | 'fin' | 'sin-datos'
 */
function analizarOrden(bloques, { limites, cruza }, ahoraBruta) {
  const ahora = cruza && ahoraBruta < 360 ? ahoraBruta + 1440 : ahoraBruta;
  const temporales = bloques.map((_, i) => i).filter((i) => limites[i].ini !== null);
  if (!temporales.length) return { estado: 'sin-datos', ahora, limites };

  const ordenados = (i) => [...limites[i].pasos].sort((a, b) => a.m - b.m);

  const destino = (i) => {
    const b = bloques[i];
    if (b.tipo === 'descanso') {
      return { clave: `d-${i}`, tipo: 'descanso', n: b.n, hora: b.desde, hasta: b.hasta, min: limites[i].ini };
    }
    const { k, m } = ordenados(i)[0];
    const p = b.pasos[k];
    const esSalida = b.pasos.filter((x) => x.hora).length > 1; // fila con varias paradas = salida de cabecera
    return { clave: `p-${i}-${k}`, tipo: 'paso', hora: horaDe(p), parada: p.parada, min: m, esSalida };
  };

  if (ahora < limites[temporales[0]].ini) {
    return { estado: 'antes', proximo: destino(temporales[0]), ahora, limites };
  }

  for (const i of temporales) {
    const { ini, fin } = limites[i];
    if (ahora < ini || ahora > fin) continue;

    if (bloques[i].tipo === 'descanso') {
      const sig = temporales.find((j) => j > i);
      return {
        estado: 'descanso',
        actual: { clave: `d-${i}`, n: bloques[i].n, hasta: bloques[i].hasta, min: fin },
        proximo: sig !== undefined ? destino(sig) : null,
        ahora,
        limites,
      };
    }

    const siguiente = ordenados(i).find((x) => x.m >= ahora);
    const p = bloques[i].pasos[siguiente.k];
    return {
      estado: 'ruta',
      proximo: { clave: `p-${i}-${siguiente.k}`, tipo: 'paso', hora: horaDe(p), parada: p.parada, min: siguiente.m },
      ahora,
      limites,
    };
  }

  const sig = temporales.find((i) => limites[i].ini > ahora);
  if (sig !== undefined) return { estado: 'entre', proximo: destino(sig), ahora, limites };
  return { estado: 'fin', ahora, limites };
}

function textoEstado(analisis, nombreDe) {
  const { estado, proximo, actual, ahora } = analisis;
  const faltan = proximo ? proximo.min - ahora : 0;
  const enTiempo = faltan <= 0 ? 'Ahora' : `En ${duracion(faltan)}`;

  switch (estado) {
    case 'antes':
      return proximo.tipo === 'descanso'
        ? { titulo: `Tu orden empieza con el ${proximo.n}º descanso`, detalle: `${proximo.hora} · faltan ${duracion(faltan)}` }
        : { titulo: `Empiezas a las ${proximo.hora}`, detalle: `${nombreDe(proximo.parada)} · faltan ${duracion(faltan)}` };
    case 'ruta':
      return { titulo: `Próxima parada: ${nombreDe(proximo.parada)} ${proximo.hora}`, detalle: enTiempo };
    case 'descanso':
      return {
        titulo: `Estás en el ${actual.n}º descanso`,
        detalle: `Hasta las ${actual.hasta} · quedan ${duracion(actual.min - ahora)}`,
      };
    case 'entre':
      return proximo.tipo === 'descanso'
        ? { titulo: `Próximo: ${proximo.n}º descanso a las ${proximo.hora}`, detalle: enTiempo }
        : {
            titulo: `${proximo.esSalida ? 'Próxima salida' : 'Próximo paso'}: ${nombreDe(proximo.parada)} ${proximo.hora}`,
            detalle: enTiempo,
          };
    case 'fin':
      return { titulo: 'Servicio terminado', detalle: 'No quedan más salidas en esta orden' };
    default:
      return { titulo: 'Sin horarios para esta orden', detalle: '' };
  }
}

/* ───────────────────────── media regulación ───────────────────────── */

const TOPE_MEDIA_REGULACION = 30; // minutos: tope del desfase por si el intervalo entre buses es muy grande

const aHora = (min) => {
  const v = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
};

/**
 * Calcula la media regulación de la línea a partir del intervalo más frecuente entre salidas de cabecera.
 * Devuelve los minutos exactos de desplazamiento uniforme (ej: 10 min para líneas cada 20', 8 min para líneas cada 15', 5 min para líneas cada 10').
 */
function calcularMediaRegulacion(ordenes, cabecera) {
  const salidas = [];
  ordenes.forEach((o) =>
    o.bloques.forEach((b) => {
      if (b.tipo !== 'viaje') return;
      const pasoCabecera = b.pasos.find((p) => p.parada === cabecera && p.hora);
      if (pasoCabecera) salidas.push(aMin(pasoCabecera.hora));
    })
  );
  salidas.sort((a, b) => a - b);
  const diffs = {};
  for (let i = 1; i < salidas.length; i++) {
    const d = salidas[i] - salidas[i - 1];
    if (d >= 5 && d <= 60) diffs[d] = (diffs[d] || 0) + 1;
  }
  const entradas = Object.entries(diffs).sort((a, b) => b[1] - a[1]);
  const intervaloNominal = entradas.length ? Number(entradas[0][0]) : 20;
  return Math.min(TOPE_MEDIA_REGULACION, Math.max(5, Math.round(intervaloNominal / 2)));
}

/**
 * Aplica el desplazamiento de media regulación de forma coherente a TODO el turno:
 * Desplaza las horas de viaje Y las horas de inicio/fin de los descansos.
 */
function aplicarDesfases(bloques, minutosDesfase) {
  if (!minutosDesfase) return bloques;
  return bloques.map((b) => {
    if (b.tipo === 'viaje') {
      return {
        ...b,
        desfase: minutosDesfase,
        pasos: b.pasos.map((p) => (p.hora ? { ...p, horaOriginal: p.hora, hora: aHora(aMin(p.hora) + minutosDesfase) } : p)),
      };
    }
    if (b.tipo === 'descanso') {
      const nuevaDesde = aHora(aMin(b.desde) + minutosDesfase);
      const nuevaHasta = aHora(aMin(b.hasta) + minutosDesfase);
      return {
        ...b,
        desfase: minutosDesfase,
        desdeOriginal: b.desde,
        hastaOriginal: b.hasta,
        desde: nuevaDesde,
        hasta: nuevaHasta,
        detalle: b.detalle
          ? b.detalle.replace(b.desde, nuevaDesde).replace(b.hasta, nuevaHasta)
          : `${nuevaDesde} a ${nuevaHasta}`,
      };
    }
    return b;
  });
}

/* ───────────────────── subcomponentes (reciben la paleta `c`) ───────────────────── */

function Chip({ c, activo, apagado, onClick, children, etiqueta }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      aria-label={etiqueta}
      style={{
        flex: '0 0 auto',
        minWidth: ALTO_PESTANA + 8,
        height: ALTO_PESTANA,
        padding: '0 14px',
        borderRadius: ALTO_PESTANA / 2,
        border: `1.5px ${apagado && !activo ? 'dashed' : 'solid'} ${activo ? R : c.BORDER}`,
        background: activo ? R : c.CARD,
        color: activo ? '#fff' : apagado ? c.MUTED : c.TEXT,
        fontSize: 16,
        fontWeight: 700,
        fontFamily: FUENTE,
        fontVariantNumeric: 'tabular-nums',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}

// Pestañas de selección: rejilla de columnas iguales y alto único, igual en móvil y en PC.
// `sub` es un texto secundario (más pequeño) bajo el título.
function Segmentos({ c, opciones, valor, onElegir, etiqueta }) {
  const n = opciones.length;
  return (
    <div
      role="group"
      aria-label={etiqueta}
      style={{
        display: 'grid',
        gridTemplateColumns: n <= 4 ? `repeat(${n}, minmax(0, 1fr))` : 'repeat(auto-fill, minmax(88px, 1fr))',
        gap: 8,
      }}
    >
      {opciones.map((o) => {
        const activo = o.valor === valor;
        return (
          <button
            key={o.valor}
            type="button"
            aria-pressed={activo}
            disabled={o.desactivado}
            title={o.texto}
            onClick={() => onElegir(o.valor)}
            style={{
              minWidth: 0,
              height: ALTO_PESTANA,
              padding: '0 6px',
              boxSizing: 'border-box',
              borderRadius: 10,
              border: `1.5px solid ${activo ? R : c.BORDER}`,
              background: activo ? R : c.CARD,
              color: activo ? '#fff' : c.TEXT,
              fontFamily: FUENTE,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              lineHeight: 1.15,
              overflow: 'hidden',
              cursor: o.desactivado ? 'not-allowed' : 'pointer',
              opacity: o.desactivado ? 0.45 : 1,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, maxWidth: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {o.texto}
            </span>
            {o.sub && (
              <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.85, maxWidth: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {o.sub}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Pastilla({ fondo, color, borde, children }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 700,
        padding: '2px 8px',
        borderRadius: 10,
        background: fondo || 'transparent',
        color,
        border: borde ? `1px solid ${borde}` : 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

function Nota({ c, children }) {
  return <div style={{ flexBasis: '100%', fontSize: 13, lineHeight: 1.35, color: c.AVISO }}>⚠ {children}</div>;
}

function Fila({ nodo, pasado, children }) {
  return (
    <div style={{ display: 'flex', gap: 12, opacity: pasado ? 0.45 : 1 }}>
      <div
        style={{
          width: 22,
          flex: '0 0 22px',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 15,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {nodo}
      </div>
      <div style={{ flex: 1, minWidth: 0, paddingBottom: 12 }}>{children}</div>
    </div>
  );
}

function registrar(refsMapa, clave) {
  return (el) => {
    if (el) refsMapa.current[clave] = el;
    else delete refsMapa.current[clave];
  };
}

function TarjetaViaje({ c, bloque, indice, proximaClave, refsMapa, nombreDe, cruzaLimite, terminales, habilitaHosp, ocultarPeriodo = false, claveInicio = null }) {
  const primeraConHora = bloque.pasos.findIndex((x) => x.hora);
  // paso en el que se avisa de las paradas habilitadas del hospital: el primero cuya hora cae en 8:00-8:30 o 14:30-15:00
  const idxHosp = habilitaHosp ? bloque.pasos.findIndex((x) => x.hora && enVentanaHospital(x.hora)) : -1;
  // posiciones de los pasos que sí tienen hora (los «Trayecto» sin hora no cuentan como interiores)
  const conHora = bloque.pasos.map((p, k) => (p.hora ? k : -1)).filter((k) => k >= 0);
  const azulTexto = c.isDark ? '#93c5fd' : '#1d4ed8';
  const azulFondo = c.isDark ? 'rgba(59,130,246,0.08)' : 'rgba(59,130,246,0.05)';
  const azulBarra = c.isDark ? '#60a5fa' : '#2563eb';
  const tealTexto = c.isDark ? '#5eead4' : '#0f766e';
  return (
    <div style={{ background: c.CARD, border: `1px solid ${c.BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
      {bloque.pasos.map((p, k) => {
        const clave = `p-${indice}-${k}`;
        const esProxima = clave === proximaClave;
        const base = {
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '4px 12px',
          borderTop: k ? `1px solid ${c.BORDER}` : 'none',
        };
        if (!p.hora) {
          // paso sin hora: solo trae la duración del trayecto
          return (
            <div key={clave} style={{ ...base, padding: '6px 12px', color: R, fontSize: 14, fontWeight: 700 }}>
              Trayecto: {p.nota}
            </div>
          );
        }
        const nota = ocultarPeriodo ? null : p.nota ?? null; // { tipo, aplica, cambia } si la hora depende del periodo escolar (no se muestra en la 99)
        const aplica = !nota || nota.aplica; // fuera de su periodo la fila se atenúa
        const hospital = k === idxHosp && aplica;
        const posHora = conHora.indexOf(k);
        const interior = posHora > 0 && posHora < conHora.length - 1;
        // regulación de mitad de línea: paso interior de la fila, o parada que no es terminal (aunque vaya sola en la fila)
        const noTerminal = !!terminales && terminales.size > 0 && !terminales.has(p.parada);
        const esRegulacion = aplica && !(nota && nota.sinReg) && (interior || noTerminal);
        return (
          <div
            key={clave}
            ref={registrar(refsMapa, clave)}
            style={{
              ...base,
              opacity: aplica ? 1 : 0.5,
              background: esProxima ? c.R_SUAVE : esRegulacion ? azulFondo : 'transparent',
              boxShadow: esProxima ? `inset 4px 0 0 ${R}` : esRegulacion ? `inset 3px 0 0 ${azulBarra}` : 'none',
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 800,
                minWidth: 68,
                color: esRegulacion ? azulTexto : c.TEXT,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {p.salida ?? p.hora}
            </span>
            <span style={{ fontSize: 16, color: c.TEXT, flex: 1, minWidth: 90 }}>
              {nombreDe(p.parada)}
              {p.salida && <span style={{ display: 'block', fontSize: 12, color: c.MUTED }}>sale al acabar el descanso · llega a las {p.hora}</span>}
              {p.horaOriginal && <span style={{ display: 'block', fontSize: 12, color: c.MUTED }}>antes {p.horaOriginal}</span>}
              {p.horaLibro && <span style={{ display: 'block', fontSize: 12, color: c.MUTED }}>en el libro {p.horaLibro}</span>}
            </span>
            {bloque.desfase && k === primeraConHora && (
              <Pastilla fondo={AMARILLO} color="#2b2100">
                +{bloque.desfase} min
              </Pastilla>
            )}
            {p.inicio && clave === claveInicio && (
              <Pastilla color={c.VERDE} borde={c.VERDE}>
                Inicio
              </Pastilla>
            )}
            {esRegulacion && !p.inicio && (
              <Pastilla
                color={azulTexto}
                fondo={c.isDark ? 'rgba(59,130,246,0.18)' : 'rgba(59,130,246,0.1)'}
                borde={c.isDark ? 'rgba(59,130,246,0.35)' : 'rgba(59,130,246,0.25)'}
              >
                Regulación
              </Pastilla>
            )}
            {hospital && (
              <Pastilla
                color={tealTexto}
                fondo={c.isDark ? 'rgba(45,212,191,0.16)' : 'rgba(13,148,136,0.1)'}
                borde={c.isDark ? 'rgba(45,212,191,0.35)' : 'rgba(13,148,136,0.3)'}
              >
                Parada Hosp habilitada
              </Pastilla>
            )}
            {nota && (
              <Pastilla
                color={nota.tipo === 'junio' || nota.tipo === 'fueraJunio' ? (c.isDark ? '#c4b5fd' : '#6d28d9') : (c.isDark ? '#f9a8d4' : '#be185d')}
                fondo={nota.tipo === 'junio' || nota.tipo === 'fueraJunio' ? (c.isDark ? 'rgba(167,139,250,0.18)' : 'rgba(124,58,237,0.1)') : (c.isDark ? 'rgba(244,114,182,0.18)' : 'rgba(236,72,153,0.12)')}
              >
                {nota.sinReg ? 'Sin regulación' : nota.cambia ? (nota.tipo === 'fueraJunio' ? 'Fuera de junio' : 'Sin lectivo') : nota.tipo === 'junio' ? 'Solo junio' : 'Lectivo y junio'}
              </Pastilla>
            )}
            {esProxima && (
              <Pastilla fondo={R} color="#fff">
                Próxima
              </Pastilla>
            )}
            {p.revisar && (
              <Nota c={c}>
                {p.revisar}
                {p.horaProbable ? ` (¿${p.horaProbable}?)` : ''}
              </Nota>
            )}
            {cruzaLimite && k === primeraConHora && <Nota c={c}>Este viaje cruza la hora límite de relevo ({cruzaLimite}).</Nota>}
          </div>
        );
      })}
    </div>
  );
}

function BloqueDescanso({ bloque, clave, etiquetaResalte, refsMapa, nombreDe }) {
  // diferencia circular: un descanso desplazado más allá de medianoche no da minutos negativos
  const minutos = (aMin(bloque.hasta) - aMin(bloque.desde) + 1440) % 1440;
  return (
    <div
      ref={registrar(refsMapa, clave)}
      style={{
        background: AMARILLO,
        color: '#2b2100',
        borderRadius: 12,
        padding: '12px 14px',
        boxShadow: etiquetaResalte ? `0 0 0 3px ${R}` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ background: R, color: '#fff', fontWeight: 800, fontSize: 14, padding: '3px 10px', borderRadius: 8 }}>
          {bloque.n}º descanso
        </span>
        {bloque.conRelevo && (
          <span style={{ fontSize: 12, fontWeight: 800, color: '#2b2100', border: '1.5px solid #2b2100', borderRadius: 10, padding: '1px 8px' }}>
            Con relevo
          </span>
        )}
        {etiquetaResalte && (
          <span style={{ fontSize: 12, fontWeight: 800, color: R, background: '#fff', borderRadius: 10, padding: '2px 8px' }}>
            {etiquetaResalte}
          </span>
        )}
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>
        {bloque.desde} – {bloque.hasta}
      </div>
      <div style={{ fontSize: 14, marginTop: 2 }}>
        {minutos > 0 ? duracion(minutos) : ''}
        {minutos > 0 && bloque.parada ? ' · ' : ''}
        {bloque.parada ? nombreDe(bloque.parada) : ''}
      </div>
      {bloque.detalle && <div style={{ fontSize: 15, marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{bloque.detalle}</div>}
      {bloque.revisar && <div style={{ fontSize: 13, marginTop: 6, fontWeight: 600 }}>⚠ {bloque.revisar}</div>}
    </div>
  );
}

function BloqueFinLinea({ c, bloque, nombreDe, textoParada }) {
  return (
    <div
      style={{
        background: c.CARD,
        border: `1.5px dashed ${c.MUTED}`,
        borderRadius: 12,
        padding: '10px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <span
        style={{
          width: 38,
          height: 38,
          borderRadius: 8,
          background: '#d5d5d5',
          color: '#ee220c',
          fontWeight: 900,
          fontSize: 22,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {bloque.marca}
      </span>
      <span style={{ fontSize: 16, color: c.TEXT }}>
        {TEXTO_FIN_LINEA} · {textoParada ?? nombreDe(bloque.parada)}
      </span>
    </div>
  );
}

function BloqueNota({ c, bloque, nombreDe }) {
  return (
    <div
      style={{
        border: `1.5px dashed ${c.AVISO}`,
        borderRadius: 12,
        padding: '8px 12px',
        color: c.AVISO,
        fontSize: 15,
        fontWeight: 700,
      }}
    >
      {bloque.texto}
      {bloque.parada ? ` ${nombreDe(bloque.parada)}` : ''}
    </div>
  );
}

function BloqueTrayecto({ bloque }) {
  return (
    <div style={{ fontSize: 14, color: R, fontWeight: 700, padding: '6px 4px' }}>
      Trayecto: {bloque.min} min
    </div>
  );
}

function LimiteRelevo({ c, limite, paradasRelevo }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div
      style={{
        border: `2px dashed ${AMARILLO}`,
        background: c.AMBAR_SUAVE,
        borderRadius: 12,
        padding: '10px 12px',
        color: c.TEXT,
      }}
    >
      <div style={{ fontSize: 16, fontWeight: 800 }}>Hora límite para relevar: {limite}</div>
      <div style={{ fontSize: 14, color: c.MUTED, marginTop: 2, lineHeight: 1.35 }}>
        A partir de las {limite} empieza el turno de tarde.
      </div>
      {paradasRelevo && (
        <>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            style={{
              marginTop: 8,
              minHeight: 40,
              padding: '0 12px',
              borderRadius: 10,
              border: `1.5px solid ${c.BORDER}`,
              background: c.CARD,
              color: c.TEXT,
              fontSize: 14,
              fontWeight: 700,
              fontFamily: FUENTE,
              cursor: 'pointer',
            }}
          >
            {abierto ? 'Ocultar paradas de relevo' : 'Dónde se puede relevar'}
          </button>
          {abierto &&
            paradasRelevo.map((s) => (
              <div key={s.sentido} style={{ marginTop: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Sentido {s.sentido}</div>
                <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 14, lineHeight: 1.45 }}>
                  {s.paradas.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
        </>
      )}
    </div>
  );
}

/** Barra de línea como en la app de Salamanca de Transportes: color, número en círculo y extremos. */
function BarraLinea({ id, info, onClick }) {
  const contenido = (
    <>
      <span
        style={{
          flex: '0 0 56px',
          height: 56,
          borderRadius: '50%',
          border: `3px solid ${info.texto}`,
          display: 'grid',
          placeItems: 'center',
          fontSize: String(id).length > 1 ? 24 : 30,
          fontWeight: 500,
          lineHeight: 1,
        }}
      >
        {id}
      </span>
      <span style={{ fontSize: 19, lineHeight: 1.25, textTransform: 'uppercase', letterSpacing: 0.2 }}>
        {info.origen}
        <br />
        {info.destino}
        {info.nota ? ` (${info.nota})` : ''}
      </span>
    </>
  );
  const estilo = {
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: 18,
    minHeight: 80,
    padding: '12px 18px 12px 14px',
    background: info.color,
    color: info.texto,
    border: 'none',
    borderRadius: 4,
    textAlign: 'left',
    fontFamily: FUENTE,
  };
  return onClick ? (
    <button type="button" role="listitem" onClick={onClick} aria-label={`Línea ${id}: ${info.origen} - ${info.destino}`} style={{ ...estilo, cursor: 'pointer' }}>
      {contenido}
    </button>
  ) : (
    <div style={{ ...estilo, marginTop: 4 }}>{contenido}</div>
  );
}

/** Selector de periodo escolar. «Junio» solo se ofrece en la línea 5 (conJunio). */
function SelectorPeriodo({ c, periodo, onElegir, conJunio = false }) {
  const valor = !conJunio && periodo === 'junio' ? 'lectivo' : periodo;
  const opciones = [
    { valor: 'lectivo', texto: 'Lectivo', sub: 'con colegios' },
    ...(conJunio ? [{ valor: 'junio', texto: 'Junio' }] : []),
    { valor: 'noLectivo', texto: 'No lectivo', sub: 'vacaciones' },
  ];
  return <Segmentos c={c} etiqueta="Elegir periodo escolar" valor={valor} onElegir={onElegir} opciones={opciones} />;
}

/** Aviso de las paradas del hospital habilitadas solo a ciertas horas (líneas 5 y 11). */
function HospitalHabilitado({ c, linea }) {
  const teal = c.isDark ? '#5eead4' : '#0f766e';
  const sentido = linea === 5 ? 'Los Alcaldes' : 'Buenos Aires';
  return (
    <div
      style={{
        background: c.isDark ? 'rgba(45,212,191,0.10)' : 'rgba(13,148,136,0.07)',
        border: `1.5px solid ${c.isDark ? 'rgba(45,212,191,0.35)' : 'rgba(13,148,136,0.3)'}`,
        borderRadius: 12,
        padding: '10px 12px',
        color: c.TEXT,
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 800, color: teal, lineHeight: 1.3 }}>
        Pº de la Transición Española (Glorieta del Hospital) · parada habilitada solo a ciertas horas
      </div>
      <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2 }}>(8:00 a 8:30 y 14:30 a 15:00)</div>
      <div style={{ fontSize: 13, color: c.MUTED, marginTop: 4, lineHeight: 1.35 }}>
        En el resto de servicios el autobús no se detiene en estas paradas
      </div>
      <div style={{ fontSize: 12, color: c.MUTED, marginTop: 6, lineHeight: 1.35 }}>
        Sentido {sentido}: Pº de la Transición Española (hospital) · sentido contrario: Pº de la Transición Española (frente hospital)
      </div>
    </div>
  );
}

/* ───────────────────────── recorrido, paradas y servicios especiales ───────────────────────── */

function Pasito({ c, children, fondo, color }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 700,
        padding: '1px 8px',
        borderRadius: 10,
        marginLeft: 6,
        background: fondo || 'transparent',
        color: color || c.MUTED,
        border: fondo ? 'none' : `1px solid ${c.BORDER}`,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

/** Lista numerada de paradas con los avisos de hora, a demanda y tramos opcionales. */
function ListaParadas({ c, info, paradas }) {
  return (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {paradas.map((p, i) => {
        const o = typeof p === 'string' ? { nombre: p } : p;
        return (
          <li
            key={`${i}-${o.nombre}`}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '9px 0', borderTop: i ? `1px solid ${c.BORDER}` : 'none' }}
          >
            <span
              style={{
                flex: '0 0 26px',
                height: 26,
                borderRadius: '50%',
                background: info.color,
                color: info.texto,
                fontSize: 12,
                fontWeight: 800,
                display: 'grid',
                placeItems: 'center',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {i + 1}
            </span>
            <span style={{ flex: 1, fontSize: 16, color: c.TEXT, lineHeight: 1.3 }}>
              {o.nombre}
              {o.hasta && <Pasito c={c} fondo={AMARILLO} color="#2b2100">hasta las {o.hasta}</Pasito>}
              {o.desde && <Pasito c={c} fondo={AMARILLO} color="#2b2100">desde las {o.desde}</Pasito>}
              {o.demanda && <Pasito c={c}>a demanda</Pasito>}
              {o.tramo && <Pasito c={c}>{o.tramo}</Pasito>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function TablaHorarioGeneral({ c, horario }) {
  const columnas = { display: 'grid', gridTemplateColumns: 'minmax(84px, 1.3fr) 1fr 1fr 1fr', gap: '4px 8px', fontSize: 13, alignItems: 'baseline' };
  const fre = horario.frecuencia ?? {};
  return (
    <div style={{ background: c.CARD, border: `1px solid ${c.BORDER}`, borderRadius: 12, padding: '10px 12px' }}>
      <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 6 }}>
        Horario general{horario.por ? ` · por ${horario.por}` : ''}
      </div>
      <div style={{ ...columnas, color: c.MUTED, fontWeight: 700 }}>
        <span />
        <span>Laborables</span>
        <span>Sábados</span>
        <span>Festivos</span>
      </div>
      {horario.terminales.map((t) => (
        <div key={t.terminal} style={{ ...columnas, padding: '4px 0', borderTop: `1px solid ${c.BORDER}`, fontVariantNumeric: 'tabular-nums' }}>
          <strong style={{ fontSize: 14 }}>{t.terminal}</strong>
          <span>{t.laborables ?? '—'}</span>
          <span>{t.sabados ?? '—'}</span>
          <span>{t.festivos ?? '—'}</span>
        </div>
      ))}
      <div style={{ ...columnas, padding: '4px 0 0', borderTop: `1px solid ${c.BORDER}`, fontWeight: 700 }}>
        <span style={{ color: c.MUTED }}>Frecuencia</span>
        <span>{fre.laborables ?? '—'}</span>
        <span>{fre.sabados ?? '—'}</span>
        <span>{fre.festivos ?? '—'}</span>
      </div>
      <div style={{ fontSize: 12, color: c.MUTED, marginTop: 6 }}>
        Entre paréntesis, la frecuencia en las horas de menos demanda.
      </div>
    </div>
  );
}

function VistaRecorrido({ c, info, rec }) {
  const [sentido, setSentido] = useState('ida');
  const sentidos = rec.sentidos ?? null;
  const actual = sentidos ? sentidos.find((s) => s.id === sentido) ?? sentidos[0] : null;
  const nombre = (p) => (typeof p === 'string' ? p : p.nombre);
  // «Ida: Cementerio → Puente Ladrillo» con los terminales de la app (la ida del Plan Director va del primero al segundo)
  const etiqueta = (s) => {
    const [a, b] = s.id === 'ida' ? [info.origen, info.destino] : [info.destino, info.origen];
    const primera = nombre(s.paradas[0]);
    const ultima = nombre(s.paradas[s.paradas.length - 1]);
    return {
      titulo: a && b ? `${s.id === 'ida' ? 'Ida' : 'Vuelta'}: ${a} → ${b}` : `${s.id === 'ida' ? 'Ida' : 'Vuelta'}`,
      detalle: `Primera parada: ${primera} · última: ${ultima}`,
    };
  };
  const circuito = rec.circuito ?? [];
  return (
    <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>
      {rec.horario && <TablaHorarioGeneral c={c} horario={rec.horario} />}
      {rec.avisos?.map((a) => (
        <div key={a} style={{ fontSize: 14, color: c.AVISO, lineHeight: 1.4 }}>
          ⚠ {a}
        </div>
      ))}
      {sentidos ? (
        <>
          <Segmentos
            c={c}
            etiqueta="Elegir sentido"
            valor={actual.id}
            onElegir={setSentido}
            opciones={sentidos.map((s) => ({ valor: s.id, texto: s.id === 'ida' ? 'Ida' : 'Vuelta' }))}
          />
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: c.TEXT }}>{etiqueta(actual).titulo}</div>
            <div style={{ fontSize: 13, color: c.MUTED, marginTop: 2 }}>{etiqueta(actual).detalle}</div>
          </div>
          <ListaParadas c={c} info={info} paradas={actual.paradas} />
        </>
      ) : (
        <>
          <div style={{ fontSize: 14, color: c.MUTED }}>Recorrido circular: {circuito.length} paradas.</div>
          <ListaParadas c={c} info={info} paradas={circuito} />
        </>
      )}
      <div style={{ fontSize: 12, color: c.MUTED, textAlign: 'center' }}>
        Fuente: Plan Director del Transporte Público Colectivo de Salamanca (2022).
      </div>
    </div>
  );
}

// Hora en que acaba un descanso: la segunda hora de «10:05 a 10:20»
const finDeDescanso = (texto) => {
  const m = String(texto ?? '').match(/(\d{1,2}[:.]\d{2})\s*(?:a|-|–|hasta)\s*(\d{1,2}[:.]\d{2})/i);
  return m ? m[2].replace('.', ':') : null;
};

function VistaEspecial({ c, info, esp, onVolver, incrustado = false }) {
  const [ordenActivo, setOrdenActivo] = useState(1);
  const fila = (k, v) =>
    v ? (
      <div style={{ display: 'flex', gap: 10, fontSize: 15, padding: '6px 0', borderTop: `1px solid ${c.BORDER}` }}>
        <span style={{ flex: '0 0 92px', color: c.MUTED }}>{k}</span>
        <span style={{ flex: 1 }}>{v}</span>
      </div>
    ) : null;

  const cuadro = esp?.cuadroHorarios;
  const ordenSel = cuadro?.ordenes?.find((o) => o.orden === ordenActivo) ?? cuadro?.ordenes?.[0];
  const tramos = esp?.tramos ?? [];

  return (
    <div>
      {!incrustado && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
            <button
              type="button"
              onClick={onVolver}
              style={{ minHeight: 44, padding: '0 4px', border: 'none', background: 'transparent', color: R, fontSize: 17, fontWeight: 700, fontFamily: FUENTE, cursor: 'pointer' }}
            >
              ‹ Líneas
            </button>
            <AvisarError
              c={c}
              contexto={{
                linea: esp.id,
                vista: 'especial',
                descripcion: `Servicio Especial ${esp.id ?? 'sin número'} · ${esp.nombre}`,
              }}
            />
          </div>
          <BarraLinea id={esp.id ?? '—'} info={info} />
        </>
      )}
      <div style={{ background: c.CARD, border: `1px solid ${c.BORDER}`, borderRadius: 12, padding: '4px 12px', marginTop: 14 }}>
        {fila('Cuándo', esp.periodo)}
        {fila('Horario', esp.horario)}
        {fila('Autobuses', esp.autobuses ? String(esp.autobuses) : null)}
        {esp.gratuito ? fila('Precio', 'Gratuito') : null}
      </div>
      {esp.nota && <p style={{ fontSize: 14, color: c.AVISO, lineHeight: 1.4, margin: '12px 2px' }}>{esp.nota}</p>}

      {/* Si tiene cuadro de horarios completo (Los Santos / Feria Agropecuaria) */}
      {cuadro && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>Cuadro de horarios oficial</span>
            {cuadro.frecuencia && (
              <span style={{ fontSize: 12, fontWeight: 600, color: c.MUTED, background: c.CARD, border: `1px solid ${c.BORDER}`, padding: '2px 8px', borderRadius: 6 }}>
                {cuadro.frecuencia}
              </span>
            )}
          </div>

          {/* Selector de órdenes / coches (mismo alto que el resto de pestañas) */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6, marginBottom: 10, WebkitOverflowScrolling: 'touch' }} role="group" aria-label="Elegir orden">
            {cuadro.ordenes.map((o) => {
              const activo = ordenSel?.orden === o.orden;
              return (
                <button
                  key={o.orden}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => setOrdenActivo(o.orden)}
                  style={{
                    flex: '0 0 auto',
                    minWidth: 96,
                    height: ALTO_PESTANA,
                    padding: '0 12px',
                    boxSizing: 'border-box',
                    borderRadius: 10,
                    border: `1.5px solid ${activo ? R : c.BORDER}`,
                    background: activo ? R : c.CARD,
                    color: activo ? '#fff' : c.TEXT,
                    fontWeight: 700,
                    fontSize: 15,
                    fontFamily: FUENTE,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    whiteSpace: 'nowrap',
                    lineHeight: 1.15,
                  }}
                >
                  <span>{o.etiqueta}</span>
                  {o.esRefuerzo && (
                    <span style={{ fontSize: 10, fontWeight: 800, background: activo ? '#fff' : R, color: activo ? R : '#fff', padding: '0 5px', borderRadius: 4 }}>
                      Añadido
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Ficha del orden seleccionado */}
          {ordenSel && (
            <div style={{ background: c.CARD, border: `1px solid ${c.BORDER}`, borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
              {/* Cabecera del orden con inicio / descanso / fin */}
              <div style={{ padding: '10px 12px', background: 'rgba(0,0,0,0.03)', borderBottom: `1px solid ${c.BORDER}`, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, fontSize: 14, color: R }}>
                    {ordenSel.etiqueta} {ordenSel.esRefuerzo ? '(Autobús de refuerzo añadido ese día)' : ''}
                  </span>
                </div>
                {ordenSel.inicio && (
                  <div style={{ color: c.TEXT }}>
                    <strong>Primer servicio:</strong> {ordenSel.inicio}
                  </div>
                )}
                {ordenSel.descanso && (
                  <div style={{ color: c.AVISO }}>
                    <strong>Descanso:</strong> {ordenSel.descanso}
                    {finDeDescanso(ordenSel.descanso) ? <strong> · sale a las {finDeDescanso(ordenSel.descanso)}</strong> : null}
                  </div>
                )}
                {ordenSel.fin && (
                  <div style={{ color: c.MUTED }}>
                    <strong>Término:</strong> {ordenSel.fin}
                  </div>
                )}
              </div>

              {/* Tabla de pasos (Los Santos: Cementerio / Gran Vía / Los Toreses) */}
              {cuadro.tipo === 'pasos' && ordenSel.filas && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'center' }}>
                    <thead>
                      <tr style={{ background: c.BORDER ? `${c.BORDER}33` : '#f0f0f0', borderBottom: `1px solid ${c.BORDER}` }}>
                        <th style={{ padding: '8px 4px', fontWeight: 700, color: c.MUTED, fontSize: 12 }}>Cementerio</th>
                        <th style={{ padding: '8px 4px', fontWeight: 700, color: c.MUTED, fontSize: 12 }}>Gran Vía</th>
                        <th style={{ padding: '8px 4px', fontWeight: 700, color: c.MUTED, fontSize: 12 }}>Los Toreses</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordenSel.filas.map((f, idx) => {
                        if (f.tipo === 'descanso') {
                          // se destaca la hora en que ACABA el descanso (la de salida), no la de llegada
                          const fin = finDeDescanso(f.detalle);
                          return (
                            <tr key={idx} style={{ background: c.AMBAR_SUAVE }}>
                              <td colSpan={3} style={{ padding: '8px 6px', fontWeight: 700, color: c.AVISO, textAlign: 'center', fontSize: 12 }}>
                                ☕ {f.detalle}
                                {fin && <span style={{ display: 'block', fontSize: 14, marginTop: 2 }}>Sale a las {fin}</span>}
                              </td>
                            </tr>
                          );
                        }
                        if (f.tipo === 'cocheras') {
                          return (
                            <tr key={idx} style={{ background: 'rgba(56,189,248,0.1)' }}>
                              <td colSpan={3} style={{ padding: '7px 6px', fontWeight: 600, color: '#0284c7', textAlign: 'center', fontSize: 12 }}>
                                🚌 {f.detalle}
                              </td>
                            </tr>
                          );
                        }
                        return (
                          <tr key={idx} style={{ borderBottom: `1px solid ${c.BORDER}`, background: idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.02)' }}>
                            <td style={{ padding: '7px 4px', fontWeight: f.cementerio ? 600 : 400, color: f.cementerio ? c.TEXT : c.MUTED, fontVariantNumeric: 'tabular-nums' }}>
                              {f.cementerio || '—'}
                            </td>
                            <td style={{ padding: '7px 4px', fontWeight: f.granVia ? 600 : 400, color: f.granVia ? c.TEXT : c.MUTED, fontVariantNumeric: 'tabular-nums' }}>
                              {f.granVia || (f.granViaFin ? f.granViaFin : '—')}
                            </td>
                            <td style={{ padding: '7px 4px', fontWeight: (f.toreses || f.toresesFin) ? 600 : 400, color: (f.toreses || f.toresesFin) ? c.TEXT : c.MUTED, fontVariantNumeric: 'tabular-nums' }}>
                              {f.toreses || (f.toresesFin ? f.toresesFin : '—')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Tabla de salidas (Agropecuaria: San Julián / Recinto Ferial) */}
              {cuadro.tipo === 'salidas' && ordenSel.salidas && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'center' }}>
                    <thead>
                      <tr style={{ background: c.BORDER ? `${c.BORDER}33` : '#f0f0f0', borderBottom: `1px solid ${c.BORDER}` }}>
                        <th style={{ padding: '8px 4px', fontWeight: 700, color: c.MUTED, fontSize: 12 }}>Plaza San Julián</th>
                        <th style={{ padding: '8px 4px', fontWeight: 700, color: c.MUTED, fontSize: 12 }}>Recinto Ferial</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordenSel.salidas.map((s, idx) => {
                        const recinto = String(s.recintoFerial ?? '');
                        return (
                          <tr key={idx} style={{ borderBottom: `1px solid ${c.BORDER}`, background: idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.02)' }}>
                            <td style={{ padding: '7px 6px', fontWeight: 600, color: c.TEXT, fontVariantNumeric: 'tabular-nums' }}>
                              {s.sanJulian}
                            </td>
                            <td style={{ padding: '7px 6px', fontWeight: 600, color: recinto.includes('cocheras') ? c.AVISO : c.TEXT, fontVariantNumeric: 'tabular-nums' }}>
                              {recinto}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tramos.map((t) => (
        <div key={t.nombre} style={{ marginTop: 14 }}>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{t.nombre}</div>
          {t.paradas.length > 0 && <ListaParadas c={c} info={info} paradas={t.paradas} />}
        </div>
      ))}
      <div style={{ fontSize: 12, color: c.MUTED, textAlign: 'center', marginTop: 14 }}>
        Fuente: Plan Director del Transporte Público Colectivo de Salamanca y cuadros oficiales del servicio.
      </div>
    </div>
  );
}

/* ───────────────────────────── componente principal ───────────────────────────── */

export default function LibroHorarios({ temaOscuro = false, esFestivoHoy = false }) {
  // Paleta (constantes de color, como en el resto de la app)
  const BG = temaOscuro ? '#121212' : '#f5f5f5';
  const CARD = temaOscuro ? '#1e1e1e' : '#ffffff';
  const TEXT = temaOscuro ? '#f2f2f2' : '#1a1a1a';
  const MUTED = temaOscuro ? '#a0a0a0' : '#666666';
  const BORDER = temaOscuro ? '#363636' : '#d9d9d9';
  const RAIL = temaOscuro ? '#3d3d3d' : '#cccccc';
  const VERDE = temaOscuro ? '#6fcf7f' : '#2e7d32';
  const AVISO = temaOscuro ? '#ffb74d' : '#a35f00';
  const R_SUAVE = temaOscuro ? 'rgba(227,6,19,0.20)' : 'rgba(227,6,19,0.08)';
  const AMBAR_SUAVE = temaOscuro ? 'rgba(255,212,59,0.12)' : 'rgba(255,212,59,0.22)';
  // `isDark` lo usan los subcomponentes para elegir los tonos azul/verde azulado según el tema
  const c = { BG, CARD, TEXT, MUTED, BORDER, RAIL, VERDE, AVISO, R_SUAVE, AMBAR_SUAVE, isDark: temaOscuro };

  // Estado propio (sin router)
  const [guardado] = useState(leerGuardado);
  const [pantalla, setPantalla] = useState('lista'); // 'lista' (todas las líneas) | 'linea' | 'especial'
  const [vista, setVista] = useState('horarios'); // dentro de una línea: 'horarios' | 'recorrido'
  const [especialSel, setEspecialSel] = useState(null);
  const [lineaSeleccionada, setLineaSeleccionada] = useState(() => (metaDe(guardado.linea) ? guardado.linea : 1));
  const [ordenPorLinea, setOrdenPorLinea] = useState(() => guardado.ordenes ?? {});
  const [ultimaLinea, setUltimaLinea] = useState(() => (metaDe(guardado.linea) ? guardado.linea : null)); // última a la que se entró
  const [tipoDia, setTipoDia] = useState(() => claveDiaDeHoy(metaDe(lineaSeleccionada), esFestivoHoy));
  const [periodo, setPeriodo] = useState(leerPeriodo); // 'lectivo' | 'noLectivo' (líneas 4, 5, 9 y 11)
  const [varianteId, setVarianteId] = useState(null);
  const [turno, setTurno] = useState(null); // null | 'manana' | 'tarde'
  const [scBuscado, setScBuscado] = useState(null);
  const [consulta, setConsulta] = useState('');
  const [mediaReg, setMediaReg] = useState(false);
  const [modoAhora, setModoAhora] = useState(false);
  const [ahora, setAhora] = useState(ahoraEnMin);
  const [carga, setCarga] = useState({ id: null, datos: null, error: null });
  const [intento, setIntento] = useState(0);
  const refsMapa = useRef({});

  // Selección efectiva (si lo guardado no existe en esta línea, se usa lo primero que haya)
  const meta = metaDe(lineaSeleccionada) ?? LINEAS_META[0];
  const diaMeta = meta.dias.find((d) => d.clave === tipoDia) ?? meta.dias[0];
  const tipoDiaEf = diaMeta.clave;
  const tienePeriodo = LINEAS_CON_PERIODO.includes(meta.id);
  // «Junio» solo existe en la línea 5; en las demás cuenta como lectivo
  const periodoEf = periodo === 'junio' && meta.id !== 5 ? 'lectivo' : periodo;
  // servicio elegido a mano o, por defecto, el primero (el de más coches). Los de menos coches son ajustes por falta de personal.
  const varMeta = diaMeta.variantes.find((v) => v.id === varianteId) ?? diaMeta.variantes[0];
  const esServicioReducido = varMeta.id !== diaMeta.variantes[0].id;
  const ordenSeleccionado = Number.isInteger(ordenPorLinea[meta.id]) ? ordenPorLinea[meta.id] : 1;

  // Carga de la línea bajo demanda (solo al entrar en ella)
  useEffect(() => {
    if (pantalla !== 'linea') return undefined;
    let cancelado = false;
    (cargarLineaExtra(meta.id) ?? cargarLinea(meta.id))
      .then((datos) => !cancelado && setCarga({ id: meta.id, datos, error: null }))
      .catch((error) => !cancelado && setCarga({ id: meta.id, datos: null, error }));
    return () => {
      cancelado = true;
    };
  }, [pantalla, meta.id, intento]);

  const datosLinea = carga.id === meta.id ? carga.datos : null;
  const errorCarga = carga.id === meta.id ? carga.error : null;
  const variante = datosLinea?.dias?.[tipoDiaEf]?.variantes?.find((v) => v.id === varMeta.id) ?? null;
  const ordenes = variante?.ordenes ?? [];
  const ordenActiva = ordenes.find((o) => o.numero === ordenSeleccionado) ?? ordenes[0] ?? null;
  const nombreDe = (clave) => datosLinea?.paradas?.[clave]?.nombre ?? clave;
  // los búhos del libro (línea «N») son la 91 (orden 1) y la 92 (orden 2) en la app
  const idBarra = meta.id === 'N' ? (ordenActiva?.numero === 2 ? 92 : 91) : meta.id;
  const info = infoDe(idBarra);
  const recorrido = RECORRIDOS[idBarra] ?? SERVICIOS_ESPECIALES.find((e) => e.id === idBarra) ?? null;
  const frecOficial = RECORRIDOS[idBarra]?.horario?.frecuencia?.[CLAVE_PLAN[tipoDiaEf]] ?? null;

  // Hora límite de relevo (no aplica a los búhos) y turno efectivo
  const limite = meta.id === 'N' ? null : LIMITE_RELEVO;
  const servicios = ordenActiva?.servicios ?? null;
  const tieneTurnos = !!(limite && servicios && (servicios.manana || servicios.tarde));
  const turnoEf = tieneTurnos && turno && servicios[turno] ? turno : null;

  // Media regulación: desplazamiento uniforme (+10 min, +8 min, +5 min) de todos los viajes y descansos del turno
  const minutosMediaReg = useMemo(
    () => (variante && datosLinea?.cabecera && meta.id !== 'N' ? calcularMediaRegulacion(ordenes, datosLinea.cabecera) : null),
    [variante, ordenes, datosLinea, meta.id]
  );
  const puedeMediaReg = Boolean(minutosMediaReg);
  const mediaRegActiva = mediaReg && puedeMediaReg;

  // Paradas terminales de la línea: cualquier otra parada con hora es una regulación de mitad de línea (azul)
  const terminales = useMemo(
    () => (variante && meta.id !== 'N' ? calcularTerminales(ordenes, datosLinea?.cabecera, hospDe(datosLinea, meta.id)) : null),
    [variante, ordenes, datosLinea, meta.id]
  );

  // Paradas del hospital habilitadas (líneas 5 y 11, lunes-viernes): se avisa en los pasos de 8:00-8:30 y 14:30-15:00
  const habilitaHosp = LINEAS_HOSPITAL.includes(meta.id) && tipoDiaEf === 'L-V';
  const hayVentanaHosp =
    habilitaHosp && !!ordenActiva && ordenActiva.bloques.some((b) => b.tipo === 'viaje' && b.pasos.some((p) => p.hora && enVentanaHospital(p.hora)));

  // horarios de la orden activa que dependen del periodo escolar (rosa = lectivo, azul = junio)
  const notasOrden =
    ordenActiva && tienePeriodo && tipoDiaEf === 'L-V'
      ? Object.entries(NOTAS_PERIODO)
          .filter(([k]) => k.startsWith(`${meta.id}|${ordenActiva.numero}|`))
          .map(([k, e]) => ({ hora: k.split('|')[2], ...e }))
          .sort((a, b) => aMin(a.hora) - aMin(b.hora))
      : [];
  const tipoNota = (n) => tipoDeNota(n);
  const textoNota = (n) =>
    n.ocultar
      ? `${n.hora} (parada solo en lectivo y junio)`
      : n.alt
        ? `${n.hora} (${tipoDeNota(n) === 'junio' ? 'fuera de junio' : 'sin lectivo'} ${n.alt})`
        : n.sinRegulacion
          ? `${n.hora} (se regula solo en junio)`
          : n.hora;

  // horas del libro ajustadas al periodo escolar elegido (solo lunes-viernes de las líneas con periodo)
  const bloquesBase = useMemo(
    () =>
      ordenActiva?.bloques && tienePeriodo && tipoDiaEf === 'L-V'
        ? aplicarPeriodo(ordenActiva.bloques, meta.id, ordenActiva.numero, periodoEf)
        : ordenActiva?.bloques ?? null,
    [ordenActiva, tienePeriodo, tipoDiaEf, meta.id, periodoEf]
  );
  const bloques = useMemo(() => {
    const conDesfase = bloquesBase && mediaRegActiva && minutosMediaReg ? aplicarDesfases(bloquesBase, minutosMediaReg) : bloquesBase;
    return conDesfase && meta.id === 96 ? marcarSalidaTrasDescanso(conDesfase) : conDesfase;
  }, [bloquesBase, mediaRegActiva, minutosMediaReg, meta.id]);
  const clBase = useMemo(() => (bloquesBase ? calcularLimites(bloquesBase) : null), [bloquesBase]);
  const cl = useMemo(() => (bloques ? (bloques === bloquesBase ? clBase : calcularLimites(bloques)) : null), [bloques, bloquesBase, clBase]);
  // las zonas (mañana/tarde) se calculan con las horas del libro, no con las desplazadas
  const zonas = useMemo(
    () => (bloquesBase && clBase ? calcularZonas(bloquesBase, clBase.limites, tieneTurnos ? limite : null) : null),
    [bloquesBase, clBase, limite, tieneTurnos]
  );
  const analisis = useMemo(
    () => (modoAhora && bloques && cl ? analizarOrden(bloques, cl, ahora) : null),
    [modoAhora, bloques, cl, ahora]
  );

  // Resultados del buscador de códigos SC
  const resultadosSC = useMemo(() => {
    const digitos = consulta.replace(/\D/g, '');
    if (!digitos) return [];
    const exacto = `SC${Number(digitos)}`;
    const num = (e) => Number(e.sc.slice(2));
    return INDICE_SC.filter((e) => e.sc === exacto || e.sc.startsWith(`SC${digitos}`))
      .sort((a, b) => (a.sc === exacto ? -1 : 0) - (b.sc === exacto ? -1 : 0) || num(a) - num(b))
      .slice(0, 12);
  }, [consulta]);

  // Recordar última línea y la orden de cada línea entre sesiones
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ linea: ultimaLinea, ordenes: ordenPorLinea }));
    } catch {
      /* almacenamiento no disponible: no pasa nada */
    }
  }, [ultimaLinea, ordenPorLinea]);

  // Recordar el periodo escolar elegido
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_PERIODO, periodo);
    } catch {
      /* almacenamiento no disponible */
    }
  }, [periodo]);

  // Reloj: mientras se sigue el turno, se refresca cada 30 s
  useEffect(() => {
    if (!modoAhora) return undefined;
    setAhora(ahoraEnMin());
    const id = setInterval(() => setAhora(ahoraEnMin()), 30000);
    return () => clearInterval(id);
  }, [modoAhora]);

  // Llevar la vista al elemento resaltado
  const claveFoco = analisis
    ? analisis.estado === 'descanso'
      ? analisis.actual.clave
      : analisis.proximo?.clave ?? null
    : null;

  useEffect(() => {
    if (!claveFoco) return;
    const el = refsMapa.current[claveFoco];
    if (!el || !el.scrollIntoView) return;
    const reducir = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'center', behavior: reducir ? 'auto' : 'smooth' });
  }, [claveFoco, modoAhora]);

  // Navegación y filtros (los cambios manuales limpian el turno/SC buscado)
  const limpiarBusqueda = () => {
    setTurno(null);
    setScBuscado(null);
  };
  const entrarEnLinea = (id, orden) => {
    setLineaSeleccionada(id);
    setUltimaLinea(id);
    setVista('horarios');
    if (Number.isInteger(orden)) setOrdenPorLinea((prev) => ({ ...prev, [id]: orden }));
    setTipoDia(claveDiaDeHoy(metaDe(id), esFestivoHoy));
    setVarianteId(null);
    setMediaReg(false);
    setModoAhora(false);
    limpiarBusqueda();
    setPantalla('linea');
  };
  const volverALista = () => {
    setModoAhora(false);
    setPantalla('lista');
  };
  const abrirEspecial = (id) => {
    setEspecialSel(id);
    setPantalla('especial');
  };
  const elegirDia = (clave) => {
    setTipoDia(clave);
    setVarianteId(null);
    limpiarBusqueda();
  };
  const elegirVariante = (id) => {
    setVarianteId(id);
    limpiarBusqueda();
  };
    const elegirPeriodo = (p) => {
    setPeriodo(p);
    setMediaReg(false);
    limpiarBusqueda();
  };
  const elegirOrden = (n) => {
    setOrdenPorLinea((prev) => ({ ...prev, [meta.id]: n }));
    limpiarBusqueda();
  };
  const irASC = (e) => {
    setLineaSeleccionada(e.linea);
    setUltimaLinea(e.linea);
    setTipoDia(e.dia);
    setVarianteId(e.variante);
    setOrdenPorLinea((prev) => ({ ...prev, [e.linea]: e.orden }));
    setTurno(e.turno);
    setScBuscado(e);
    setConsulta('');
    setMediaReg(false);
    setModoAhora(false);
    setVista('horarios');
    setPantalla('linea');
  };
  const activarMiTurno = () => {
    if (modoAhora) {
      setModoAhora(false);
      return;
    }
    setTipoDia(claveDiaDeHoy(meta, esFestivoHoy));
    setAhora(ahoraEnMin());
    setModoAhora(true);
  };

  const proximaClave = analisis?.proximo?.tipo === 'paso' ? analisis.proximo.clave : null;
  const ahoraRef = analisis?.ahora ?? ahora;
  const estado = analisis ? textoEstado(analisis, nombreDe) : null;
  const noEsHoy = modoAhora && tipoDiaEf !== claveDiaDeHoy(meta, esFestivoHoy);
  const paradasRelevo = PARADAS_RELEVO[String(meta.id)] ?? null;
  const relevosDomingo =
    tipoDiaEf === 'Dom/Fest' && ordenActiva
      ? RELEVOS_DOMINGO.filter((r) => r.linea === meta.id && r.orden === ordenActiva.numero)
      : [];
  const etiquetaTurno = (t) => (meta.id === 'N' ? 'Noche' : t === 'manana' ? 'Mañana' : 'Tarde');

  const visible = (i) => {
    if (!turnoEf || !zonas) return true;
    return turnoEf === 'manana' ? zonas[i] !== 'tarde' : zonas[i] !== 'manana';
  };
  const idxLimite = zonas ? zonas.findIndex((z) => z === 'tarde') : -1;

  const etiquetaGrupo = { fontSize: 13, color: MUTED, margin: '14px 0 6px', fontWeight: 600 };
  const franjaScroll = { display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, WebkitOverflowScrolling: 'touch' };
  const marco = { background: BG, color: TEXT, fontFamily: FUENTE, minHeight: '100%', padding: '12px 12px 40px', boxSizing: 'border-box' };

  /* ───────────────────────── pantalla 1: todas las líneas ───────────────────────── */
  if (pantalla === 'lista') {
    return (
      <div style={marco}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: '4px 0 2px', color: TEXT }}>Libro de horarios</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>Elige tu línea y después tu orden.</p>

          <div style={etiquetaGrupo}>Periodo escolar</div>
          <SelectorPeriodo c={c} periodo={periodo} onElegir={elegirPeriodo} />
          <p style={{ fontSize: 12, color: MUTED, margin: '6px 2px 0' }}>
            Cambia algunas horas de lunes a viernes en las líneas 4, 5, 9, 11 y 12.
          </p>

          <div style={etiquetaGrupo}>Buscar código SC</div>
          <input
            type="search"
            inputMode="numeric"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Ej.: SC25 o 25"
            aria-label="Buscar código SC"
            style={{
              width: '100%',
              height: ALTO_PESTANA,
              boxSizing: 'border-box',
              borderRadius: 10,
              border: `1.5px solid ${BORDER}`,
              background: CARD,
              color: TEXT,
              padding: '0 12px',
              fontSize: 16,
              fontFamily: FUENTE,
            }}
          />
          {consulta.replace(/\D/g, '') && (
            <div style={{ marginTop: 8, display: 'grid', gap: 6 }} role="list" aria-label="Resultados del código SC">
              {resultadosSC.length ? (
                resultadosSC.map((e, i) => {
                  const m = metaDe(e.linea);
                  const v = m?.dias.find((d) => d.clave === e.dia)?.variantes.find((x) => x.id === e.variante);
                  return (
                    <button
                      key={`${e.sc}-${e.linea}-${e.dia}-${e.variante}-${e.orden}-${e.turno}-${i}`}
                      type="button"
                      role="listitem"
                      onClick={() => irASC(e)}
                      style={{
                        textAlign: 'left',
                        minHeight: 48,
                        padding: '8px 12px',
                        borderRadius: 10,
                        border: `1px solid ${BORDER}`,
                        background: CARD,
                        color: TEXT,
                        fontSize: 15,
                        fontFamily: FUENTE,
                        cursor: 'pointer',
                      }}
                    >
                      <strong>{e.sc}</strong> · {e.linea === 'N' ? 'Búhos' : `Línea ${e.linea}`} · {e.dia} · Orden {e.orden}º ·{' '}
                      {e.linea === 'N' ? 'Noche' : e.turno === 'manana' ? 'Mañana' : 'Tarde'}
                      {e.variante !== 'base' && v ? ` · ${v.etiqueta}` : ''}
                    </button>
                  );
                })
              ) : (
                <div style={{ fontSize: 14, color: MUTED }}>No hay ningún código SC que empiece así.</div>
              )}
            </div>
          )}

          {ultimaLinea !== null && metaDe(ultimaLinea) && (
            <button
              type="button"
              onClick={() => entrarEnLinea(ultimaLinea)}
              style={{
                width: '100%',
                minHeight: 48,
                marginTop: 14,
                borderRadius: 12,
                border: `2px solid ${R}`,
                background: 'transparent',
                color: R,
                fontSize: 16,
                fontWeight: 800,
                fontFamily: FUENTE,
                cursor: 'pointer',
              }}
            >
              Continuar · {ultimaLinea === 'N' ? 'Búhos' : `Línea ${ultimaLinea}`}
              {Number.isInteger(ordenPorLinea[ultimaLinea]) ? ` · ${ordenPorLinea[ultimaLinea]}º orden` : ''}
            </button>
          )}

          <div style={{ display: 'grid', gap: 12, marginTop: 16 }} role="list" aria-label="Líneas">
            {ENTRADAS.map((e) => (
              <BarraLinea key={e.clave} id={e.clave} info={infoDe(e.clave)} onClick={() => entrarEnLinea(e.linea, e.orden)} />
            ))}
          </div>

          {ESPECIALES_LISTA.length > 0 && (
            <>
              <div style={{ ...etiquetaGrupo, marginTop: 22 }}>Servicios especiales</div>
              <div style={{ display: 'grid', gap: 12 }} role="list" aria-label="Servicios especiales">
                {ESPECIALES_LISTA.map((e) => (
                  <BarraLinea
                    key={e.id ?? e.clave}
                    id={e.id ?? '—'}
                    info={infoDe(e.id ?? e.clave)}
                    onClick={() => {
                      if (metaDe(e.id)) {
                        entrarEnLinea(e.id);
                      } else {
                        abrirEspecial(e.id ?? e.clave);
                      }
                    }}
                  />
                ))}
              </div>
            </>
          )}

          <p style={{ fontSize: 12, color: MUTED, marginTop: 14, textAlign: 'center' }}>
            Datos del Libro de Horarios de Referencia. Ante cualquier duda, consulta el libro oficial.
          </p>
        </div>
      </div>
    );
  }

  if (pantalla === 'especial') {
    const esp = SERVICIOS_ESPECIALES.find((e) => (e.id ?? e.clave) === especialSel);
    return (
      <div style={marco}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          {esp && <VistaEspecial c={c} info={infoDe(esp.id ?? esp.clave)} esp={esp} onVolver={volverALista} />}
        </div>
      </div>
    );
  }

  /* ───────── timeline de la línea elegida ───────── */
  const elementosTimeline = [];
  if (bloques && cl) {
    const { limites } = cl;
    const corte = limite ? aMin(limite) : null;
    // «Inicio» solo en el primer horario marcado de la orden (no en todas las salidas de cabecera)
    let claveInicio = null;
    bloques.some((b, i) => {
      if (b.tipo !== 'viaje') return false;
      const k = b.pasos.findIndex((p) => p.inicio);
      if (k < 0) return false;
      claveInicio = `p-${i}-${k}`;
      return true;
    });
    const bannerLimite = (
      <Fila
        key="limite"
        nodo={
          <span style={{ width: 14, height: 14, borderRadius: 3, background: AMARILLO, outline: `3px solid ${BG}`, marginTop: -1 }} />
        }
      >
        <LimiteRelevo c={c} limite={limite} paradasRelevo={paradasRelevo} />
      </Fila>
    );

    bloques.forEach((b, i) => {
      if (tieneTurnos && zonas && i === idxLimite) elementosTimeline.push(bannerLimite);
      if (!visible(i)) return;

      const lim = limites[i];
      const pasado =
        !!analisis &&
        (b.tipo === 'marca'
          ? analisis.estado === 'fin'
          : lim.fin !== null && lim.fin < ahoraRef && analisis.actual?.clave !== `d-${i}`);
      const base = clBase.limites[i];
      const cruzaLimite = tieneTurnos && corte !== null && base.ini !== null && base.ini < corte && base.fin > corte;

      if (b.tipo === 'descanso') {
        const clave = `d-${i}`;
        const etiquetaResalte =
          analisis?.actual?.clave === clave ? 'Ahora' : analisis?.proximo?.clave === clave ? 'Próximo' : null;
        elementosTimeline.push(
          <Fila
            key={clave}
            pasado={pasado}
            nodo={
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: AMARILLO,
                  border: `3px solid ${R}`,
                  boxSizing: 'border-box',
                  outline: `3px solid ${BG}`,
                  marginTop: -3,
                }}
              />
            }
          >
            <BloqueDescanso bloque={b} clave={clave} etiquetaResalte={etiquetaResalte} refsMapa={refsMapa} nombreDe={nombreDe} />
          </Fila>
        );
        return;
      }

      if (b.tipo === 'marca') {
        elementosTimeline.push(
          <Fila
            key={`m-${i}`}
            pasado={pasado}
            nodo={
              <span style={{ width: 14, height: 14, borderRadius: 3, background: '#ee220c', outline: `3px solid ${BG}`, marginTop: -1 }} />
            }
          >
            <BloqueFinLinea c={c} bloque={b} nombreDe={nombreDe} textoParada={FIN_DE_LINEA_EN[meta.id]} />
          </Fila>
        );
        return;
      }

      if (b.tipo === 'nota' || b.tipo === 'trayecto') {
        elementosTimeline.push(
          <Fila
            key={`n-${i}`}
            nodo={
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.MUTED, outline: `3px solid ${BG}`, marginTop: 2 }} />
            }
          >
            {b.tipo === 'nota' ? <BloqueNota c={c} bloque={b} nombreDe={nombreDe} /> : <BloqueTrayecto bloque={b} />}
          </Fila>
        );
        return;
      }

      const esProximo = !!proximaClave && proximaClave.startsWith(`p-${i}-`);
      elementosTimeline.push(
        <Fila
          key={`v-${i}`}
          pasado={pasado}
          nodo={
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: esProximo ? R : CARD,
                border: `2px solid ${esProximo ? R : MUTED}`,
                boxSizing: 'border-box',
                outline: `3px solid ${BG}`,
              }}
            />
          }
        >
          <TarjetaViaje
            c={c}
            bloque={b}
            indice={i}
            proximaClave={proximaClave}
            refsMapa={refsMapa}
            nombreDe={nombreDe}
            cruzaLimite={cruzaLimite ? limite : null}
            terminales={terminales}
            habilitaHosp={habilitaHosp}
            ocultarPeriodo={meta.id === 99}
            claveInicio={claveInicio}
          />
        </Fila>
      );
    });
    if (tieneTurnos && zonas && idxLimite === -1) elementosTimeline.push(bannerLimite);
  }

  /* ───────────────────────── pantalla 2: una línea ───────────────────────── */
  return (
    <div style={marco}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
          <button
            type="button"
            onClick={volverALista}
            style={{
              minHeight: 44,
              padding: '0 4px',
              border: 'none',
              background: 'transparent',
              color: R,
              fontSize: 17,
              fontWeight: 700,
              fontFamily: FUENTE,
              cursor: 'pointer',
            }}
          >
            ‹ Líneas
          </button>
          <AvisarError
            c={c}
            contexto={{
              linea: lineaSeleccionada,
              dia: tipoDiaEf,
              servicio: varMeta?.id,
              orden: ordenActiva?.numero,
              vista,
              sc: scBuscado?.sc || null,
              descripcion: `${lineaSeleccionada === 'N' ? 'Búhos' : `Línea ${lineaSeleccionada}`} · ${textoDia(meta.id, tipoDiaEf)}${ordenActiva?.numero ? ` · ${ordenActiva.numero}º orden` : ''}`,
            }}
          />
        </div>

        <BarraLinea id={idBarra} info={info} />
        {meta.nota && <p style={{ fontSize: 13, color: AVISO, margin: '8px 0 0' }}>{meta.nota}</p>}

        {recorrido && (
          <div style={{ marginTop: 12 }}>
            <Segmentos
              c={c}
              etiqueta="Elegir vista"
              valor={vista}
              onElegir={setVista}
              opciones={[
                { valor: 'horarios', texto: 'Horarios' },
                { valor: 'recorrido', texto: 'Recorrido' },
              ]}
            />
          </div>
        )}

        {vista === 'recorrido' && recorrido ? (
          <>
            {LINEAS_HOSPITAL.includes(meta.id) && (
              <div style={{ marginTop: 14 }}>
                <HospitalHabilitado c={c} linea={meta.id} />
              </div>
            )}
            {recorrido.tramos ? (
              <VistaEspecial c={c} info={info} esp={recorrido} onVolver={volverALista} incrustado />
            ) : (
              <VistaRecorrido c={c} info={info} rec={recorrido} />
            )}
          </>
        ) : (
          <>

        {tienePeriodo && tipoDiaEf === 'L-V' && (
          <>
            <div style={etiquetaGrupo}>Periodo escolar</div>
            <SelectorPeriodo c={c} periodo={periodoEf} onElegir={elegirPeriodo} conJunio={meta.id === 5} />
          </>
        )}

        <div style={etiquetaGrupo}>Día</div>
        <Segmentos
          c={c}
          etiqueta="Elegir tipo de día"
          valor={tipoDiaEf}
          onElegir={elegirDia}
          opciones={meta.dias.map((d) => ({ valor: d.clave, texto: textoDia(meta.id, d.clave) }))}
        />

        {diaMeta.variantes.length > 1 && (
          <>
            <div style={etiquetaGrupo}>Servicio</div>
            <Segmentos
              c={c}
              etiqueta="Elegir servicio"
              valor={varMeta.id}
              onElegir={elegirVariante}
              opciones={diaMeta.variantes.map((v, i) => ({ valor: v.id, texto: v.etiqueta, sub: i > 0 ? 'ajuste personal' : undefined }))}
            />
            {esServicioReducido && (
              <p style={{ fontSize: 12, color: AVISO, margin: '6px 2px 0' }}>Servicio con menos coches: ajuste por falta de personal.</p>
            )}
          </>
        )}

        <div style={etiquetaGrupo}>Tu orden</div>
        {ordenes.length ? (
          <>
            <div style={franjaScroll} role="group" aria-label="Elegir orden">
              {ordenes.map((o) => (
                <Chip
                  key={o.numero}
                  c={c}
                  activo={ordenActiva?.numero === o.numero}
                  etiqueta={`Orden ${o.numero}`}
                  onClick={() => elegirOrden(o.numero)}
                >
                  {o.numero}º
                </Chip>
              ))}
            </div>
            {ordenActiva?.etiqueta && <p style={{ fontSize: 14, color: MUTED, margin: '6px 0 0' }}>{ordenActiva.etiqueta}</p>}

            {tieneTurnos ? (
              <>
                <div style={etiquetaGrupo}>Turno</div>
                <Segmentos
                  c={c}
                  etiqueta="Elegir turno"
                  valor={turnoEf ?? 'todo'}
                  onElegir={(v) => {
                    setTurno(v === 'todo' ? null : v);
                    setScBuscado(null);
                  }}
                  opciones={[
                    { valor: 'todo', texto: 'Todo el día' },
                    { valor: 'manana', texto: 'Mañana', sub: servicios.manana || undefined, desactivado: !servicios.manana },
                    { valor: 'tarde', texto: 'Tarde', sub: servicios.tarde || undefined, desactivado: !servicios.tarde },
                  ]}
                />
              </>
            ) : (
              servicios &&
              (servicios.manana || servicios.tarde) && (
                <p style={{ fontSize: 13, color: MUTED, margin: '6px 0 0' }}>
                  {[
                    servicios.manana && `${etiquetaTurno('manana')} ${servicios.manana}`,
                    servicios.tarde && `${etiquetaTurno('tarde')} ${servicios.tarde}`,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )
            )}
            {scBuscado && (
              <p style={{ fontSize: 13, color: AVISO, margin: '6px 0 0' }}>
                Código {scBuscado.sc}: {etiquetaTurno(scBuscado.turno)} de la orden {scBuscado.orden}º ({scBuscado.dia}).
                {turnoEf === 'manana' ? ` Termina a las ${limite} como tarde.` : ''}
                {turnoEf === 'tarde' ? ` Empieza a las ${limite}.` : ''}
              </p>
            )}

            {/* Salvedades específicas de periodo lectivo (líneas 5 y 9, que en el libro solo tienen una hoja) */}
            {lineaSeleccionada === 5 && tipoDiaEf === 'L-V' && (ordenActiva?.numero === 1 || ordenActiva?.numero === 2) && (
              periodo !== 'noLectivo' ? (
                <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: c.AMBAR_SUAVE, border: `1px solid ${c.AVISO}`, color: c.TEXT, fontSize: 13, display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>⚠️</span>
                  <span><strong>Salvedad Línea 5 (Orden {ordenActiva.numero}º):</strong> En periodo lectivo y mes de junio rigen ajustes y refuerzos de horarios escolares.</span>
                </div>
              ) : (
                <p style={{ fontSize: 13, color: MUTED, margin: '10px 2px 0' }}>Periodo no lectivo: sin ajustes ni refuerzos de horarios escolares.</p>
              )
            )}
            {lineaSeleccionada === 9 && tipoDiaEf === 'L-V' && (
              periodo !== 'noLectivo' ? (
                <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: c.AMBAR_SUAVE, border: `1px solid ${c.AVISO}`, color: c.TEXT, fontSize: 13, display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 16 }}>⚠️</span>
                  <span><strong>Salvedad Línea 9:</strong> En periodo lectivo los servicios de mañana y mediodía cuentan con adaptación de horarios escolares.</span>
                </div>
              ) : (
                <p style={{ fontSize: 13, color: MUTED, margin: '10px 2px 0' }}>Periodo no lectivo: sin adaptación de horarios escolares.</p>
              )
            )}

            {notasOrden.length > 0 && (
              <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: c.isDark ? 'rgba(244,114,182,0.10)' : 'rgba(236,72,153,0.07)', border: `1px solid ${c.isDark ? 'rgba(244,114,182,0.35)' : 'rgba(236,72,153,0.3)'}`, color: c.TEXT, fontSize: 13, lineHeight: 1.45 }}>
                {['lectivo', 'junio'].map((t) => {
                  const hs = notasOrden.filter((n) => tipoNota(n) === t).map(textoNota);
                  if (!hs.length) return null;
                  return (
                    <div key={t}>
                      <strong>{t === 'lectivo' ? 'Periodo lectivo y junio' : 'Solo mes de junio'}:</strong> {hs.join(' · ')}
                    </div>
                  );
                })}
                <div style={{ color: MUTED, marginTop: 2 }}>Los horarios se ajustan al periodo elegido; si no hay hora alternativa, la fila se atenúa.</div>
              </div>
            )}

            {/* Glorieta del Hospital: solo se para a ciertas horas (líneas 5 y 11) */}
            {hayVentanaHosp && (
              <div style={{ marginTop: 12 }}>
                <HospitalHabilitado c={c} linea={meta.id} />
              </div>
            )}
          </>
        ) : (
          <p style={{ fontSize: 14, color: MUTED, margin: 0 }}>{datosLinea ? '—' : 'Cargando…'}</p>
        )}

        {/* Media regulación */}
        {ordenActiva && (
          <div style={{ marginTop: 16 }}>
            <button
              type="button"
              onClick={() => setMediaReg((v) => !v)}
              disabled={!puedeMediaReg}
              aria-pressed={mediaRegActiva}
              style={{
                width: '100%',
                minHeight: 48,
                borderRadius: 12,
                border: `2px solid ${mediaRegActiva ? AMARILLO : BORDER}`,
                background: mediaRegActiva ? AMARILLO : CARD,
                color: mediaRegActiva ? '#2b2100' : TEXT,
                fontSize: 16,
                fontWeight: 800,
                fontFamily: FUENTE,
                cursor: puedeMediaReg ? 'pointer' : 'not-allowed',
                opacity: puedeMediaReg ? 1 : 0.5,
              }}
            >
              {mediaRegActiva ? `Media regulación activada (+${minutosMediaReg} min)` : `Media regulación (+${minutosMediaReg || 10} min)`}
            </button>
            <p style={{ fontSize: 13, color: MUTED, margin: '6px 2px 0', lineHeight: 1.4 }}>
              {mediaRegActiva
                ? `Desplazamiento uniforme de +${minutosMediaReg} min aplicado a todos los viajes y descansos del turno.`
                : puedeMediaReg
                  ? `Desplaza todos los viajes y descansos la mitad del intervalo nominal (+${minutosMediaReg} min).`
                  : 'Esta línea no tiene intervalo calculable.'}
            </p>
          </div>
        )}

        {/* Mi turno actual */}
        <button
          type="button"
          onClick={activarMiTurno}
          disabled={!ordenActiva}
          aria-pressed={modoAhora}
          style={{
            width: '100%',
            height: 52,
            marginTop: 14,
            borderRadius: 12,
            border: `2px solid ${R}`,
            background: modoAhora ? 'transparent' : R,
            color: modoAhora ? R : '#fff',
            fontSize: 17,
            fontWeight: 800,
            fontFamily: FUENTE,
            cursor: ordenActiva ? 'pointer' : 'not-allowed',
            opacity: ordenActiva ? 1 : 0.5,
          }}
        >
          {modoAhora ? 'Dejar de seguir mi turno' : 'Mi turno actual'}
        </button>

        {estado && (
          <div
            role="status"
            aria-live="polite"
            style={{
              marginTop: 12,
              background: CARD,
              border: `1px solid ${BORDER}`,
              borderLeft: `5px solid ${R}`,
              borderRadius: 12,
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: TEXT }}>{estado.titulo}</div>
            {estado.detalle && <div style={{ fontSize: 15, color: MUTED, marginTop: 2 }}>{estado.detalle}</div>}
            {noEsHoy && (
              <div style={{ fontSize: 13, color: AVISO, marginTop: 6 }}>
                ⚠ Estás viendo el horario de {textoDia(meta.id, tipoDiaEf)}, que no es el de hoy.
              </div>
            )}
          </div>
        )}

        {/* Relevos de domingos y festivos (hoja «RELEVO -D») */}
        {relevosDomingo.map((r) => (
          <div
            key={r.sc}
            style={{
              marginTop: 12,
              background: AMBAR_SUAVE,
              border: `1.5px solid ${AMARILLO}`,
              borderRadius: 12,
              padding: '10px 14px',
              fontSize: 14,
              lineHeight: 1.45,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800 }}>Relevo en domingos y festivos · {r.sc}</div>
            <div>{limpiarParentesis(r.relevo)}</div>
            <div>{limpiarParentesis(r.fin)}</div>
          </div>
        ))}

        {/* Timeline */}
        <div style={{ marginTop: 20 }}>
          {ordenActiva ? (
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 10, top: 0, bottom: 0, width: 2, background: RAIL }} />
              {elementosTimeline}
            </div>
          ) : errorCarga ? (
            <div
              style={{ background: CARD, border: `1.5px dashed ${BORDER}`, borderRadius: 12, padding: '18px 16px', textAlign: 'center' }}
            >
              <div style={{ fontSize: 17, fontWeight: 700, color: TEXT }}>No se han podido cargar los horarios</div>
              <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>Comprueba la conexión e inténtalo de nuevo.</div>
              <button
                type="button"
                onClick={() => setIntento((n) => n + 1)}
                style={{
                  marginTop: 12,
                  minHeight: 44,
                  padding: '0 18px',
                  borderRadius: 10,
                  border: `2px solid ${R}`,
                  background: 'transparent',
                  color: R,
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: FUENTE,
                  cursor: 'pointer',
                }}
              >
                Reintentar
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: MUTED, fontSize: 15, padding: '24px 0' }}>
              {datosLinea ? 'No hay horarios para esta combinación.' : 'Cargando horarios…'}
            </div>
          )}
        </div>

          </>
        )}

        <div style={{ marginTop: 20, marginBottom: 10, display: 'flex', justifyContent: 'center' }}>
          <AvisarError
            c={c}
            contexto={{
              linea: lineaSeleccionada,
              dia: tipoDiaEf,
              servicio: varMeta?.id,
              orden: ordenActiva?.numero,
              vista,
              sc: scBuscado?.sc || null,
              descripcion: `${lineaSeleccionada === 'N' ? 'Búhos' : `Línea ${lineaSeleccionada}`} · ${textoDia(meta.id, tipoDiaEf)}${ordenActiva?.numero ? ` · ${ordenActiva.numero}º orden` : ''}`,
            }}
          />
        </div>

        <p style={{ fontSize: 12, color: MUTED, marginTop: 8, textAlign: 'center' }}>
          Datos del Libro de Horarios de Referencia. Ante cualquier duda, consulta el libro oficial.
        </p>
      </div>
    </div>
  );
}
