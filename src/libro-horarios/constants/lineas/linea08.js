// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 8,
  "nombre": "Aldehuela - Vistahermosa",
  "cabecera": "PROS",
  "paradas": {
    "G. Vía": {
      "codigo": "G. Vía",
      "nombre": "Gran Vía"
    },
    "PROS": {
      "codigo": "PROS",
      "nombre": "Prosperidad"
    },
    "VIS": {
      "codigo": "VIS",
      "nombre": "Vistahermosa"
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
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "07:40"}, {"parada": "VIS", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:00"}, {"parada": "VIS", "hora": "09:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:35", "inicio": true}, {"parada": "VIS", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:00"}, {"parada": "VIS", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:20"}, {"parada": "VIS", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:40"}, {"parada": "VIS", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:00"}, {"parada": "VIS", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:20"}, {"parada": "VIS", "hora": "18:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:45", "hasta": "19:00", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:00", "inicio": true}, {"parada": "VIS", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:20"}, {"parada": "VIS", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:40"}, {"parada": "VIS", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "PROS"}
              ],
              "servicios": {
                "manana": "SC69",
                "tarde": "SC70"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "08:00"}, {"parada": "VIS", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:20"}, {"parada": "VIS", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:45", "hasta": "11:00", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:00", "inicio": true}, {"parada": "VIS", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:20"}, {"parada": "VIS", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:40"}, {"parada": "VIS", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:00"}, {"parada": "VIS", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:20"}, {"parada": "VIS", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:40"}, {"parada": "VIS", "hora": "18:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "19:05", "hasta": "19:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:20", "inicio": true}, {"parada": "VIS", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:40"}, {"parada": "VIS", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:00"}, {"parada": "VIS", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC71",
                "tarde": "SC72"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:20", "inicio": true}, {"parada": "VIS", "hora": "07:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "08:20"}, {"parada": "VIS", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:40"}, {"parada": "VIS", "hora": "10:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "11:05", "hasta": "11:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:20", "inicio": true}, {"parada": "VIS", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:40"}, {"parada": "VIS", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:00"}, {"parada": "VIS", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:20"}, {"parada": "VIS", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:40"}, {"parada": "VIS", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:05"}, {"parada": "VIS", "hora": "18:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "19:25", "hasta": "19:40", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:40", "inicio": true}, {"parada": "VIS", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:00"}, {"parada": "VIS", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS"}
              ],
              "servicios": {
                "manana": "SC73",
                "tarde": "SC74"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "07:20", "inicio": true}, {"parada": "VIS", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "08:40"}, {"parada": "VIS", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:05"}, {"parada": "VIS", "hora": "10:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:25", "hasta": "11:40", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:40", "inicio": true}, {"parada": "VIS", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:00"}, {"parada": "VIS", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:20"}, {"parada": "VIS", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:40"}, {"parada": "VIS", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:00"}, {"parada": "VIS", "hora": "17:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:20", "hasta": "18:35", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:35", "inicio": true}, {"parada": "VIS", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:00"}, {"parada": "VIS", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:20"}, {"parada": "VIS", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC75",
                "tarde": "SC76"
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
          "etiqueta": "4 autobuses",
          "autobuses": 4,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "VIS", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:00"}, {"parada": "VIS", "hora": "09:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:35", "inicio": true}, {"parada": "VIS", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:00"}, {"parada": "VIS", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:20"}, {"parada": "VIS", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:40"}, {"parada": "VIS", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:00"}, {"parada": "VIS", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:20"}, {"parada": "VIS", "hora": "18:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:45", "hasta": "19:00", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:00", "inicio": true}, {"parada": "VIS", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:20"}, {"parada": "VIS", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:40"}, {"parada": "VIS", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "PROS"}
              ],
              "servicios": {
                "manana": "SC65",
                "tarde": "SC66"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}, {"parada": "VIS", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:20"}, {"parada": "VIS", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:45", "hasta": "11:00", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:00", "inicio": true}, {"parada": "VIS", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:20"}, {"parada": "VIS", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:40"}, {"parada": "VIS", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:00"}, {"parada": "VIS", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:20"}, {"parada": "VIS", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:40"}, {"parada": "VIS", "hora": "18:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "19:05", "hasta": "19:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:20", "inicio": true}, {"parada": "VIS", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:40"}, {"parada": "VIS", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:00"}, {"parada": "VIS", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC67",
                "tarde": "SC68"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "08:20", "inicio": true}, {"parada": "VIS", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:40"}, {"parada": "VIS", "hora": "10:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "11:05", "hasta": "11:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:20", "inicio": true}, {"parada": "VIS", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:40"}, {"parada": "VIS", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:00"}, {"parada": "VIS", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:20"}, {"parada": "VIS", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:40"}, {"parada": "VIS", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:05"}, {"parada": "VIS", "hora": "18:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "19:25", "hasta": "19:40", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:40", "inicio": true}, {"parada": "VIS", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:00"}, {"parada": "VIS", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS"}
              ],
              "servicios": {
                "manana": "SC69",
                "tarde": "SC70"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "08:40"}, {"parada": "VIS", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:05"}, {"parada": "VIS", "hora": "10:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:25", "hasta": "11:40", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:40", "inicio": true}, {"parada": "VIS", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:00"}, {"parada": "VIS", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:20"}, {"parada": "VIS", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:40"}, {"parada": "VIS", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:00"}, {"parada": "VIS", "hora": "17:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:20", "hasta": "18:35", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:35", "inicio": true}, {"parada": "VIS", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:00"}, {"parada": "VIS", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:20"}, {"parada": "VIS", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC71",
                "tarde": "SC72"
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
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "09:45", "inicio": true}, {"parada": "VIS", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:15"}, {"parada": "VIS", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:45"}, {"parada": "VIS", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:15"}, {"parada": "VIS", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:45"}, {"parada": "G. Vía", "nota": "35 min"}, {"parada": "VIS", "hora": "16:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:05", "hasta": "17:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:20", "inicio": true}, {"parada": "VIS", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:45"}, {"parada": "VIS", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:15"}, {"parada": "VIS", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:45"}, {"parada": "VIS", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC39",
                "tarde": "SC40"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:50", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:15"}, {"parada": "VIS", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "11:45"}, {"parada": "VIS", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:15"}, {"parada": "VIS", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "14:45"}, {"parada": "VIS", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:15"}, {"parada": "G. Vía", "nota": "35 min"}, {"parada": "VIS", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "17:50", "inicio": true}, {"parada": "VIS", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:15"}, {"parada": "VIS", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "20:45"}, {"parada": "VIS", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:15"}]},
                {"tipo": "marca", "marca": "C", "parada": "VIS"}
              ],
              "servicios": {
                "manana": "SC41",
                "tarde": "SC42"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:45", "inicio": true}, {"parada": "VIS", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "10:45"}, {"parada": "VIS", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "12:15"}, {"parada": "VIS", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "13:45"}, {"parada": "VIS", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "15:15"}, {"parada": "VIS", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "16:45"}, {"parada": "G. Vía", "nota": "35 min"}, {"parada": "VIS", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:05", "hasta": "18:20", "parada": "PROS"},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "18:20", "inicio": true}, {"parada": "VIS", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "19:45"}, {"parada": "VIS", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "21:15"}, {"parada": "VIS", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "PROS", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC43",
                "tarde": "SC44"
              }
            }
          ]
        }
      ]
    }
  }
};
