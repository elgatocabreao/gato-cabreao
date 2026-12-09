// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 15,
  "nombre": "Capuchinos - Hospitales",
  "cabecera": "CAP",
  "paradas": {
    "CAP": {
      "codigo": "CAP",
      "nombre": "Capuchinos"
    },
    "HOSP": {
      "codigo": "HOSP",
      "nombre": "Hospitales"
    }
  },
  "dias": {
    "L-V": {
      "diaTexto": "LUNES A VIERNES",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "2 autobuses",
          "autobuses": 2,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:15", "inicio": true}, {"parada": "HOSP", "hora": "07:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:55"}, {"parada": "HOSP", "hora": "08:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:35"}, {"parada": "HOSP", "hora": "08:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:15"}, {"parada": "HOSP", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:55"}, {"parada": "HOSP", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:40", "hasta": "10:55", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:55", "inicio": true}, {"parada": "HOSP", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:35"}, {"parada": "HOSP", "hora": "11:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:15"}, {"parada": "HOSP", "hora": "12:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:55"}, {"parada": "HOSP", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:35"}, {"parada": "HOSP", "hora": "13:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:15"}, {"parada": "HOSP", "hora": "14:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:55"}, {"parada": "HOSP", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:35"}, {"parada": "HOSP", "hora": "15:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:15"}, {"parada": "HOSP", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:55"}, {"parada": "HOSP", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:40", "hasta": "17:55", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:55", "inicio": true}, {"parada": "HOSP", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:35"}, {"parada": "HOSP", "hora": "18:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:15"}, {"parada": "HOSP", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:55"}, {"parada": "HOSP", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:35"}, {"parada": "HOSP", "hora": "20:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:15"}, {"parada": "HOSP", "hora": "21:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:55"}, {"parada": "HOSP", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "HOSP"}
              ],
              "servicios": {
                "manana": "SC123",
                "tarde": "SC124"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "HOSP", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:35"}, {"parada": "HOSP", "hora": "07:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:15"}, {"parada": "HOSP", "hora": "08:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:55"}, {"parada": "HOSP", "hora": "09:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:35"}, {"parada": "HOSP", "hora": "09:55"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:35", "inicio": true}, {"parada": "HOSP", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:15"}, {"parada": "HOSP", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:55"}, {"parada": "HOSP", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:35"}, {"parada": "HOSP", "hora": "12:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:15"}, {"parada": "HOSP", "hora": "13:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:55"}, {"parada": "HOSP", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:35"}, {"parada": "HOSP", "hora": "14:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:15"}, {"parada": "HOSP", "hora": "15:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:55"}, {"parada": "HOSP", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:35"}, {"parada": "HOSP", "hora": "16:55"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:35", "inicio": true}, {"parada": "HOSP", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:15"}, {"parada": "HOSP", "hora": "18:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:55"}, {"parada": "HOSP", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:35"}, {"parada": "HOSP", "hora": "19:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:15"}, {"parada": "HOSP", "hora": "20:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:55"}, {"parada": "HOSP", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:35"}, {"parada": "HOSP", "hora": "21:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:15"}, {"parada": "HOSP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC125",
                "tarde": "SC126"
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
          "etiqueta": "2 autobuses",
          "autobuses": 2,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "HOSP", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:45"}, {"parada": "HOSP", "hora": "09:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:45"}, {"parada": "HOSP", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:35", "hasta": "10:50", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:50", "inicio": true}, {"parada": "HOSP", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:45"}, {"parada": "HOSP", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:45"}, {"parada": "HOSP", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:45"}, {"parada": "HOSP", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:45"}, {"parada": "HOSP", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:45"}, {"parada": "HOSP", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:45"}, {"parada": "HOSP", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:35", "hasta": "17:50", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:50", "inicio": true}, {"parada": "HOSP", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:45"}, {"parada": "HOSP", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:45"}, {"parada": "HOSP", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:45"}, {"parada": "HOSP", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:45"}, {"parada": "HOSP", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "HOSP"}
              ],
              "servicios": {
                "manana": "SC125",
                "tarde": "SC126"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:15", "inicio": true}, {"parada": "HOSP", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:15"}, {"parada": "HOSP", "hora": "09:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:15"}, {"parada": "HOSP", "hora": "10:45"}]},
                {"tipo": "descanso", "n": 2, "desde": "11:05", "hasta": "11:20", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:20", "inicio": true}, {"parada": "HOSP", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:15"}, {"parada": "HOSP", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:15"}, {"parada": "HOSP", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:15"}, {"parada": "HOSP", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:15"}, {"parada": "HOSP", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:15"}, {"parada": "HOSP", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:15"}, {"parada": "HOSP", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:05", "hasta": "18:20", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:20", "inicio": true}, {"parada": "HOSP", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:15"}, {"parada": "HOSP", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:15"}, {"parada": "HOSP", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:15"}, {"parada": "HOSP", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:15"}, {"parada": "HOSP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC127",
                "tarde": "SC128"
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
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:45", "inicio": true}, {"parada": "HOSP", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:45"}, {"parada": "HOSP", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:45"}, {"parada": "HOSP", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:45"}, {"parada": "HOSP", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:45"}, {"parada": "HOSP", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:45"}, {"parada": "HOSP", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:45"}, {"parada": "HOSP", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:45"}, {"parada": "HOSP", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:45"}, {"parada": "HOSP", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:35", "hasta": "18:50", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:50", "inicio": true}, {"parada": "HOSP", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:45"}, {"parada": "HOSP", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:45"}, {"parada": "HOSP", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:45"}, {"parada": "HOSP", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "HOSP"}
              ],
              "servicios": {
                "manana": "SC73",
                "tarde": "SC74"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "HOSP", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:15"}, {"parada": "HOSP", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:15"}, {"parada": "HOSP", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:15"}, {"parada": "HOSP", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:15"}, {"parada": "HOSP", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:15"}, {"parada": "HOSP", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:15"}, {"parada": "HOSP", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:15"}, {"parada": "HOSP", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:15"}, {"parada": "HOSP", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:05", "hasta": "18:20", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:20", "inicio": true}, {"parada": "HOSP", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:15"}, {"parada": "HOSP", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:15"}, {"parada": "HOSP", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:15"}, {"parada": "HOSP", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:15"}, {"parada": "HOSP", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC75",
                "tarde": "SC76"
              }
            }
          ]
        }
      ]
    }
  }
};
