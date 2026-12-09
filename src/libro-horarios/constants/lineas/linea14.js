// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 14,
  "nombre": "Zurguén - Huerta Otea",
  "cabecera": "ZUR",
  "paradas": {
    "ZUR": {
      "codigo": "ZUR",
      "nombre": "Zurguén"
    },
    "H. OT": {
      "codigo": "H. OT",
      "nombre": "Huerta Otea"
    },
    "Hosp": {
      "codigo": "Hosp",
      "nombre": "Hospitales"
    }
  },
  "dias": {
    "L-V": {
      "diaTexto": "LUNES A VIERNES",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "3 autobuses",
          "autobuses": 3,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "07:20", "inicio": true}, {"parada": "H. OT", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:20"}, {"parada": "H. OT", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:20"}, {"parada": "H. OT", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:25", "hasta": "10:40", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:40", "inicio": true}, {"parada": "H. OT", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:40"}, {"parada": "H. OT", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:40"}, {"parada": "H. OT", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:40"}, {"parada": "H. OT", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:40"}, {"parada": "H. OT", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:40"}, {"parada": "H. OT", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:40"}, {"parada": "H. OT", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:45"}, {"parada": "H. OT", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:00", "inicio": true}, {"parada": "H. OT", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:00"}, {"parada": "H. OT", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:00"}, {"parada": "H. OT", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:00"}, {"parada": "H. OT", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC117",
                "tarde": "SC118"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "07:40"}, {"parada": "H. OT", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:40"}, {"parada": "H. OT", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:45"}, {"parada": "H. OT", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:00", "inicio": true}, {"parada": "H. OT", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:00"}, {"parada": "H. OT", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:00"}, {"parada": "H. OT", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:00"}, {"parada": "H. OT", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:00"}, {"parada": "H. OT", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:00"}, {"parada": "H. OT", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:00"}, {"parada": "H. OT", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:20", "inicio": true}, {"parada": "H. OT", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:20"}, {"parada": "H. OT", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:20"}, {"parada": "H. OT", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:20"}, {"parada": "H. OT", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:20"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC119",
                "tarde": "SC120"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "H. OT", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:00"}, {"parada": "H. OT", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:00"}, {"parada": "H. OT", "hora": "09:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:05", "hasta": "10:20", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:20", "inicio": true}, {"parada": "H. OT", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:20"}, {"parada": "H. OT", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:20"}, {"parada": "H. OT", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:20"}, {"parada": "H. OT", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:20"}, {"parada": "H. OT", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:20"}, {"parada": "H. OT", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:20"}, {"parada": "H. OT", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:20"}, {"parada": "H. OT", "hora": "17:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:40", "inicio": true}, {"parada": "H. OT", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:40"}, {"parada": "H. OT", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:40"}, {"parada": "H. OT", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:40"}, {"parada": "H. OT", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC121",
                "tarde": "SC122"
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
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:20", "inicio": true}, {"parada": "H. OT", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:20"}, {"parada": "H. OT", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:25", "hasta": "10:40", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:40", "inicio": true}, {"parada": "H. OT", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:40"}, {"parada": "H. OT", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:40"}, {"parada": "H. OT", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:40"}, {"parada": "H. OT", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:40"}, {"parada": "H. OT", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:40"}, {"parada": "H. OT", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:40"}, {"parada": "H. OT", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:45"}, {"parada": "H. OT", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:00", "inicio": true}, {"parada": "H. OT", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:00"}, {"parada": "H. OT", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:00"}, {"parada": "H. OT", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:00"}, {"parada": "H. OT", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC111",
                "tarde": "SC112"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:40"}, {"parada": "H. OT", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:45"}, {"parada": "H. OT", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:00", "inicio": true}, {"parada": "H. OT", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:00"}, {"parada": "H. OT", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:00"}, {"parada": "H. OT", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:00"}, {"parada": "H. OT", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:00"}, {"parada": "H. OT", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:00"}, {"parada": "H. OT", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:00"}, {"parada": "H. OT", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:20", "inicio": true}, {"parada": "H. OT", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:20"}, {"parada": "H. OT", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:20"}, {"parada": "H. OT", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:20"}, {"parada": "H. OT", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:20"}]},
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:15", "inicio": true}, {"parada": "H. OT", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:00"}, {"parada": "H. OT", "hora": "09:30"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:05", "hasta": "10:20", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:20", "inicio": true}, {"parada": "H. OT", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:20"}, {"parada": "H. OT", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:20"}, {"parada": "H. OT", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:20"}, {"parada": "H. OT", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:20"}, {"parada": "H. OT", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:20"}, {"parada": "H. OT", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:20"}, {"parada": "H. OT", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:20"}, {"parada": "H. OT", "hora": "17:55"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:40", "inicio": true}, {"parada": "H. OT", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:40"}, {"parada": "H. OT", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:40"}, {"parada": "H. OT", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:40"}, {"parada": "H. OT", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}, {"parada": "H. OT", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:30"}, {"parada": "H. OT", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:30"}, {"parada": "H. OT", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:30"}, {"parada": "H. OT", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:30"}, {"parada": "H. OT", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:30"}, {"parada": "H. OT", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:30"}, {"parada": "H. OT", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:30"}, {"parada": "H. OT", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:25", "hasta": "17:40", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:40", "inicio": true}, {"parada": "H. OT", "hora": "18:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:30"}, {"parada": "H. OT", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:30"}, {"parada": "H. OT", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:30"}, {"parada": "H. OT", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:30"}, {"parada": "H. OT", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:30"}, {"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "H. OT"}
              ],
              "servicios": {
                "manana": "SC69",
                "tarde": "SC70"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "10:00"}, {"parada": "H. OT", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "11:00"}, {"parada": "H. OT", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "12:00"}, {"parada": "H. OT", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "13:00"}, {"parada": "H. OT", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "14:00"}, {"parada": "H. OT", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "15:00"}, {"parada": "H. OT", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "16:00"}, {"parada": "H. OT", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "17:00"}, {"parada": "H. OT", "hora": "17:30"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:55", "hasta": "18:10", "parada": "ZUR"},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "18:10", "inicio": true}, {"parada": "H. OT", "hora": "18:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "19:00"}, {"parada": "H. OT", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "20:00"}, {"parada": "H. OT", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "21:00"}, {"parada": "H. OT", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "22:00"}, {"parada": "H. OT", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC71",
                "tarde": "SC72"
              }
            }
          ]
        }
      ]
    }
  }
};
