// src/libro-horarios/constants/recorridos.js
//
// Recorridos, paradas, horario general y frecuencias de cada línea.
// Fuente: Plan Director del Transporte Público Colectivo de Salamanca 2022 (Ayuntamiento, Departamento de Movilidad),
// Anexo I, incluido en el Pliego de Prescripciones Técnicas 2023 (págs. 29-59 del PDF, que son imágenes).
// Transcrito por OCR y revisado a mano: ante cualquier duda manda el Plan Director original.
// Nombres de líneas y terminales: los de la app «Bus Urbano Salamanca» (cambiaron respecto al Plan Director).
// Paradas de Gran Vía: Gran Vía 38 (San Julián) y Gran Vía 72 (Concilio de Trento) se hacen durante todo el servicio
// (la antigua parada de Plaza del Mercado / Poeta Iglesias ya no existe).
//
// RECORRIDOS[linea]
//   sentidos[]  → { id: 'ida' | 'vuelta', paradas: [ 'texto' | { nombre, hasta?, desde?, demanda?, tramo? } ] }
//                 «ida» = columna izquierda del Plan Director, en el orden en que se recorre;
//                 «vuelta» = columna derecha, que el documento lista al revés (se muestra ya en orden de marcha).
//                 hasta/desde = parada que solo se hace antes / a partir de una hora (hoy ninguna lo usa); tramo = tramo opcional.
//   circuito[]  → solo búhos (91 y 92): recorrido único, circular.
//   horario     → { por, terminales: [{ terminal, laborables, sabados, festivos }], frecuencia: { laborables, sabados, festivos } }
//                 frecuencia: «15 min (20')» = intervalo normal (y entre paréntesis el de las horas valle, según el documento).
//   avisos[]    → notas del documento.
// SERVICIOS_ESPECIALES → servicios extraordinarios (Lunes de Aguas, rastros, ferias…). Los refuerzos de las líneas 10 y 13
//                        (números 28 y 26 en la app) están suprimidos y no se incluyen.
//                        Un servicio sin número de línea (p. ej. la Fiesta de Tejares) lleva `id: null` y una `clave` de texto.

/**
 * Calcula las fechas oficiales de la Feria Agropecuaria (Salamaq) para cualquier año:
 * Desde el primer jueves de septiembre hasta el lunes siguiente (ambos inclusive).
 */
export function getFechasFeriaSalamaq(anio = new Date().getFullYear()) {
  let d = new Date(anio, 8, 1);
  while (d.getDay() !== 4) {
    d.setDate(d.getDate() + 1);
  }
  const diaInicio = d.getDate();
  const dFin = new Date(d);
  dFin.setDate(dFin.getDate() + 4);
  const diaFin = dFin.getDate();
  return {
    inicio: diaInicio,
    fin: diaFin,
    anio,
    texto: `Del ${diaInicio} al ${diaFin} de septiembre (ambos inclusive)`
  };
}

export const RECORRIDOS = {
  1: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Paseo de los Olivos 2-10",
          "Calle Romero 2",
          "Avd. Vicente del Bosque 52",
          "Los Cipreses (frente Multiusos)",
          "Los Cipreses 84",
          "Los Cipreses 48",
          "Pº Estación 117 (Vialia)",
          "Pº Estación 85",
          "Pº Estación 61",
          "Pº Estación 29",
          "Pza. España 7",
          "Pza. Empresario",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Avd. Reyes de España 32",
          "Ctra. De la Fregeneda 8",
          "Avd. Lasalle 4",
          "Avd. Lasalle, frente 47",
          "Avd. Lasalle, frente 95",
          "Avd. Lasalle, frente 143",
          "Avd. Lasalle 152",
          "Avd. Juan Pablo II 12",
          "Avd. Juan Pablo II 46",
          "Avd. Juan Pablo II (frente piscinas Tejares)",
          "C/ Coria 7"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "C/ Coria 7",
          "Avd. Juan Pablo II (frente piscinas Tejares)",
          "Avd. Juan Pablo II 71",
          "Pza. Tejares 2",
          "Avd. Lasalle 179",
          "Avd. Lasalle 143",
          "Avd. Lasalle 95",
          "Avd. Lasalle 47",
          "Avd. Lasalle 1",
          "Ctra. De la Fregeneda 15",
          "Avd. Reyes de España 23",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "Pº Estación 6",
          "Pº Estación 76",
          "Pº Estación 106",
          "Pº Estación (Vialia)",
          "Los Cipreses 13",
          "Los Cipreses 63-67",
          "Los Cipreses (frente Multiusos)",
          "Avd. Vicente del Bosque (piscinas)",
          "Calle Romero 1 (Centro de Salud)",
          "Paseo de los Olivos 2-10"
        ]
      }
    ],
    "horario": {
      "por": "Gran Vía",
      "terminales": [
        {"terminal": "Chinchibarra", "laborables": "7:15–22:42", "sabados": "8:15–22:45", "festivos": "9:45–22:45"},
        {"terminal": "Buenos Aires", "laborables": "7:15–22:42", "sabados": "8:15–22:45", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "15 min (20')", "sabados": "20 min (30')", "festivos": "30 min"}
    },
    "avisos": ["Fiesta de Tejares: se pone un autobús más en las líneas 1 y 11 (sábado: tarde; domingo: mañana y tarde)."]
  },
  2: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Ctra. Ledesma 173",
          "Ctra. Ledesma 101",
          "Ctra. Ledesma 63",
          "Ctra. Ledesma, frente 52",
          "C/ Valverdón",
          "Avd. Villamayor 73",
          "Avd. Villamayor 31",
          "Avd. Villamayor 1",
          "Avd. Mirat 43",
          "Avd. Mirat 15",
          "Plaza del Empresario"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Plaza San Julián, 6",
          "Gran Vía 25 (Correos)",
          "Avd. Mirat 22",
          "Avd. Italia 4",
          "Avd. Italia 46",
          "Ctra. Ledesma 12",
          "Ctra. Ledesma, 52",
          "Ctra. Ledesma 84",
          "Ctra. Ledesma 140",
          "Ctra. Ledesma 172"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Pizarrales", "laborables": "7:20–22:50", "sabados": "8:20–22:50", "festivos": "9:40–22:40"},
        {"terminal": "San Julián", "laborables": "7:20–22:50", "sabados": "8:20–22:50", "festivos": "9:40–22:40"}
      ],
      "frecuencia": {"laborables": "10 min (15')", "sabados": "10 min (15')", "festivos": "20 min (30')"}
    }
  },
  3: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Los Cedros, frente 40",
          "Los Cedros 25",
          "Los Cedros, frente 6",
          "Federico Anaya 19",
          "María Auxiliadora 71",
          "María Auxiliadora 61",
          "María Auxiliadora 11",
          "Pza. Empresario",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Reyes de España 32",
          "Joaquín Rodrigo 38",
          "Joaquín Rodrigo (f. C. de Tiro)",
          "Maestro Serrano 14",
          "Hilario Goyenechea 29",
          "Juan de Austria, frente 112",
          "Juan de Austria 47",
          "Juan de Austria, frente 8"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Juan de Austria, frente 8",
          "Juan de Austria 50",
          "Juan de Austria, frente 108",
          "Hilario Goyenechea, frente 29",
          "Maestro Serrano 7",
          "Joaquín Rodrigo 49",
          "Joaquín Rodrigo, frente 36",
          "Vía Helmántica, junto pte. Enrique Estevan",
          "Reyes de España 23",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "María Auxiliadora 10",
          "María Auxiliadora 48",
          "María Auxiliadora 70",
          "Federico Anaya 24",
          "Los Cedros 6",
          "Los Cedros 18",
          "Los Cedros 40"
        ]
      }
    ],
    "horario": {
      "por": "Gran Vía",
      "terminales": [
        {"terminal": "Garrido", "laborables": "7:15–22:45", "sabados": "8:15–22:45", "festivos": "9:55–22:35"},
        {"terminal": "San José", "laborables": "7:15–22:45", "sabados": "8:15–22:45", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "10 min (15')", "sabados": "10 min (15')", "festivos": "20 min (30')"}
    }
  },
  4: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Luis Sala Balust 34",
          "Obispo S. de Castilla (Cementerio)",
          "Maristas (frente I.N.B. Fray Luis)",
          "Maristas, frente 48",
          "Maristas 1",
          "San Vicente 106",
          "San Gregorio",
          "Rector Esperabé 12",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "Canalejas 12",
          "San Antonio 40",
          "Rollo 4",
          "Rollo (Parque Picasso)",
          "Rollo 96",
          "Jesús Arambarri, frente 23",
          "Jesús Arambarri 64",
          "Fuenteguinaldo 2",
          "Fuenteguinaldo 28",
          "Juan Manso, frente 38",
          "Los Toreses 17"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Los Toreses 17",
          "Jesús Arambarri 109",
          "Jesús Arambarri 93",
          "Fuenteguinaldo 81",
          "Jesús Arambarri 45",
          "Jesús Arambarri 23",
          "Jesús Arambarri, frente 4",
          "Rollo 99",
          "Rollo (Parque Picasso)",
          "Rollo (Museo Comercio)",
          "San Antonio 21",
          "Canalejas 1",
          "Pza. Empresario",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Rector Esperabé 29",
          "Desengaño",
          "San Vicente 101",
          "Filiberto Villalobos 2",
          "Filiberto Villalobos 46",
          "Filiberto Villalobos 76 (Estación Bus)",
          "Filiberto Villalobos, frente 129",
          "Obispo S. Castilla (frente Cementerio)",
          "Luis Sala Balust 34"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Cementerio", "laborables": "7:15–22:45", "sabados": "8:15–22:39", "festivos": "9:55–22:30"},
        {"terminal": "Puente Ladrillo", "laborables": "7:15–22:45", "sabados": "8:15–22:45", "festivos": "9:50–22:30"}
      ],
      "frecuencia": {"laborables": "10 min (15')", "sabados": "12 min (15')", "festivos": "20 min (30')"}
    }
  },
  5: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Conde Orgaz 1",
          "Avd. Salamanca (Bomberos)",
          "Gta. Tratado de Tordesillas",
          "Avd. San Agustín 39",
          "Dr. Torres Villarroel 63",
          "Dr. Torres Villarroel 37",
          "Carmelitas 28",
          "Carmelitas 94",
          "San Vicente 106",
          "Pº de la Transición Española (hospital)",
          "Pº de la Transición E.",
          "Francisco Montejo 19",
          "Mariano de Ares y Sanz 5",
          "Mayor de Chamberí 46",
          "Mayor de Chamberí 70",
          "Mayor de Chamberí 106",
          "Sequeros",
          "Alcalde Cruz Hdez. (junto A. G. Ceballos)",
          "Alcalde Cruz Hdez. 1",
          "Alcalde Fdez. Trocóniz 26",
          "Alcalde Navarro González 85",
          "Alcalde Navarro González 5-7"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Alcalde Cruz Hdez. 1",
          "Alcalde Cruz Hdez. (junto A. G. Ceballos)",
          "Sequeros",
          "Mayor de Chamberí 109",
          "Mayor de Chamberí 67",
          "Mayor de Chamberí, frente 46",
          "Mariano de Ares y Sanz, frente 9",
          "Francisco Montejo 18",
          "Pº de la Transición E.",
          "Pº de la Transición Española (f. hospital)",
          "San Vicente 101",
          "Carmelitas 85",
          "Dr. Torres Villarroel, frente 1",
          "Dr. Torres Villarroel 42",
          "Dr. Torres Villarroel 72",
          "Avd. San Agustín 44",
          "Gta. Tratado de Tordesillas",
          "Avd. Salamanca (Bomberos)",
          "Conde Orgaz 1"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Ciudad Jardín", "laborables": "7:15–22:45", "sabados": "8:15–22:45", "festivos": "10:00–22:30"},
        {"terminal": "Los Alcaldes", "laborables": "7:15–22:45", "sabados": "8:15–22:45", "festivos": "10:00–22:30"}
      ],
      "frecuencia": {"laborables": "15 min (20')", "sabados": "15 min (20')", "festivos": "30 min"}
    }
  },
  6: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Los Cedros, frente 40",
          "Los Cedros 25",
          "Los Cedros, frente 6",
          "Federico Anaya 19",
          "María Auxiliadora 71",
          "María Auxiliadora 61",
          "María Auxiliadora 11",
          "Avd. Mirat 22",
          "Gabriel y Galán 14",
          "Carmelitas 94",
          "San Vicente 106",
          "San Vicente (junto Gta. Personal Sanitario)",
          "Paseo Desengaño",
          "Paseo Progreso (Arrabal)",
          "Saavedra y Fajardo 18",
          "Carlos I, frente 29",
          "Carlos I, frente 101 (INEM)",
          "Hilario Goyenechea, frente 29",
          "Maestro Serrano 7",
          "Joaquín Rodrigo 48"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Joaquín Rodrigo 48",
          "Joaquín Rodrigo S/N",
          "Maestro Serrano 14",
          "Hilario Goyenechea 29",
          "Carlos I 101 (INEM)",
          "Carlos I 29",
          "Saavedra y Fajardo 27",
          "Paseo Progreso (Pte. Romano)",
          "Paseo Desengaño",
          "San Vicente (junto G. Personal Sanitario)",
          "San Vicente 101",
          "Carmelitas 85",
          "Avd. Mirat 43",
          "Avd. Mirat 15",
          "María Auxiliadora 10",
          "María Auxiliadora 48",
          "María Auxiliadora 70",
          "Federico Anaya 24",
          "Los Cedros 6",
          "Los Cedros 18",
          "Los Cedros 40"
        ]
      }
    ],
    "horario": {
      "por": "Hospitales",
      "terminales": [
        {"terminal": "Garrido", "laborables": "7:20–22:50", "sabados": "8:30–22:50", "festivos": "10:00–22:30"},
        {"terminal": "San José", "laborables": "7:20–22:40", "sabados": "8:20–22:40", "festivos": "10:00–22:30"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  7: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Pº de la Transición Española (hospital)",
          "Pº de la Transición E.",
          "Tomás y Valiente (F. derecho)",
          "Filiberto Villalobos 76 (estación bus)",
          "Peña de Francia 1",
          "Avd. Portugal 187",
          "Avd. Portugal 151",
          "Dr. Torres Villarroel 42",
          "Dr. Torres Villarroel 72",
          "Pza. Madrid 5",
          "Alfonso IX de León 89",
          "Alfonso IX de León 39",
          "Pº Estación (Vialia)",
          "Jamaica",
          "Jesús Arambarri, frente 4",
          "Pº del Rollo 99",
          "Lugo (Inst. Municipales)",
          "Antonio Montesinos S/N",
          "Alonso del Castillo (frente 1)",
          "Alonso del Castillo (junto JCYL)"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Alonso del Castillo (junto JCYL)",
          "Arias Pinel 31",
          "Arias Pinel (frente 2)",
          "Luis de Góngora S/N",
          "Ponferrada (junto guardería)",
          "Pza. Alto del Rollo 7",
          "Jesús Arambarri 4",
          "Jamaica S/N",
          "Pº Estación 117 ( frente Vialia)",
          "Pº de los Madroños 9",
          "Alfonso IX de León, frente 34",
          "Alfonso IX de León, frente 89",
          "Pza. Madrid 10",
          "Dr. Torres Villarroel 63",
          "Dr. Torres Villarroel 37",
          "Avd. Portugal 152",
          "Avd. Portugal 182",
          "Peña de Francia (junto Villar y M.)",
          "Peña de Francia (Escuela Idiomas)",
          "Avd. Ramos del Manzano S/N",
          "Pº de la Transición E.",
          "Pº de la Transición Española (hospital)"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Hospital Universitario", "laborables": "7:30–22:30", "sabados": "8:30–22:30", "festivos": "10:00–22:30"},
        {"terminal": "Prosperidad", "laborables": "7:20–22:40", "sabados": "8:20–22:40", "festivos": "10:00–22:30"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  8: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Aldehuela de los Guzmanes (S/N)",
          "Abrahan Zacut (junto Policía Local)",
          "Arias Pinel 31",
          "Arias Pinel (frente 2)",
          "Camino de las Aguas 75",
          "Camino de las Aguas S/N (Bulevar)",
          "Camino de las Aguas (frente 12)",
          "Pº de San Antonio 21",
          "Pº de Canalejas 1",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Pº Rector Esperabé (junto San Pablo)",
          "Pº San Gregorio (Junto Vaguada)",
          "Padre Ignacio Ellacuría (frente 45)",
          "Fco. Maldonado 17",
          "C/ Mariano de Ares y Sanz 5",
          "Mayor de Chamberí 46",
          "Mayor de Chamberí 70",
          "Mayor de Chamberí 106",
          "Cordel de Merinas de Chamberí 181",
          "C/ La Beira 12",
          "C/ La Beira 50"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "C/ La Beira 50",
          "Mayor de Chamberí 109",
          "Mayor de Chamberí 67",
          "Mayor de Chamberí (parque)",
          "Mariano de Ares y Sanz (frente 9)",
          "Fco. Maldonado (frente 17)",
          "Padre Ignacio Ellacuría 45",
          "San Gregorio S/N",
          "Rector Esperabé 12",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "Canalejas 12",
          "San Antonio 40",
          "Camino de las Aguas 12",
          "Camino de las Aguas 44",
          "Alonso del Castillo (frente 1)",
          "Alonso del Castillo(junto JCYL)",
          "Abrahan Zacut (junto Policía Local)",
          "Aldehuela de los Guzmanes (S/N)"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Aldehuela", "laborables": "7:15–22:35", "sabados": "8:15–22:45", "festivos": "9:45–22:45"},
        {"terminal": "Vistahermosa", "laborables": "7:25–22:45", "sabados": "8:15–22:45", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  9: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Valles Mineros (Consultorio)",
          "Valles Mineros 45",
          "Valles Mineros 33",
          "Valles Mineros 15",
          "Emigdio de la Riva 29",
          "Emigdio de la Riva 3",
          "Avd. Portugal 151",
          "Avd. Portugal 115",
          "Avd. Mirat 43",
          "Avd. Mirat 15",
          "Pza. del Empresario",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Reyes de España 32",
          "Saavedra y Fajardo 18",
          "Castroverde 14",
          "Cuatro Calzadas 56",
          "Cuatro Calzadas, frente 27",
          "Comisión Europea S/N"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Comisión Europea S/N",
          "Cuatro Calzadas, frente 27",
          "Cuatro Calzadas 56",
          "Castroverde, frente 14",
          "Camino de Miranda 55",
          "Camino de Miranda 3",
          "Reyes de España 23",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "Avd. Mirat 22",
          "Dr. Torres Villarroel, frente 1",
          "Avd. Portugal 126",
          "Avd. Portugal 152",
          "Emigdio de la Riva 6",
          "Emigdio de la Riva, frente 29",
          "Valles Mineros S/N",
          "Valles Mineros, frente 33",
          "Valles Mineros 45",
          "Valles Mineros (Consultorio)"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Capuchinos", "laborables": "7:18–22:42", "sabados": "8:18–22:42", "festivos": "9:55–22:35"},
        {"terminal": "Zurguén", "laborables": "7:12–22:48", "sabados": "8:12–22:48", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "12 min (15')", "sabados": "12 min (15')", "festivos": "20 min (30')"}
    }
  },
  10: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Los Toreses 17",
          "Santiago Madrigal S/N (frente C.C)",
          "Santiago Madrigal S/N (Aescon)",
          "Ctra. Aldealengua 43",
          "Colombia S/N (frente instituto)",
          "Colombia 19",
          "Avd. Comuneros 127",
          "Avd. Comuneros (túnel Televisión)",
          "Pº Estación 29",
          "Pza. de España 7",
          "Avd. Mirat 22",
          "Avd. Mirat (Gabriel y Galán)",
          "Pº Carmelitas 94",
          "Pº San Vicente 106",
          "Pº San Vicente (glta. Personal Sanitario)",
          "Pº Desengaño S/N",
          "Pte Sánchez Fabrés (Residencia)",
          "Guarda, frente 42",
          "Río Mondego, Frente 61",
          "La Beira 12",
          "La Beira 50",
          "Ramón Mesonero Romanos 43",
          "Emilio Salcedo 3"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "C/ La Beira 12",
          "La Beira 50",
          "Ramón Mesonero Romanos 43",
          "Emilio Salcedo 3",
          "Almeida (frente 15)",
          "Guarda 42",
          "Pte Sánchez Fabrés (f. Residencia)",
          "Pº Desengaño S/N",
          "Pº San Vicente (glta. Personal Sanitario)",
          "Pº San Vicente 101",
          "Pº Carmelitas 85",
          "Avd. Mirat (frente Gabriel y Galán)",
          "Avd. Mirat 15",
          "Pza. de España (Alamedilla)",
          "Avd. Comuneros (frente Consultorio)",
          "Avd. Comuneros 20",
          "Avd. Comuneros 68",
          "Colombia 26",
          "Colombia S/N (instituto)",
          "Ricardo Pérez Fdez. S/N",
          "Santiago Madrigal S/N (frente Aescon)",
          "Santiago Madrigal S/N (C. Comercial)",
          "Los Toreses 17"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Puente Ladrillo", "laborables": "7:20–22:40", "sabados": "8:20–22:40", "festivos": "9:45–22:45"},
        {"terminal": "Vistahermosa", "laborables": "7:10–22:30", "sabados": "8:10–22:30", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  11: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Los Cipreses (frente Multiusos)",
          "Los Cipreses 84",
          "Los Cipreses 48",
          "Pº Estación 117 (Vialia)",
          "Pº Estación 85",
          "Pº Estación 61",
          "Pº Estación 29",
          "Pza. España 7",
          "Avd. Mirat 22",
          "Avd. Mirat (Gabriel y Galán)",
          "Pº Carmelitas 94",
          "Pº San Vicente 106",
          "Pº de la Transición Española (hospital)",
          "Pº de la Transición E.",
          "Padre Ignacio Ellacuría (f. C. de Salud)",
          "Pº Lunes de Aguas S/N",
          "Avd. Lasalle, frente 143",
          "Avd. Lasalle 152",
          "Avd. Juan Pablo II 12",
          "Avd. Juan Pablo II 46",
          "Avd. Juan Pablo II (frente piscinas Tejares)",
          "C/ Coria 7"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "C/ Coria 7",
          "Avd. Juan Pablo II (piscinas Tejares)",
          "Avd. Juan Pablo II 71",
          "Pza. Tejares 2",
          "Avd. Lasalle 179",
          "Avd. Lasalle 143",
          "Pº Lunes de Aguas S/N",
          "Padre Ignacio Ellacuría (C. de Salud)",
          "Pº de la Transición E.",
          "Pº de la Transición Española (f. hospital)",
          "San Vicente 101",
          "Carmelitas 85",
          "Avd. Mirat 43",
          "Avd. Mirat 15",
          "Pº Estación 6",
          "Pº Estación 76",
          "Pº Estación 106",
          "Pº Estación (Vialia)",
          "Los Cipreses 13",
          "Los Cipreses 63-67",
          "Los Cipreses (frente Multiusos)"
        ]
      }
    ],
    "horario": {
      "por": "Hospitales",
      "terminales": [
        {"terminal": "Los Cipreses", "laborables": "7:20–22:35", "sabados": "8:20–22:40", "festivos": "10:00–22:30"},
        {"terminal": "Buenos Aires", "laborables": "7:20–22:35", "sabados": "8:30–22:30", "festivos": "10:00–22:30"}
      ],
      "frecuencia": {"laborables": "15 min (20')", "sabados": "20 min (30')", "festivos": "30 min"}
    },
    "avisos": ["Fiesta de Tejares: se pone un autobús más en las líneas 1 y 11 (sábado: tarde; domingo: mañana y tarde)."]
  },
  13: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Antonio Ponz",
          "Antonio Llorente Maldonado 21",
          "George Borrow S/N",
          "Manuel Ramos Andrade S/N",
          "Dr. Ramos del Manzano S/N",
          "Peña de Francia S/N",
          "Peña de Francia 1",
          "Avd. Villamayor 73",
          "Avd. Villamayor 31",
          "Avd. Mirat 43",
          "Avd. Mirat 15",
          "Pº Canalejas 12",
          "Pº Canalejas 90",
          "Pº Canalejas 152",
          "Pº Canalejas 194",
          "Avd. Río Tormes S/N",
          "Joaquín Rodrigo 38",
          "Hilario Goyenechea 29"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Hilario Goyenechea 29",
          "Joaquín Rodrigo, frente 36",
          "Avd. Río Tormes S/N",
          "Pº Canalejas 159",
          "Pº Canalejas 119",
          "Pº Canalejas 67",
          "Pº Canalejas 1",
          "Avd. Mirat 22",
          "Avd. Mirat (Gabriel y Galán)",
          "Avd. Villamayor 28",
          "Avd. Villamayor 64",
          "Peña de Francia (junto Parque V y M)",
          "Peña de Francia (Esc. O. de Idiomas)",
          "Dr. Ramos del Manzano S/N",
          "Manuel Ramos Andrade S/N",
          "George Borrow S/N",
          "Antonio Llorente M. (frente 21)",
          "Antonio Llorente Maldonado S/N",
          "Antonio Ponz S/N"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Huerta Otea", "laborables": "7:20–22:40", "sabados": "8:20–22:40", "festivos": "9:45–22:45"},
        {"terminal": "San José", "laborables": "7:10–22:50", "sabados": "8:10–22:50", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  14: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Comisión Europea S/N",
          "Cuatro Calzadas, frente 78",
          "Cuatro Calzadas, frente 60",
          "Castroverde, frente 14",
          "Camino Miranda 55",
          "Camino Miranda 3",
          "Paseo Progreso (Puente Romano)",
          "Paseo Desengaño S/N",
          "Pº San Vicente (G. Personal Sanitario)",
          "Pº San Vicente 101",
          "Filiberto Villalobos 2",
          "Filiberto Villalobos 46",
          "Peña de Francia (escuela de Idiomas)",
          "Ramos del Manzano S/N",
          "Manuel Ramos Andrade S/N",
          "George Borrow S/N",
          "Llorente Maldonado 21",
          "Antonio Ponz S/N"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Antonio Ponz S/N",
          "Llorente Maldonado S/N",
          "Llorente Maldonado, frente 21",
          "George Borrow S/N",
          "Manuel Ramos Andrade S/N",
          "Ramos del Manzano S/N",
          "Maristas, frente 48",
          "Maristas 1",
          "San Vicente 106",
          "Pº San Vicente (G. Personal Sanitario)",
          "Paseo Desengaño S/N",
          "Pº Progreso, frente puente Romano",
          "Saavedra y Fajardo 18",
          "Castroverde 14",
          "Cuatro Calzadas 56",
          "Cuatro Calzadas S/N",
          "Comisión Europea S/N"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Zurguén", "laborables": "7:15–22:35", "sabados": "8:15–22:45", "festivos": "9:45–22:45"},
        {"terminal": "Huerta Otea", "laborables": "7:25–22:45", "sabados": "8:15–22:45", "festivos": "9:45–22:45"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    }
  },
  15: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Maragatería 14",
          "Valles Mineros 33",
          "Valles Mineros 15",
          "Licenciado Vidriera (Residencia)",
          "Licenciado Vidriera (Pza. Franciso Botello de Moraes)",
          "Afiladores (Guardería)",
          "Ctra. Ledesma 101",
          "Ctra. Ledesma 63",
          "Ctra. Ledesma, frente 52",
          "Valverdón",
          "Peña de Francia 2",
          "Peña de Francia (Escuela de Idiomas)",
          "Avd. Maristas (Tomás y Valiente)",
          "Avd. Maristas 1",
          "Pº San Vicente 106",
          "Pº San Vicente (Gta. Personal Sanitario)"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Pº San Vicente (Gta. Personal Sanitario)",
          "Pº San Vicente, 101",
          "Avd. Filiberto Villalobos 2",
          "Avd. Filiberto Villalobos 46",
          "Avd. Filiberto Villalobos 76",
          "Peña de Francia s/n",
          "Peña de Francia 1",
          "Valverdón, 6-8",
          "Ctra. Ledesma, 52",
          "Ctra. Ledesma 84",
          "Ctra. Ledesma 140",
          "Afiladores (Guardería)",
          "Licenciado Vidriera (frente Pza. Franciso Botello de Moraes)",
          "Licenciado Vidriera (frente Residencia)",
          "Valles Mineros 2",
          "Valles Mineros 12",
          "Valles Mineros 32"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Capuchinos", "laborables": "7:15–22:35", "sabados": null, "festivos": null},
        {"terminal": "Hospital Universitario", "laborables": "7:25–22:45", "sabados": null, "festivos": null}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": null, "festivos": null}
    },
    "avisos": ["Solo figura horario de laborables en el Plan Director."]
  },
  12: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Marineros",
          "Don Quijote 78",
          "B. Sansón Carrasco",
          "Astorga",
          "Valles Mineros, 33",
          "Valles Mineros, 15",
          "Gta. Ruta de la Plata",
          "Dr. Torres Villarroel 63",
          "Dr. Torres Villarroel 37",
          "Avd. Portugal 105",
          "Avd. Portugal 65",
          "Avd. Portugal 11",
          "Pontevedra, frente 22",
          "Pº del Rollo (parque Picasso)",
          "Pº del Rollo 5",
          "Pº San Antonio 21",
          "Pº Canalejas 90",
          "Pº Canalejas 152",
          "Pº Canalejas 194",
          "Reyes de España 32",
          "Saavedra y Fajardo 18",
          "Carlos I, frente 29",
          "Carlos I, (INEM)",
          "Joaquín Rodrigo 48",
          "Joaquín Rodrigo S/N",
          "Maestro Serrano S/N",
          {"nombre": "Ctra. Carbajosa S/N (Montalvo I)", "tramo": "Montalvo II"},
          {"nombre": "Hoyamoros 56", "tramo": "Montalvo II"},
          {"nombre": "Hoyamoros S/N", "tramo": "Montalvo II"},
          {"nombre": "Tierra de Campos S/N", "tramo": "Montalvo II"},
          {"nombre": "Laguna de Villafáfila S/N", "tramo": "Montalvo II"},
          {"nombre": "Pinar de Valsaín S/N", "tramo": "Montalvo II"}
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          {"nombre": "Pinar de Valsaín", "tramo": "Montalvo II"},
          {"nombre": "Laguna de Villafáfila", "tramo": "Montalvo II"},
          {"nombre": "C/ Tierra de Campos", "tramo": "Montalvo II"},
          {"nombre": "C/ Hoyamoros, frente 55", "tramo": "Montalvo II"},
          {"nombre": "Ctra. Carbajosa S/N", "tramo": "Montalvo II"},
          "Maestro Serrano S/N",
          "Joaquín Rodrigo 49",
          "Carlos I 105",
          "Carlos I 29 (pza. de la Vega)",
          "Saavedra y Fajardo 27",
          "Reyes de España 23",
          "Pº Canalejas 159",
          "Pº Canalejas 119",
          "Pº Canalejas 67",
          "Pº San Antonio 40",
          "Pº del Rollo 4",
          "Pº del Rollo (frente parque Picasso)",
          "Pontevedra 22",
          "Avd. Portugal 12",
          "Avd. Portugal 60",
          "Avd. Portugal 112",
          "Dr. Torres Villarroel 42",
          "Dr. Torres Villarroel 72",
          "Gta. Ruta de la Plata",
          "Valles Mineros, 12",
          "Valles Mineros, frente 33",
          "Astorga",
          "B. Sansón Carrasco",
          "Don Quijote, frente 72",
          "Marineros"
        ]
      }
    ],
    "horario": {
      "por": null,
      "terminales": [
        {"terminal": "Barrio Blanco", "laborables": "7:20–22:40", "sabados": "8:20–22:20", "festivos": "9:45–22:30"},
        {"terminal": "San José", "laborables": null, "sabados": "15:20–22:40", "festivos": "9:45–22:30"},
        {"terminal": "Montalvo II", "laborables": "7:10–22:40", "sabados": "8:10–14:50", "festivos": "Sin servicio"}
      ],
      "frecuencia": {"laborables": "20 min (30')", "sabados": "20 min (30')", "festivos": "30 min"}
    },
    "avisos": ["El recorrido hasta Montalvo II solo se realiza los días laborables y los sábados por la mañana."]
  },
  91: {
    "circuito": [
      "Gran Vía 38",
      {"nombre": "C/ Jardines 2", "demanda": true},
      {"nombre": "Avd. Aldehuela S/N", "demanda": true},
      {"nombre": "Abraham Zacut, junto Policía Local", "demanda": true},
      "Arias Pinel 31",
      "Arias Pinel, frente 2",
      "Camino de las Aguas 75",
      "Camino de las Aguas S/N (Bulevar)",
      "Camino de las Aguas, frente 12",
      "Pº del Rollo 4",
      {"nombre": "Pº del Rollo 28", "demanda": true},
      "Pº del Rollo S/N (frente P. Picasso)",
      {"nombre": "Pº del Rollo 78", "demanda": true},
      "Pº del Rollo 96",
      {"nombre": "Filipinas 2", "demanda": true},
      "Jesús Arambarri 4",
      "Jesús Arambarri, frente 23",
      "Jesús Arambarri, frente 64",
      "Fuenteguinaldo 2",
      {"nombre": "Nueva Zelanda con Jamaica", "demanda": true},
      {"nombre": "Cipreses con Gta. Río Miño", "demanda": true},
      "Cipreses 13",
      {"nombre": "Cipreses 35", "demanda": true},
      "Los Cipreses S/N (multiusos)",
      {"nombre": "Federico Anaya 81", "demanda": true},
      "Federico Anaya, frente 66",
      "Federico Anaya 49",
      "Federico Anaya 19",
      "Alfonso IX de León. Frente 8",
      {"nombre": "Alfonso IX de León, 118", "demanda": true},
      "Pza. Madrid 10",
      {"nombre": "Conde don Vela con San Agustín", "demanda": true},
      "Torres Villarroel 63",
      "Torres Villarroel 37",
      "Avd. Portugal 126",
      "Emigdio de la Riva 6",
      {"nombre": "Pza. del Barrio Vidal", "demanda": true},
      "Avd. Portugal 152",
      "Emigdio de la Riva, frente 29",
      {"nombre": "Valles Mineros con Avd. Salamanca", "demanda": true},
      "Valles Mineros 2",
      "Valles Mineros 12",
      "Astorga S/N",
      "Gonzalez Bustillo 39",
      "Gonzalez Bustillo S/N",
      {"nombre": "Gonzalez Bustillo con Ctra. Ledesma", "demanda": true},
      "Ctra. De Ledesma 137",
      "Ctra. De Ledesma 101",
      "Ctra. De Ledesma 63",
      {"nombre": "Ctra. De Ledesma 49", "demanda": true},
      "Ctra. De Ledesma, frente 52",
      "C/ Valverdón S/N",
      {"nombre": "Avd. Portugal 206", "demanda": true},
      "Avd. Portugal 268",
      "Alfonso XI S/N",
      {"nombre": "Luis de Camoens con Manuel R. Andrade", "demanda": true},
      "Luis de Camoens S/N",
      "Juan Ruiz Peña 8",
      "Antonio Llorente Maldonado 51",
      "George Borrow S/N",
      "Manuel Ramos Andrade S/N",
      "Ramos del Manzano S/N",
      "Avd. de los Maristas S/N",
      "Avd. de los Maristas 57",
      "Avd. de los Maristas 1",
      "Pº Carmelitas 85",
      "Avd. Mirat 43",
      "Avd. Mirat 15",
      "Plaza del Empresario"
    ],
    "horario": {
      "terminales": [
        {"terminal": "Gran Vía", "laborables": "Lun, Mar, Mié, Dom y festivos: 23:00–3:00", "sabados": "Jue, Vie, Sáb y vísperas de festivo: 23:00–4:00", "festivos": null}
      ],
      "frecuencia": {"laborables": "60 min", "sabados": "60 min", "festivos": null}
    },
    "avisos": ["Las paradas marcadas con asterisco son a demanda (solo descenso) para mujeres, menores y mayores."]
  },
  92: {
    "circuito": [
      "Gran Vía 45",
      "Gran Vía 25 (Correos)",
      "Paseo de Canalejas 12",
      "Paseo de Canalejas 90",
      "Paseo de Canalejas 152",
      "Paseo de Canalejas 194",
      "Pº del Río Tormes (junto gta. C. Brujas)",
      "Joaquín Rodrigo 38",
      "Joaquín Rodrigo 48",
      "Joaquín Rodrigo S/N",
      "Maestro Serrano S/N",
      "Hilario Goyenechea 29",
      "Carlos I 105",
      {"nombre": "Carlos I 73", "demanda": true},
      "Carlos I 29 (Pza. Barrio de la Vega)",
      {"nombre": "Saavedra y Fajardo 60", "demanda": true},
      {"nombre": "Saavedra y Fajardo (próx. Virgen Cueto)", "demanda": true},
      {"nombre": "Virgen del Cueto con Villar del Profeta", "demanda": true},
      "Paseo Cuatro Calzadas, frente 78",
      "Paseo Cuatro Calzadas, frente 60",
      "Castroverde, frente 14",
      "Camino Miranda 55",
      "Camino Miranda 3",
      "Ctra. de la Fregeneda 8",
      {"nombre": "Ctra. de la Fregeneda 43", "demanda": true},
      {"nombre": "C/ Buenaventura 2", "demanda": true},
      "Guarda, frente 42",
      "Río Mondego, frente 61",
      "La Beira 12",
      "La Beira 50",
      "La Beira 68",
      {"nombre": "Fernando Cartón con Mayor Chamberí", "demanda": true},
      "Alcalde Cruz Hernández S/N",
      {"nombre": "Alcalde Cruz Hdez con A. Antonio Estella", "demanda": true},
      "Alcalde Cruz Hernández 1",
      {"nombre": "Aldasoro Quijano con Avd. Lasalle", "demanda": true},
      "Juan Pablo II 12",
      "Juan Pablo II 46",
      "Juan Pablo II, frente piscinas",
      "Coria (junto iglesia)",
      "Juan Pablo II (piscinas)",
      "Juan Pablo II 71",
      "Pza. Tejares 2",
      "Avd. Lasalle 179",
      "Avd. Lasalle 143",
      "Lunes de Aguas S/N",
      "Padre Ignacio Ellacuría 45",
      "San Gregorio S/N",
      "Rector Esperabé 12",
      "Gran Vía 75",
      "Gran Vía 45"
    ],
    "horario": {
      "terminales": [
        {"terminal": "Gran Vía", "laborables": "Lun, Mar, Mié, Dom y festivos: 23:00–3:00", "sabados": "Jue, Vie, Sáb y vísperas de festivo: 23:00–4:00", "festivos": null}
      ],
      "frecuencia": {"laborables": "60 min", "sabados": "60 min", "festivos": null}
    },
    "avisos": ["Las paradas marcadas con asterisco son a demanda (solo descenso) para mujeres, menores y mayores."]
  },
  96: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Luis Sala Balust 34",
          "Obispo S. de Castilla (Cementerio)",
          "Maristas (frente I.N.B. Fray Luis)",
          "Maristas, frente 48",
          "Maristas 1",
          "San Vicente 106",
          "San Gregorio",
          "Rector Esperabé 12",
          "Gran Vía 75",
          "Gran Vía 45",
          "Gran Vía 25 (Correos)",
          "Canalejas 12",
          "San Antonio 40",
          "Rollo 4",
          "Rollo (Parque Picasso)",
          "Rollo 96",
          "Jesús Arambarri, frente 23",
          "Jesús Arambarri 64",
          "Fuenteguinaldo 2",
          "Fuenteguinaldo 28",
          "Juan Manso, frente 38",
          "Los Toreses 17"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Los Toreses 17",
          "Jesús Arambarri 109",
          "Jesús Arambarri 93",
          "Fuenteguinaldo 81",
          "Jesús Arambarri 45",
          "Jesús Arambarri 23",
          "Jesús Arambarri, frente 4",
          "Rollo 99",
          "Rollo (Parque Picasso)",
          "Rollo (Museo Comercio)",
          "San Antonio 21",
          "Canalejas 1",
          "Pza. Empresario",
          "Gran Vía 38 (San Julián)",
          "Gran Vía 72 (Concilio de Trento)",
          "Rector Esperabé 29",
          "Desengaño",
          "San Vicente 101",
          "Filiberto Villalobos 2",
          "Filiberto Villalobos 46",
          "Filiberto Villalobos 76 (Estación Bus)",
          "Filiberto Villalobos, frente 129",
          "Obispo S. Castilla (frente Cementerio)",
          "Luis Sala Balust 34"
        ]
      }
    ],
    "horario": {
      "por": "Gran Vía 38 / 45",
      "terminales": [
        {"terminal": "Cementerio", "festivos": "09:44–22:45"},
        {"terminal": "Los Toreses / Alto del Rollo", "festivos": "09:44–22:45"}
      ],
      "frecuencia": {"festivos": "12 min (6 coches)"}
    },
    "avisos": [
      "Mismo recorrido oficial que la Línea 4 en ambos sentidos.",
      "Salvedad refuerzo: Los órdenes 1 al 4 tienen cabecera en Los Toreses; los órdenes 5 y 6 (refuerzo) tienen cabecera en Alto del Rollo (salen/terminan en Rollo 96 y Rollo 99).",
    ]
  },
  99: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Plaza de San Julián",
          "Avda. de Italia (Picadilly)",
          "Avda. Portugal, 182 (Parada línea 7)",
          "Recinto Ferial de Salamanca (Mercado de ganado)"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Recinto Ferial de Salamanca (Mercado de ganado)",
          "Avda. Portugal, 187 (Parada línea 7)",
          "Avda. de Mirat, 43 (Frente Gabriel y Galán)",
          "Plaza de San Julián"
        ]
      }
    ],
    "horario": {
      "terminales": [
        {"terminal": "Plaza San Julián", "festivos": "10:15–21:40", "laborables": "10:15–21:40", "sabados": "10:15–21:40"},
        {"terminal": "Recinto Ferial", "festivos": "10:50–21:40", "laborables": "10:50–21:40", "sabados": "10:50–21:40"}
      ],
      "frecuencia": {"laborables": "20 min (3 coches)", "sabados": "20 min (3 coches)", "festivos": "20 min (3 coches)"}
    },
    "avisos": [
      "Feria Agropecuaria (SALAMAQ): Desde el primer jueves de septiembre hasta el lunes ambos inclusive.",
      "Servicio gratuito. Nº de línea, cartel y expendedora 99."
    ]
  },
  699: {
    "sentidos": [
      {
        "id": "ida",
        "paradas": [
          "Plaza San Julián",
          "Avda. de Italia 4 (Picadilly)",
          "Avda. Portugal 182 (Parada línea 7)",
          "Recinto Ferial (Eco Raya)"
        ]
      },
      {
        "id": "vuelta",
        "paradas": [
          "Recinto Ferial (Eco Raya)",
          "Avda. Portugal 187 (Parada línea 7)",
          "Avda. de Mirat 43 (frente Gabriel y Galán)",
          "Plaza San Julián"
        ]
      }
    ],
    "horario": {
      "terminales": [
        {"terminal": "Plaza San Julián", "laborables": null, "sabados": "10:30–20:50", "festivos": "10:30–20:50"},
        {"terminal": "Recinto Ferial (Eco Raya)", "laborables": null, "sabados": "11:00–21:20", "festivos": "11:00–21:20"}
      ],
      "frecuencia": {"laborables": null, "sabados": "20 min (3 coches)", "festivos": "20 min (3 coches)"}
    },
    "avisos": [
      "Fin de semana posterior al 1 de noviembre.",
      "Servicio gratuito."
    ]
  }
};

export const SERVICIOS_ESPECIALES = [
  {
    "id": 93,
    "nombre": "Especial Aldehuela",
    "horario": "Pendiente de publicar",
    "gratuito": false,
    "tramos": [
      {
        "nombre": "Plaza de España (Canalejas, 12) → Aldehuela",
        "paradas": [
          "Canalejas 12",
          "Pº San Antonio 40",
          "Camino de las Aguas 12",
          "Camino de las Aguas 44",
          "Camino de las Aguas s/n (Bulevar)",
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)"
        ]
      },
      {
        "nombre": "Aldehuela → Plaza de España (Canalejas, 12)",
        "paradas": [
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)",
          "Camino de las Aguas s/n (Bulevar)",
          "Camino de las Aguas (frente 12)",
          "Pº San Antonio 21",
          "Canalejas 12"
        ]
      }
    ]
  },
  {
    "id": 95,
    "nombre": "Especial Lunes de Aguas",
    "periodo": "Lunes de Aguas",
    "horario": "15:30–22:00",
    "autobuses": 2,
    "gratuito": false,
    "tramos": [
      {
        "nombre": "Plaza de España (Canalejas, 12) → Aldehuela",
        "paradas": [
          "Canalejas 12",
          "Pº San Antonio 40",
          "Camino de las Aguas 12",
          "Camino de las Aguas 44",
          "Camino de las Aguas s/n (Bulevar)",
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)"
        ]
      },
      {
        "nombre": "Aldehuela → Plaza de España (Canalejas, 12)",
        "paradas": [
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)",
          "Camino de las Aguas 75",
          "Camino de las Aguas s/n (Bulevar)",
          "Camino de las Aguas (frente 12)",
          "Pº San Antonio 21",
          "Canalejas 12"
        ]
      }
    ]
  },
  {
    "id": 97,
    "nombre": "Rastro Aldehuela",
    "periodo": "Domingos",
    "horario": "9:40–15:00",
    "autobuses": 2,
    "gratuito": false,
    "tramos": [
      {
        "nombre": "Plaza de España (Canalejas, 12) → Aldehuela",
        "paradas": [
          "Canalejas 12",
          "Pº San Antonio 40",
          "Camino de las Aguas 12",
          "Camino de las Aguas 44",
          "Camino de las Aguas s/n (Bulevar)",
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)"
        ]
      },
      {
        "nombre": "Aldehuela → Plaza de España (Canalejas, 12)",
        "paradas": [
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)",
          "Camino de las Aguas 75",
          "Camino de las Aguas s/n (Bulevar)",
          "Camino de las Aguas (frente 12)",
          "Pº San Antonio 21",
          "Canalejas 12"
        ]
      }
    ]
  },
  {
    "id": 94,
    "nombre": "Especial Rastro Pizarrales",
    "periodo": "Domingos en los que el rastro está en Pizarrales (por la instalación de las Ferias en la Aldehuela)",
    "horario": "9:40–15:00",
    "autobuses": 2,
    "gratuito": false,
    "tramos": [
      {
        "nombre": "Avda. de Mirat 22 → Pizarrales",
        "paradas": [
          "Avda. de Mirat 22",
          "Avda. de Italia 4",
          "Avda. de Italia 46",
          "Ctra. Ledesma 12",
          "Ctra. Ledesma 172"
        ]
      },
      {
        "nombre": "Pizarrales → Avda. de Mirat 15",
        "paradas": [
          "Ctra. Ledesma 172",
          "Ctra. Ledesma 101",
          "Ctra. Ledesma 63",
          "Ctra. Ledesma (frente 52)",
          "C/ Valverdón s/n",
          "Avda. Villamayor 73",
          "Avda. Villamayor 31",
          "Avda. Villamayor 1",
          "Avda. de Mirat 43",
          "Avda. de Mirat 15"
        ]
      }
    ]
  },
  {
    "id": 98,
    "nombre": "Especial Ferias de Salamanca",
    "periodo": "Del 7 al 15 de septiembre, ambos incluidos",
    "horario": "Lunes a viernes: 16:00–23:00 (2 autobuses) · Sábados, domingos y festivos: 16:00–23:00 (3 autobuses)",
    "autobuses": null,
    "gratuito": true,
    "tramos": [
      {
        "nombre": "Plaza Gabriel y Galán → Aldehuela",
        "paradas": [
          "Plaza de Gabriel y Galán",
          "Avda. de Mirat 43",
          "Avda. de Mirat 15",
          "Canalejas 12",
          "Pº San Antonio 40",
          "Camino de las Aguas 12",
          "Camino de las Aguas 44",
          "Camino de las Aguas s/n (Bulevar)",
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)"
        ]
      },
      {
        "nombre": "Aldehuela → Plaza Gabriel y Galán",
        "paradas": [
          "Avda. Aldehuela de los Guzmanes s/n (Aldehuela)",
          "Camino de las Aguas 75",
          "Camino de las Aguas s/n (Bulevar)",
          "Camino de las Aguas (frente 12)",
          "Pº San Antonio 21",
          "Canalejas 1",
          "Avda. de Mirat 22",
          "Plaza de Gabriel y Galán"
        ]
      }
    ]
  },
  {
    "id": 96,
    "nombre": "Especial Todos los Santos",
    "periodo": "1 de noviembre (Todos los Santos)",
    "horario": "09:44–22:45 · Refuerzo Línea 4 con 6 coches (cada 12 min)",
    "autobuses": 6,
    "gratuito": false,
    "tramos": [
      {
        "nombre": "Cementerio → Los Toreses / Alto del Rollo (por Gran Vía 45)",
        "paradas": [
          "Cementerio",
          "Gran Vía 45",
          "Los Toreses (Órdenes 1 a 4) / Alto del Rollo (Órdenes 5 y 6)"
        ]
      },
      {
        "nombre": "Los Toreses / Alto del Rollo → Cementerio (por Gran Vía 38)",
        "paradas": [
          "Los Toreses (Órdenes 1 a 4) / Alto del Rollo (Órdenes 5 y 6)",
          "Gran Vía 38 (San Julián)",
          "Cementerio"
        ]
      }
    ],
    "nota": "Línea 4 reforzada con 6 autobuses. Órdenes 1 a 4 cabeceras Cementerio y Los Toreses; órdenes 5 y 6 (refuerzo) cabeceras Cementerio y Alto del Rollo. Gran Vía 38 (San Julián) dir. Cementerio; Gran Vía 45 dir. Toreses o Alto del Rollo."
  },
  {
    "id": 99,
    "nombre": "Especial Feria Agropecuaria (SALAMAQ)",
    "periodo": getFechasFeriaSalamaq().texto,
    "horario": "10:15 a 21:40 · Frecuencia cada 20 min (3 coches)",
    "autobuses": 3,
    "gratuito": true,
    "nota": "Nº de línea, cartel y expendedora 99. Servicio desde el primer jueves de septiembre hasta el lunes ambos inclusive."
  },
  {
    "id": null,
    "clave": "tejares",
    "nombre": "Especial Fiesta de Tejares",
    "periodo": "Sábado y domingo de la fiesta de Tejares",
    "horario": "Sábado: un autobús más en las líneas 1 y 11 en el servicio de tarde · Domingo: un autobús más en las líneas 1 y 11 en el servicio de mañana y tarde",
    "tramos": [],
    "nota": "Es un refuerzo de las líneas 1 y 11: no tiene número de línea ni recorrido propio."
  }
];