// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 13,
  "nombre": "Huerta Otea - San José",
  "cabecera": "H. OT",
  "paradas": {
    "Can.": {
      "codigo": "Can.",
      "nombre": "Canalejas"
    },
    "S.J.": {
      "codigo": "S.J.",
      "nombre": "San José"
    },
    "H. OT": {
      "codigo": "H. OT",
      "nombre": "Huerta Otea"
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
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "07:20", "inicio": true}, {"parada": "S.J.", "hora": "07:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:20"}, {"parada": "S.J.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:40"}, {"parada": "S.J.", "hora": "10:35", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:15"}, {"parada": "S.J.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:40"}, {"parada": "S.J.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:00"}, {"parada": "S.J.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:00"}, {"parada": "S.J.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:00"}, {"parada": "S.J.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:05"}, {"parada": "S.J.", "hora": "17:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:20"}, {"parada": "S.J.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:20"}, {"parada": "S.J.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:20"}, {"parada": "S.J.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:20"}, {"parada": "S.J.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:20"}, {"parada": "S.J.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC113",
                "tarde": "SC114"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "07:20", "inicio": true}, {"parada": "S.J.", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:40"}, {"parada": "S.J.", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:00"}, {"parada": "S.J.", "hora": "11:00", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:45", "hasta": "11:00", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:40"}, {"parada": "S.J.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:00"}, {"parada": "S.J.", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:20"}, {"parada": "S.J.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:20"}, {"parada": "S.J.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:20"}, {"parada": "S.J.", "hora": "16:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:25"}, {"parada": "S.J.", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:40"}, {"parada": "S.J.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:40"}, {"parada": "S.J.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:40"}, {"parada": "S.J.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:40"}, {"parada": "S.J.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC115",
                "tarde": "SC116"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "07:40"}, {"parada": "S.J.", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:00"}, {"parada": "S.J.", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:20"}, {"parada": "S.J.", "hora": "11:20", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "11:05", "hasta": "11:20", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:00"}, {"parada": "S.J.", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:20"}, {"parada": "S.J.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:40"}, {"parada": "S.J.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:40"}, {"parada": "S.J.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:40"}, {"parada": "S.J.", "hora": "17:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:00"}, {"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:00"}, {"parada": "S.J.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:00"}, {"parada": "S.J.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:00"}, {"parada": "S.J.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:00"}, {"parada": "S.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC117",
                "tarde": "SC118"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:00"}, {"parada": "S.J.", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:20"}, {"parada": "S.J.", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:45"}, {"parada": "S.J.", "hora": "11:40", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "11:25", "hasta": "11:40", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:20"}, {"parada": "S.J.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:40"}, {"parada": "S.J.", "hora": "14:10"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC119",
                "tarde": "SC120"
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
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "07:15", "inicio": true}, {"parada": "S.J.", "hora": "07:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:00"}, {"parada": "S.J.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:00"}, {"parada": "S.J.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:05"}, {"parada": "S.J.", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:20"}, {"parada": "S.J.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:20"}, {"parada": "S.J.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:20"}, {"parada": "S.J.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:20"}, {"parada": "S.J.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:20"}, {"parada": "S.J.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:20"}, {"parada": "S.J.", "hora": "16:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:25"}, {"parada": "S.J.", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:40"}, {"parada": "S.J.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:40"}, {"parada": "S.J.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:40"}, {"parada": "S.J.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:40"}, {"parada": "S.J.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC111",
                "tarde": "SC112"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "07:20", "inicio": true}, {"parada": "S.J.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:20"}, {"parada": "S.J.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:20"}, {"parada": "S.J.", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:25"}, {"parada": "S.J.", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:40"}, {"parada": "S.J.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:40"}, {"parada": "S.J.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:40"}, {"parada": "S.J.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:40"}, {"parada": "S.J.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:40"}, {"parada": "S.J.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:40"}, {"parada": "S.J.", "hora": "17:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:00"}, {"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:00"}, {"parada": "S.J.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:00"}, {"parada": "S.J.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:00"}, {"parada": "S.J.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:00"}, {"parada": "S.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC113",
                "tarde": "SC114"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "07:40"}, {"parada": "S.J.", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:40"}, {"parada": "S.J.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:40"}, {"parada": "S.J.", "hora": "10:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:15", "hasta": "10:30", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:00"}, {"parada": "S.J.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:00"}, {"parada": "S.J.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:00"}, {"parada": "S.J.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:00"}, {"parada": "S.J.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:00"}, {"parada": "S.J.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:00"}, {"parada": "S.J.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:05"}, {"parada": "S.J.", "hora": "17:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:20"}, {"parada": "S.J.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:20"}, {"parada": "S.J.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:20"}, {"parada": "S.J.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:20"}, {"parada": "S.J.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:20"}, {"parada": "S.J.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC115",
                "tarde": "SC116"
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
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "08:15", "inicio": true}, {"parada": "S.J.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:00"}, {"parada": "S.J.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:05"}, {"parada": "S.J.", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:20"}, {"parada": "S.J.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:20"}, {"parada": "S.J.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:20"}, {"parada": "S.J.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:20"}, {"parada": "S.J.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:20"}, {"parada": "S.J.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:20"}, {"parada": "S.J.", "hora": "16:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:25"}, {"parada": "S.J.", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:40"}, {"parada": "S.J.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:40"}, {"parada": "S.J.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:40"}, {"parada": "S.J.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:40"}, {"parada": "S.J.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC105",
                "tarde": "SC106"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:20", "inicio": true}, {"parada": "S.J.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:20"}, {"parada": "S.J.", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:25"}, {"parada": "S.J.", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:40"}, {"parada": "S.J.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:40"}, {"parada": "S.J.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:40"}, {"parada": "S.J.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:40"}, {"parada": "S.J.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:40"}, {"parada": "S.J.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:40"}, {"parada": "S.J.", "hora": "17:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:00"}, {"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:00"}, {"parada": "S.J.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:00"}, {"parada": "S.J.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:00"}, {"parada": "S.J.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:00"}, {"parada": "S.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC107",
                "tarde": "SC108"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "08:10", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "08:40"}, {"parada": "S.J.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:40"}, {"parada": "S.J.", "hora": "10:30", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "10:15", "hasta": "10:25", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:00"}, {"parada": "S.J.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:00"}, {"parada": "S.J.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:00"}, {"parada": "S.J.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:00"}, {"parada": "S.J.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:00"}, {"parada": "S.J.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:00"}, {"parada": "S.J.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:05"}, {"parada": "S.J.", "hora": "17:50", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "H. OT"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:20"}, {"parada": "S.J.", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:20"}, {"parada": "S.J.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:20"}, {"parada": "S.J.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:20"}, {"parada": "S.J.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:20"}, {"parada": "S.J.", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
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
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:15"}, {"parada": "S.J.", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:15"}, {"parada": "S.J.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:15"}, {"parada": "S.J.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:15"}, {"parada": "S.J.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:15"}, {"parada": "S.J.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:15"}, {"parada": "S.J.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:15"}, {"parada": "S.J.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:15"}, {"parada": "S.J.", "hora": "17:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:15"}, {"parada": "S.J.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:15"}, {"parada": "S.J.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:15"}, {"parada": "S.J.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "21:32"}]},
                {"tipo": "descanso", "n": 2, "desde": "21:32", "hasta": "21:47", "conRelevo": true, "detalle": "Descansa en Canalejas, 12 Coge de nuevo su bus en Canalejas, 1"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:15"}, {"parada": "S.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC65",
                "tarde": "SC66"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "09:45", "inicio": true}, {"parada": "S.J.", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "10:45"}, {"parada": "S.J.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "11:45"}, {"parada": "S.J.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "12:45"}, {"parada": "S.J.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "13:45"}, {"parada": "S.J.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "14:45"}, {"parada": "S.J.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "15:45"}, {"parada": "S.J.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "16:45"}, {"parada": "S.J.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "17:45"}, {"parada": "S.J.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "18:45"}, {"parada": "S.J.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "19:45"}, {"parada": "S.J.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Can.", "hora": "21:07"}]},
                {"tipo": "descanso", "n": 1, "desde": "21:07", "hasta": "21:22", "conRelevo": true, "detalle": "Descansa en Canalejas, 12 Coge de nuevo su bus en Canalejas, 1"},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "21:45"}, {"parada": "S.J.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Can."}
              ],
              "servicios": {
                "manana": "SC67",
                "tarde": "SC68"
              }
            }
          ]
        }
      ]
    }
  }
};
