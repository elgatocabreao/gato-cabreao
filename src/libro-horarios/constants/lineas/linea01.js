// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 1,
  "nombre": "Chinchibarra - Buenos Aires",
  "cabecera": "CHIN",
  "paradas": {
    "CHIN": {
      "codigo": "CHIN",
      "nombre": "Chinchibarra"
    },
    "B.A.": {
      "codigo": "B.A.",
      "nombre": "Buenos Aires"
    },
    "G. Vía": {
      "codigo": "G. Vía",
      "nombre": "Gran Vía"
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
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "07:20", "inicio": true}, {"parada": "B.A.", "hora": "07:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:35"}, {"parada": "B.A.", "hora": "09:10"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:45", "hasta": "10:00", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:00", "inicio": true}, {"parada": "B.A.", "hora": "10:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:20"}, {"parada": "B.A.", "hora": "11:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:35"}, {"parada": "B.A.", "hora": "13:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:50"}, {"parada": "B.A.", "hora": "14:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:05"}, {"parada": "B.A.", "hora": "15:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:20"}, {"parada": "B.A.", "hora": "16:57"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:35", "hasta": "17:50", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:50", "inicio": true}, {"parada": "B.A.", "hora": "18:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:05"}, {"parada": "B.A.", "hora": "19:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:20"}, {"parada": "B.A.", "hora": "20:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:35"}, {"parada": "B.A.", "hora": "22:12"}]},
                {"tipo": "marca", "marca": "C", "parada": "CHIN"}
              ],
              "servicios": {
                "manana": "SC1",
                "tarde": "SC2"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:16", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "07:35"}, {"parada": "B.A.", "hora": "08:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:50"}, {"parada": "B.A.", "hora": "09:27"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:05", "hasta": "10:20", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:20", "inicio": true}, {"parada": "B.A.", "hora": "10:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:35"}, {"parada": "B.A.", "hora": "12:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:50"}, {"parada": "B.A.", "hora": "13:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:05"}, {"parada": "B.A.", "hora": "14:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:20"}, {"parada": "G. Vía", "hora": "15:40"}, {"parada": "B.A.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:40"}, {"parada": "B.A.", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:50", "hasta": "18:05", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:05", "inicio": true}, {"parada": "B.A.", "hora": "18:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:20"}, {"parada": "B.A.", "hora": "19:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:35"}, {"parada": "B.A.", "hora": "21:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:50"}, {"parada": "B.A.", "hora": "22:27"}]},
                {"tipo": "marca", "marca": "C", "parada": "CHIN"}
              ],
              "servicios": {
                "manana": "SC3",
                "tarde": "SC4"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "07:50"}, {"parada": "B.A.", "hora": "08:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:05"}, {"parada": "B.A.", "hora": "09:42"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:20", "hasta": "10:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:35", "inicio": true}, {"parada": "B.A.", "hora": "11:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:50"}, {"parada": "B.A.", "hora": "12:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:05"}, {"parada": "B.A.", "hora": "13:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:20"}, {"parada": "B.A.", "hora": "14:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:35"}, {"parada": "B.A.", "hora": "16:10"}]},
                {"tipo": "descanso", "n": 1, "desde": "16:45", "hasta": "17:00", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:00", "inicio": true}, {"parada": "B.A.", "hora": "17:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:20"}, {"parada": "B.A.", "hora": "18:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:35"}, {"parada": "B.A.", "hora": "20:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:50"}, {"parada": "B.A.", "hora": "21:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:05"}, {"parada": "B.A.", "hora": "22:42"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC5",
                "tarde": "SC6"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "07:27", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:05"}, {"parada": "B.A.", "hora": "08:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:20"}, {"parada": "B.A.", "hora": "09:57"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:35", "hasta": "10:50", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:50", "inicio": true}, {"parada": "B.A.", "hora": "11:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:05"}, {"parada": "B.A.", "hora": "12:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:20"}, {"parada": "B.A.", "hora": "13:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:35"}, {"parada": "B.A.", "hora": "15:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:50"}, {"parada": "B.A.", "hora": "16:27"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:05", "hasta": "17:20", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:20", "inicio": true}, {"parada": "B.A.", "hora": "17:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:35"}, {"parada": "B.A.", "hora": "19:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:50"}, {"parada": "B.A.", "hora": "20:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:05"}, {"parada": "B.A.", "hora": "21:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC7",
                "tarde": "SC8"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:24", "inicio": true}, {"parada": "B.A.", "hora": "07:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:20"}, {"parada": "G. Vía", "hora": "08:40"}, {"parada": "B.A.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:40"}, {"parada": "B.A.", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:50", "hasta": "11:05", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:05", "inicio": true}, {"parada": "B.A.", "hora": "11:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:20"}, {"parada": "B.A.", "hora": "12:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:35"}, {"parada": "B.A.", "hora": "14:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:50"}, {"parada": "B.A.", "hora": "15:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:05"}, {"parada": "B.A.", "hora": "16:42"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:20", "hasta": "17:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:35", "inicio": true}, {"parada": "B.A.", "hora": "18:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:50"}, {"parada": "B.A.", "hora": "19:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:05"}, {"parada": "B.A.", "hora": "20:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:20"}, {"parada": "B.A.", "hora": "21:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC9",
                "tarde": "SC10"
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
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:20", "inicio": true}, {"parada": "B.A.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:40"}, {"parada": "B.A.", "hora": "10:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "11:05", "hasta": "11:20", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:20", "inicio": true}, {"parada": "B.A.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:40"}, {"parada": "B.A.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:00"}, {"parada": "B.A.", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:20"}, {"parada": "B.A.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:40"}, {"parada": "B.A.", "hora": "17:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:05", "hasta": "18:20", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:20", "inicio": true}, {"parada": "B.A.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:40"}, {"parada": "B.A.", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:00"}, {"parada": "B.A.", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC1",
                "tarde": "SC2"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "08:40"}, {"parada": "B.A.", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:05"}, {"parada": "B.A.", "hora": "10:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:25", "hasta": "11:40", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:40", "inicio": true}, {"parada": "B.A.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:00"}, {"parada": "B.A.", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:20"}, {"parada": "B.A.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:40"}, {"parada": "B.A.", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:05"}, {"parada": "B.A.", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:25", "hasta": "18:40", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:40", "inicio": true}, {"parada": "B.A.", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:00"}, {"parada": "B.A.", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:20"}, {"parada": "B.A.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC3",
                "tarde": "SC4"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:00"}, {"parada": "B.A.", "hora": "09:35"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:35", "inicio": true}, {"parada": "B.A.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:00"}, {"parada": "B.A.", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:20"}, {"parada": "B.A.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:40"}, {"parada": "B.A.", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:00"}, {"parada": "B.A.", "hora": "16:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:35", "inicio": true}, {"parada": "B.A.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:00"}, {"parada": "B.A.", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:20"}, {"parada": "B.A.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:40"}, {"parada": "B.A.", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "CHIN"}
              ],
              "servicios": {
                "manana": "SC5",
                "tarde": "SC6"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}, {"parada": "B.A.", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "09:20"}, {"parada": "B.A.", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:45", "hasta": "11:00", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:00", "inicio": true}, {"parada": "B.A.", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:20"}, {"parada": "B.A.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:40"}, {"parada": "B.A.", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:00"}, {"parada": "B.A.", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:20"}, {"parada": "B.A.", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:45", "hasta": "18:00", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:00", "inicio": true}, {"parada": "B.A.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:20"}, {"parada": "B.A.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:40"}, {"parada": "B.A.", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:00"}, {"parada": "B.A.", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC7",
                "tarde": "SC8"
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
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:00", "inicio": true}, {"parada": "B.A.", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:30"}, {"parada": "B.A.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:00"}, {"parada": "B.A.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:30"}, {"parada": "B.A.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:00"}, {"parada": "B.A.", "hora": "16:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:35", "inicio": true}, {"parada": "B.A.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:00"}, {"parada": "B.A.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:30"}, {"parada": "B.A.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:00"}, {"parada": "B.A.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC1",
                "tarde": "SC2"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "10:30"}, {"parada": "B.A.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:00"}, {"parada": "B.A.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "13:30"}, {"parada": "B.A.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:00"}, {"parada": "B.A.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "16:30"}, {"parada": "B.A.", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:50", "hasta": "18:05", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:05", "inicio": true}, {"parada": "B.A.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "19:30"}, {"parada": "B.A.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:00"}, {"parada": "B.A.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC3",
                "tarde": "SC4"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:55", "inicio": true}, {"parada": "B.A.", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "11:00"}, {"parada": "B.A.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "12:30"}, {"parada": "B.A.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "14:00"}, {"parada": "B.A.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "15:30"}, {"parada": "B.A.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "17:00"}, {"parada": "B.A.", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:20", "hasta": "18:35", "parada": "CHIN"},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "18:35", "inicio": true}, {"parada": "B.A.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "20:00"}, {"parada": "B.A.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CHIN", "hora": "21:30"}, {"parada": "B.A.", "hora": "22:15"}]},
                {"tipo": "marca", "marca": "C", "parada": "CHIN"}
              ],
              "servicios": {
                "manana": "SC5",
                "tarde": "SC6"
              }
            }
          ]
        }
      ]
    }
  }
};
