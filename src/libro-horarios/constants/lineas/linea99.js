// src/libro-horarios/constants/lineas/linea99.js
//
// Cuadro de Horarios Oficial Feria Agropecuaria (SALAMAQ)
// Recorrido: Plaza San Julián - Recinto Ferial
// Nº de Línea, de Cartel y de Expendedora: 99
// Fechas: Desde el primer jueves de septiembre hasta el lunes ambos inclusive.

export default {
  id: 99,
  nombre: "Especial Feria Agropecuaria (SALAMAQ)",
  cabecera: "S. Julián",
  paradas: {
    "S. Julián": {
      codigo: "S. Julián",
      nombre: "Plaza de San Julián"
    },
    "R.F.": {
      codigo: "R.F.",
      nombre: "Recinto Ferial de Salamanca"
    }
  },
  dias: {
    "L-V": {
      diaTexto: "FERIA AGROPECUARIA (SALAMAQ)",
      variantes: [
        {
          id: "base",
          etiqueta: "3 autobuses (Cada 20 min)",
          autobuses: 3,
          ordenes: [
            {
              numero: 1,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "10:15", inicio: true, nota: "Comienza en Avda. Italia (Picadilly) para trabajadores y expositores" }, { parada: "R.F.", hora: "10:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "11:20", inicio: true }, { parada: "R.F.", hora: "11:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "12:20", inicio: true }, { parada: "R.F.", hora: "12:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "13:20", inicio: true }, { parada: "R.F.", hora: "13:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "14:20", inicio: true }, { parada: "R.F.", hora: "14:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "15:20", inicio: true }, { parada: "R.F.", hora: "15:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "16:20", inicio: true }, { parada: "R.F.", hora: "16:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "17:20", inicio: true }, { parada: "R.F.", hora: "17:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "18:20", inicio: true }, { parada: "R.F.", hora: "18:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "19:20", inicio: true }, { parada: "R.F.", hora: "19:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "20:20", inicio: true, nota: "Horario punta: carga rápida en Feria" }, { parada: "R.F.", hora: "20:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "21:20", inicio: true, nota: "Horario punta: carga rápida en Feria" }, { parada: "R.F.", hora: "21:40", nota: "Viaje especial trabajadores/expositores" }] },
                { tipo: "marca", marca: "C", parada: "R.F.", detalle: "21:40 Retirada a Cocheras" }
              ]
            },
            {
              numero: 2,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "10:40", inicio: true }, { parada: "R.F.", hora: "11:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "11:40", inicio: true }, { parada: "R.F.", hora: "12:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "12:40", inicio: true }, { parada: "R.F.", hora: "13:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "13:40", inicio: true }, { parada: "R.F.", hora: "14:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "14:40", inicio: true }, { parada: "R.F.", hora: "15:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "15:40", inicio: true }, { parada: "R.F.", hora: "16:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "16:40", inicio: true }, { parada: "R.F.", hora: "17:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "17:40", inicio: true }, { parada: "R.F.", hora: "18:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "18:40", inicio: true }, { parada: "R.F.", hora: "19:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "19:40", inicio: true }, { parada: "R.F.", hora: "20:10" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "20:40", inicio: true, nota: "Horario punta: carga rápida en Feria" }, { parada: "R.F.", hora: "21:10" }] },
                { tipo: "marca", marca: "C", parada: "R.F.", detalle: "21:10 Retirada a Cocheras" }
              ]
            },
            {
              numero: 3,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "11:00", inicio: true }, { parada: "R.F.", hora: "11:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "12:00", inicio: true }, { parada: "R.F.", hora: "12:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "13:00", inicio: true }, { parada: "R.F.", hora: "13:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "14:00", inicio: true }, { parada: "R.F.", hora: "14:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "15:00", inicio: true }, { parada: "R.F.", hora: "15:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "16:00", inicio: true }, { parada: "R.F.", hora: "16:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "17:00", inicio: true }, { parada: "R.F.", hora: "17:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "18:00", inicio: true }, { parada: "R.F.", hora: "18:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "19:00", inicio: true }, { parada: "R.F.", hora: "19:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "20:00", inicio: true, nota: "Horario punta: carga rápida en Feria" }, { parada: "R.F.", hora: "20:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "S. Julián", hora: "21:00", inicio: true, nota: "Horario punta: carga rápida en Feria" }, { parada: "R.F.", hora: "21:35" }] },
                { tipo: "marca", marca: "C", parada: "R.F.", detalle: "21:35 Retirada a Cocheras" }
              ]
            }
          ]
        }
      ]
    }
  },
  nota: "Línea 99 Feria Salamaq: servicio gratuito desde el primer jueves de septiembre hasta el lunes ambos inclusive."
};
