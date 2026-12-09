// src/libro-horarios/constants/ecoRaya.js
//
// Línea 699 «Especial ECO RAYA». Se muestra igual que la línea 99 (Feria Agropecuaria):
// pantalla de línea con día, órdenes, tarjetas de horario y «Fin de línea» (C).
// Cabeceras: Recinto Ferial (Eco Raya) y Plaza San Julián.
//
// Cada autobús repite el circuito cada hora: sale de Plaza San Julián, sale del Recinto Ferial 30 min después,
// y vuelve a San Julián. La última salida de cada orden es del Recinto Ferial y la línea acaba (C) en San Julián.
//   Orden 1: San Julián 10:30 · Recinto Ferial 11:00 … última salida del Recinto Ferial 21:00
//   Orden 2: San Julián 10:50 · Recinto Ferial 11:20 … última salida del Recinto Ferial 21:20
//   Orden 3: San Julián 11:10 · Recinto Ferial 11:40 … última salida del Recinto Ferial 20:40
// Para cambiar un horario basta con tocar los tres datos de `crearOrden` más abajo.

const SJ = 'SJ'; // Plaza San Julián
const RF = 'RF'; // Recinto Ferial (Eco Raya)
const MINUTOS_SJ_A_RF = 30; // de la salida de San Julián a la salida del Recinto Ferial
const MINUTOS_CIRCUITO = 60; // un autobús repite el circuito cada hora

const aMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const aHHMM = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

function crearOrden(numero, primeraSalidaSJ, ultimaSalidaRF) {
  const inicio = aMinutos(primeraSalidaSJ);
  const fin = aMinutos(ultimaSalidaRF);
  const bloques = [];
  for (let sj = inicio; sj + MINUTOS_SJ_A_RF <= fin; sj += MINUTOS_CIRCUITO) {
    bloques.push({
      tipo: 'viaje',
      pasos: [
        { parada: SJ, hora: aHHMM(sj), ...(sj === inicio ? { inicio: true } : {}) },
        { parada: RF, hora: aHHMM(sj + MINUTOS_SJ_A_RF) },
      ],
    });
  }
  bloques.push({ tipo: 'marca', marca: 'C', parada: SJ });
  return { numero, bloques };
}

// Metadatos (como LINEAS_META): día único «L-D» y un solo servicio
export const LINEAS_EXTRA = [
  {
    id: 699,
    nombre: 'Recinto Ferial (Eco Raya) - Plaza San Julián',
    dias: [{ clave: 'L-D', variantes: [{ id: 'base', etiqueta: 'Servicio completo' }] }],
  },
];

// Datos completos (como lo que devuelve cargarLinea)
const DATOS_EXTRA = {
  699: {
    cabecera: SJ,
    paradas: {
      [SJ]: { nombre: 'Plaza San Julián' },
      [RF]: { nombre: 'Recinto Ferial (Eco Raya)' },
    },
    dias: {
      'L-D': {
        variantes: [
          {
            id: 'base',
            ordenes: [crearOrden(1, '10:30', '21:00'), crearOrden(2, '10:50', '21:20'), crearOrden(3, '11:10', '20:40')],
          },
        ],
      },
    },
  },
};

// Devuelve una promesa con los datos si la línea es una de estas, o null si no (entonces se usa cargarLinea)
export const cargarLineaExtra = (id) => (DATOS_EXTRA[id] ? Promise.resolve(DATOS_EXTRA[id]) : null);