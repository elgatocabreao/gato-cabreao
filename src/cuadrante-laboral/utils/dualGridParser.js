// utils/dualGridParser.js
// El modelo de visión solo transcribe dos rejillas (siglas y días) tal cual las ve.
// El cruce fila/columna entre ambas — que es la parte propensa a errores si se le pide
// al modelo que la haga mentalmente — se hace aquí, de forma determinista.

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/**
 * Normaliza el nombre de un mes (quita acentos, pasa a minúsculas) para hacer match robusto
 * contra pequeñas variaciones del OCR (p. ej. "Septiembre" vs "septiembre" vs "setiembre").
 * @param {string} nombre
 */
function normalizarMes(nombre) {
  return (nombre || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, ''); // quita tildes
}

/**
 * Devuelve el índice 0-11 del mes a partir de su nombre en español, o -1 si no se reconoce.
 * @param {string} nombreMes
 */
export function indiceDeMes(nombreMes) {
  const normalizado = normalizarMes(nombreMes);
  const idx = MESES.findIndex((m) => normalizado.startsWith(m.slice(0, 4))); // "sept" cubre "setiembre" también
  return idx;
}

/**
 * Cruza las matrices `codigos` y `dias` de un mes (misma forma filas×7) y devuelve los pares
 * {dia, sigla} para las celdas donde ambas rejillas tienen contenido.
 * @param {string[][]} codigos
 * @param {string[][]} dias
 * @returns {{dia: number, sigla: string}[]}
 */
export function combinarRejillasMes(codigos, dias) {
  const resultado = [];
  const filas = Math.min(codigos.length, dias.length);

  for (let f = 0; f < filas; f++) {
    const filaCodigos = codigos[f] ?? [];
    const filaDias = dias[f] ?? [];
    const columnas = Math.min(filaCodigos.length, filaDias.length, 7);

    for (let c = 0; c < columnas; c++) {
      const diaTexto = (filaDias[c] ?? '').toString().trim();
      const sigla = (filaCodigos[c] ?? '').toString().trim();
      if (!diaTexto || !sigla) continue; // celda en blanco en cualquiera de las dos rejillas

      const dia = parseInt(diaTexto, 10);
      if (!Number.isInteger(dia) || dia < 1 || dia > 31) continue;

      resultado.push({ dia, sigla });
    }
  }

  return resultado;
}

/**
 * Procesa la respuesta completa de la función OCR (`{meses: [...]}`) y la convierte en
 * pares {fecha, sigla} usando el año indicado. Si un mes no se reconoce, se descarta
 * (se puede avisar al usuario por separado con los nombres no reconocidos).
 * @param {{mes: string, codigos: string[][], dias: string[][]}[]} meses
 * @param {number} año
 * @returns {{ filas: {fecha: string, siglaDetectada: string}[], mesesNoReconocidos: string[] }}
 */
export function procesarMesesDetectados(meses, año) {
  const filas = [];
  const mesesNoReconocidos = [];

  for (const bloque of meses) {
    const idxMes = indiceDeMes(bloque.mes);
    if (idxMes === -1) {
      mesesNoReconocidos.push(bloque.mes);
      continue;
    }

    const pares = combinarRejillasMes(bloque.codigos, bloque.dias);
    for (const { dia, sigla } of pares) {
      const fecha = `${año}-${String(idxMes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
      filas.push({ fecha, siglaDetectada: sigla });
    }
  }

  return { filas, mesesNoReconocidos };
}
