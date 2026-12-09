// El campo `notas` de cada turno se guarda como un único texto en Supabase, con el formato
// "Línea: X · Orden: Y · Relevo: Z · Observaciones: ..." (solo se incluyen los campos rellenados).
// Estas funciones centralizan cómo se construye y se lee ese texto para que DiaModal,
// DiaResumen, CalendarioGrid y la vista de Notas usen siempre el mismo criterio y no se desincronicen.
//
// Compatibilidad: antes DiaModal guardaba los campos separados por saltos de línea en vez de " · ".
// parseNotas entiende los dos formatos, así que las notas ya guardadas siguen leyéndose bien.
// Además, un texto previo a los campos (p. ej. "Cambio voluntario con Juan · Relevo: 316") se
// devuelve en `texto` y construirNotas lo conserva al volver a guardar.

const ETIQUETA = '(?:L[ií]nea|Orden|Relevo|Observaciones)';
// Separador entre campos: " · " (formato actual) o salto de línea (formato antiguo de DiaModal).
const SEPARADOR = '(?:\\s*·\\s*|\\s*\\n\\s*)';

export function parseNotas(notas) {
  const campos = { texto: '', linea: '', orden: '', relevo: '', observaciones: '' };
  if (!notas) return campos;

  // Se crea en cada llamada porque una regex con flag "g" guarda estado (lastIndex).
  const regex = new RegExp(
    '(L[ií]nea|Orden|Relevo|Observaciones):\\s*([\\s\\S]*?)(?=' + SEPARADOR + ETIQUETA + ':|$)',
    'gi'
  );
  let match;
  let primerIndice = -1;
  while ((match = regex.exec(notas)) !== null) {
    if (primerIndice === -1) primerIndice = match.index;
    const clave = match[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const valor = match[2].trim();
    if (clave === 'linea') campos.linea = valor;
    else if (clave === 'orden') campos.orden = valor;
    else if (clave === 'relevo') campos.relevo = valor;
    else if (clave === 'observaciones') campos.observaciones = valor;
  }

  if (primerIndice === -1) {
    // Notas antiguas en texto libre (de antes de tener estos 4 campos): se muestran en Observaciones.
    campos.observaciones = notas;
  } else {
    // Lo que haya antes del primer campo (sin el " · " final que lo separa).
    campos.texto = notas.slice(0, primerIndice).replace(/[\s·]+$/, '').trim();
  }
  return campos;
}

export function construirNotas({ texto = '', linea = '', orden = '', relevo = '', observaciones = '' }) {
  const partes = [];
  if (texto.trim()) partes.push(texto.trim());
  if (linea.trim()) partes.push(`Línea: ${linea.trim()}`);
  if (orden.trim()) partes.push(`Orden: ${orden.trim()}`);
  if (relevo.trim()) partes.push(`Relevo: ${relevo.trim()}`);
  if (observaciones.trim()) partes.push(`Observaciones: ${observaciones.trim()}`);
  return partes.length ? partes.join(' · ') : null;
}

export function extraerRelevo(notas) {
  return parseNotas(notas).relevo || null;
}