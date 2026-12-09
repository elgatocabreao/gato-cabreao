// src/rutasBusData.js
// Rutas de bus de personal (Plantilla de ejemplo de código abierto)
// Sustituye o amplía estas rutas con las paradas reales de tu centro de trabajo.

export const DIAS_SEMANA = [
  { id: 'lunes',    label: 'Lun', labelLargo: 'Lunes' },
  { id: 'martes',   label: 'Mar', labelLargo: 'Martes' },
  { id: 'miercoles',label: 'Mié', labelLargo: 'Miércoles' },
  { id: 'jueves',   label: 'Jue', labelLargo: 'Jueves' },
  { id: 'viernes',  label: 'Vie', labelLargo: 'Viernes' },
  { id: 'sabado',   label: 'Sáb', labelLargo: 'Sábado' },
  { id: 'domingo',  label: 'Dom', labelLargo: 'Domingo' },
];

export const DIA_A_NUMERO = {
  lunes: 0, martes: 1, miercoles: 2, jueves: 3, viernes: 4, sabado: 5, domingo: 6,
};

export const RUTAS = [
  {
    id: 'recogida-ejemplo-1',
    nombre: 'Ruta 1 (Ejemplo)',
    tipo: 'entrada',
    categoria: 'recogida',
    horarioLV: '06:00',
    horarioSab: '07:00',
    horarioDom: null,
    distanciaKm: 12.5,
    paradas: [
      'Estación Central',
      'Plaza Mayor',
      'Avenida de la Constitución',
      'Polígono Industrial - Cocheras',
    ],
    mapa: null,
    color: '#3B82F6',
    diasActiva: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'],
  },
  {
    id: 'reparto-ejemplo-1',
    nombre: 'Ruta Salida (Ejemplo)',
    tipo: 'salida',
    categoria: 'reparto',
    horarioLV: '23:30',
    horarioSab: '23:30',
    horarioDom: '23:30',
    distanciaKm: 14.0,
    paradas: [
      'Cocheras - Salida',
      'Avenida de la Constitución',
      'Plaza Mayor',
      'Estación Central',
    ],
    mapa: null,
    color: '#10B981',
    diasActiva: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'],
  },
];

export function rutasActivasParaDia(diaId) {
  return RUTAS.filter((r) => r.diasActiva.includes(diaId));
}

export function buscarParadas(texto) {
  const q = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (!q.trim()) return [];
  const resultados = [];
  RUTAS.forEach((ruta) => {
    ruta.paradas.forEach((parada, idx) => {
      const normalizada = parada.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (normalizada.includes(q)) {
        resultados.push({ ruta, parada, orden: idx + 1 });
      }
    });
  });
  return resultados;
}
