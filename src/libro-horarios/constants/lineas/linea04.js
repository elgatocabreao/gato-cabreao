// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 4,
  "nombre": "Cementerio - Puente Ladrillo",
  "cabecera": "Cem",
  "paradas": {
    "Cem": {
      "codigo": "Cem",
      "nombre": "Cementerio"
    },
    "P.L.": {
      "codigo": "P.L.",
      "nombre": "Puente Ladrillo"
    },
    "G. Vía": {
      "codigo": "G. Vía",
      "nombre": "Gran Vía"
    },
    "Tor.": {
      "codigo": "Tor.",
      "nombre": "Los Toreses"
    },
    "Rollo": {
      "codigo": "Rollo",
      "nombre": "Alto del Rollo"
    },
    "G. Vía 38": {
      "codigo": "G. Vía 38",
      "nombre": "Gran Vía 38 (San Julián)"
    },
    "G. Vía 45": {
      "codigo": "G. Vía 45",
      "nombre": "Gran Vía 45"
    }
  },
  "dias": {
    "L-V": {
      "diaTexto": "LUNES A VIERNES",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "8 autobuses",
          "autobuses": 8,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:35"}, {"parada": "P.L.", "hora": "09:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:05"}, {"parada": "P.L.", "hora": "10:45"}]},
                {"tipo": "descanso", "n": 8, "desde": "11:20", "hasta": "11:35", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:35", "inicio": true}, {"parada": "P.L.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:55"}, {"parada": "P.L.", "hora": "13:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:15"}, {"parada": "P.L.", "hora": "14:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:35"}, {"parada": "P.L.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:05"}, {"parada": "P.L.", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 8, "desde": "18:20", "hasta": "18:35", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:35", "inicio": true}, {"parada": "P.L.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:55"}, {"parada": "P.L.", "hora": "20:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:15"}, {"parada": "P.L.", "hora": "21:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC31",
                "tarde": "SC32"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:25", "inicio": true}, {"parada": "P.L.", "hora": "08:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:45"}, {"parada": "P.L.", "hora": "09:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:05", "hasta": "10:20", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:20", "inicio": true}, {"parada": "G. Vía", "hora": "10:40"}, {"parada": "P.L.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:45"}, {"parada": "P.L.", "hora": "12:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:05"}, {"parada": "P.L.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:25"}, {"parada": "P.L.", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:45"}, {"parada": "P.L.", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:05", "hasta": "17:20", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:20", "inicio": true}, {"parada": "G. Vía", "hora": "17:40"}, {"parada": "P.L.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:45"}, {"parada": "P.L.", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:05"}, {"parada": "P.L.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:25"}, {"parada": "P.L.", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC33",
                "tarde": "SC34"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:35"}, {"parada": "P.L.", "hora": "08:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:55"}, {"parada": "P.L.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:20", "hasta": "10:35", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:35", "inicio": true}, {"parada": "P.L.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:55"}, {"parada": "P.L.", "hora": "12:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:15"}, {"parada": "P.L.", "hora": "13:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:35"}, {"parada": "P.L.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:55"}, {"parada": "P.L.", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:20", "hasta": "17:35", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:35", "inicio": true}, {"parada": "P.L.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:55"}, {"parada": "P.L.", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:15"}, {"parada": "P.L.", "hora": "20:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:35"}, {"parada": "P.L.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC35",
                "tarde": "SC36"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:45"}, {"parada": "P.L.", "hora": "08:28"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:05"}, {"parada": "P.L.", "hora": "09:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:05"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:30", "hasta": "10:45", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:45", "inicio": true}, {"parada": "P.L.", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:05"}, {"parada": "P.L.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:25"}, {"parada": "P.L.", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:45"}, {"parada": "P.L.", "hora": "15:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:05"}, {"parada": "P.L.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:05"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:30", "hasta": "17:45", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:45", "inicio": true}, {"parada": "P.L.", "hora": "18:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:05"}, {"parada": "P.L.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:25"}, {"parada": "P.L.", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:45"}, {"parada": "P.L.", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC37",
                "tarde": "SC38"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:55"}, {"parada": "P.L.", "hora": "08:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:15"}, {"parada": "P.L.", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:40", "hasta": "10:55", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:55", "inicio": true}, {"parada": "P.L.", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:15"}, {"parada": "P.L.", "hora": "12:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:35"}, {"parada": "P.L.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:55"}, {"parada": "P.L.", "hora": "15:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:15"}, {"parada": "P.L.", "hora": "16:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:40", "hasta": "17:55", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:55", "inicio": true}, {"parada": "P.L.", "hora": "18:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:15"}, {"parada": "P.L.", "hora": "19:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:35"}, {"parada": "P.L.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:55"}, {"parada": "P.L.", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC39",
                "tarde": "SC40"
              }
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:05"}, {"parada": "P.L.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:25"}, {"parada": "P.L.", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:25"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:50", "hasta": "11:05", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:05", "inicio": true}, {"parada": "P.L.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:25"}, {"parada": "P.L.", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:45"}, {"parada": "P.L.", "hora": "14:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:05"}, {"parada": "P.L.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:25"}, {"parada": "P.L.", "hora": "17:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:25"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:50", "hasta": "18:05", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:05", "inicio": true}, {"parada": "P.L.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:25"}, {"parada": "P.L.", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:45"}, {"parada": "P.L.", "hora": "21:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:05"}, {"parada": "P.L.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC41",
                "tarde": "SC42"
              }
            },
            {
              "numero": 7,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:15"}, {"parada": "P.L.", "hora": "08:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:35"}, {"parada": "P.L.", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:35"}]},
                {"tipo": "descanso", "n": 6, "desde": "11:00", "hasta": "11:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:15", "inicio": true}, {"parada": "P.L.", "hora": "11:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:35"}, {"parada": "P.L.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:55"}, {"parada": "P.L.", "hora": "14:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:15"}, {"parada": "P.L.", "hora": "15:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:35"}, {"parada": "P.L.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:35"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:00", "hasta": "18:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:15", "inicio": true}, {"parada": "P.L.", "hora": "18:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:35"}, {"parada": "P.L.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:55"}, {"parada": "P.L.", "hora": "21:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:15"}, {"parada": "G. Vía", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC43",
                "tarde": "SC44"
              }
            },
            {
              "numero": 8,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:25", "inicio": true}, {"parada": "P.L.", "hora": "07:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:25"}, {"parada": "P.L.", "hora": "09:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:50"}, {"parada": "P.L.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:50"}]},
                {"tipo": "descanso", "n": 7, "desde": "11:10", "hasta": "11:25", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:25", "inicio": true}, {"parada": "P.L.", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:45"}, {"parada": "P.L.", "hora": "13:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:05"}, {"parada": "P.L.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:25"}, {"parada": "P.L.", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:50"}, {"parada": "P.L.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:50"}]},
                {"tipo": "descanso", "n": 7, "desde": "18:10", "hasta": "18:25", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:25", "inicio": true}, {"parada": "P.L.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:45"}, {"parada": "P.L.", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:05"}, {"parada": "P.L.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:25"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC45",
                "tarde": "SC46"
              }
            }
          ]
        },
        {
          "id": "7bus",
          "etiqueta": "7 autobuses",
          "autobuses": 7,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:25"}, {"parada": "P.L.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:40"}, {"parada": "G. Vía", "hora": "09:56"}, {"parada": "P.L.", "hora": "10:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:31"}]},
                {"tipo": "descanso", "n": 6, "desde": "10:50", "hasta": "11:05", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:05", "inicio": true}, {"parada": "G. Vía", "hora": "11:19"}, {"parada": "P.L.", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:15"}, {"parada": "P.L.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:25"}, {"parada": "P.L.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:35"}, {"parada": "P.L.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:45"}, {"parada": "P.L.", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:55"}, {"parada": "G. Vía", "hora": "17:11"}, {"parada": "P.L.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:46"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:05", "hasta": "18:20", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:20", "inicio": true}, {"parada": "G. Vía", "hora": "18:36"}, {"parada": "P.L.", "hora": "18:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:35"}, {"parada": "P.L.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:45"}, {"parada": "P.L.", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:55"}, {"parada": "P.L.", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ]
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:25", "inicio": true}, {"parada": "P.L.", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:35"}, {"parada": "P.L.", "hora": "09:08"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:28"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:50"}, {"parada": "G. Vía", "hora": "10:06"}, {"parada": "P.L.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:41"}]},
                {"tipo": "descanso", "n": 7, "desde": "11:00", "hasta": "11:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:15", "inicio": true}, {"parada": "G. Vía", "hora": "11:31"}, {"parada": "P.L.", "hora": "11:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:25"}, {"parada": "P.L.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:35"}, {"parada": "P.L.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:45"}, {"parada": "P.L.", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:55"}, {"parada": "P.L.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:05"}, {"parada": "G. Vía", "hora": "17:21"}, {"parada": "P.L.", "hora": "17:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:56"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:15", "hasta": "18:30", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:30", "inicio": true}, {"parada": "G. Vía", "hora": "18:46"}, {"parada": "P.L.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:45"}, {"parada": "P.L.", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:55"}, {"parada": "P.L.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:05"}, {"parada": "P.L.", "hora": "22:43"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:35"}, {"parada": "P.L.", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:45"}, {"parada": "G. Vía", "hora": "08:59"}, {"parada": "P.L.", "hora": "09:16"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:32"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:50", "hasta": "10:05", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:05", "inicio": true}, {"parada": "G. Vía", "hora": "10:19"}, {"parada": "P.L.", "hora": "10:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:25"}, {"parada": "P.L.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:35"}, {"parada": "P.L.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:45"}, {"parada": "P.L.", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:55"}, {"parada": "P.L.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:05"}, {"parada": "P.L.", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:15"}, {"parada": "G. Vía", "hora": "17:31"}, {"parada": "P.L.", "hora": "17:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:06"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:25", "hasta": "18:40", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:40", "inicio": true}, {"parada": "G. Vía", "hora": "18:56"}, {"parada": "P.L.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:55"}, {"parada": "P.L.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:05"}, {"parada": "P.L.", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:15"}, {"parada": "P.L.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:45"}, {"parada": "P.L.", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:55"}, {"parada": "G. Vía", "hora": "09:11"}, {"parada": "P.L.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:46"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:05", "hasta": "10:20", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:20", "inicio": true}, {"parada": "G. Vía", "hora": "10:36"}, {"parada": "P.L.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:35"}, {"parada": "P.L.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:45"}, {"parada": "P.L.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:55"}, {"parada": "P.L.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:05"}, {"parada": "P.L.", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:15"}, {"parada": "P.L.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:25"}, {"parada": "G. Vía", "hora": "17:41"}, {"parada": "P.L.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:17"}]},
                {"tipo": "descanso", "n": 5, "desde": "18:38", "hasta": "18:53", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:53", "inicio": true}, {"parada": "G. Vía", "hora": "19:08"}, {"parada": "P.L.", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:05"}, {"parada": "P.L.", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:15"}, {"parada": "P.L.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:25"}, {"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ]
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:55"}, {"parada": "P.L.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:05"}, {"parada": "G. Vía", "hora": "09:40"}, {"parada": "P.L.", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:56"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:15", "hasta": "10:30", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:30", "inicio": true}, {"parada": "G. Vía", "hora": "10:46"}, {"parada": "P.L.", "hora": "11:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:45"}, {"parada": "P.L.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:55"}, {"parada": "P.L.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:05"}, {"parada": "P.L.", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:15"}, {"parada": "P.L.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:25"}, {"parada": "P.L.", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:40"}, {"parada": "G. Vía", "hora": "17:55"}, {"parada": "P.L.", "hora": "18:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:29"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:48", "hasta": "19:03", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:03", "inicio": true}, {"parada": "G. Vía", "hora": "19:18"}, {"parada": "P.L.", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:15"}, {"parada": "P.L.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:25"}, {"parada": "P.L.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ]
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:05"}, {"parada": "P.L.", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:15"}, {"parada": "G. Vía", "hora": "09:31"}, {"parada": "P.L.", "hora": "09:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:06"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:25", "hasta": "10:40", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:40", "inicio": true}, {"parada": "G. Vía", "hora": "10:56"}, {"parada": "P.L.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:55"}, {"parada": "P.L.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:05"}, {"parada": "P.L.", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:15"}, {"parada": "P.L.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:25"}, {"parada": "P.L.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:35"}, {"parada": "G. Vía", "hora": "16:52"}, {"parada": "P.L.", "hora": "17:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:55"}, {"parada": "G. Vía", "hora": "18:09"}, {"parada": "P.L.", "hora": "18:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:41"}]},
                {"tipo": "descanso", "n": 7, "desde": "19:00", "hasta": "19:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:15", "inicio": true}, {"parada": "G. Vía", "hora": "19:31"}, {"parada": "P.L.", "hora": "19:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:25"}, {"parada": "P.L.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:35"}, {"parada": "P.L.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 7,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:25", "inicio": true}, {"parada": "P.L.", "hora": "07:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:15"}, {"parada": "P.L.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:25"}, {"parada": "G. Vía", "hora": "09:41"}, {"parada": "P.L.", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:16"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:35", "hasta": "10:50", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:50", "inicio": true}, {"parada": "G. Vía", "hora": "11:06"}, {"parada": "P.L.", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:05"}, {"parada": "P.L.", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:15"}, {"parada": "P.L.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:25"}, {"parada": "P.L.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:35"}, {"parada": "P.L.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:45"}, {"parada": "G. Vía", "hora": "17:01"}, {"parada": "P.L.", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:36"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:55", "hasta": "18:10", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:10", "inicio": true}, {"parada": "G. Vía", "hora": "18:24"}, {"parada": "P.L.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:25"}, {"parada": "P.L.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:35"}, {"parada": "P.L.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:45"}, {"parada": "P.L.", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ]
            }
          ]
        },
        {
          "id": "6bus",
          "etiqueta": "6 autobuses",
          "autobuses": 6,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:15"}, {"parada": "P.L.", "hora": "08:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:27"}, {"parada": "P.L.", "hora": "10:03"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:36", "hasta": "10:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:51", "inicio": true}, {"parada": "P.L.", "hora": "11:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:03"}, {"parada": "P.L.", "hora": "12:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:15"}, {"parada": "P.L.", "hora": "13:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:27"}, {"parada": "P.L.", "hora": "15:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:39"}, {"parada": "P.L.", "hora": "16:14"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:53"}, {"parada": "P.L.", "hora": "17:27"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:00", "hasta": "18:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:15", "inicio": true}, {"parada": "P.L.", "hora": "18:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:27"}, {"parada": "P.L.", "hora": "20:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:39"}, {"parada": "P.L.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:51"}, {"parada": "P.L.", "hora": "22:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ]
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:15", "inicio": true}, {"parada": "P.L.", "hora": "07:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:27"}, {"parada": "P.L.", "hora": "09:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:39"}, {"parada": "P.L.", "hora": "10:17"}]},
                {"tipo": "descanso", "n": 6, "desde": "10:48", "hasta": "11:03", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:03", "inicio": true}, {"parada": "P.L.", "hora": "11:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:15"}, {"parada": "P.L.", "hora": "12:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:27"}, {"parada": "P.L.", "hora": "14:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:39"}, {"parada": "P.L.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:49"}, {"parada": "P.L.", "hora": "16:24"}]},
                {"tipo": "descanso", "n": 1, "desde": "16:57", "hasta": "17:12", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:12", "inicio": true}, {"parada": "P.L.", "hora": "17:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:27"}, {"parada": "P.L.", "hora": "19:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:39"}, {"parada": "P.L.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:51"}, {"parada": "P.L.", "hora": "21:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:03"}, {"parada": "P.L.", "hora": "22:39"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:25", "inicio": true}, {"parada": "P.L.", "hora": "08:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:39"}, {"parada": "P.L.", "hora": "09:10"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:45", "hasta": "10:00", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:00", "inicio": true}, {"parada": "P.L.", "hora": "10:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:15"}, {"parada": "P.L.", "hora": "11:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:27"}, {"parada": "P.L.", "hora": "13:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:39"}, {"parada": "P.L.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:51"}, {"parada": "P.L.", "hora": "15:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:03"}, {"parada": "P.L.", "hora": "16:34"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:12", "hasta": "17:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:27", "inicio": true}, {"parada": "P.L.", "hora": "17:59"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:39"}, {"parada": "P.L.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:51"}, {"parada": "P.L.", "hora": "20:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:03"}, {"parada": "P.L.", "hora": "21:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:15"}, {"parada": "P.L.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:39"}, {"parada": "P.L.", "hora": "08:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:51"}, {"parada": "P.L.", "hora": "09:25"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:00", "hasta": "10:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:15", "inicio": true}, {"parada": "P.L.", "hora": "10:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:27"}, {"parada": "P.L.", "hora": "12:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:39"}, {"parada": "P.L.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:51"}, {"parada": "P.L.", "hora": "14:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:03"}, {"parada": "P.L.", "hora": "15:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:15"}, {"parada": "P.L.", "hora": "16:49"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:24", "hasta": "17:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:39", "inicio": true}, {"parada": "P.L.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:51"}, {"parada": "P.L.", "hora": "19:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:03"}, {"parada": "P.L.", "hora": "20:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:15"}, {"parada": "P.L.", "hora": "21:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:27"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ]
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "07:51"}, {"parada": "P.L.", "hora": "08:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:03"}, {"parada": "P.L.", "hora": "09:39"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:12", "hasta": "10:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:27", "inicio": true}, {"parada": "P.L.", "hora": "11:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:39"}, {"parada": "P.L.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:51"}, {"parada": "P.L.", "hora": "13:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:03"}, {"parada": "P.L.", "hora": "14:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:15"}, {"parada": "P.L.", "hora": "15:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:27"}, {"parada": "P.L.", "hora": "17:03"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:36", "hasta": "17:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:51", "inicio": true}, {"parada": "P.L.", "hora": "18:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:03"}, {"parada": "P.L.", "hora": "19:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:15"}, {"parada": "P.L.", "hora": "20:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:27"}, {"parada": "P.L.", "hora": "22:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:39"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "07:27", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:03"}, {"parada": "P.L.", "hora": "08:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:15"}, {"parada": "P.L.", "hora": "09:51"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:24", "hasta": "10:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:39", "inicio": true}, {"parada": "P.L.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:51"}, {"parada": "P.L.", "hora": "12:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:03"}, {"parada": "P.L.", "hora": "13:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:15"}, {"parada": "P.L.", "hora": "14:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:27"}, {"parada": "P.L.", "hora": "16:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:39"}, {"parada": "P.L.", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:48", "hasta": "18:03", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:03", "inicio": true}, {"parada": "P.L.", "hora": "18:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:15"}, {"parada": "P.L.", "hora": "19:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:27"}, {"parada": "P.L.", "hora": "21:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:39"}, {"parada": "P.L.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            }
          ]
        }
      ]
    },
    "Sábados": {
      "diaTexto": "SABADOS",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "7 autobuses",
          "autobuses": 7,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:39"}, {"parada": "P.L.", "hora": "09:19"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:00", "hasta": "10:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:15", "inicio": true}, {"parada": "P.L.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:41"}, {"parada": "P.L.", "hora": "12:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:03"}, {"parada": "P.L.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:27"}, {"parada": "P.L.", "hora": "15:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:51"}, {"parada": "P.L.", "hora": "16:31"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:12", "hasta": "17:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:27", "inicio": true}, {"parada": "P.L.", "hora": "18:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:51"}, {"parada": "P.L.", "hora": "19:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:15"}, {"parada": "P.L.", "hora": "20:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:39"}, {"parada": "P.L.", "hora": "22:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC29",
                "tarde": "SC30"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:27", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:51"}, {"parada": "P.L.", "hora": "09:31"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:12", "hasta": "10:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:27", "inicio": true}, {"parada": "P.L.", "hora": "11:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:51"}, {"parada": "P.L.", "hora": "12:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:15"}, {"parada": "P.L.", "hora": "13:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:39"}, {"parada": "P.L.", "hora": "15:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:03"}, {"parada": "P.L.", "hora": "16:43"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:27", "hasta": "17:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:39", "inicio": true}, {"parada": "P.L.", "hora": "18:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:03"}, {"parada": "P.L.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:27"}, {"parada": "P.L.", "hora": "21:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:51"}, {"parada": "P.L.", "hora": "22:33"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC31",
                "tarde": "SC32"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "08:21", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:03"}, {"parada": "P.L.", "hora": "09:43"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:24", "hasta": "10:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:39", "inicio": true}, {"parada": "P.L.", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:03"}, {"parada": "P.L.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:27"}, {"parada": "P.L.", "hora": "14:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:51"}, {"parada": "P.L.", "hora": "15:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:15"}, {"parada": "P.L.", "hora": "16:55"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:36", "hasta": "17:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:51", "inicio": true}, {"parada": "P.L.", "hora": "18:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:15"}, {"parada": "P.L.", "hora": "19:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:39"}, {"parada": "P.L.", "hora": "21:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:03"}, {"parada": "P.L.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC33",
                "tarde": "SC34"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:15", "inicio": true}, {"parada": "P.L.", "hora": "08:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:15"}, {"parada": "P.L.", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:36", "hasta": "10:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:51", "inicio": true}, {"parada": "P.L.", "hora": "11:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:15"}, {"parada": "P.L.", "hora": "12:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:39"}, {"parada": "P.L.", "hora": "14:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:03"}, {"parada": "P.L.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:30"}, {"parada": "P.L.", "hora": "17:10"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:51", "hasta": "18:06", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:06", "inicio": true}, {"parada": "P.L.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:27"}, {"parada": "P.L.", "hora": "20:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:51"}, {"parada": "P.L.", "hora": "21:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:15"}, {"parada": "G. Vía", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC35",
                "tarde": "SC36"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:24", "inicio": true}, {"parada": "P.L.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:30"}, {"parada": "P.L.", "hora": "10:10"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:51", "hasta": "11:06", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:06", "inicio": true}, {"parada": "P.L.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:27"}, {"parada": "P.L.", "hora": "13:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:51"}, {"parada": "P.L.", "hora": "14:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:15"}, {"parada": "P.L.", "hora": "15:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:45"}, {"parada": "P.L.", "hora": "17:25"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:06", "hasta": "18:21", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:21", "inicio": true}, {"parada": "P.L.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:39"}, {"parada": "P.L.", "hora": "20:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:03"}, {"parada": "P.L.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:27"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC37",
                "tarde": "SC38"
              }
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:15", "inicio": true}, {"parada": "P.L.", "hora": "08:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:45"}, {"parada": "P.L.", "hora": "10:25"}]},
                {"tipo": "descanso", "n": 6, "desde": "11:06", "hasta": "11:21", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:21", "inicio": true}, {"parada": "P.L.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:39"}, {"parada": "P.L.", "hora": "13:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:03"}, {"parada": "P.L.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:27"}, {"parada": "P.L.", "hora": "16:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:00"}, {"parada": "P.L.", "hora": "17:40"}]},
                {"tipo": "descanso", "n": 7, "desde": "18:18", "hasta": "18:33", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:33", "inicio": true}, {"parada": "P.L.", "hora": "19:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:51"}, {"parada": "P.L.", "hora": "20:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:15"}, {"parada": "P.L.", "hora": "21:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:39"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC39",
                "tarde": "SC40"
              }
            },
            {
              "numero": 7,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:27", "inicio": true}, {"parada": "P.L.", "hora": "09:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:00"}, {"parada": "P.L.", "hora": "10:40"}]},
                {"tipo": "descanso", "n": 7, "desde": "11:18", "hasta": "11:33", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:33", "inicio": true}, {"parada": "P.L.", "hora": "12:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:51"}, {"parada": "P.L.", "hora": "13:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:15"}, {"parada": "P.L.", "hora": "14:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:39"}, {"parada": "P.L.", "hora": "16:19"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:00", "hasta": "17:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:15", "inicio": true}, {"parada": "P.L.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:41"}, {"parada": "P.L.", "hora": "19:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:03"}, {"parada": "P.L.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:27"}, {"parada": "P.L.", "hora": "22:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC41",
                "tarde": "SC42"
              }
            }
          ]
        },
        {
          "id": "6bus",
          "etiqueta": "6 autobuses",
          "autobuses": 6,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:15", "inicio": true}, {"parada": "P.L.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:27"}, {"parada": "P.L.", "hora": "10:03"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:36", "hasta": "10:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:51", "inicio": true}, {"parada": "P.L.", "hora": "11:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:03"}, {"parada": "P.L.", "hora": "12:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:15"}, {"parada": "P.L.", "hora": "13:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:27"}, {"parada": "P.L.", "hora": "15:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:39"}, {"parada": "P.L.", "hora": "16:14"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:53"}, {"parada": "P.L.", "hora": "17:27"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:00", "hasta": "18:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:15", "inicio": true}, {"parada": "P.L.", "hora": "18:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:27"}, {"parada": "P.L.", "hora": "20:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:39"}, {"parada": "P.L.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:51"}, {"parada": "P.L.", "hora": "22:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ]
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:27", "inicio": true}, {"parada": "P.L.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:41"}, {"parada": "P.L.", "hora": "10:17"}]},
                {"tipo": "descanso", "n": 6, "desde": "10:48", "hasta": "11:03", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:03", "inicio": true}, {"parada": "P.L.", "hora": "11:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:15"}, {"parada": "P.L.", "hora": "12:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:27"}, {"parada": "P.L.", "hora": "14:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:39"}, {"parada": "P.L.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:49"}, {"parada": "P.L.", "hora": "16:24"}]},
                {"tipo": "descanso", "n": 1, "desde": "16:57", "hasta": "17:12", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:12", "inicio": true}, {"parada": "P.L.", "hora": "17:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:27"}, {"parada": "P.L.", "hora": "19:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:39"}, {"parada": "P.L.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:51"}, {"parada": "P.L.", "hora": "21:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:03"}, {"parada": "P.L.", "hora": "22:39"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:37"}, {"parada": "P.L.", "hora": "09:10"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:45", "hasta": "10:00", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:00", "inicio": true}, {"parada": "P.L.", "hora": "10:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:15"}, {"parada": "P.L.", "hora": "11:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:27"}, {"parada": "P.L.", "hora": "13:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:39"}, {"parada": "P.L.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:51"}, {"parada": "P.L.", "hora": "15:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:03"}, {"parada": "P.L.", "hora": "16:34"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:12", "hasta": "17:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:27", "inicio": true}, {"parada": "P.L.", "hora": "17:59"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:39"}, {"parada": "P.L.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:51"}, {"parada": "P.L.", "hora": "20:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:03"}, {"parada": "P.L.", "hora": "21:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:15"}, {"parada": "P.L.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "08:51"}, {"parada": "P.L.", "hora": "09:25"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:00", "hasta": "10:15", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:15", "inicio": true}, {"parada": "P.L.", "hora": "10:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:27"}, {"parada": "P.L.", "hora": "12:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:39"}, {"parada": "P.L.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:51"}, {"parada": "P.L.", "hora": "14:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:03"}, {"parada": "P.L.", "hora": "15:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:15"}, {"parada": "P.L.", "hora": "16:49"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:24", "hasta": "17:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:39", "inicio": true}, {"parada": "P.L.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:51"}, {"parada": "P.L.", "hora": "19:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:03"}, {"parada": "P.L.", "hora": "20:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:15"}, {"parada": "P.L.", "hora": "21:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:27"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ]
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "08:27", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:03"}, {"parada": "P.L.", "hora": "09:39"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:12", "hasta": "10:27", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:27", "inicio": true}, {"parada": "P.L.", "hora": "11:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:39"}, {"parada": "P.L.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:51"}, {"parada": "P.L.", "hora": "13:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:03"}, {"parada": "P.L.", "hora": "14:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:15"}, {"parada": "P.L.", "hora": "15:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:27"}, {"parada": "P.L.", "hora": "17:03"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:36", "hasta": "17:51", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:51", "inicio": true}, {"parada": "P.L.", "hora": "18:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:03"}, {"parada": "P.L.", "hora": "19:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:15"}, {"parada": "P.L.", "hora": "20:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:27"}, {"parada": "P.L.", "hora": "22:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:39"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:21", "inicio": true}, {"parada": "P.L.", "hora": "08:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:15"}, {"parada": "P.L.", "hora": "09:51"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:24", "hasta": "10:39", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:39", "inicio": true}, {"parada": "P.L.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:51"}, {"parada": "P.L.", "hora": "12:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:03"}, {"parada": "P.L.", "hora": "13:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:15"}, {"parada": "P.L.", "hora": "14:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:27"}, {"parada": "P.L.", "hora": "16:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:39"}, {"parada": "P.L.", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:48", "hasta": "18:03", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:03", "inicio": true}, {"parada": "P.L.", "hora": "18:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:15"}, {"parada": "P.L.", "hora": "19:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:27"}, {"parada": "P.L.", "hora": "21:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:39"}, {"parada": "P.L.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ]
            }
          ]
        }
      ]
    },
    "Dom/Fest": {
      "diaTexto": "DOMINGOS Y FESTIVOS",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "4 autobuses",
          "autobuses": 4,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P.L.", "hora": "09:50", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:30"}, {"parada": "P.L.", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:50"}, {"parada": "P.L.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:10"}, {"parada": "P.L.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:30"}, {"parada": "P.L.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:50"}, {"parada": "P.L.", "hora": "16:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:10", "hasta": "17:25", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:25", "inicio": true}, {"parada": "P.L.", "hora": "18:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:50"}, {"parada": "P.L.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:10"}, {"parada": "P.L.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:30"}, {"parada": "P.L.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC17",
                "tarde": "SC18"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:50", "inicio": true}, {"parada": "P.L.", "hora": "10:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:50"}, {"parada": "P.L.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:10"}, {"parada": "P.L.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:30"}, {"parada": "P.L.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:50"}, {"parada": "P.L.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:10"}, {"parada": "P.L.", "hora": "16:50"}]},
                {"tipo": "trayecto", "min": 45, "parada": "G. Vía"},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "17:50", "inicio": true}, {"parada": "P.L.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:10"}, {"parada": "P.L.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:30"}, {"parada": "P.L.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:50"}, {"parada": "P.L.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cem"}
              ],
              "servicios": {
                "manana": "SC19",
                "tarde": "SC20"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "09:50", "inicio": true}, {"parada": "P.L.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:10"}, {"parada": "P.L.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:30"}, {"parada": "P.L.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "13:50"}, {"parada": "P.L.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:10"}, {"parada": "P.L.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:30"}, {"parada": "P.L.", "hora": "17:10"}]},
                {"tipo": "trayecto", "min": 45, "parada": "G. Vía"},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:10", "inicio": true}, {"parada": "P.L.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:30"}, {"parada": "P.L.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "20:50"}, {"parada": "P.L.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:10"}, {"parada": "G. Vía", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC21",
                "tarde": "SC22"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:50", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "10:10"}, {"parada": "P.L.", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "11:30"}, {"parada": "P.L.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "12:50"}, {"parada": "P.L.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "14:10"}, {"parada": "P.L.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "15:30"}, {"parada": "P.L.", "hora": "16:10"}]},
                {"tipo": "trayecto", "min": 45, "parada": "G. Vía"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "16:55"}, {"parada": "G. Vía", "nota": "40 min"}, {"parada": "P.L.", "hora": "17:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:15", "hasta": "18:30", "parada": "Cem"},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "18:30", "inicio": true}, {"parada": "P.L.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "19:50"}, {"parada": "P.L.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "21:10"}, {"parada": "P.L.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cem", "hora": "22:30"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P.L."}
              ],
              "servicios": {
                "manana": "SC23",
                "tarde": "SC24"
              }
            }
          ]
        },
        {
          "id": "santos",
          "etiqueta": "6 autobuses (Todos los Santos)",
          "autobuses": 6,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "09:50", "inicio": true }, { "parada": "Cem", "hora": "10:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "11:02", "inicio": true }, { "parada": "Cem", "hora": "11:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "12:14", "inicio": true }, { "parada": "Cem", "hora": "12:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "13:26", "inicio": true }, { "parada": "Cem", "hora": "14:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "14:38", "inicio": true }, { "parada": "Cem", "hora": "15:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "15:50", "inicio": true }, { "parada": "Cem", "hora": "16:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "17:02", "inicio": true }, { "parada": "Cem", "hora": "17:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "18:14", "inicio": true }, { "parada": "Cem", "hora": "18:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "19:25", "inicio": true }, { "parada": "Cem", "hora": "19:59" }] },
                { "tipo": "descanso", "n": 6, "desde": "19:59", "hasta": "20:14", "parada": "Cem", "detalle": "6º DESCANSO: 19:59 a 20:14 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "20:50", "inicio": true }, { "parada": "Cem", "hora": "21:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "22:02", "inicio": true }, { "parada": "Cem", "hora": "22:38" }] },
                { "tipo": "marca", "marca": "C", "parada": "Cem", "detalle": "22:38 Retirada a Cocheras" }
              ]
            },
            {
              "numero": 2,
              "bloques": [
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "G. Vía 45", "hora": "09:44", "inicio": true }, { "parada": "Tor.", "hora": "10:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "10:02", "inicio": true }, { "parada": "Cem", "hora": "10:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "11:14", "inicio": true }, { "parada": "Cem", "hora": "11:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "12:26", "inicio": true }, { "parada": "Cem", "hora": "13:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "13:38", "inicio": true }, { "parada": "Cem", "hora": "14:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "14:50", "inicio": true }, { "parada": "Cem", "hora": "15:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "16:02", "inicio": true }, { "parada": "Cem", "hora": "16:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "17:14", "inicio": true }, { "parada": "Cem", "hora": "17:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "18:25", "inicio": true }, { "parada": "Cem", "hora": "18:59" }] },
                { "tipo": "descanso", "n": 1, "desde": "18:59", "hasta": "19:14", "parada": "Cem", "detalle": "1º DESCANSO: 18:59 a 19:14 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "19:50", "inicio": true }, { "parada": "Cem", "hora": "20:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "21:02", "inicio": true }, { "parada": "Cem", "hora": "21:38" }] },
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Tor.", "hora": "22:14", "inicio": true }, { "parada": "G. Vía 38", "hora": "22:32" }] },
                { "tipo": "marca", "marca": "C", "parada": "G. Vía 38", "detalle": "22:32 Retirada a Cocheras" }
              ]
            },
            {
              "numero": 3,
              "bloques": [
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "G. Vía 45", "hora": "09:56", "inicio": true }, { "parada": "Tor.", "hora": "10:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "10:14", "inicio": true }, { "parada": "Cem", "hora": "10:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "11:26", "inicio": true }, { "parada": "Cem", "hora": "12:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "12:38", "inicio": true }, { "parada": "Cem", "hora": "13:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "13:50", "inicio": true }, { "parada": "Cem", "hora": "14:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "15:02", "inicio": true }, { "parada": "Cem", "hora": "15:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "16:14", "inicio": true }, { "parada": "Cem", "hora": "16:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "17:26", "inicio": true }, { "parada": "Cem", "hora": "18:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "18:37", "inicio": true }, { "parada": "Cem", "hora": "19:11" }] },
                { "tipo": "descanso", "n": 2, "desde": "19:11", "hasta": "19:26", "parada": "Cem", "detalle": "2º DESCANSO: 19:11 a 19:26 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "20:02", "inicio": true }, { "parada": "Cem", "hora": "20:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "21:14", "inicio": true }, { "parada": "Cem", "hora": "21:50" }] },
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Tor.", "hora": "22:30", "inicio": true }, { "parada": "G. Vía 38", "hora": "22:45" }] },
                { "tipo": "marca", "marca": "C", "parada": "G. Vía 38", "detalle": "22:45 Retirada a Cocheras" }
              ]
            },
            {
              "numero": 4,
              "bloques": [
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Cem", "hora": "09:50", "inicio": true }, { "parada": "G. Vía 45", "hora": "10:02" }, { "parada": "Tor.", "hora": "10:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "10:26", "inicio": true }, { "parada": "Cem", "hora": "11:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "11:38", "inicio": true }, { "parada": "Cem", "hora": "12:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "12:50", "inicio": true }, { "parada": "Cem", "hora": "13:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "14:02", "inicio": true }, { "parada": "Cem", "hora": "14:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "15:14", "inicio": true }, { "parada": "Cem", "hora": "15:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "16:26", "inicio": true }, { "parada": "Cem", "hora": "17:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "17:38", "inicio": true }, { "parada": "Cem", "hora": "18:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "18:49", "inicio": true }, { "parada": "Cem", "hora": "19:23" }] },
                { "tipo": "descanso", "n": 3, "desde": "19:23", "hasta": "19:38", "parada": "Cem", "detalle": "3º DESCANSO: 19:23 a 19:38 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "20:14", "inicio": true }, { "parada": "Cem", "hora": "20:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Tor.", "hora": "21:26", "inicio": true }, { "parada": "Cem", "hora": "22:02" }] },
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Cem", "hora": "22:02", "inicio": true }, { "parada": "Tor.", "hora": "22:38" }] },
                { "tipo": "marca", "marca": "C", "parada": "Tor.", "detalle": "22:38 Retirada a Cocheras" }
              ]
            },
            {
              "numero": 5,
              "esRefuerzo": true,
              "bloques": [
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "G. Vía 38", "hora": "09:44", "inicio": true }, { "parada": "Cem", "hora": "10:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "10:38", "inicio": true }, { "parada": "Cem", "hora": "11:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "11:50", "inicio": true }, { "parada": "Cem", "hora": "12:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "13:02", "inicio": true }, { "parada": "Cem", "hora": "13:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "14:14", "inicio": true }, { "parada": "Cem", "hora": "14:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "15:26", "inicio": true }, { "parada": "Cem", "hora": "16:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "16:38", "inicio": true }, { "parada": "Cem", "hora": "17:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "17:50", "inicio": true }, { "parada": "Cem", "hora": "18:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "19:01", "inicio": true }, { "parada": "Cem", "hora": "19:35" }] },
                { "tipo": "descanso", "n": 4, "desde": "19:35", "hasta": "19:50", "parada": "Cem", "detalle": "4º DESCANSO: 19:35 a 19:50 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "20:26", "inicio": true }, { "parada": "Cem", "hora": "21:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "21:38", "inicio": true }, { "parada": "Cem", "hora": "22:14" }] },
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Cem", "hora": "22:14", "inicio": true }, { "parada": "G. Vía 45", "hora": "22:32" }] },
                { "tipo": "marca", "marca": "C", "parada": "G. Vía 45", "detalle": "22:32 Retirada a Cocheras" }
              ]
            },
            {
              "numero": 6,
              "esRefuerzo": true,
              "bloques": [
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "G. Vía 38", "hora": "09:56", "inicio": true }, { "parada": "Cem", "hora": "10:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "10:50", "inicio": true }, { "parada": "Cem", "hora": "11:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "12:02", "inicio": true }, { "parada": "Cem", "hora": "12:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "13:14", "inicio": true }, { "parada": "Cem", "hora": "13:50" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "14:26", "inicio": true }, { "parada": "Cem", "hora": "15:02" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "15:38", "inicio": true }, { "parada": "Cem", "hora": "16:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "16:50", "inicio": true }, { "parada": "Cem", "hora": "17:26" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "18:02", "inicio": true }, { "parada": "Cem", "hora": "18:38" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "19:13", "inicio": true }, { "parada": "Cem", "hora": "19:47" }] },
                { "tipo": "descanso", "n": 5, "desde": "19:47", "hasta": "20:02", "parada": "Cem", "detalle": "5º DESCANSO: 19:47 a 20:02 en Cementerio" },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "20:38", "inicio": true }, { "parada": "Cem", "hora": "21:14" }] },
                { "tipo": "viaje", "direccion": "vuelta", "pasos": [{ "parada": "Rollo", "hora": "21:50", "inicio": true }, { "parada": "Cem", "hora": "22:30" }] },
                { "tipo": "viaje", "direccion": "ida", "pasos": [{ "parada": "Cem", "hora": "22:30", "inicio": true }, { "parada": "G. Vía 45", "hora": "22:45" }] },
                { "tipo": "marca", "marca": "C", "parada": "G. Vía 45", "detalle": "22:45 Retirada a Cocheras" }
              ]
            }
          ]
        }
      ]
    }
  }
};
