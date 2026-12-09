// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 10,
  "nombre": "Puente Ladrillo - Vistahermosa",
  "cabecera": "P. Lad",
  "paradas": {
    "Pz Esp": {
      "codigo": "Pz Esp",
      "nombre": "Plaza España"
    },
    "VIS.": {
      "codigo": "VIS.",
      "nombre": "Vistahermosa"
    },
    "P. Lad": {
      "codigo": "P. Lad",
      "nombre": "Puente Ladrillo"
    }
  },
  "dias": {
    "L-V": {
      "diaTexto": "LUNES A VIERNES",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "4 autobuses",
          "autobuses": 4,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "07:30", "inicio": true}, {"parada": "VIS.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:30"}, {"parada": "VIS.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:55"}, {"parada": "VIS.", "hora": "10:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:15", "hasta": "11:30", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:30", "inicio": true}, {"parada": "VIS.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:50"}, {"parada": "VIS.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:00"}, {"parada": "VIS.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:00"}, {"parada": "VIS.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:00"}, {"parada": "VIS.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:00"}, {"parada": "VIS.", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:20", "inicio": true}, {"parada": "VIS.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:20"}, {"parada": "VIS.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:20"}, {"parada": "VIS.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:20"}, {"parada": "VIS.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:20"}, {"parada": "Pz Esp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS."}
              ],
              "servicios": {
                "manana": "SC87",
                "tarde": "SC88"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "07:30", "inicio": true}, {"parada": "VIS.", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:50"}, {"parada": "VIS.", "hora": "09:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:25", "inicio": true}, {"parada": "VIS.", "hora": "11:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:50"}, {"parada": "VIS.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:10"}, {"parada": "VIS.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:20"}, {"parada": "VIS.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:20"}, {"parada": "VIS.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:20"}, {"parada": "VIS.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:20"}, {"parada": "VIS.", "hora": "17:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:40", "inicio": true}, {"parada": "VIS.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:40"}, {"parada": "VIS.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:40"}, {"parada": "VIS.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:40"}, {"parada": "VIS.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz Esp"}
              ],
              "servicios": {
                "manana": "SC89",
                "tarde": "SC90"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "07:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "07:50"}, {"parada": "VIS.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:10"}, {"parada": "VIS.", "hora": "09:50"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:50", "inicio": true}, {"parada": "VIS.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:10"}, {"parada": "VIS.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:30"}, {"parada": "VIS.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:40"}, {"parada": "VIS.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:40"}, {"parada": "VIS.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:40"}, {"parada": "VIS.", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:45"}, {"parada": "VIS.", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:00", "inicio": true}, {"parada": "VIS.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:00"}, {"parada": "VIS.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:00"}, {"parada": "VIS.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:00"}, {"parada": "Pz Esp", "hora": "22:15"}, {"parada": "VIS.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P. Lad"}
              ],
              "servicios": {
                "manana": "SC91",
                "tarde": "SC92"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:10"}, {"parada": "VIS.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:30"}, {"parada": "VIS.", "hora": "10:10"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:10", "inicio": true}, {"parada": "VIS.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:30"}, {"parada": "VIS.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:50"}, {"parada": "VIS.", "hora": "14:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "P. Lad"}
              ],
              "servicios": {
                "manana": null,
                "tarde": null
              }
            }
          ]
        },
        {
          "id": "3bus",
          "etiqueta": "3 autobuses",
          "autobuses": 3,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "07:20", "inicio": true}, {"parada": "VIS.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:20"}, {"parada": "VIS.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:20"}, {"parada": "VIS.", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:25", "hasta": "10:40", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:40", "inicio": true}, {"parada": "VIS.", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:40"}, {"parada": "VIS.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:40"}, {"parada": "VIS.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:40"}, {"parada": "VIS.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:40"}, {"parada": "VIS.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:40"}, {"parada": "VIS.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:40"}, {"parada": "VIS.", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:45"}, {"parada": "VIS.", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:00", "inicio": true}, {"parada": "VIS.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:00"}, {"parada": "VIS.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:00"}, {"parada": "VIS.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:00"}, {"parada": "Pz Esp", "hora": "22:15"}, {"parada": "VIS.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P. Lad"}
              ],
              "servicios": {
                "manana": "SC87",
                "tarde": "SC88"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "07:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "07:40"}, {"parada": "VIS.", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:40"}, {"parada": "VIS.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:45"}, {"parada": "VIS.", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:00", "inicio": true}, {"parada": "VIS.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:00"}, {"parada": "VIS.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:00"}, {"parada": "VIS.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:00"}, {"parada": "VIS.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:00"}, {"parada": "VIS.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:00"}, {"parada": "VIS.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:00"}, {"parada": "VIS.", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:20", "inicio": true}, {"parada": "VIS.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:20"}, {"parada": "VIS.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:20"}, {"parada": "VIS.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:20"}, {"parada": "VIS.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:20"}, {"parada": "Pz Esp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS."}
              ],
              "servicios": {
                "manana": "SC89",
                "tarde": "SC90"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:00"}, {"parada": "VIS.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:00"}, {"parada": "VIS.", "hora": "09:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:05", "hasta": "10:20", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:20", "inicio": true}, {"parada": "VIS.", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:20"}, {"parada": "VIS.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:20"}, {"parada": "VIS.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:20"}, {"parada": "VIS.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:20"}, {"parada": "VIS.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:20"}, {"parada": "VIS.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:20"}, {"parada": "VIS.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:20"}, {"parada": "VIS.", "hora": "17:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:40", "inicio": true}, {"parada": "VIS.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:40"}, {"parada": "VIS.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:40"}, {"parada": "VIS.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:40"}, {"parada": "VIS.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz Esp"}
              ],
              "servicios": {
                "manana": "SC91",
                "tarde": "SC92"
              }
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
          "etiqueta": "3 autobuses",
          "autobuses": 3,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:20", "inicio": true}, {"parada": "VIS.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:20"}, {"parada": "VIS.", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:25", "hasta": "10:40", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:40", "inicio": true}, {"parada": "VIS.", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:40"}, {"parada": "VIS.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:40"}, {"parada": "VIS.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:40"}, {"parada": "VIS.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:40"}, {"parada": "VIS.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:40"}, {"parada": "VIS.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:40"}, {"parada": "VIS.", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:45"}, {"parada": "VIS.", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:00", "inicio": true}, {"parada": "VIS.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:00"}, {"parada": "VIS.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:00"}, {"parada": "VIS.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:00"}, {"parada": "Pz Esp", "hora": "22:15"}, {"parada": "VIS.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "P. Lad"}
              ],
              "servicios": {
                "manana": "SC83",
                "tarde": "SC84"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "08:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "08:40"}, {"parada": "VIS.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:45"}, {"parada": "VIS.", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:00", "inicio": true}, {"parada": "VIS.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:00"}, {"parada": "VIS.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:00"}, {"parada": "VIS.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:00"}, {"parada": "VIS.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:00"}, {"parada": "VIS.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:00"}, {"parada": "VIS.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:00"}, {"parada": "VIS.", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:20", "inicio": true}, {"parada": "VIS.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:20"}, {"parada": "VIS.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:20"}, {"parada": "VIS.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:20"}, {"parada": "VIS.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:20"}, {"parada": "Pz Esp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS."}
              ],
              "servicios": {
                "manana": "SC85",
                "tarde": "SC86"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:00"}, {"parada": "VIS.", "hora": "09:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:05", "hasta": "10:20", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:20", "inicio": true}, {"parada": "VIS.", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:20"}, {"parada": "VIS.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:20"}, {"parada": "VIS.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:20"}, {"parada": "VIS.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:20"}, {"parada": "VIS.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:20"}, {"parada": "VIS.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:20"}, {"parada": "VIS.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:20"}, {"parada": "VIS.", "hora": "17:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "P. Lad"},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:40", "inicio": true}, {"parada": "VIS.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "19:40"}, {"parada": "VIS.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:40"}, {"parada": "VIS.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:40"}, {"parada": "VIS.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz Esp"}
              ],
              "servicios": {
                "manana": "SC87",
                "tarde": "SC88"
              }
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
          "etiqueta": "2 autobuses",
          "autobuses": 2,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:15"}, {"parada": "VIS.", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:15"}, {"parada": "VIS.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:15"}, {"parada": "VIS.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:15"}, {"parada": "VIS.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:15"}, {"parada": "VIS.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:15"}, {"parada": "VIS.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:15"}, {"parada": "VIS.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:15"}, {"parada": "VIS.", "hora": "17:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:15"}, {"parada": "VIS.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "19:00"}]},
                {"tipo": "descanso", "n": 1, "desde": "19:05", "hasta": "19:20", "conRelevo": true, "detalle": "Descansa en Pza. España (Alamedilla) Coge de nuevo su bus en Pza España, 7"},
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:15"}, {"parada": "VIS.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:15"}, {"parada": "VIS.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:15"}, {"parada": "VIS.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz Esp"}
              ],
              "servicios": {
                "manana": "SC51",
                "tarde": "SC52"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "09:45", "inicio": true}, {"parada": "VIS.", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "10:45"}, {"parada": "VIS.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "11:45"}, {"parada": "VIS.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "12:45"}, {"parada": "VIS.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "13:45"}, {"parada": "VIS.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "14:45"}, {"parada": "VIS.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "15:45"}, {"parada": "VIS.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "16:45"}, {"parada": "VIS.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "17:45"}, {"parada": "VIS.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "18:45"}, {"parada": "VIS.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz Esp", "hora": "19:30"}]},
                {"tipo": "descanso", "n": 2, "desde": "19:35", "hasta": "19:50", "conRelevo": true, "detalle": "Descansa en Pza. España (Alamedilla) Coge de nuevo su bus en Pza España, 7"},
                {"tipo": "viaje", "pasos": [{"parada": "VIS.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "20:45"}, {"parada": "VIS.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "21:45"}, {"parada": "VIS.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "P. Lad", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz Esp"}
              ],
              "servicios": {
                "manana": "SC53",
                "tarde": "SC54"
              }
            }
          ]
        }
      ]
    }
  }
};
