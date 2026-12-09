// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 2,
  "nombre": "Pizarrales - Gran Vía",
  "cabecera": "Piz",
  "paradas": {
    "Piz": {
      "codigo": "Piz",
      "nombre": "Pizarrales"
    },
    "S.Jul": {
      "codigo": "S.Jul",
      "nombre": "San Julián"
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
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "07:20", "inicio": true}, {"parada": "S.Jul", "hora": "07:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:00"}, {"parada": "S.Jul", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:40"}, {"parada": "S.Jul", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:20"}, {"parada": "S.Jul", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:05"}, {"parada": "S.Jul", "hora": "10:25"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:00", "inicio": true}, {"parada": "S.Jul", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:40"}, {"parada": "S.Jul", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:20"}, {"parada": "S.Jul", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:00"}, {"parada": "S.Jul", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:40"}, {"parada": "S.Jul", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:20"}, {"parada": "S.Jul", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:00"}, {"parada": "S.Jul", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:40"}, {"parada": "S.Jul", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:20"}, {"parada": "S.Jul", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:05"}, {"parada": "S.Jul", "hora": "17:25"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:45", "hasta": "18:00", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:00", "inicio": true}, {"parada": "S.Jul", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:40"}, {"parada": "S.Jul", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:20"}, {"parada": "S.Jul", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:00"}, {"parada": "S.Jul", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:40"}, {"parada": "S.Jul", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:20"}, {"parada": "S.Jul", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:00"}, {"parada": "S.Jul", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.Jul"}
              ],
              "servicios": {
                "manana": "SC11",
                "tarde": "SC12"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "07:30", "inicio": true}, {"parada": "S.Jul", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:10"}, {"parada": "S.Jul", "hora": "08:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:50"}, {"parada": "S.Jul", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:30"}, {"parada": "S.Jul", "hora": "09:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:20"}, {"parada": "S.Jul", "hora": "10:40"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:55", "hasta": "11:10", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:10", "inicio": true}, {"parada": "S.Jul", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:50"}, {"parada": "S.Jul", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:30"}, {"parada": "S.Jul", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:10"}, {"parada": "S.Jul", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:50"}, {"parada": "S.Jul", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:30"}, {"parada": "S.Jul", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:10"}, {"parada": "S.Jul", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:50"}, {"parada": "S.Jul", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:30"}, {"parada": "S.Jul", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:20"}, {"parada": "S.Jul", "hora": "17:40"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:55", "hasta": "18:10", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:10", "inicio": true}, {"parada": "S.Jul", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:50"}, {"parada": "S.Jul", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:30"}, {"parada": "S.Jul", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:10"}, {"parada": "S.Jul", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:50"}, {"parada": "S.Jul", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:30"}, {"parada": "S.Jul", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:10"}, {"parada": "S.Jul", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.Jul"}
              ],
              "servicios": {
                "manana": "SC13",
                "tarde": "SC14"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.Jul", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "07:40"}, {"parada": "S.Jul", "hora": "08:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:20"}, {"parada": "S.Jul", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:00"}, {"parada": "S.Jul", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:40"}, {"parada": "S.Jul", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:35", "inicio": true}, {"parada": "S.Jul", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:20"}, {"parada": "S.Jul", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:00"}, {"parada": "S.Jul", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:40"}, {"parada": "S.Jul", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:20"}, {"parada": "S.Jul", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:00"}, {"parada": "S.Jul", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:40"}, {"parada": "S.Jul", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:20"}, {"parada": "S.Jul", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:00"}, {"parada": "S.Jul", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:40"}, {"parada": "S.Jul", "hora": "17:00"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:35", "inicio": true}, {"parada": "S.Jul", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:20"}, {"parada": "S.Jul", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:00"}, {"parada": "S.Jul", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:40"}, {"parada": "S.Jul", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:20"}, {"parada": "S.Jul", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:00"}, {"parada": "S.Jul", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:40"}, {"parada": "S.Jul", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:20"}, {"parada": "S.Jul", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Piz"}
              ],
              "servicios": {
                "manana": "SC15",
                "tarde": "SC16"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.Jul", "hora": "07:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "07:50"}, {"parada": "S.Jul", "hora": "08:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:30"}, {"parada": "S.Jul", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:10"}, {"parada": "S.Jul", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:55"}, {"parada": "S.Jul", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:50", "inicio": true}, {"parada": "S.Jul", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:30"}, {"parada": "S.Jul", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:10"}, {"parada": "S.Jul", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:50"}, {"parada": "S.Jul", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:30"}, {"parada": "S.Jul", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:10"}, {"parada": "S.Jul", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:50"}, {"parada": "S.Jul", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:30"}, {"parada": "S.Jul", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:10"}, {"parada": "S.Jul", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:55"}, {"parada": "S.Jul", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:50", "inicio": true}, {"parada": "S.Jul", "hora": "18:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:30"}, {"parada": "S.Jul", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:10"}, {"parada": "S.Jul", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:50"}, {"parada": "S.Jul", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:30"}, {"parada": "S.Jul", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:10"}, {"parada": "S.Jul", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:50"}, {"parada": "S.Jul", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:30"}, {"parada": "S.Jul", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Piz"}
              ],
              "servicios": {
                "manana": "SC17",
                "tarde": "SC18"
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
                {"tipo": "viaje", "pasos": [{"parada": "S.Jul", "hora": "08:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:40"}, {"parada": "S.Jul", "hora": "09:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:20"}, {"parada": "S.Jul", "hora": "09:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:05"}, {"parada": "S.Jul", "hora": "10:25"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:00", "inicio": true}, {"parada": "S.Jul", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:40"}, {"parada": "S.Jul", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:20"}, {"parada": "S.Jul", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:00"}, {"parada": "S.Jul", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:40"}, {"parada": "S.Jul", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:20"}, {"parada": "S.Jul", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:00"}, {"parada": "S.Jul", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:40"}, {"parada": "S.Jul", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:20"}, {"parada": "S.Jul", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:05"}, {"parada": "S.Jul", "hora": "17:25"}]},
                {"tipo": "descanso", "n": 3, "desde": "17:45", "hasta": "18:00", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:00", "inicio": true}, {"parada": "S.Jul", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:40"}, {"parada": "S.Jul", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:20"}, {"parada": "S.Jul", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:00"}, {"parada": "S.Jul", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:40"}, {"parada": "S.Jul", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:20"}, {"parada": "S.Jul", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:00"}, {"parada": "S.Jul", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.Jul"}
              ],
              "servicios": {
                "manana": "SC9",
                "tarde": "SC10"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.Jul", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:50"}, {"parada": "S.Jul", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:30"}, {"parada": "S.Jul", "hora": "09:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:20"}, {"parada": "S.Jul", "hora": "10:40"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:55", "hasta": "11:10", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:10", "inicio": true}, {"parada": "S.Jul", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:50"}, {"parada": "S.Jul", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:30"}, {"parada": "S.Jul", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:10"}, {"parada": "S.Jul", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:50"}, {"parada": "S.Jul", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:30"}, {"parada": "S.Jul", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:10"}, {"parada": "S.Jul", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:50"}, {"parada": "S.Jul", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:30"}, {"parada": "S.Jul", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:20"}, {"parada": "S.Jul", "hora": "17:40"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:55", "hasta": "18:10", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:10", "inicio": true}, {"parada": "S.Jul", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:50"}, {"parada": "S.Jul", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:30"}, {"parada": "S.Jul", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:10"}, {"parada": "S.Jul", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:50"}, {"parada": "S.Jul", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:30"}, {"parada": "S.Jul", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:10"}, {"parada": "S.Jul", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.Jul"}
              ],
              "servicios": {
                "manana": "SC11",
                "tarde": "SC12"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:20", "inicio": true}, {"parada": "S.Jul", "hora": "08:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:00"}, {"parada": "S.Jul", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:40"}, {"parada": "S.Jul", "hora": "10:00"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:35", "inicio": true}, {"parada": "S.Jul", "hora": "10:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:20"}, {"parada": "S.Jul", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:00"}, {"parada": "S.Jul", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:40"}, {"parada": "S.Jul", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:20"}, {"parada": "S.Jul", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:00"}, {"parada": "S.Jul", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:40"}, {"parada": "S.Jul", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:20"}, {"parada": "S.Jul", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:00"}, {"parada": "S.Jul", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:40"}, {"parada": "S.Jul", "hora": "17:05"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:20", "hasta": "17:35", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:35", "inicio": true}, {"parada": "S.Jul", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:20"}, {"parada": "S.Jul", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:00"}, {"parada": "S.Jul", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:40"}, {"parada": "S.Jul", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:20"}, {"parada": "S.Jul", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:00"}, {"parada": "S.Jul", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:40"}, {"parada": "S.Jul", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:20"}, {"parada": "S.Jul", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Piz"}
              ],
              "servicios": {
                "manana": "SC13",
                "tarde": "SC14"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "08:30", "inicio": true}, {"parada": "S.Jul", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:10"}, {"parada": "S.Jul", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:55"}, {"parada": "S.Jul", "hora": "10:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:35", "hasta": "10:50", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:50", "inicio": true}, {"parada": "S.Jul", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:30"}, {"parada": "S.Jul", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:10"}, {"parada": "S.Jul", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:50"}, {"parada": "S.Jul", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:30"}, {"parada": "S.Jul", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:10"}, {"parada": "S.Jul", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:50"}, {"parada": "S.Jul", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:30"}, {"parada": "S.Jul", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:10"}, {"parada": "S.Jul", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:55"}, {"parada": "S.Jul", "hora": "17:15"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:35", "hasta": "17:50", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:50", "inicio": true}, {"parada": "S.Jul", "hora": "18:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:30"}, {"parada": "S.Jul", "hora": "18:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:10"}, {"parada": "S.Jul", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:50"}, {"parada": "S.Jul", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:30"}, {"parada": "S.Jul", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:10"}, {"parada": "S.Jul", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:50"}, {"parada": "S.Jul", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:30"}, {"parada": "S.Jul", "hora": "22:50"}]},
                {"tipo": "marca", "marca": "C", "parada": "Piz"}
              ],
              "servicios": {
                "manana": "SC15",
                "tarde": "SC16"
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
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "09:40", "inicio": true}, {"parada": "S.Jul", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:20"}, {"parada": "S.Jul", "hora": "10:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:00"}, {"parada": "S.Jul", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:40"}, {"parada": "S.Jul", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:20"}, {"parada": "S.Jul", "hora": "12:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:00"}, {"parada": "S.Jul", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:40"}, {"parada": "S.Jul", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:20"}, {"parada": "S.Jul", "hora": "14:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:00"}, {"parada": "S.Jul", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:40"}, {"parada": "S.Jul", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:20"}, {"parada": "S.Jul", "hora": "16:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:55"}, {"parada": "S.Jul", "hora": "17:10"}]},
                {"tipo": "descanso", "n": 2, "desde": "17:25", "hasta": "17:40", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:40", "inicio": true}, {"parada": "S.Jul", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:20"}, {"parada": "S.Jul", "hora": "18:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:00"}, {"parada": "S.Jul", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:40"}, {"parada": "S.Jul", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:20"}, {"parada": "S.Jul", "hora": "20:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:00"}, {"parada": "S.Jul", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:40"}, {"parada": "S.Jul", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:20"}, {"parada": "S.Jul", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Piz"}
              ],
              "servicios": {
                "manana": "SC7",
                "tarde": "SC8"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "S.Jul", "hora": "09:40", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:00"}, {"parada": "S.Jul", "hora": "10:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "10:40"}, {"parada": "S.Jul", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "11:20"}, {"parada": "S.Jul", "hora": "11:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:00"}, {"parada": "S.Jul", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "12:40"}, {"parada": "S.Jul", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "13:20"}, {"parada": "S.Jul", "hora": "13:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:00"}, {"parada": "S.Jul", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "14:40"}, {"parada": "S.Jul", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "15:20"}, {"parada": "S.Jul", "hora": "15:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:00"}, {"parada": "S.Jul", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "16:35"}, {"parada": "S.Jul", "hora": "16:50"}]},
                {"tipo": "descanso", "n": 1, "desde": "17:05", "hasta": "17:20", "parada": "Piz"},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "17:20", "inicio": true}, {"parada": "S.Jul", "hora": "17:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:00"}, {"parada": "S.Jul", "hora": "18:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "18:40"}, {"parada": "S.Jul", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "19:20"}, {"parada": "S.Jul", "hora": "19:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:00"}, {"parada": "S.Jul", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "20:40"}, {"parada": "S.Jul", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "21:20"}, {"parada": "S.Jul", "hora": "21:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:00"}, {"parada": "S.Jul", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Piz", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "S.Jul"}
              ],
              "servicios": {
                "manana": "SC9",
                "tarde": "SC10"
              }
            }
          ]
        }
      ]
    }
  }
};
