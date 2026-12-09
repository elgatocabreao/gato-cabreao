// utils/convenioHorarios.js
// Motor de cómputo horario según convenio. Traduce (categoría + tipo de turno + fecha)
// en horario real y duración en minutos. El plus festivo es una retribución económica:
// NO se computa aquí como tiempo, solo se refleja el hecho de trabajar en festivo si se necesita
// para otros cálculos (ver diasFestivosTrabajados en hoursCalculator.js).

import { esFestivo } from '../constants/holidays';

export const CATEGORIAS = [
  { id: 'agente-unico', nombre: 'Agente único/a oficial 1ª' },
  { id: 'personal-taller', nombre: 'Personal de Taller' },
  { id: 'movilidad-control', nombre: 'Agente de movilidad y control' },
  { id: 'guarda-noche', nombre: 'Guarda de noche' },
  { id: 'guarda-conductor', nombre: 'Guarda-conductor/a' },
  { id: 'auxiliar-venta-ininterrumpido', nombre: 'Auxiliar de ventas (local ininterrumpido 8-21h)' },
  { id: 'auxiliar-venta-interrumpido', nombre: 'Auxiliar de ventas (local interrumpido, personal nuevo/temporal/parcial)' },
  { id: 'oficina', nombre: 'Personal de oficina / Administrativo/a' },
  { id: 'agente-unico-finde-festivo', nombre: 'Agente único/a oficial 1ª — fines de semana y festivo' },
];

// Categorías sin ciclo rotativo oficial: trabajan horario fijo semanal
export const CATEGORIAS_HORARIO_FIJO = new Set([
  'oficina',
  'auxiliar-venta-interrumpido',
]);

// Turnos disponibles por categoría
export const TURNOS_POR_CATEGORIA = {
  'agente-unico': [
    { id: 'M', sigla: 'M', nombre: 'Mañana' },
    { id: 'T', sigla: 'T', nombre: 'Tarde' },
    { id: 'T_ANTICIPADA', sigla: 'T*', nombre: 'Tarde (retirada anticipada de autobuses)' },
  ],
  'personal-taller': [
    { id: 'M', sigla: 'M', nombre: 'Mañana' },
    { id: 'T', sigla: 'T', nombre: 'Tarde' },
    { id: 'T_ANTICIPADA', sigla: 'T*', nombre: 'Tarde (retirada anticipada de autobuses)' },
  ],
  'movilidad-control': [
    { id: 'M', sigla: 'M', nombre: 'Mañana' },
    { id: 'T', sigla: 'T', nombre: 'Tarde' },
    { id: 'JM', sigla: 'JM', nombre: 'Jefe de mañana' },
    { id: 'JT', sigla: 'JT', nombre: 'Jefe de tarde' },
  ],
  'guarda-noche': [
    { id: 'N', sigla: 'N', nombre: 'Guarda de noche' },
  ],
  'guarda-conductor': [
    { id: 'GC', sigla: 'GC', nombre: 'Guarda-conductor/a' },
  ],
  'auxiliar-venta-ininterrumpido': [
    { id: 'M', sigla: 'M', nombre: 'Mañana' },
    { id: 'T', sigla: 'T', nombre: 'Tarde' },
    { id: 'M_VERANO', sigla: 'M☀', nombre: 'Mañana verano (jul-ago)' },
  ],
  'auxiliar-venta-interrumpido': [
    { id: 'J', sigla: 'J', nombre: 'Jornada partida' },
  ],
  oficina: [
    { id: 'M', sigla: 'M', nombre: 'Mañana' },
  ],
  'agente-unico-finde-festivo': [
    { id: 'T', sigla: 'T', nombre: 'Tarde' },
  ],
};

// Turnos universales, iguales para cualquier categoría.
export const TURNOS_UNIVERSALES = [
  { id: 'D', sigla: 'D', nombre: 'Descanso', todoElDia: true },
  { id: 'V', sigla: 'V', nombre: 'Vacaciones', todoElDia: true },
  { id: 'B', sigla: 'B', nombre: 'Baja', todoElDia: false }, 
  { id: 'CAP', sigla: 'CAP', nombre: 'Capacitación', todoElDia: false }, 
];

function esBisiesto(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Clasifica una fecha en 'laborable' | 'sabado' | 'domingo-festivo'.
 */
export function tipoDia(fechaStr) {
  const date = new Date(fechaStr + 'T00:00:00');
  const dow = date.getDay(); // 0 = domingo
  if (dow === 0 || esFestivo(fechaStr)) return 'domingo-festivo';
  if (dow === 6) return 'sabado';
  return 'laborable';
}

function minutosEntre(horaInicio, horaFin) {
  const [h1, m1] = horaInicio.split(':').map(Number);
  const [h2, m2] = horaFin.split(':').map(Number);
  let minutos = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (minutos <= 0) minutos += 24 * 60;
  return minutos;
}

// Horarios de movilidad y control. El jefe de mañana (JM) y el jefe de tarde (JT)
// tienen el mismo horario que M y T; por eso comparten la misma tabla.
const HORARIO_MOVILIDAD_M = {
  laborable: [['06:45', '15:20']],
  sabado: [['07:45', '15:20']],
  'domingo-festivo': [['08:55', '15:20']],
};
const HORARIO_MOVILIDAD_T = {
  laborable: [['15:00', '23:35']],
  sabado: [['15:00', '23:35']],
  'domingo-festivo': [['15:00', '23:35']],
};

// Tabla horaria
const TABLA = {
  'agente-unico': {
    M: {
      laborable: [['06:50', '15:15']],
      sabado: [['07:50', '15:15']],
      'domingo-festivo': [['09:00', '15:15']],
    },
    T: {
      laborable: [['15:05', '23:30']],
      sabado: [['15:05', '23:30']],
      'domingo-festivo': [['15:05', '23:30']],
    },
    T_ANTICIPADA: {
      laborable: [['15:05', '22:20']],
      sabado: [['15:05', '22:20']],
      'domingo-festivo': [['15:05', '22:20']],
    },
  },
  'personal-taller': {
    M: {
      laborable: [['06:50', '15:15']],
      sabado: [['07:50', '15:15']],
      'domingo-festivo': [['09:00', '15:15']],
    },
    T: {
      laborable: [['15:05', '23:30']],
      sabado: [['15:05', '23:30']],
      'domingo-festivo': [['15:05', '23:30']],
    },
    T_ANTICIPADA: {
      laborable: [['15:05', '22:20']],
      sabado: [['15:05', '22:20']],
      'domingo-festivo': [['15:05', '22:20']],
    },
  },
  'movilidad-control': {
    M: HORARIO_MOVILIDAD_M,
    T: HORARIO_MOVILIDAD_T,
    JM: HORARIO_MOVILIDAD_M,
    JT: HORARIO_MOVILIDAD_T,
  },
  'guarda-noche': {
    N: {
      laborable: [['22:20', '07:00']],
      sabado: [['22:20', '07:00']],
      'domingo-festivo': [['22:20', '07:00']],
    },
  },
  'guarda-conductor': {
    GC: {
      laborable: [['22:30', '05:30']],
      sabado: [['22:30', '05:30']],
      'domingo-festivo': [['22:30', '05:30']],
    },
  },
  'auxiliar-venta-ininterrumpido': {
    M: {
      laborable: [['07:45', '14:50']],
      sabado: [['08:15', '14:50']],
    },
    T: {
      laborable: [['14:15', '21:20']],
    },
    M_VERANO: {
      laborable: [['08:00', '14:30']],
      sabado: [['08:30', '14:30']],
    },
  },
  'auxiliar-venta-interrumpido': {
    J: {
      laborable: [['09:50', '14:00'], ['17:00', '20:20']],
    },
  },
  oficina: {
    M: {
      laborable: [['08:00', '15:30']],
    },
  },
  'agente-unico-finde-festivo': {
    T: {
      sabado: [['15:05', '23:30']],
      'domingo-festivo': [['15:05', '23:30']],
    },
  },
};

/**
 * Calcula el horario real y la duración de un turno para una categoría y fecha dadas.
 */
export function calcularHorarioTurno(categoriaId, tipoTurno, fechaStr) {
  const dia = tipoDia(fechaStr);
  const segmentos = TABLA[categoriaId]?.[tipoTurno]?.[dia];
  if (!segmentos) return null;

  const duracionMinutos = segmentos.reduce((acc, [hi, hf]) => acc + minutosEntre(hi, hf), 0);
  return {
    segmentos,
    horaInicio: segmentos[0][0],
    horaFin: segmentos[segmentos.length - 1][1],
    duracionMinutos,
  };
}

/**
 * Cómputo diario del turno "B" (baja).
 */
export function minutosBaja(fechaStr) {
  const date = new Date(fechaStr + 'T00:00:00');
  const year = date.getFullYear();
  const mesDia = (date.getMonth() + 1) * 100 + date.getDate();

  let horasDecimal;
  if (mesDia <= 430) {
    horasDecimal = esBisiesto(year) ? 5.30 : 5.34;
  } else if (mesDia <= 831) {
    horasDecimal = 5.28;
  } else {
    horasDecimal = 5.32;
  }
  return Math.round(horasDecimal * 60);
}