// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": 11,
  "nombre": "Cipreses - Buenos Aires (por Hospitales)",
  "cabecera": "Cip",
  "paradas": {
    "Cip": {
      "codigo": "Cip",
      "nombre": "Cipreses"
    },
    "B.A.": {
      "codigo": "B.A.",
      "nombre": "Buenos Aires"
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
          "etiqueta": "5 autobuses",
          "autobuses": 5,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:15", "inicio": true}, {"parada": "B.A.", "hora": "07:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:30"}, {"parada": "B.A.", "hora": "09:05"}]},
                {"tipo": "descanso", "n": 1, "desde": "09:40", "hasta": "09:55", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:55", "inicio": true}, {"parada": "B.A.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:15"}, {"parada": "B.A.", "hora": "11:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:30"}, {"parada": "B.A.", "hora": "13:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:45"}, {"parada": "B.A.", "hora": "14:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:00"}, {"parada": "B.A.", "hora": "15:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:15"}, {"parada": "B.A.", "hora": "16:52"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:30", "hasta": "17:45", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:45", "inicio": true}, {"parada": "B.A.", "hora": "18:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:00"}, {"parada": "B.A.", "hora": "19:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:15"}, {"parada": "B.A.", "hora": "20:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:30"}, {"parada": "B.A.", "hora": "22:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC93",
                "tarde": "SC94"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:15", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:30"}, {"parada": "B.A.", "hora": "08:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:45"}, {"parada": "B.A.", "hora": "09:22"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:00", "hasta": "10:15", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:15", "inicio": true}, {"parada": "B.A.", "hora": "10:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:30"}, {"parada": "B.A.", "hora": "12:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:45"}, {"parada": "B.A.", "hora": "13:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:00"}, {"parada": "B.A.", "hora": "14:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:15"}, {"parada": "Hosp", "hora": "15:35"}, {"parada": "B.A.", "hora": "15:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:35"}, {"parada": "B.A.", "hora": "17:10"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:45", "hasta": "18:00", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:00", "inicio": true}, {"parada": "B.A.", "hora": "18:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:15"}, {"parada": "B.A.", "hora": "19:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:30"}, {"parada": "B.A.", "hora": "21:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:45"}, {"parada": "B.A.", "hora": "22:22"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cip"}
              ],
              "servicios": {
                "manana": "SC95",
                "tarde": "SC96"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:45"}, {"parada": "B.A.", "hora": "08:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:00"}, {"parada": "B.A.", "hora": "09:37"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:15", "hasta": "10:30", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:30", "inicio": true}, {"parada": "B.A.", "hora": "11:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:45"}, {"parada": "B.A.", "hora": "12:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:00"}, {"parada": "B.A.", "hora": "13:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:15"}, {"parada": "B.A.", "hora": "14:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:30"}, {"parada": "B.A.", "hora": "16:05"}]},
                {"tipo": "descanso", "n": 1, "desde": "16:40", "hasta": "16:55", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:55", "inicio": true}, {"parada": "B.A.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:15"}, {"parada": "B.A.", "hora": "18:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:30"}, {"parada": "B.A.", "hora": "20:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:45"}, {"parada": "B.A.", "hora": "21:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:00"}, {"parada": "B.A.", "hora": "22:37"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC97",
                "tarde": "SC98"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "07:22", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:00"}, {"parada": "B.A.", "hora": "08:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:15"}, {"parada": "B.A.", "hora": "09:52"}]},
                {"tipo": "descanso", "n": 4, "desde": "10:30", "hasta": "10:45", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:45", "inicio": true}, {"parada": "B.A.", "hora": "11:21"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:00"}, {"parada": "B.A.", "hora": "12:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:15"}, {"parada": "B.A.", "hora": "13:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:30"}, {"parada": "B.A.", "hora": "15:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:45"}, {"parada": "B.A.", "hora": "16:21"}]},
                {"tipo": "descanso", "n": 4, "desde": "17:00", "hasta": "17:15", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:15", "inicio": true}, {"parada": "B.A.", "hora": "17:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:30"}, {"parada": "B.A.", "hora": "19:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:45"}, {"parada": "B.A.", "hora": "20:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:00"}, {"parada": "B.A.", "hora": "21:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:15"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC99",
                "tarde": "SC100"
              }
            },
            {
              "numero": 5,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:20", "inicio": true}, {"parada": "B.A.", "hora": "07:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:15"}, {"parada": "Hosp", "hora": "08:35"}, {"parada": "B.A.", "hora": "08:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:12"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:35"}, {"parada": "B.A.", "hora": "10:10"}]},
                {"tipo": "descanso", "n": 5, "desde": "10:45", "hasta": "11:00", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:00", "inicio": true}, {"parada": "B.A.", "hora": "11:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:15"}, {"parada": "B.A.", "hora": "12:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:30"}, {"parada": "B.A.", "hora": "14:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:45"}, {"parada": "B.A.", "hora": "15:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:00"}, {"parada": "B.A.", "hora": "16:37"}]},
                {"tipo": "descanso", "n": 5, "desde": "17:15", "hasta": "17:30", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:30", "inicio": true}, {"parada": "B.A.", "hora": "18:07"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:45"}, {"parada": "B.A.", "hora": "19:22"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:00"}, {"parada": "B.A.", "hora": "20:37"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:15"}, {"parada": "B.A.", "hora": "21:52"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC101",
                "tarde": "SC102"
              }
            }
          ]
        },
        {
          "id": "4bus",
          "etiqueta": "4 autobuses",
          "autobuses": 4,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:20", "inicio": true}, {"parada": "B.A.", "hora": "07:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:20"}, {"parada": "B.A.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:20"}, {"parada": "Hosp", "hora": "09:35"}, {"parada": "B.A.", "hora": "09:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:03"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:20", "hasta": "10:35", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:35", "inicio": true}, {"parada": "Hosp", "hora": "10:50"}, {"parada": "B.A.", "hora": "11:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:18"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:35"}, {"parada": "B.A.", "hora": "12:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:35"}, {"parada": "B.A.", "hora": "13:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:35"}, {"parada": "B.A.", "hora": "14:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:35"}, {"parada": "B.A.", "hora": "15:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:35"}, {"parada": "B.A.", "hora": "16:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:35"}, {"parada": "B.A.", "hora": "17:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:40"}, {"parada": "Hosp", "hora": "17:55"}, {"parada": "B.A.", "hora": "18:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:23"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:40", "hasta": "18:55", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:55", "inicio": true}, {"parada": "Hosp", "hora": "19:07"}, {"parada": "B.A.", "hora": "19:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:50"}, {"parada": "B.A.", "hora": "20:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:50"}, {"parada": "B.A.", "hora": "21:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:50"}, {"parada": "B.A.", "hora": "22:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cip"}
              ],
              "servicios": {
                "manana": "SC93",
                "tarde": "SC94"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:35"}, {"parada": "B.A.", "hora": "08:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:35"}, {"parada": "B.A.", "hora": "09:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:35"}, {"parada": "Hosp", "hora": "09:52"}, {"parada": "B.A.", "hora": "10:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:23"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:40", "hasta": "10:55", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:55", "inicio": true}, {"parada": "Hosp", "hora": "11:07"}, {"parada": "B.A.", "hora": "11:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:33"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:50"}, {"parada": "B.A.", "hora": "12:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:50"}, {"parada": "B.A.", "hora": "13:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:52"}, {"parada": "Hosp", "hora": "14:08"}, {"parada": "B.A.", "hora": "14:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:50"}, {"parada": "B.A.", "hora": "15:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:50"}, {"parada": "B.A.", "hora": "16:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:50"}, {"parada": "B.A.", "hora": "17:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:55"}, {"parada": "Hosp", "hora": "18:10"}, {"parada": "B.A.", "hora": "18:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:38"}]},
                {"tipo": "descanso", "n": 4, "desde": "18:55", "hasta": "19:10", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:10", "inicio": true}, {"parada": "Hosp", "hora": "19:22"}, {"parada": "B.A.", "hora": "19:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:05"}, {"parada": "B.A.", "hora": "20:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:05"}, {"parada": "B.A.", "hora": "21:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:05"}, {"parada": "Hosp", "hora": "22:20"}, {"parada": "B.A.", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC95",
                "tarde": "SC96"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "07:20", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "07:50"}, {"parada": "B.A.", "hora": "08:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:50"}, {"parada": "B.A.", "hora": "09:20"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:55"}, {"parada": "Hosp", "hora": "10:10"}, {"parada": "B.A.", "hora": "10:25"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:38"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:55", "hasta": "11:10", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:10", "inicio": true}, {"parada": "Hosp", "hora": "11:22"}, {"parada": "B.A.", "hora": "11:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:48"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:05"}, {"parada": "B.A.", "hora": "12:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:05"}, {"parada": "B.A.", "hora": "13:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:05"}, {"parada": "B.A.", "hora": "14:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:05"}, {"parada": "B.A.", "hora": "15:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:05"}, {"parada": "B.A.", "hora": "16:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:05"}, {"parada": "Hosp", "hora": "17:17"}, {"parada": "B.A.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:43"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:00", "hasta": "18:15", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:15", "inicio": true}, {"parada": "Hosp", "hora": "18:30"}, {"parada": "B.A.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:20"}, {"parada": "B.A.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:20"}, {"parada": "B.A.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:20"}, {"parada": "B.A.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:20"}, {"parada": "Hosp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC97",
                "tarde": "SC98"
              }
            },
            {
              "numero": 4,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "07:20", "inicio": true}, {"parada": "B.A.", "hora": "07:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:05"}, {"parada": "B.A.", "hora": "08:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:05"}, {"parada": "B.A.", "hora": "09:35"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:10"}, {"parada": "B.A.", "hora": "10:40"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:53"}]},
                {"tipo": "descanso", "n": 4, "desde": "11:10", "hasta": "11:25", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:25", "inicio": true}, {"parada": "B.A.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:20"}, {"parada": "B.A.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:20"}, {"parada": "B.A.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:20"}, {"parada": "B.A.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:20"}, {"parada": "B.A.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:20"}, {"parada": "B.A.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:20"}, {"parada": "Hosp", "hora": "17:35"}, {"parada": "B.A.", "hora": "17:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:03"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:20", "hasta": "18:35", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:35", "inicio": true}, {"parada": "Hosp", "hora": "18:50"}, {"parada": "B.A.", "hora": "19:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:18"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:35"}, {"parada": "B.A.", "hora": "20:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:35"}, {"parada": "B.A.", "hora": "21:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:35"}, {"parada": "B.A.", "hora": "22:05"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:18"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC99",
                "tarde": "SC100"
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
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:20", "inicio": true}, {"parada": "B.A.", "hora": "08:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:20"}, {"parada": "B.A.", "hora": "09:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:08"}]},
                {"tipo": "descanso", "n": 2, "desde": "10:25", "hasta": "10:40", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:40", "inicio": true}, {"parada": "Hosp", "hora": "10:55"}, {"parada": "B.A.", "hora": "11:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:40"}, {"parada": "B.A.", "hora": "12:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:40"}, {"parada": "B.A.", "hora": "13:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:40"}, {"parada": "B.A.", "hora": "14:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:40"}, {"parada": "B.A.", "hora": "15:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:40"}, {"parada": "B.A.", "hora": "16:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:40"}, {"parada": "B.A.", "hora": "17:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:45"}, {"parada": "B.A.", "hora": "18:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:28"}]},
                {"tipo": "descanso", "n": 3, "desde": "18:45", "hasta": "19:00", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:00", "inicio": true}, {"parada": "Hosp", "hora": "19:15"}, {"parada": "B.A.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:00"}, {"parada": "B.A.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:00"}, {"parada": "B.A.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:00"}, {"parada": "Hosp", "hora": "22:15"}, {"parada": "B.A.", "hora": "22:30"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC89",
                "tarde": "SC90"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "08:25", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "08:40"}, {"parada": "B.A.", "hora": "09:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:45"}, {"parada": "B.A.", "hora": "10:15"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:28"}]},
                {"tipo": "descanso", "n": 3, "desde": "10:45", "hasta": "11:00", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:00", "inicio": true}, {"parada": "Hosp", "hora": "11:15"}, {"parada": "B.A.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:00"}, {"parada": "B.A.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:00"}, {"parada": "B.A.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:00"}, {"parada": "B.A.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:00"}, {"parada": "B.A.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:00"}, {"parada": "B.A.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:00"}, {"parada": "B.A.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:43"}]},
                {"tipo": "descanso", "n": 1, "desde": "18:00", "hasta": "18:15", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:15", "inicio": true}, {"parada": "Hosp", "hora": "18:30"}, {"parada": "B.A.", "hora": "18:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:20"}, {"parada": "B.A.", "hora": "19:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:20"}, {"parada": "B.A.", "hora": "20:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:20"}, {"parada": "B.A.", "hora": "21:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:20"}, {"parada": "Hosp", "hora": "22:35"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC91",
                "tarde": "SC92"
              }
            },
            {
              "numero": 3,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "B.A.", "hora": "08:30", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "09:00"}, {"parada": "B.A.", "hora": "09:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:43"}]},
                {"tipo": "descanso", "n": 1, "desde": "10:00", "hasta": "10:15", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:15", "inicio": true}, {"parada": "Hosp", "hora": "10:30"}, {"parada": "B.A.", "hora": "10:45"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:20"}, {"parada": "B.A.", "hora": "11:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:20"}, {"parada": "B.A.", "hora": "12:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:20"}, {"parada": "B.A.", "hora": "13:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:20"}, {"parada": "B.A.", "hora": "14:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:20"}, {"parada": "B.A.", "hora": "15:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:20"}, {"parada": "B.A.", "hora": "16:50"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:20"}, {"parada": "B.A.", "hora": "17:55"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:08"}]},
                {"tipo": "descanso", "n": 2, "desde": "18:25", "hasta": "18:40", "parada": "Cip"},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:40", "inicio": true}, {"parada": "Hosp", "hora": "18:55"}, {"parada": "B.A.", "hora": "19:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:40"}, {"parada": "B.A.", "hora": "20:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:40"}, {"parada": "B.A.", "hora": "21:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:40"}, {"parada": "B.A.", "hora": "22:10"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:23"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:40"}]},
                {"tipo": "marca", "marca": "C", "parada": "Hosp"}
              ],
              "servicios": {
                "manana": "SC93",
                "tarde": "SC94"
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
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}, {"parada": "B.A.", "hora": "10:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:30"}, {"parada": "Hosp", "hora": "10:45"}, {"parada": "B.A.", "hora": "11:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:30"}, {"parada": "Hosp", "hora": "11:45"}, {"parada": "B.A.", "hora": "12:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:30"}, {"parada": "Hosp", "hora": "12:45"}, {"parada": "B.A.", "hora": "13:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:30"}, {"parada": "Hosp", "hora": "13:45"}, {"parada": "B.A.", "hora": "14:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:30"}, {"parada": "Hosp", "hora": "14:45"}, {"parada": "B.A.", "hora": "15:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:30"}, {"parada": "Hosp", "hora": "15:45"}, {"parada": "B.A.", "hora": "16:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:30"}, {"parada": "Hosp", "hora": "16:45"}, {"parada": "B.A.", "hora": "17:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:30"}, {"parada": "Hosp", "hora": "17:45"}, {"parada": "B.A.", "hora": "18:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:30"}, {"parada": "Hosp", "hora": "18:45"}, {"parada": "B.A.", "hora": "19:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:30"}, {"parada": "Hosp", "hora": "19:45"}, {"parada": "B.A.", "hora": "20:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:13"}]},
                {"tipo": "descanso", "n": 1, "desde": "20:20", "hasta": "20:35", "conRelevo": true, "detalle": "Descansa en Pº Estación, 6 Coge de nuevo su bus en Pza. España, 7"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:45"}, {"parada": "B.A.", "hora": "21:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "21:30"}, {"parada": "Hosp", "hora": "21:45"}, {"parada": "B.A.", "hora": "22:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:13"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:30"}, {"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "B.A."}
              ],
              "servicios": {
                "manana": "SC55",
                "tarde": "SC56"
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "09:45", "inicio": true}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "10:00"}, {"parada": "Hosp", "hora": "10:15"}, {"parada": "B.A.", "hora": "10:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "10:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "11:00"}, {"parada": "Hosp", "hora": "11:15"}, {"parada": "B.A.", "hora": "11:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "11:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "12:00"}, {"parada": "Hosp", "hora": "12:15"}, {"parada": "B.A.", "hora": "12:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "12:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "13:00"}, {"parada": "Hosp", "hora": "13:15"}, {"parada": "B.A.", "hora": "13:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "13:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "14:00"}, {"parada": "Hosp", "hora": "14:15"}, {"parada": "B.A.", "hora": "14:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "14:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "15:00"}, {"parada": "Hosp", "hora": "15:15"}, {"parada": "B.A.", "hora": "15:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "15:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "16:00"}, {"parada": "Hosp", "hora": "16:15"}, {"parada": "B.A.", "hora": "16:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "16:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "17:00"}, {"parada": "Hosp", "hora": "17:15"}, {"parada": "B.A.", "hora": "17:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "17:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "18:00"}, {"parada": "Hosp", "hora": "18:15"}, {"parada": "B.A.", "hora": "18:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "18:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "19:00"}, {"parada": "Hosp", "hora": "19:15"}, {"parada": "B.A.", "hora": "19:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "19:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "20:00"}, {"parada": "Hosp", "hora": "20:15"}, {"parada": "B.A.", "hora": "20:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "20:43"}]},
                {"tipo": "descanso", "n": 2, "desde": "20:50", "hasta": "21:05", "conRelevo": true, "detalle": "Descansa en Pº Estación, 6 Coge de nuevo su bus en Pza. España, 7"},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:15"}, {"parada": "B.A.", "hora": "21:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "21:43"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Cip", "hora": "22:00"}, {"parada": "Hosp", "hora": "22:15"}, {"parada": "B.A.", "hora": "22:30"}]},
                {"tipo": "viaje", "pasos": [{"parada": "Hosp", "hora": "22:45"}]},
                {"tipo": "marca", "marca": "C", "parada": "Cip"}
              ],
              "servicios": {
                "manana": "SC57",
                "tarde": "SC58"
              }
            }
          ]
        }
      ]
    }
  }
};
