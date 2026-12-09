// src/libro-horarios/constants/horariosData.js
//
// Punto de entrada único de los datos del Libro de Horarios.
// Los datos de cada línea se generan con scripts/extraer-libro.py y se descargan bajo demanda
// (un chunk por línea): aquí solo viven los metadatos ligeros.
//
//   LINEAS_META     → filtros (líneas, tipos de día, variantes) sin descargar horarios
//   cargarLinea(id) → Promise con la línea completa (se cachea en memoria)
//   INDICE_SC       → códigos SC → línea / día / variante / orden / turno
//   LIMITE_RELEVO, PARADAS_RELEVO, RELEVOS_DOMINGO → datos de relevos
//   RECORRIDOS, SERVICIOS_ESPECIALES → paradas, horario general y frecuencias (Plan Director)

export { LINEAS_META, cargarLinea } from './lineas/index';
export { INDICE_SC } from './indiceSC';
export { LIMITE_RELEVO, PARADAS_RELEVO, RELEVOS_DOMINGO } from './relevos';
export { RECORRIDOS, SERVICIOS_ESPECIALES } from './recorridos';

export const TIPOS_DIA = ['L-V', 'Sábados', 'Dom/Fest'];
