// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 12,
  "nombre": "Barrio Blanco - Montalvo II",
  "cabecera": "Bº BL",
  "paradas": {
    "Bº BL": {
      "codigo": "Bº BL",
      "nombre": "Barrio Blanco"
    },
    "M. II": {
      "codigo": "M. II",
      "nombre": "Montalvo II"
    },
    "Picass": {
      "codigo": "Picass",
      "nombre": "Picasso"
    }
  },
  "dias": {
    "L-V": {
      "diaTexto": "LUNES A VIERNES",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "5 autobuses",
          "autobuses": 5,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "07:20", "inicio": true}, {"parada": "M. II", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:00"}, {"parada": "Picass", "nota": "55 min"}, {"parada": "M. II", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:45"}, {"parada": "M. II", "hora": "11:50", "inicio": true}]},
                {"tipo": "descanso", "n": 5, "desde": "11:35", "hasta": "11:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:40"}, {"parada": "M. II", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:23"}, {"parada": "M. II", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:00"}, {"parada": "M. II", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:40"}, {"parada": "M. II", "hora": "18:50", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "18:35", "hasta": "18:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:40"}, {"parada": "M. II", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:20"}, {"parada": "M. II", "hora": "22:10"}]},
                {"tipo": "marca", "marca": "C", "parada": "Bº BL"}
              ],
              "servicios": {
                "manana": "SC101",
                "tarde": "SC102"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "07:40"}, {"parada": "M. II", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:20"}, {"parada": "M. II", "hora": "10:25", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:15"}, {"parada": "M. II", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:00"}, {"parada": "M. II", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:40"}, {"parada": "M. II", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:20"}, {"parada": "Picass", "nota": "55 min"}, {"parada": "M. II", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:05"}, {"parada": "M. II", "hora": "19:10", "inicio": true}]},
                {"tipo": "descanso", "n": 5, "desde": "18:55", "hasta": "19:10", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:00"}, {"parada": "M. II", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:40"}, {"parada": "M. II", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC103",
                "tarde": "SC104"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "M. II", "hora": "07:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "08:00"}, {"parada": "M. II", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:40"}, {"parada": "M. II", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:40"}, {"parada": "M. II", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:20"}, {"parada": "M. II", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:00"}, {"parada": "M. II", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:40"}, {"parada": "M. II", "hora": "17:45", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:30", "hasta": "17:45", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:35"}, {"parada": "M. II", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:20"}, {"parada": "M. II", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:00"}, {"parada": "Picass", "nota": "40 min"}, {"parada": "M. II", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC105",
                "tarde": "SC106"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "M. II", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "08:20"}, {"parada": "M. II", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:00"}, {"parada": "M. II", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:00"}, {"parada": "M. II", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:40"}, {"parada": "M. II", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:20"}, {"parada": "M. II", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:00"}, {"parada": "M. II", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:55", "hasta": "18:10", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:00"}, {"parada": "M. II", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:40"}, {"parada": "M. II", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "M. II"}
              ],
              "servicios": {
                "manana": "SC107",
                "tarde": "SC108"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "07:25", "inicio": true}, {"parada": "M. II", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "08:40"}, {"parada": "M. II", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:20"}, {"parada": "M. II", "hora": "11:30", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "11:15", "hasta": "11:30", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:20"}, {"parada": "M. II", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:00"}, {"parada": "M. II", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:40"}, {"parada": "M. II", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:20"}, {"parada": "M. II", "hora": "18:30", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "18:15", "hasta": "18:30", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:20"}, {"parada": "M. II", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:00"}, {"parada": "M. II", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC109",
                "tarde": "SC110"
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
          "etiqueta": "5 autobuses",
          "autobuses": 5,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "M. II", "hora": "08:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:00"}, {"parada": "Picass", "nota": "55 min"}, {"parada": "M. II", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:45"}, {"parada": "M. II", "hora": "11:50", "inicio": true}]},
                {"tipo": "descanso", "n": 5, "desde": "11:35", "hasta": "11:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:40"}, {"parada": "M. II", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "M. II"}
              ],
              "servicios": {
                "manana": "SC95",
                "tarde": null
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "M. II", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:20"}, {"parada": "M. II", "hora": "10:25", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:15"}, {"parada": "M. II", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:00"}, {"parada": "M. II", "hora": "13:50"}]},
                {"tipo": "nota", "texto": "Sólo hasta", "parada": "M. II"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:40"}, {"parada": "M. II", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:00"}, {"parada": "M. II", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:20"}, {"parada": "Picass", "nota": "35 min"}, {"parada": "M. II", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:43"}, {"parada": "M. II", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:00"}, {"parada": "M. II", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:20"}, {"parada": "M. II", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC97",
                "tarde": "SC98"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "08:25", "inicio": true}, {"parada": "M. II", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "09:40"}, {"parada": "M. II", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:40"}, {"parada": "M. II", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:20"}, {"parada": "M. II", "hora": "14:10"}]},
                {"tipo": "nota", "texto": "Sólo hasta", "parada": "M. II"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:00"}, {"parada": "M. II", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:20"}, {"parada": "M. II", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:40"}, {"parada": "Picass", "nota": "35 min"}, {"parada": "M. II", "hora": "18:30", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "18:15", "hasta": "18:30", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:03"}, {"parada": "M. II", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:20"}, {"parada": "M. II", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:40"}, {"parada": "M. II", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "Bº BL"}
              ],
              "servicios": {
                "manana": "SC99",
                "tarde": "SC100"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "08:20", "inicio": true}, {"parada": "M. II", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:00"}, {"parada": "M. II", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:00"}, {"parada": "M. II", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:40"}, {"parada": "M. II", "hora": "14:30"}]},
                {"tipo": "nota", "texto": "Sólo hasta", "parada": "M. II"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:20"}, {"parada": "M. II", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:40"}, {"parada": "Picass", "nota": "35 min"}, {"parada": "M. II", "hora": "17:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:03"}, {"parada": "M. II", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:20"}, {"parada": "M. II", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:40"}, {"parada": "M. II", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:00"}, {"parada": "M. II", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC101",
                "tarde": "SC102"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "08:40"}, {"parada": "M. II", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:20"}, {"parada": "M. II", "hora": "11:30", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "11:15", "hasta": "11:30", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:20"}, {"parada": "M. II", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:00"}, {"parada": "M. II", "hora": "14:50"}]},
                {"tipo": "nota", "texto": "Sólo hasta", "parada": "M. II"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:40"}, {"parada": "M. II", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:00"}, {"parada": "Picass", "nota": "35 min"}, {"parada": "M. II", "hora": "17:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:23"}, {"parada": "M. II", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:40"}, {"parada": "M. II", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:00"}, {"parada": "M. II", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "M. II"}
              ],
              "servicios": {
                "manana": "SC103",
                "tarde": "SC104"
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
          "etiqueta": "3 autobuses",
          "autobuses": 3,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:00"}, {"parada": "M. II", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:30"}, {"parada": "M. II", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:00"}, {"parada": "M. II", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:30"}, {"parada": "M. II", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:00"}, {"parada": "M. II", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:30"}, {"parada": "M. II", "hora": "18:25", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "18:10", "hasta": "18:25", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:05"}, {"parada": "Picass", "nota": "40 min"}, {"parada": "M. II", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:30"}, {"parada": "M. II", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:00"}, {"parada": "M. II", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Picass"}
              ],
              "servicios": {
                "manana": "SC59",
                "tarde": "SC60"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "M. II", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "10:30"}, {"parada": "M. II", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:00"}, {"parada": "M. II", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "13:30"}, {"parada": "M. II", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:00"}, {"parada": "M. II", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "16:30"}, {"parada": "M. II", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:00"}, {"parada": "M. II", "hora": "18:55", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "18:40", "hasta": "18:55", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "19:35"}, {"parada": "Picass", "nota": "40 min"}, {"parada": "M. II", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:00"}, {"parada": "M. II", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "M. II"}
              ],
              "servicios": {
                "manana": "SC61",
                "tarde": "SC62"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Picass", "hora": "09:55", "inicio": true}, {"parada": "M. II", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "11:00"}, {"parada": "M. II", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "12:30"}, {"parada": "M. II", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "14:00"}, {"parada": "M. II", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "15:30"}, {"parada": "M. II", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "17:00"}, {"parada": "M. II", "hora": "17:55", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:40", "hasta": "17:55", "parada": "Bº BL"},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "18:35"}, {"parada": "Picass", "nota": "40 min"}, {"parada": "M. II", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "20:00"}, {"parada": "M. II", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Bº BL", "hora": "21:30"}, {"parada": "M. II", "hora": "22:15"}]},
                {"tipo": "marca", "marca": "C", "parada": "Bº BL"}
              ],
              "servicios": {
                "manana": "SC63",
                "tarde": "SC64"
              }
            }
          ]
        }
      ]
    }
  }
};
