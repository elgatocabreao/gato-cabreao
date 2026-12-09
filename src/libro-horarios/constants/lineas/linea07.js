// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 7,
  "nombre": "Hospital Universitario - Prosperidad",
  "cabecera": "Hosp",
  "paradas": {
    "Hosp": {
      "codigo": "Hosp",
      "nombre": "Hospital Universitario"
    },
    "Pros.": {
      "codigo": "Pros.",
      "nombre": "Prosperidad"
    },
    "Pz.Ma": {
      "codigo": "Pz.Ma",
      "nombre": "Plaza Madrid"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:30", "inicio": true}, {"parada": "Pros.", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:50"}, {"parada": "Pros.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:15"}, {"parada": "Pros.", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "10:55", "hasta": "11:10", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:50"}, {"parada": "Pros.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:10"}, {"parada": "Pros.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:30"}, {"parada": "Pros.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:50"}, {"parada": "Pros.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:10"}, {"parada": "Pros.", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:55", "hasta": "18:10", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:50"}, {"parada": "Pros.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:10"}, {"parada": "Pros.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:30"}, {"parada": "Pros.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC61",
                "tarde": "SC62"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:50"}, {"parada": "Pros.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:10"}, {"parada": "Pros.", "hora": "10:05", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "09:50", "hasta": "10:05", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:45"}, {"parada": "Pros.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:10"}, {"parada": "Pros.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:30"}, {"parada": "Pros.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:50"}, {"parada": "Pros.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:10"}, {"parada": "Pros.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:30"}, {"parada": "Pros.", "hora": "18:30", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "18:15", "hasta": "18:30", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:10"}, {"parada": "Pros.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:30"}, {"parada": "Pros.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:50"}, {"parada": "Pros.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC63",
                "tarde": "SC64"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pros.", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:10"}, {"parada": "Pros.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:30"}, {"parada": "Pros.", "hora": "10:30", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:15", "hasta": "10:30", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:10"}, {"parada": "Pros.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:30"}, {"parada": "Pros.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:50"}, {"parada": "Pros.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:10"}, {"parada": "Pros.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:30"}, {"parada": "Pros.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:55"}, {"parada": "Pros.", "hora": "18:50", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "18:35", "hasta": "18:50", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:30"}, {"parada": "Pros.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:50"}, {"parada": "Pros.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:10"}, {"parada": "Pz.Ma", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pros."}
              ],
              "servicios": {
                "manana": "SC65",
                "tarde": "SC66"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "07:30", "inicio": true}, {"parada": "Pros.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:30"}, {"parada": "Pros.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:50"}, {"parada": "Pros.", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:35", "hasta": "10:50", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:30"}, {"parada": "Pros.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:50"}, {"parada": "Pros.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:10"}, {"parada": "Pros.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:30"}, {"parada": "Pros.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:50"}, {"parada": "Pros.", "hora": "17:45", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:30", "hasta": "17:45", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:25"}, {"parada": "Pros.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:50"}, {"parada": "Pros.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:10"}, {"parada": "Pros.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC67",
                "tarde": "SC68"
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
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:50"}, {"parada": "Pros.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:15"}, {"parada": "Pros.", "hora": "11:10", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "10:55", "hasta": "11:10", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:50"}, {"parada": "Pros.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:10"}, {"parada": "Pros.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:30"}, {"parada": "Pros.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:50"}, {"parada": "Pros.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:10"}, {"parada": "Pros.", "hora": "18:10", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:55", "hasta": "18:10", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:50"}, {"parada": "Pros.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:10"}, {"parada": "Pros.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:30"}, {"parada": "Pros.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC57",
                "tarde": "SC58"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pros.", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:10"}, {"parada": "Pros.", "hora": "10:05", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "09:50", "hasta": "10:05", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:45"}, {"parada": "Pros.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:10"}, {"parada": "Pros.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:30"}, {"parada": "Pros.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:50"}, {"parada": "Pros.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:10"}, {"parada": "Pros.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:30"}, {"parada": "Pros.", "hora": "18:30", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "18:15", "hasta": "18:35", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:10"}, {"parada": "Pros.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:30"}, {"parada": "Pros.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:50"}, {"parada": "Pros.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC59",
                "tarde": "SC60"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "08:30", "inicio": true}, {"parada": "Pros.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:30"}, {"parada": "Pros.", "hora": "10:30", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "10:15", "hasta": "10:30", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:10"}, {"parada": "Pros.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:30"}, {"parada": "Pros.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:50"}, {"parada": "Pros.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:10"}, {"parada": "Pros.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:30"}, {"parada": "Pros.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:55"}, {"parada": "Pros.", "hora": "18:50", "inicio": true}]},
                {"tipo": "descanso", "n": 4, "desde": "18:35", "hasta": "18:50", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:30"}, {"parada": "Pros.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:50"}, {"parada": "Pros.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:10"}, {"parada": "Pz.Ma", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pros."}
              ],
              "servicios": {
                "manana": "SC61",
                "tarde": "SC62"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:30", "inicio": true}, {"parada": "Pros.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:50"}, {"parada": "Pros.", "hora": "10:50", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "10:35", "hasta": "10:50", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:30"}, {"parada": "Pros.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:50"}, {"parada": "Pros.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:10"}, {"parada": "Pros.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:30"}, {"parada": "Pros.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:50"}, {"parada": "Pros.", "hora": "17:45", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:30", "hasta": "17:45", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:25"}, {"parada": "Pros.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:50"}, {"parada": "Pros.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:10"}, {"parada": "Pros.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC63",
                "tarde": "SC64"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}, {"parada": "Pros.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:15"}, {"parada": "Pros.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:45"}, {"parada": "Pros.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:15"}, {"parada": "Pros.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:45"}, {"parada": "Pros.", "hora": "16:30"}]},
                {"tipo": "trayecto", "min": 35, "parada": "Pz.Ma"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:15"}, {"parada": "Pros.", "hora": "18:05", "inicio": true}]},
                {"tipo": "descanso", "n": 2, "desde": "17:50", "hasta": "18:05", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:45"}, {"parada": "Pros.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:15"}, {"parada": "Pros.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:45"}, {"parada": "Pros.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC33",
                "tarde": "SC34"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "09:50", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:15"}, {"parada": "Pros.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:45"}, {"parada": "Pros.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:15"}, {"parada": "Pros.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:45"}, {"parada": "Pros.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:15"}, {"parada": "Pros.", "hora": "17:05"}]},
                {"tipo": "trayecto", "min": 35, "parada": "Pz.Ma"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:45"}, {"parada": "Pros.", "hora": "18:35", "inicio": true}]},
                {"tipo": "descanso", "n": 3, "desde": "18:20", "hasta": "18:35", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:15"}, {"parada": "Pros.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:45"}, {"parada": "Pros.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:15"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pros."}
              ],
              "servicios": {
                "manana": "SC35",
                "tarde": "SC36"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Pz.Ma", "hora": "09:45", "inicio": true}, {"parada": "Pros.", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:45"}, {"parada": "Pros.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:15"}, {"parada": "Pros.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:45"}, {"parada": "Pros.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:15"}, {"parada": "Pros.", "hora": "16:00"}]},
                {"tipo": "trayecto", "min": 35, "parada": "Pz.Ma"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:45"}, {"parada": "Pros.", "hora": "17:35", "inicio": true}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "Hosp"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:15"}, {"parada": "Pros.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:45"}, {"parada": "Pros.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:15"}, {"parada": "Pros.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Pz.Ma"}
              ],
              "servicios": {
                "manana": "SC37",
                "tarde": "SC38"
              }
            }
          ]
        }
      ]
    }
  }
};
