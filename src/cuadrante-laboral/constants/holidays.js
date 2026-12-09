// constants/holidays.js
// Festivos oficiales aplicables al cuadrante: estatales + Castilla y León + Salamanca capital.
// 14 festivos/año. Semana Santa se calcula dinámicamente (algoritmo de Gauss / Computus).
// Regla: si un festivo fijo cae en domingo, se traslada al lunes siguiente.

/**
 * Devuelve el Domingo de Resurrección para un año dado (calendario gregoriano).
 * @param {number} year
 * @returns {Date}
 */
function calcularDomingoResurreccion(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31); // 3 = marzo, 4 = abril
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, mes - 1, dia);
}

function sumarDias(fecha, dias) {
  const copia = new Date(fecha);
  copia.setDate(copia.getDate() + dias);
  return copia;
}

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Si la fecha cae en domingo, la traslada al lunes siguiente y ajusta el nombre.
 * Jueves y Viernes Santo nunca caen en domingo, así que no necesitan pasar por aquí.
 * @param {Date} fecha
 * @param {string} nombre
 * @returns {{fecha: Date, nombre: string}}
 */
function ajustarSiCaeEnDomingo(fecha, nombre) {
  if (fecha.getDay() === 0) {
    return { fecha: sumarDias(fecha, 1), nombre: `${nombre} (trasladado desde domingo)` };
  }
  return { fecha, nombre };
}

/**
 * Calcula el set de festivos (formato 'YYYY-MM-DD') para un año concreto.
 * @param {number} year
 * @returns {Set<string>}
 */
function calcularFestivosDelAnio(year) {
  const domingoResurreccion = calcularDomingoResurreccion(year);
  const juevesSanto = sumarDias(domingoResurreccion, -3);
  const viernesSanto = sumarDias(domingoResurreccion, -2);

  const festivosFijos = [
    { mes: 1, dia: 1, nombre: 'Año Nuevo' },
    { mes: 1, dia: 6, nombre: 'Epifanía del Señor' },
    { mes: 4, dia: 23, nombre: 'Día de Castilla y León' },
    { mes: 5, dia: 1, nombre: 'Fiesta del Trabajo' },
    { mes: 6, dia: 12, nombre: 'San Juan de Sahagún' },
    { mes: 8, dia: 15, nombre: 'Asunción de la Virgen' },
    { mes: 9, dia: 8, nombre: 'Virgen de la Vega' },
    { mes: 10, dia: 12, nombre: 'Fiesta Nacional de España' },
    { mes: 11, dia: 1, nombre: 'Todos los Santos' },
    { mes: 12, dia: 6, nombre: 'Día de la Constitución' },
    { mes: 12, dia: 8, nombre: 'Inmaculada Concepción' },
    { mes: 12, dia: 25, nombre: 'Natividad del Señor' },
  ];

  const set = new Map();
  for (const f of festivosFijos) {
    const fechaOriginal = new Date(year, f.mes - 1, f.dia);
    const { fecha, nombre } = ajustarSiCaeEnDomingo(fechaOriginal, f.nombre);
    set.set(toYMD(fecha), nombre);
  }
  set.set(toYMD(juevesSanto), 'Jueves Santo');
  set.set(toYMD(viernesSanto), 'Viernes Santo');

  return set; // 14 entradas (con traslado si aplica)
}

// Cache por año para no recalcular en cada celda de la rejilla.
const _cache = new Map();

function getFestivosDelAnio(year) {
  if (!_cache.has(year)) {
    _cache.set(year, calcularFestivosDelAnio(year));
  }
  return _cache.get(year);
}

/**
 * ¿Es festivo la fecha dada?
 * @param {string|Date} fecha - 'YYYY-MM-DD' o Date
 * @returns {boolean}
 */
export function esFestivo(fecha) {
  const date = typeof fecha === 'string' ? new Date(fecha + 'T00:00:00') : fecha;
  const mapa = getFestivosDelAnio(date.getFullYear());
  return mapa.has(toYMD(date));
}

/**
 * Nombre del festivo, o null si no lo es. Útil para tooltips en la rejilla.
 * @param {string|Date} fecha
 * @returns {string|null}
 */
export function nombreFestivo(fecha) {
  const date = typeof fecha === 'string' ? new Date(fecha + 'T00:00:00') : fecha;
  const mapa = getFestivosDelAnio(date.getFullYear());
  return mapa.get(toYMD(date)) ?? null;
}

/**
 * Lista completa de festivos de un año, ordenada, para pintar una leyenda o exportar.
 * @param {number} year
 * @returns {{fecha: string, nombre: string}[]}
 */
export function listarFestivosDelAnio(year) {
  const mapa = getFestivosDelAnio(year);
  return Array.from(mapa.entries())
    .map(([fecha, nombre]) => ({ fecha, nombre }))
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
}