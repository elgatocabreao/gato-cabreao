// src/libro-horarios/constants/lineas/linea96.js
//
// Cuadro de Horarios Oficial de Todos los Santos (Línea 4 reforzada)
// Recorrido: Cementerio - Los Toreses (Órdenes 1 al 4) y Cementerio - Alto del Rollo (Órdenes 5 y 6)
// Paso intermedio: Gran Vía 38 (San Julián) dir. Cementerio / Gran Vía 45 dir. Toreses o Alto del Rollo.
// Día 1 de Noviembre - Todos los Santos
// Frecuencia: Cada 12 minutos con 6 autobuses.
// Los órdenes 5º y 6º son los dos coches que se añaden ese día como refuerzo.

export default {
  id: 96,
  nombre: "Especial Todos los Santos",
  cabecera: "Cem",
  paradas: {
    "Cem": {
      codigo: "Cem",
      nombre: "Cementerio"
    },
    "Tor.": {
      codigo: "Tor.",
      nombre: "Los Toreses"
    },
    "Rollo": {
      codigo: "Rollo",
      nombre: "Alto del Rollo"
    },
    "G. Vía 38": {
      codigo: "G. Vía 38",
      nombre: "Gran Vía 38 (San Julián)"
    },
    "G. Vía 45": {
      codigo: "G. Vía 45",
      nombre: "Gran Vía 45"
    }
  },
  dias: {
    "Dom/Fest": {
      diaTexto: "1 DE NOVIEMBRE - TODOS LOS SANTOS",
      variantes: [
        {
          id: "base",
          etiqueta: "6 autobuses (Cada 12 min)",
          autobuses: 6,
          ordenes: [
            {
              numero: 1,
              bloques: [
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "09:50", inicio: true }, { parada: "Cem", hora: "10:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "11:02", inicio: true }, { parada: "Cem", hora: "11:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "12:14", inicio: true }, { parada: "Cem", hora: "12:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "13:26", inicio: true }, { parada: "Cem", hora: "14:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "14:38", inicio: true }, { parada: "Cem", hora: "15:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "15:50", inicio: true }, { parada: "Cem", hora: "16:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "17:02", inicio: true }, { parada: "Cem", hora: "17:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "18:14", inicio: true }, { parada: "Cem", hora: "18:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "19:25", inicio: true }, { parada: "Cem", hora: "19:59" }] },
                { tipo: "descanso", n: 6, desde: "19:59", hasta: "20:14", parada: "Cem", detalle: "6º DESCANSO: 19:59 a 20:14 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "20:50", inicio: true }, { parada: "Cem", hora: "21:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "22:02", inicio: true }, { parada: "Cem", hora: "22:38" }] },
                { tipo: "marca", marca: "C", parada: "Cem", detalle: "22:38 Retirada a Cocheras" }
              ]
            },
            {
              numero: 2,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "G. Vía 45", hora: "09:44", inicio: true }, { parada: "Tor.", hora: "10:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "10:02", inicio: true }, { parada: "Cem", hora: "10:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "11:14", inicio: true }, { parada: "Cem", hora: "11:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "12:26", inicio: true }, { parada: "Cem", hora: "13:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "13:38", inicio: true }, { parada: "Cem", hora: "14:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "14:50", inicio: true }, { parada: "Cem", hora: "15:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "16:02", inicio: true }, { parada: "Cem", hora: "16:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "17:14", inicio: true }, { parada: "Cem", hora: "17:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "18:25", inicio: true }, { parada: "Cem", hora: "18:59" }] },
                { tipo: "descanso", n: 1, desde: "18:59", hasta: "19:14", parada: "Cem", detalle: "1º DESCANSO: 18:59 a 19:14 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "19:50", inicio: true }, { parada: "Cem", hora: "20:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "21:02", inicio: true }, { parada: "Cem", hora: "21:38" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Tor.", hora: "22:14", inicio: true }, { parada: "G. Vía 38", hora: "22:32" }] },
                { tipo: "marca", marca: "C", parada: "G. Vía 38", detalle: "22:32 Retirada a Cocheras" }
              ]
            },
            {
              numero: 3,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "G. Vía 45", hora: "09:56", inicio: true }, { parada: "Tor.", hora: "10:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "10:14", inicio: true }, { parada: "Cem", hora: "10:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "11:26", inicio: true }, { parada: "Cem", hora: "12:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "12:38", inicio: true }, { parada: "Cem", hora: "13:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "13:50", inicio: true }, { parada: "Cem", hora: "14:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "15:02", inicio: true }, { parada: "Cem", hora: "15:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "16:14", inicio: true }, { parada: "Cem", hora: "16:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "17:26", inicio: true }, { parada: "Cem", hora: "18:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "18:37", inicio: true }, { parada: "Cem", hora: "19:11" }] },
                { tipo: "descanso", n: 2, desde: "19:11", hasta: "19:26", parada: "Cem", detalle: "2º DESCANSO: 19:11 a 19:26 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "20:02", inicio: true }, { parada: "Cem", hora: "20:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "21:14", inicio: true }, { parada: "Cem", hora: "21:50" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Tor.", hora: "22:30", inicio: true }, { parada: "G. Vía 38", hora: "22:45" }] },
                { tipo: "marca", marca: "C", parada: "G. Vía 38", detalle: "22:45 Retirada a Cocheras" }
              ]
            },
            {
              numero: 4,
              bloques: [
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Cem", hora: "09:50", inicio: true }, { parada: "G. Vía 45", hora: "10:02" }, { parada: "Tor.", hora: "10:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "10:26", inicio: true }, { parada: "Cem", hora: "11:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "11:38", inicio: true }, { parada: "Cem", hora: "12:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "12:50", inicio: true }, { parada: "Cem", hora: "13:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "14:02", inicio: true }, { parada: "Cem", hora: "14:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "15:14", inicio: true }, { parada: "Cem", hora: "15:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "16:26", inicio: true }, { parada: "Cem", hora: "17:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "17:38", inicio: true }, { parada: "Cem", hora: "18:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "18:49", inicio: true }, { parada: "Cem", hora: "19:23" }] },
                { tipo: "descanso", n: 3, desde: "19:23", hasta: "19:38", parada: "Cem", detalle: "3º DESCANSO: 19:23 a 19:38 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "20:14", inicio: true }, { parada: "Cem", hora: "20:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Tor.", hora: "21:26", inicio: true }, { parada: "Cem", hora: "22:02" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Cem", hora: "22:02", inicio: true }, { parada: "Tor.", hora: "22:38" }] },
                { tipo: "marca", marca: "C", parada: "Tor.", detalle: "22:38 Retirada a Cocheras" }
              ]
            },
            {
              numero: 5,
              esRefuerzo: true,
              bloques: [
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "G. Vía 38", hora: "09:44", inicio: true }, { parada: "Cem", hora: "10:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "10:38", inicio: true }, { parada: "Cem", hora: "11:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "11:50", inicio: true }, { parada: "Cem", hora: "12:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "13:02", inicio: true }, { parada: "Cem", hora: "13:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "14:14", inicio: true }, { parada: "Cem", hora: "14:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "15:26", inicio: true }, { parada: "Cem", hora: "16:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "16:38", inicio: true }, { parada: "Cem", hora: "17:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "17:50", inicio: true }, { parada: "Cem", hora: "18:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "19:01", inicio: true }, { parada: "Cem", hora: "19:35" }] },
                { tipo: "descanso", n: 4, desde: "19:35", hasta: "19:50", parada: "Cem", detalle: "4º DESCANSO: 19:35 a 19:50 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "20:26", inicio: true }, { parada: "Cem", hora: "21:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "21:38", inicio: true }, { parada: "Cem", hora: "22:14" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Cem", hora: "22:14", inicio: true }, { parada: "G. Vía 45", hora: "22:32" }] },
                { tipo: "marca", marca: "C", parada: "G. Vía 45", detalle: "22:32 Retirada a Cocheras" }
              ]
            },
            {
              numero: 6,
              esRefuerzo: true,
              bloques: [
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "G. Vía 38", hora: "09:56", inicio: true }, { parada: "Cem", hora: "10:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "10:50", inicio: true }, { parada: "Cem", hora: "11:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "12:02", inicio: true }, { parada: "Cem", hora: "12:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "13:14", inicio: true }, { parada: "Cem", hora: "13:50" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "14:26", inicio: true }, { parada: "Cem", hora: "15:02" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "15:38", inicio: true }, { parada: "Cem", hora: "16:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "16:50", inicio: true }, { parada: "Cem", hora: "17:26" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "18:02", inicio: true }, { parada: "Cem", hora: "18:38" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "19:13", inicio: true }, { parada: "Cem", hora: "19:47" }] },
                { tipo: "descanso", n: 5, desde: "19:47", hasta: "20:02", parada: "Cem", detalle: "5º DESCANSO: 19:47 a 20:02 en Cementerio" },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "20:38", inicio: true }, { parada: "Cem", hora: "21:14" }] },
                { tipo: "viaje", direccion: "vuelta", pasos: [{ parada: "Rollo", hora: "21:50", inicio: true }, { parada: "Cem", hora: "22:30" }] },
                { tipo: "viaje", direccion: "ida", pasos: [{ parada: "Cem", hora: "22:30", inicio: true }, { parada: "G. Vía 45", hora: "22:45" }] },
                { tipo: "marca", marca: "C", parada: "G. Vía 45", detalle: "22:45 Retirada a Cocheras" }
              ]
            }
          ]
        }
      ]
    }
  },
  nota: "Refuerzo especial 1 de Noviembre: cada 12 min con 6 coches. Órdenes 1 al 4 cabeceras Cementerio y Los Toreses; órdenes 5 y 6 (refuerzo) cabeceras Cementerio y Alto del Rollo. Parada intermedia: Gran Vía 38 (San Julián) dir. Cementerio / Gran Vía 45 dir. Toreses o Alto del Rollo."
};
