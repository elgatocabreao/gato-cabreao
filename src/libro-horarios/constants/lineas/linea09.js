// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 9,
  "nombre": "Capuchinos - Zurguén",
  "cabecera": "CAP",
  "paradas": {
    "ZUR": {
      "codigo": "ZUR",
      "nombre": "Zurguén"
    },
    "CAP": {
      "codigo": "CAP",
      "nombre": "Capuchinos"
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
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "07:12", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:42"}, {"parada": "ZUR", "hora": "08:14"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:42"}, {"parada": "ZUR", "hora": "09:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:51"}, {"parada": "ZUR", "hora": "10:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:33"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:51", "hasta": "11:06", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:06", "inicio": true}, {"parada": "G. Vía", "hora": "11:21"}, {"parada": "ZUR", "hora": "11:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:06"}, {"parada": "ZUR", "hora": "12:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:06"}, {"parada": "ZUR", "hora": "13:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:06"}, {"parada": "ZUR", "hora": "14:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:06"}, {"parada": "ZUR", "hora": "15:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:06"}, {"parada": "ZUR", "hora": "16:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:48"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:06", "hasta": "17:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:21", "inicio": true}, {"parada": "G. Vía", "hora": "17:36"}, {"parada": "ZUR", "hora": "17:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:30"}, {"parada": "ZUR", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:30"}, {"parada": "ZUR", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:30"}, {"parada": "ZUR", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:30"}, {"parada": "ZUR", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:30"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC77",
                "tarde": "SC78"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "07:24", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:54"}, {"parada": "ZUR", "hora": "08:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:54"}, {"parada": "ZUR", "hora": "09:26"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:06"}, {"parada": "ZUR", "hora": "10:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:48"}]},
                {"tipo": "descanso", "n": 5, "desde": "11:06", "hasta": "11:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:21", "inicio": true}, {"parada": "ZUR", "hora": "11:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:18"}, {"parada": "ZUR", "hora": "12:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:18"}, {"parada": "ZUR", "hora": "13:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:18"}, {"parada": "ZUR", "hora": "14:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:18"}, {"parada": "ZUR", "hora": "15:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:21"}, {"parada": "ZUR", "hora": "16:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:03"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:21", "hasta": "17:36", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:36", "inicio": true}, {"parada": "G. Vía", "hora": "17:51"}, {"parada": "ZUR", "hora": "18:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:42"}, {"parada": "ZUR", "hora": "19:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:42"}, {"parada": "ZUR", "hora": "20:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:42"}, {"parada": "ZUR", "hora": "21:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:42"}, {"parada": "ZUR", "hora": "22:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:42"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC79",
                "tarde": "SC80"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:21", "inicio": true}, {"parada": "ZUR", "hora": "07:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:06"}, {"parada": "ZUR", "hora": "08:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:06"}, {"parada": "ZUR", "hora": "09:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:48"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:06", "hasta": "10:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:21", "inicio": true}, {"parada": "G. Vía", "hora": "10:36"}, {"parada": "ZUR", "hora": "10:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:30"}, {"parada": "ZUR", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:30"}, {"parada": "ZUR", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:30"}, {"parada": "ZUR", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:30"}, {"parada": "ZUR", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:30"}, {"parada": "ZUR", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:36"}, {"parada": "ZUR", "hora": "17:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:18"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:36", "hasta": "17:51", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:51", "inicio": true}, {"parada": "G. Vía", "hora": "18:06"}, {"parada": "ZUR", "hora": "18:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:54"}, {"parada": "ZUR", "hora": "19:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:54"}, {"parada": "ZUR", "hora": "20:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:54"}, {"parada": "ZUR", "hora": "21:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:54"}, {"parada": "ZUR", "hora": "22:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC81",
                "tarde": "SC82"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:18", "inicio": true}, {"parada": "ZUR", "hora": "07:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:18"}, {"parada": "ZUR", "hora": "08:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:21"}, {"parada": "ZUR", "hora": "09:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:03"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:21", "hasta": "10:36", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:36", "inicio": true}, {"parada": "G. Vía", "hora": "10:51"}, {"parada": "ZUR", "hora": "11:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:42"}, {"parada": "ZUR", "hora": "12:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:42"}, {"parada": "ZUR", "hora": "13:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:42"}, {"parada": "ZUR", "hora": "14:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:42"}, {"parada": "ZUR", "hora": "15:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:42"}, {"parada": "ZUR", "hora": "16:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:51"}, {"parada": "ZUR", "hora": "17:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:33"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:51", "hasta": "18:06", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:06", "inicio": true}, {"parada": "G. Vía", "hora": "18:21"}, {"parada": "ZUR", "hora": "18:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:06"}, {"parada": "ZUR", "hora": "19:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:06"}, {"parada": "ZUR", "hora": "20:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:06"}, {"parada": "ZUR", "hora": "21:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:06"}, {"parada": "ZUR", "hora": "22:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC83",
                "tarde": "SC84"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "07:30"}, {"parada": "ZUR", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:30"}, {"parada": "ZUR", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:36"}, {"parada": "ZUR", "hora": "10:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:18"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:36", "hasta": "10:51", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:51", "inicio": true}, {"parada": "G. Vía", "hora": "11:06"}, {"parada": "ZUR", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:54"}, {"parada": "ZUR", "hora": "12:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:54"}, {"parada": "ZUR", "hora": "13:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:54"}, {"parada": "ZUR", "hora": "14:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:54"}, {"parada": "ZUR", "hora": "15:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:54"}, {"parada": "ZUR", "hora": "16:26"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:06"}, {"parada": "ZUR", "hora": "17:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:48"}]},
                {"tipo": "descanso", "n": 5, "desde": "18:06", "hasta": "18:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:21", "inicio": true}, {"parada": "ZUR", "hora": "18:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:18"}, {"parada": "ZUR", "hora": "19:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:18"}, {"parada": "ZUR", "hora": "20:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:18"}, {"parada": "ZUR", "hora": "21:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:18"}, {"parada": "ZUR", "hora": "22:48"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC85",
                "tarde": "SC86"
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
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:12", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:42"}, {"parada": "ZUR", "hora": "09:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:51"}, {"parada": "ZUR", "hora": "10:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:33"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:51", "hasta": "11:06", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:06", "inicio": true}, {"parada": "G. Vía", "hora": "11:21"}, {"parada": "ZUR", "hora": "11:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:06"}, {"parada": "ZUR", "hora": "12:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:06"}, {"parada": "ZUR", "hora": "13:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:06"}, {"parada": "ZUR", "hora": "14:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:06"}, {"parada": "ZUR", "hora": "15:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:06"}, {"parada": "ZUR", "hora": "16:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:48"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:06", "hasta": "17:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:21", "inicio": true}, {"parada": "G. Vía", "hora": "17:36"}, {"parada": "ZUR", "hora": "17:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:30"}, {"parada": "ZUR", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:30"}, {"parada": "ZUR", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:30"}, {"parada": "ZUR", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:30"}, {"parada": "ZUR", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:30"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC73",
                "tarde": "SC74"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "08:24", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:54"}, {"parada": "ZUR", "hora": "09:26"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:06"}, {"parada": "ZUR", "hora": "10:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:48"}]},
                {"tipo": "descanso", "n": 5, "desde": "11:06", "hasta": "11:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:21", "inicio": true}, {"parada": "ZUR", "hora": "11:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:18"}, {"parada": "ZUR", "hora": "12:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:18"}, {"parada": "ZUR", "hora": "13:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:18"}, {"parada": "ZUR", "hora": "14:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:18"}, {"parada": "ZUR", "hora": "15:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:21"}, {"parada": "ZUR", "hora": "16:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:03"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:21", "hasta": "17:36", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:36", "inicio": true}, {"parada": "G. Vía", "hora": "17:51"}, {"parada": "ZUR", "hora": "18:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:42"}, {"parada": "ZUR", "hora": "19:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:42"}, {"parada": "ZUR", "hora": "20:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:42"}, {"parada": "ZUR", "hora": "21:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:42"}, {"parada": "ZUR", "hora": "22:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:42"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC75",
                "tarde": "SC76"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:21", "inicio": true}, {"parada": "ZUR", "hora": "08:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:06"}, {"parada": "ZUR", "hora": "09:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:48"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:06", "hasta": "10:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:21", "inicio": true}, {"parada": "G. Vía", "hora": "10:36"}, {"parada": "ZUR", "hora": "10:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:30"}, {"parada": "ZUR", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:30"}, {"parada": "ZUR", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:30"}, {"parada": "ZUR", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:30"}, {"parada": "ZUR", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:30"}, {"parada": "ZUR", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:36"}, {"parada": "ZUR", "hora": "17:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:18"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:36", "hasta": "17:51", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:51", "inicio": true}, {"parada": "G. Vía", "hora": "18:06"}, {"parada": "ZUR", "hora": "18:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:54"}, {"parada": "ZUR", "hora": "19:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:54"}, {"parada": "ZUR", "hora": "20:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:54"}, {"parada": "ZUR", "hora": "21:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:54"}, {"parada": "ZUR", "hora": "22:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC77",
                "tarde": "SC78"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:18", "inicio": true}, {"parada": "ZUR", "hora": "08:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:21"}, {"parada": "ZUR", "hora": "09:51"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:03"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:21", "hasta": "10:36", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:36", "inicio": true}, {"parada": "G. Vía", "hora": "10:51"}, {"parada": "ZUR", "hora": "11:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:42"}, {"parada": "ZUR", "hora": "12:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:42"}, {"parada": "ZUR", "hora": "13:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:42"}, {"parada": "ZUR", "hora": "14:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:42"}, {"parada": "ZUR", "hora": "15:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:42"}, {"parada": "ZUR", "hora": "16:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:51"}, {"parada": "ZUR", "hora": "17:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:33"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:51", "hasta": "18:06", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:06", "inicio": true}, {"parada": "G. Vía", "hora": "18:21"}, {"parada": "ZUR", "hora": "18:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:06"}, {"parada": "ZUR", "hora": "19:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:06"}, {"parada": "ZUR", "hora": "20:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:06"}, {"parada": "ZUR", "hora": "21:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:06"}, {"parada": "ZUR", "hora": "22:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC79",
                "tarde": "SC80"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "08:30"}, {"parada": "ZUR", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:36"}, {"parada": "ZUR", "hora": "10:06"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:18"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:36", "hasta": "10:51", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:51", "inicio": true}, {"parada": "G. Vía", "hora": "11:06"}, {"parada": "ZUR", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:54"}, {"parada": "ZUR", "hora": "12:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:54"}, {"parada": "ZUR", "hora": "13:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:54"}, {"parada": "ZUR", "hora": "14:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:54"}, {"parada": "ZUR", "hora": "15:24"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:54"}, {"parada": "ZUR", "hora": "16:26"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:06"}, {"parada": "ZUR", "hora": "17:36"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:48"}]},
                {"tipo": "descanso", "n": 5, "desde": "18:06", "hasta": "18:21", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:21", "inicio": true}, {"parada": "ZUR", "hora": "18:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:18"}, {"parada": "ZUR", "hora": "19:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:18"}, {"parada": "ZUR", "hora": "20:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:18"}, {"parada": "ZUR", "hora": "21:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:18"}, {"parada": "ZUR", "hora": "22:48"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC81",
                "tarde": "SC82"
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
                {"tipo": "viaje", "pasos": [{"parada": "ZUR", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:15"}, {"parada": "ZUR", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:15"}, {"parada": "ZUR", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:15"}, {"parada": "ZUR", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:15"}, {"parada": "ZUR", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:15"}, {"parada": "ZUR", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:15"}, {"parada": "ZUR", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:15"}, {"parada": "ZUR", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:59"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:30", "inicio": true}, {"parada": "G. Vía", "hora": "17:44"}, {"parada": "ZUR", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:17"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:35"}, {"parada": "ZUR", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:35"}, {"parada": "ZUR", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:35"}, {"parada": "ZUR", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:35"}, {"parada": "ZUR", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "ZUR"}
              ],
              "servicios": {
                "manana": "SC45",
                "tarde": "SC46"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:50", "inicio": true}, {"parada": "ZUR", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:35"}, {"parada": "ZUR", "hora": "11:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:35"}, {"parada": "ZUR", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:35"}, {"parada": "ZUR", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:35"}, {"parada": "ZUR", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:35"}, {"parada": "ZUR", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:35"}, {"parada": "ZUR", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "16:35"}, {"parada": "G. Vía", "hora": "16:52"}, {"parada": "ZUR", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:24"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:40", "hasta": "17:55", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:55", "inicio": true}, {"parada": "G. Vía", "hora": "18:09"}, {"parada": "ZUR", "hora": "18:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:55"}, {"parada": "ZUR", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:55"}, {"parada": "ZUR", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:55"}, {"parada": "ZUR", "hora": "21:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:55"}, {"parada": "ZUR", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "CAP"}
              ],
              "servicios": {
                "manana": "SC47",
                "tarde": "SC48"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "09:55"}, {"parada": "ZUR", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "10:55"}, {"parada": "ZUR", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "11:55"}, {"parada": "ZUR", "hora": "12:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "12:55"}, {"parada": "ZUR", "hora": "13:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "13:55"}, {"parada": "ZUR", "hora": "14:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "14:55"}, {"parada": "ZUR", "hora": "15:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "15:55"}, {"parada": "ZUR", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "17:00"}, {"parada": "G. Vía", "hora": "17:14"}, {"parada": "ZUR", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:44"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:00", "hasta": "18:15", "parada": "CAP"},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "18:15", "inicio": true}, {"parada": "G. Vía", "hora": "18:29"}, {"parada": "ZUR", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:59"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "19:15"}, {"parada": "ZUR", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "20:15"}, {"parada": "ZUR", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "21:15"}, {"parada": "ZUR", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "CAP", "hora": "22:15"}, {"parada": "ZUR", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC49",
                "tarde": "SC50"
              }
            }
          ]
        }
      ]
    }
  }
};
