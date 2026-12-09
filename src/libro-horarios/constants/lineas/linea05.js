// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 5,
  "nombre": "Ciudad Jardín - Los Alcaldes",
  "cabecera": "C.J.",
  "paradas": {
    "Hosp": {
      "codigo": "Hosp",
      "nombre": "Hospitales"
    },
    "C.J.": {
      "codigo": "C.J.",
      "nombre": "Ciudad Jardín"
    },
    "ALC.": {
      "codigo": "ALC.",
      "nombre": "Alcaldes"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "07:30"}, {"parada": "ALC.", "hora": "08:03"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:30"}, {"parada": "ALC.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:30"}, {"parada": "ALC.", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:30", "hasta": "10:45", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:45", "inicio": true}, {"parada": "ALC.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:45"}, {"parada": "ALC.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:45"}, {"parada": "Hosp", "hora": "13:03"}, {"parada": "ALC.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:48"}, {"parada": "Hosp", "hora": "14:03"}, {"parada": "ALC.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:45"}, {"parada": "ALC.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:45"}, {"parada": "ALC.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:45"}, {"parada": "ALC.", "hora": "17:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:50", "hasta": "18:05", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:05", "inicio": true}, {"parada": "ALC.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:00"}, {"parada": "ALC.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:00"}, {"parada": "ALC.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:00"}, {"parada": "ALC.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:00"}, {"parada": "ALC.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "C.J."}
              ],
              "servicios": {
                "manana": "SC47",
                "tarde": "SC48"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "07:45"}, {"parada": "ALC.", "hora": "08:18"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:45"}, {"parada": "ALC.", "hora": "09:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:45"}, {"parada": "ALC.", "hora": "10:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:50", "hasta": "11:05", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:05", "inicio": true}, {"parada": "ALC.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:00"}, {"parada": "ALC.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:00"}, {"parada": "ALC.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:00"}, {"parada": "ALC.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:00"}, {"parada": "ALC.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:00"}, {"parada": "ALC.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:05"}, {"parada": "ALC.", "hora": "17:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:05", "hasta": "18:20", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:20", "inicio": true}, {"parada": "ALC.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:15"}, {"parada": "ALC.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:15"}, {"parada": "ALC.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:15"}, {"parada": "ALC.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:15"}, {"parada": "ALC.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC49",
                "tarde": "SC50"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:00"}, {"parada": "ALC.", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:00"}, {"parada": "ALC.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:05"}, {"parada": "ALC.", "hora": "10:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:05", "hasta": "11:20", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:20", "inicio": true}, {"parada": "ALC.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:15"}, {"parada": "ALC.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:15"}, {"parada": "ALC.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:15"}, {"parada": "ALC.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:15"}, {"parada": "ALC.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:15"}, {"parada": "ALC.", "hora": "16:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:10", "hasta": "17:25", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:25", "inicio": true}, {"parada": "ALC.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:30"}, {"parada": "ALC.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:30"}, {"parada": "ALC.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:30"}, {"parada": "ALC.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:30"}, {"parada": "ALC.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "ALC."}
              ],
              "servicios": {
                "manana": "SC51",
                "tarde": "SC52"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "07:15", "inicio": true}, {"parada": "ALC.", "hora": "07:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:15"}, {"parada": "ALC.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:15"}, {"parada": "ALC.", "hora": "09:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:25", "inicio": true}, {"parada": "ALC.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:30"}, {"parada": "ALC.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:30"}, {"parada": "ALC.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:30"}, {"parada": "ALC.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:30"}, {"parada": "ALC.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:30"}, {"parada": "ALC.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:30"}, {"parada": "ALC.", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:30", "hasta": "17:45", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:45", "inicio": true}, {"parada": "ALC.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:45"}, {"parada": "ALC.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:45"}, {"parada": "ALC.", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:45"}, {"parada": "ALC.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:45"}, {"parada": "ALC.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC53",
                "tarde": "SC54"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:30"}, {"parada": "ALC.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:30"}, {"parada": "ALC.", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:30", "hasta": "10:45", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:45", "inicio": true}, {"parada": "ALC.", "hora": "11:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:45"}, {"parada": "ALC.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:45"}, {"parada": "ALC.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:45"}, {"parada": "ALC.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:45"}, {"parada": "ALC.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:45"}, {"parada": "ALC.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:45"}, {"parada": "ALC.", "hora": "17:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:50", "hasta": "18:05", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:05", "inicio": true}, {"parada": "ALC.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:00"}, {"parada": "ALC.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:00"}, {"parada": "ALC.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:00"}, {"parada": "ALC.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:00"}, {"parada": "ALC.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "C.J."}
              ],
              "servicios": {
                "manana": "SC43",
                "tarde": "SC44"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:45"}, {"parada": "ALC.", "hora": "09:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:45"}, {"parada": "ALC.", "hora": "10:20"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:50", "hasta": "11:05", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:05", "inicio": true}, {"parada": "ALC.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:00"}, {"parada": "ALC.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:00"}, {"parada": "ALC.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:00"}, {"parada": "ALC.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:00"}, {"parada": "ALC.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:00"}, {"parada": "ALC.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:05"}, {"parada": "ALC.", "hora": "17:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:05", "hasta": "18:20", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:20", "inicio": true}, {"parada": "ALC.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:15"}, {"parada": "ALC.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:15"}, {"parada": "ALC.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:15"}, {"parada": "ALC.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:15"}, {"parada": "ALC.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC45",
                "tarde": "SC46"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:00"}, {"parada": "ALC.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:05"}, {"parada": "ALC.", "hora": "10:35"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:05", "hasta": "11:20", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:20", "inicio": true}, {"parada": "ALC.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:15"}, {"parada": "ALC.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:15"}, {"parada": "ALC.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:15"}, {"parada": "ALC.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:15"}, {"parada": "ALC.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:15"}, {"parada": "ALC.", "hora": "16:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:10", "hasta": "17:25", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:25", "inicio": true}, {"parada": "ALC.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:30"}, {"parada": "ALC.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:30"}, {"parada": "ALC.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:30"}, {"parada": "ALC.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:30"}, {"parada": "ALC.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "ALC."}
              ],
              "servicios": {
                "manana": "SC47",
                "tarde": "SC48"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "08:15", "inicio": true}, {"parada": "ALC.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "09:15"}, {"parada": "ALC.", "hora": "09:40"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:25", "inicio": true}, {"parada": "ALC.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:30"}, {"parada": "ALC.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:30"}, {"parada": "ALC.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:30"}, {"parada": "ALC.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:30"}, {"parada": "ALC.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:30"}, {"parada": "ALC.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:30"}, {"parada": "ALC.", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:30", "hasta": "17:45", "parada": "C.J."},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "17:45", "inicio": true}, {"parada": "ALC.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:45"}, {"parada": "ALC.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:45"}, {"parada": "ALC.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:45"}, {"parada": "ALC.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:45"}, {"parada": "ALC.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC49",
                "tarde": "SC50"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:00"}, {"parada": "ALC.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:00"}, {"parada": "ALC.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:00"}, {"parada": "ALC.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:00"}, {"parada": "ALC.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:00"}, {"parada": "ALC.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:00"}, {"parada": "ALC.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:00"}, {"parada": "ALC.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "16:50", "hasta": "17:05", "conRelevo": true, "detalle": "Descansa en Cines Van Dyck. Coge de nuevo su bus enfrente"},
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:00"}, {"parada": "ALC.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:00"}, {"parada": "ALC.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:00"}, {"parada": "ALC.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:00"}, {"parada": "ALC.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:00"}, {"parada": "ALC.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "C.J."}
              ],
              "servicios": {
                "manana": "SC25",
                "tarde": "SC26"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "10:00", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "10:30"}, {"parada": "ALC.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "11:30"}, {"parada": "ALC.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "12:30"}, {"parada": "ALC.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "13:30"}, {"parada": "ALC.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "14:30"}, {"parada": "ALC.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "15:30"}, {"parada": "ALC.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "16:30"}, {"parada": "ALC.", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:20", "hasta": "17:35", "conRelevo": true, "detalle": "Descansa en Cines Van Dyck. Coge de nuevo su bus enfrente"},
                {"tipo": "viaje", "pasos": [{"parada": "ALC.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "18:30"}, {"parada": "ALC.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "19:30"}, {"parada": "ALC.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "20:30"}, {"parada": "ALC.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "21:30"}, {"parada": "ALC.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "C.J.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "ALC."}
              ],
              "servicios": {
                "manana": "SC27",
                "tarde": "SC28"
              }
            }
          ]
        }
      ]
    }
  }
};
