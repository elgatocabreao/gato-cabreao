// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 3,
  "nombre": "Garrido - San José",
  "cabecera": "GAR",
  "paradas": {
    "GAR": {
      "codigo": "GAR",
      "nombre": "Garrido"
    },
    "S.J.": {
      "codigo": "S.J.",
      "nombre": "San José"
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
          "etiqueta": "6 autobuses",
          "autobuses": 6,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:15", "inicio": true}, {"parada": "S.J.", "hora": "07:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:15"}, {"parada": "S.J.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:15"}, {"parada": "G. Vía", "hora": "09:29"}, {"parada": "S.J.", "hora": "09:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:59"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:15", "hasta": "10:30", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:30", "inicio": true}, {"parada": "G. Vía", "hora": "10:44"}, {"parada": "S.J.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:17"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:35"}, {"parada": "S.J.", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:35"}, {"parada": "S.J.", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:35"}, {"parada": "S.J.", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:35"}, {"parada": "S.J.", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:35"}, {"parada": "S.J.", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:35"}, {"parada": "G. Vía", "hora": "16:50"}, {"parada": "S.J.", "hora": "17:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:20"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:35", "hasta": "17:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:50", "inicio": true}, {"parada": "G. Vía", "hora": "18:04"}, {"parada": "S.J.", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:55"}, {"parada": "S.J.", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:55"}, {"parada": "S.J.", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:55"}, {"parada": "S.J.", "hora": "21:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:55"}, {"parada": "S.J.", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC19",
                "tarde": "SC20"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:25", "inicio": true}, {"parada": "S.J.", "hora": "07:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:25"}, {"parada": "S.J.", "hora": "08:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:25"}, {"parada": "G. Vía", "hora": "09:39"}, {"parada": "S.J.", "hora": "09:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:11"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:27", "hasta": "10:42", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:42", "inicio": true}, {"parada": "G. Vía", "hora": "10:56"}, {"parada": "S.J.", "hora": "11:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:45"}, {"parada": "S.J.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:45"}, {"parada": "S.J.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:45"}, {"parada": "S.J.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:45"}, {"parada": "S.J.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:45"}, {"parada": "S.J.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:45"}, {"parada": "G. Vía", "hora": "16:59"}, {"parada": "S.J.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:29"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:45", "hasta": "18:00", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:00", "inicio": true}, {"parada": "G. Vía", "hora": "18:14"}, {"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:47"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:05"}, {"parada": "S.J.", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:05"}, {"parada": "S.J.", "hora": "20:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:05"}, {"parada": "S.J.", "hora": "21:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:05"}, {"parada": "S.J.", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC21",
                "tarde": "SC22"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:35"}, {"parada": "S.J.", "hora": "08:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:35"}, {"parada": "S.J.", "hora": "09:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:40"}, {"parada": "G. Vía", "hora": "09:54"}, {"parada": "S.J.", "hora": "10:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:24"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:40", "hasta": "10:55", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:55", "inicio": true}, {"parada": "G. Vía", "hora": "11:09"}, {"parada": "S.J.", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:55"}, {"parada": "S.J.", "hora": "12:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:55"}, {"parada": "S.J.", "hora": "13:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:55"}, {"parada": "S.J.", "hora": "14:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:55"}, {"parada": "S.J.", "hora": "15:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:55"}, {"parada": "S.J.", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:55"}, {"parada": "G. Vía", "hora": "17:09"}, {"parada": "S.J.", "hora": "17:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:39"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:10", "inicio": true}, {"parada": "G. Vía", "hora": "18:24"}, {"parada": "S.J.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:15"}, {"parada": "S.J.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:15"}, {"parada": "S.J.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:15"}, {"parada": "S.J.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:15"}, {"parada": "G. Vía", "hora": "22:30"}, {"parada": "S.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC23",
                "tarde": "SC24"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:45"}, {"parada": "S.J.", "hora": "08:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:45"}, {"parada": "G. Vía", "nota": "33 min"}, {"parada": "S.J.", "hora": "09:18"}]},
                {"tipo": "trayecto", "min": 36, "parada": "S.J."},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:54"}, {"parada": "G. Vía", "hora": "10:09"}, {"parada": "S.J.", "hora": "10:23"}]},
                {"tipo": "descanso", "n": 6, "desde": "10:53", "hasta": "11:08", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:08", "inicio": true}, {"parada": "S.J.", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:05"}, {"parada": "S.J.", "hora": "12:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:05"}, {"parada": "S.J.", "hora": "13:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:05"}, {"parada": "S.J.", "hora": "14:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:05"}, {"parada": "S.J.", "hora": "15:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:05"}, {"parada": "S.J.", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:05"}, {"parada": "G. Vía", "hora": "17:19"}, {"parada": "S.J.", "hora": "17:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:52"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:10", "hasta": "18:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:25", "inicio": true}, {"parada": "G. Vía", "hora": "18:39"}, {"parada": "S.J.", "hora": "18:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:25"}, {"parada": "S.J.", "hora": "19:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:25"}, {"parada": "S.J.", "hora": "20:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:25"}, {"parada": "S.J.", "hora": "21:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:25"}, {"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC25",
                "tarde": "SC26"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "07:55"}, {"parada": "S.J.", "hora": "08:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:55"}, {"parada": "G. Vía", "hora": "09:09"}, {"parada": "S.J.", "hora": "09:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:39"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:55", "hasta": "10:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:10", "inicio": true}, {"parada": "G. Vía", "hora": "10:24"}, {"parada": "S.J.", "hora": "10:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:17"}, {"parada": "S.J.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:15"}, {"parada": "S.J.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:15"}, {"parada": "S.J.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:15"}, {"parada": "S.J.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:15"}, {"parada": "S.J.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:15"}, {"parada": "S.J.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:20"}, {"parada": "G. Vía", "hora": "17:34"}, {"parada": "S.J.", "hora": "17:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:04"}]},
                {"tipo": "descanso", "n": 5, "desde": "18:20", "hasta": "18:35", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:35", "inicio": true}, {"parada": "G. Vía", "hora": "18:49"}, {"parada": "S.J.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:19"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:35"}, {"parada": "S.J.", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:35"}, {"parada": "S.J.", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:35"}, {"parada": "S.J.", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC27",
                "tarde": "SC28"
              }
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "07:20", "inicio": true}, {"parada": "S.J.", "hora": "07:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:05"}, {"parada": "S.J.", "hora": "08:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:05"}, {"parada": "G. Vía", "hora": "09:19"}, {"parada": "S.J.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:49"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:05", "hasta": "10:20", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:20", "inicio": true}, {"parada": "G. Vía", "hora": "10:34"}, {"parada": "S.J.", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:25"}, {"parada": "S.J.", "hora": "11:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:25"}, {"parada": "S.J.", "hora": "12:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:25"}, {"parada": "S.J.", "hora": "13:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:25"}, {"parada": "S.J.", "hora": "14:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:25"}, {"parada": "S.J.", "hora": "15:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:25"}, {"parada": "S.J.", "hora": "16:58"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:35"}, {"parada": "G. Vía", "hora": "17:49"}, {"parada": "S.J.", "hora": "18:03"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:33", "hasta": "18:48", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:48", "inicio": true}, {"parada": "S.J.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:45"}, {"parada": "S.J.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:45"}, {"parada": "S.J.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:45"}, {"parada": "S.J.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC29",
                "tarde": "SC30"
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
          "etiqueta": "6 autobuses",
          "autobuses": 6,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:15", "inicio": true}, {"parada": "S.J.", "hora": "08:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:15"}, {"parada": "G. Vía", "hora": "09:29"}, {"parada": "S.J.", "hora": "09:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:59"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:15", "hasta": "10:30", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:30", "inicio": true}, {"parada": "G. Vía", "hora": "10:44"}, {"parada": "S.J.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:17"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:35"}, {"parada": "S.J.", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:35"}, {"parada": "S.J.", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:35"}, {"parada": "S.J.", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:35"}, {"parada": "S.J.", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:35"}, {"parada": "S.J.", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:35"}, {"parada": "G. Vía", "hora": "16:50"}, {"parada": "S.J.", "hora": "17:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:20"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:35", "hasta": "17:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:50", "inicio": true}, {"parada": "G. Vía", "hora": "18:04"}, {"parada": "S.J.", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:55"}, {"parada": "S.J.", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:55"}, {"parada": "S.J.", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:55"}, {"parada": "S.J.", "hora": "21:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:55"}, {"parada": "S.J.", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC17",
                "tarde": "SC18"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:25", "inicio": true}, {"parada": "S.J.", "hora": "08:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:25"}, {"parada": "G. Vía", "hora": "09:39"}, {"parada": "S.J.", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:09"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:25", "hasta": "10:40", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:40", "inicio": true}, {"parada": "G. Vía", "hora": "10:54"}, {"parada": "S.J.", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:27"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:45"}, {"parada": "S.J.", "hora": "12:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:45"}, {"parada": "S.J.", "hora": "13:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:45"}, {"parada": "S.J.", "hora": "14:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:45"}, {"parada": "S.J.", "hora": "15:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:45"}, {"parada": "S.J.", "hora": "16:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:45"}, {"parada": "G. Vía", "hora": "16:59"}, {"parada": "S.J.", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:29"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:45", "hasta": "18:00", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:00", "inicio": true}, {"parada": "G. Vía", "hora": "18:14"}, {"parada": "S.J.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:47"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:05"}, {"parada": "S.J.", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:05"}, {"parada": "S.J.", "hora": "20:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:05"}, {"parada": "S.J.", "hora": "21:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:05"}, {"parada": "S.J.", "hora": "22:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC19",
                "tarde": "SC20"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:35"}, {"parada": "S.J.", "hora": "09:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:40"}, {"parada": "G. Vía", "hora": "09:54"}, {"parada": "S.J.", "hora": "10:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:24"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:40", "hasta": "10:55", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:55", "inicio": true}, {"parada": "G. Vía", "hora": "11:09"}, {"parada": "S.J.", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:55"}, {"parada": "S.J.", "hora": "12:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:55"}, {"parada": "S.J.", "hora": "13:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:55"}, {"parada": "S.J.", "hora": "14:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:55"}, {"parada": "S.J.", "hora": "15:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:55"}, {"parada": "S.J.", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:55"}, {"parada": "G. Vía", "hora": "17:09"}, {"parada": "S.J.", "hora": "17:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:39"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:55", "hasta": "18:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:10", "inicio": true}, {"parada": "G. Vía", "hora": "18:24"}, {"parada": "S.J.", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:15"}, {"parada": "S.J.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:15"}, {"parada": "S.J.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:15"}, {"parada": "S.J.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:15"}, {"parada": "G. Vía", "hora": "22:30"}, {"parada": "S.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC21",
                "tarde": "SC22"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "08:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:45"}, {"parada": "G. Vía", "nota": "33 min"}, {"parada": "S.J.", "hora": "09:18"}]},
                {"tipo": "trayecto", "min": 37, "parada": "S.J."},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:55"}, {"parada": "G. Vía", "hora": "10:09"}, {"parada": "S.J.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:39"}]},
                {"tipo": "descanso", "n": 6, "desde": "10:55", "hasta": "11:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:10", "inicio": true}, {"parada": "G. Vía", "hora": "11:22"}, {"parada": "S.J.", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:49"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:05"}, {"parada": "S.J.", "hora": "12:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:05"}, {"parada": "S.J.", "hora": "13:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:05"}, {"parada": "S.J.", "hora": "14:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:05"}, {"parada": "S.J.", "hora": "15:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:05"}, {"parada": "S.J.", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:05"}, {"parada": "G. Vía", "hora": "17:19"}, {"parada": "S.J.", "hora": "17:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:52"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:10", "hasta": "18:25", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:25", "inicio": true}, {"parada": "G. Vía", "hora": "18:39"}, {"parada": "S.J.", "hora": "18:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:09"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:25"}, {"parada": "S.J.", "hora": "19:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:25"}, {"parada": "S.J.", "hora": "20:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:25"}, {"parada": "S.J.", "hora": "21:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:25"}, {"parada": "G. Vía", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC23",
                "tarde": "SC24"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "08:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "08:55"}, {"parada": "G. Vía", "hora": "09:09"}, {"parada": "S.J.", "hora": "09:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:39"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:55", "hasta": "10:10", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:10", "inicio": true}, {"parada": "G. Vía", "hora": "10:24"}, {"parada": "S.J.", "hora": "10:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "10:57"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:15"}, {"parada": "S.J.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:15"}, {"parada": "S.J.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:15"}, {"parada": "S.J.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:15"}, {"parada": "S.J.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:15"}, {"parada": "S.J.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:15"}, {"parada": "S.J.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:20"}, {"parada": "G. Vía", "hora": "17:34"}, {"parada": "S.J.", "hora": "17:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:04"}]},
                {"tipo": "descanso", "n": 5, "desde": "18:20", "hasta": "18:35", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:35", "inicio": true}, {"parada": "G. Vía", "hora": "18:49"}, {"parada": "S.J.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:19"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:35"}, {"parada": "S.J.", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:35"}, {"parada": "S.J.", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:35"}, {"parada": "S.J.", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC25",
                "tarde": "SC26"
              }
            },
            {
              "numero": 6,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "08:20", "inicio": true}, {"parada": "S.J.", "hora": "08:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:05"}, {"parada": "G. Vía", "hora": "09:19"}, {"parada": "S.J.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:49"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:05", "hasta": "10:20", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:20", "inicio": true}, {"parada": "G. Vía", "hora": "10:34"}, {"parada": "S.J.", "hora": "10:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "11:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:25"}, {"parada": "S.J.", "hora": "11:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:25"}, {"parada": "S.J.", "hora": "12:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:25"}, {"parada": "S.J.", "hora": "13:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:25"}, {"parada": "S.J.", "hora": "14:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:25"}, {"parada": "S.J.", "hora": "15:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:25"}, {"parada": "S.J.", "hora": "16:58"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:35"}, {"parada": "G. Vía", "hora": "17:49"}, {"parada": "S.J.", "hora": "18:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:19"}]},
                {"tipo": "descanso", "n": 6, "desde": "18:35", "hasta": "18:50", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:50", "inicio": true}, {"parada": "G. Vía", "hora": "19:02"}, {"parada": "S.J.", "hora": "19:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "19:29"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:45"}, {"parada": "S.J.", "hora": "20:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:45"}, {"parada": "S.J.", "hora": "21:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:45"}, {"parada": "S.J.", "hora": "22:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC27",
                "tarde": "SC28"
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
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "09:55"}, {"parada": "S.J.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:55"}, {"parada": "S.J.", "hora": "11:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:55"}, {"parada": "S.J.", "hora": "12:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:55"}, {"parada": "S.J.", "hora": "13:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:55"}, {"parada": "S.J.", "hora": "14:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:55"}, {"parada": "S.J.", "hora": "15:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:55"}, {"parada": "S.J.", "hora": "16:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:42"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:00"}, {"parada": "G. Vía", "hora": "17:14"}, {"parada": "S.J.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:44"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:00", "hasta": "18:15", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:15", "inicio": true}, {"parada": "G. Vía", "hora": "18:29"}, {"parada": "S.J.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:59"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:15"}, {"parada": "S.J.", "hora": "19:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:15"}, {"parada": "S.J.", "hora": "20:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:15"}, {"parada": "S.J.", "hora": "21:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:15"}, {"parada": "S.J.", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "G. Vía"}
              ],
              "servicios": {
                "manana": "SC11",
                "tarde": "SC12"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.J.", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:15"}, {"parada": "S.J.", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:15"}, {"parada": "S.J.", "hora": "11:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:15"}, {"parada": "S.J.", "hora": "12:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:15"}, {"parada": "S.J.", "hora": "13:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:15"}, {"parada": "S.J.", "hora": "14:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:15"}, {"parada": "S.J.", "hora": "15:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:15"}, {"parada": "S.J.", "hora": "16:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "16:59"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:15", "hasta": "17:30", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:30", "inicio": true}, {"parada": "G. Vía", "hora": "17:44"}, {"parada": "S.J.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:17"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:35"}, {"parada": "S.J.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:35"}, {"parada": "S.J.", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:35"}, {"parada": "S.J.", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:35"}, {"parada": "S.J.", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "22:35"}, {"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.J."}
              ],
              "servicios": {
                "manana": "SC13",
                "tarde": "SC14"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "09:50", "inicio": true}, {"parada": "S.J.", "hora": "10:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "10:35"}, {"parada": "S.J.", "hora": "11:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "11:35"}, {"parada": "S.J.", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "12:35"}, {"parada": "S.J.", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "13:35"}, {"parada": "S.J.", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "14:35"}, {"parada": "S.J.", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "15:35"}, {"parada": "S.J.", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "16:35"}, {"parada": "G. Vía", "hora": "16:52"}, {"parada": "S.J.", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "17:24"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:40", "hasta": "17:55", "parada": "GAR"},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "17:55", "inicio": true}, {"parada": "G. Vía", "hora": "18:09"}, {"parada": "S.J.", "hora": "18:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "18:39"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "18:55"}, {"parada": "S.J.", "hora": "19:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "19:55"}, {"parada": "S.J.", "hora": "20:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "20:55"}, {"parada": "S.J.", "hora": "21:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GAR", "hora": "21:55"}, {"parada": "S.J.", "hora": "22:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "G. Vía", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "GAR"}
              ],
              "servicios": {
                "manana": "SC15",
                "tarde": "SC16"
              }
            }
          ]
        }
      ]
    }
  }
};
