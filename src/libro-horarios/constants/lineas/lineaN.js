// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.
export default {
  "id": "N",
  "nombre": "Búhos (líneas 91 y 92)",
  "cabecera": "GRAN VÍA",
  "paradas": {
    "GRAN VÍA": {
      "codigo": "GRAN VÍA",
      "nombre": "Gran Vía"
    }
  },
  "dias": {
    "Dom, Fest, Lun, Mar, Mié": {
      "diaTexto": "Dom, Fest, Lun, Mar, Mié",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "2 autobuses",
          "autobuses": 2,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "23:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "00:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "01:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "02:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "03:00"}]},
                {"tipo": "marca", "marca": "C", "parada": "GRAN VÍA"}
              ],
              "etiqueta": "Búho 1 (Norte) · Línea 91",
              "servicios": {
                "manana": "SC73",
                "tarde": null
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "23:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "00:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "01:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "02:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "03:00"}]},
                {"tipo": "marca", "marca": "C", "parada": "GRAN VÍA"}
              ],
              "etiqueta": "Búho 2 (Sur) · Línea 92",
              "servicios": {
                "manana": "SC74",
                "tarde": null
              }
            }
          ]
        }
      ],
      "semana": [0, 1, 2, 3],
      "festivo": true
    },
    "Jue, Vie, Sáb, Víspera de fest.": {
      "diaTexto": "Jue, Vie, Sáb, Víspera de fest.",
      "variantes": [
        {
          "id": "base",
          "etiqueta": "2 autobuses",
          "autobuses": 2,
          "ordenes": [
            {
              "numero": 1,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "23:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "00:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "01:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "02:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "03:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "04:00"}]},
                {"tipo": "marca", "marca": "C", "parada": "GRAN VÍA"}
              ],
              "etiqueta": "Búho 1 (Norte) · Línea 91",
              "servicios": {
                "manana": "SC73",
                "tarde": null
              }
            },
            {
              "numero": 2,
              "bloques": [
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "23:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "00:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "01:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "02:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "03:00"}]},
                {"tipo": "viaje", "pasos": [{"parada": "GRAN VÍA", "hora": "04:00"}]},
                {"tipo": "marca", "marca": "C", "parada": "GRAN VÍA"}
              ],
              "etiqueta": "Búho 2 (Sur) · Línea 92",
              "servicios": {
                "manana": "SC74",
                "tarde": null
              }
            }
          ]
        }
      ],
      "semana": [4, 5, 6],
      "festivo": false
    }
  }
};
