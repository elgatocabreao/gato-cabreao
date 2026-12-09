// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 6,
  "nombre": "Garrido - San José (por Hospitales)",
  "cabecera": "GAR",
  "paradas": {
    "Hosp": {
      "codigo": "Hosp",
      "nombre": "Hospitales"
    },
    "GAR": {
      "codigo": "GAR",
      "nombre": "Garrido"
    },
    "S.J.": {
      "codigo": "S.J.",
      "nombre": "San José"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:30"}, {"parada": "S.J.", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:30"}, {"parada": "S.J.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:30"}, {"parada": "Hosp", "hora": "09:47"}, {"parada": "S.J.", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:18"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:50", "inicio": true}, {"parada": "Hosp", "hora": "11:05"}, {"parada": "S.J.", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:50"}, {"parada": "S.J.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:50"}, {"parada": "S.J.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:50"}, {"parada": "S.J.", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:50"}, {"parada": "S.J.", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:50"}, {"parada": "S.J.", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:55"}, {"parada": "Hosp", "hora": "17:10"}, {"parada": "S.J.", "hora": "17:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:38"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:10", "inicio": true}, {"parada": "Hosp", "hora": "18:25"}, {"parada": "S.J.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:10"}, {"parada": "S.J.", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:10"}, {"parada": "S.J.", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:10"}, {"parada": "S.J.", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:10"}, {"parada": "Hosp", "hora": "22:25"}, {"parada": "S.J.", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC55",
                "tarde": "SC56"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:50"}, {"parada": "S.J.", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:50"}, {"parada": "S.J.", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:55"}, {"parada": "Hosp", "hora": "10:10"}, {"parada": "S.J.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:38"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:10", "inicio": true}, {"parada": "Hosp", "hora": "11:25"}, {"parada": "S.J.", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:10"}, {"parada": "S.J.", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:10"}, {"parada": "S.J.", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:10"}, {"parada": "S.J.", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:10"}, {"parada": "S.J.", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:10"}, {"parada": "Hosp", "hora": "16:25"}, {"parada": "S.J.", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:53"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:10", "hasta": "17:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:25", "inicio": true}, {"parada": "Hosp", "hora": "17:40"}, {"parada": "S.J.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:08"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:30"}, {"parada": "S.J.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:30"}, {"parada": "S.J.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:30"}, {"parada": "S.J.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:30"}, {"parada": "S.J.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:30"}, {"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC57",
                "tarde": "SC58"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:25", "inicio": true}, {"parada": "S.J.", "hora": "07:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:10"}, {"parada": "S.J.", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:10"}, {"parada": "Hosp", "hora": "09:25"}, {"parada": "S.J.", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:53"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:25", "inicio": true}, {"parada": "Hosp", "hora": "10:40"}, {"parada": "S.J.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:08"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:30"}, {"parada": "S.J.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:30"}, {"parada": "S.J.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:30"}, {"parada": "S.J.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:30"}, {"parada": "S.J.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:30"}, {"parada": "S.J.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:30"}, {"parada": "Hosp", "hora": "16:45"}, {"parada": "S.J.", "hora": "17:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:18"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:50", "inicio": true}, {"parada": "Hosp", "hora": "18:05"}, {"parada": "S.J.", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:50"}, {"parada": "S.J.", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:50"}, {"parada": "S.J.", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:50"}, {"parada": "S.J.", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:50"}, {"parada": "S.J.", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC59",
                "tarde": "SC60"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:30"}, {"parada": "S.J.", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:30"}, {"parada": "Hosp", "hora": "09:47"}, {"parada": "S.J.", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:18"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:50", "inicio": true}, {"parada": "Hosp", "hora": "11:05"}, {"parada": "S.J.", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:50"}, {"parada": "S.J.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:50"}, {"parada": "S.J.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:50"}, {"parada": "S.J.", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:50"}, {"parada": "S.J.", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:50"}, {"parada": "S.J.", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:55"}, {"parada": "Hosp", "hora": "17:10"}, {"parada": "S.J.", "hora": "17:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:38"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:10", "inicio": true}, {"parada": "Hosp", "hora": "18:25"}, {"parada": "S.J.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:10"}, {"parada": "S.J.", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:10"}, {"parada": "S.J.", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:10"}, {"parada": "S.J.", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:10"}, {"parada": "Hosp", "hora": "22:25"}, {"parada": "S.J.", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC51",
                "tarde": "SC52"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:50"}, {"parada": "S.J.", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:55"}, {"parada": "Hosp", "hora": "10:10"}, {"parada": "S.J.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:38"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:10", "inicio": true}, {"parada": "Hosp", "hora": "11:25"}, {"parada": "S.J.", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:10"}, {"parada": "S.J.", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:10"}, {"parada": "S.J.", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:10"}, {"parada": "S.J.", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:10"}, {"parada": "S.J.", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:10"}, {"parada": "Hosp", "hora": "16:25"}, {"parada": "S.J.", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:53"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:10", "hasta": "17:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:25", "inicio": true}, {"parada": "Hosp", "hora": "17:40"}, {"parada": "S.J.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:08"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:30"}, {"parada": "S.J.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:30"}, {"parada": "S.J.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:30"}, {"parada": "S.J.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:30"}, {"parada": "S.J.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:30"}, {"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC53",
                "tarde": "SC54"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:25", "inicio": true}, {"parada": "S.J.", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:10"}, {"parada": "Hosp", "hora": "09:25"}, {"parada": "S.J.", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:53"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:10", "hasta": "10:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:25", "inicio": true}, {"parada": "Hosp", "hora": "10:40"}, {"parada": "S.J.", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:08"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:30"}, {"parada": "S.J.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:30"}, {"parada": "S.J.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:30"}, {"parada": "S.J.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:30"}, {"parada": "S.J.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:30"}, {"parada": "S.J.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:30"}, {"parada": "Hosp", "hora": "16:45"}, {"parada": "S.J.", "hora": "17:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:18"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:50", "inicio": true}, {"parada": "Hosp", "hora": "18:05"}, {"parada": "S.J.", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:50"}, {"parada": "S.J.", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:50"}, {"parada": "S.J.", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:50"}, {"parada": "S.J.", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:50"}, {"parada": "S.J.", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC55",
                "tarde": "SC56"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}, {"parada": "S.J.", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:30"}, {"parada": "Hosp", "hora": "10:45"}, {"parada": "S.J.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:30"}, {"parada": "Hosp", "hora": "11:45"}, {"parada": "S.J.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:30"}, {"parada": "Hosp", "hora": "12:45"}, {"parada": "S.J.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:30"}, {"parada": "Hosp", "hora": "13:45"}, {"parada": "S.J.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:30"}, {"parada": "Hosp", "hora": "14:45"}, {"parada": "S.J.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:30"}, {"parada": "Hosp", "hora": "15:45"}, {"parada": "S.J.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:30"}, {"parada": "Hosp", "hora": "16:45"}, {"parada": "S.J.", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:30"}, {"parada": "Hosp", "hora": "17:45"}, {"parada": "S.J.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:22", "hasta": "18:37", "conRelevo": true, "detalle": "Descansa en Mª Auxiliadora, 10. Coge de nuevo su bus enfrente"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:45"}, {"parada": "S.J.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:30"}, {"parada": "Hosp", "hora": "19:45"}, {"parada": "S.J.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:30"}, {"parada": "Hosp", "hora": "20:45"}, {"parada": "S.J.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:30"}, {"parada": "Hosp", "hora": "21:45"}, {"parada": "S.J.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:30"}, {"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC29",
                "tarde": "SC30"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:00"}, {"parada": "Hosp", "hora": "10:15"}, {"parada": "S.J.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:00"}, {"parada": "Hosp", "hora": "11:15"}, {"parada": "S.J.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:00"}, {"parada": "Hosp", "hora": "12:15"}, {"parada": "S.J.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:00"}, {"parada": "Hosp", "hora": "13:15"}, {"parada": "S.J.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:00"}, {"parada": "Hosp", "hora": "14:15"}, {"parada": "S.J.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:00"}, {"parada": "Hosp", "hora": "15:15"}, {"parada": "S.J.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:00"}, {"parada": "Hosp", "hora": "16:15"}, {"parada": "S.J.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:00"}, {"parada": "Hosp", "hora": "17:15"}, {"parada": "S.J.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:45"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:52", "hasta": "18:07", "conRelevo": true, "detalle": "Descansa en Mª Auxiliadora, 10. Coge de nuevo su bus enfrente"},
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:00"}, {"parada": "Hosp", "hora": "19:15"}, {"parada": "S.J.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:00"}, {"parada": "Hosp", "hora": "20:15"}, {"parada": "S.J.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:00"}, {"parada": "Hosp", "hora": "21:15"}, {"parada": "S.J.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:00"}, {"parada": "Hosp", "hora": "22:15"}, {"parada": "S.J.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC31",
                "tarde": "SC32"
              }
            }
          ]
        }
      ]
    }
  }
};
