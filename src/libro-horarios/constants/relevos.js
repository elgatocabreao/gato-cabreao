// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:
// las correcciones de erratas se anotan en CORRECCIONES dentro del script.

// Hora límite para relevar: a partir de ella empieza el turno de tarde (todos los días).
export const LIMITE_RELEVO = "15:05";

// Paradas donde pueden hacerse los relevos (hoja «PARADAS RELEVO»), por línea y sentido.
export const PARADAS_RELEVO = {
  "1": [
    {
      "sentido": "Buenos Aires",
      "paradas": ["Pso de Los Olivos, 2 (Cabecera)", "Los Cipreses, Fren. Multiusos", "Plaza de Espania, 7", "Gran Via, 38", "Avda. de la Salle, 4", "Plaza Tejares", "C/ Corria, 7 (Cabecera)"]
    },
    {
      "sentido": "Chinchibarra",
      "paradas": ["C/ Coria, 7 (Cabecera)", "Plaza Tejares", "Avda. Lasalle, 1", "Gran Vía 45", "Pº de la Estación (Vialia)", "Los Cipreses (Multiusos)", "Pº de Los Olivos, 2 (Cabecera"]
    }
  ],
  "2": [
    {
      "sentido": "San Julián",
      "paradas": ["Crta. Ledesma, 172 (Cabecera)", "Crta. Ledesma, frente 52", "Avda. Villamayor, 31", "Plaza del Empresario", "Plaza San Julian, 6 (Cabecera)"]
    },
    {
      "sentido": "Pizarrales",
      "paradas": ["Plaza San Julián, 6 (Cabecera)", "Avda Italia, 4", "Cria. Ledesma, 52", "Crta. Ledesma 172 (Cabecera)"]
    }
  ],
  "3": [
    {
      "sentido": "San José",
      "paradas": ["Avda. de Los Cedros, 43 (Cabecera)", "Plaza del Empresario", "C/ Gran Vía, 38", "Avda. Reyes de Espania, 32", "C/ Joaquín Rodrigo, 38", "C/ Juan de Austria, frente 8 (Cabecera)"]
    },
    {
      "sentido": "Garrido",
      "paradas": ["C/ Juan de Austria, frente 8 (Cabecera)", "C/ Joaquín Rodrigo, frente 36", "Avda. Reyes de Espania, 23", "C/ Gran Vía, 45", "Avda. María Auxiliadora, 10", "Avda. de Los Cedros, 43 (Cabecera)"]
    }
  ],
  "4": [
    {
      "sentido": "Puente Ladrillo",
      "paradas": ["C/ Arquitecto Repullés y Varas (Cabecera)", "P° San Vicente, 106", "Rector Esperabé, 12", "C/ Gran Via, 45", "P° San Antonio, 40", "Pº del Rollo, (Picasso)", "C/ Los Toreses 17 (Cabecera)"]
    },
    {
      "sentido": "Cementerio",
      "paradas": ["C/ Los Toreses 17 (Cabecera)", "Pº del Rollo, (Picasso)", "P° San Antonio, 21", "C/ Gran Vía, 38", "Rector Esperabé, 29", "P° San Vicente, 101", "C/ Arquitecto Repullés y Varas (Cabecera)"]
    }
  ],
  "5": [
    {
      "sentido": "Los Alcaldes",
      "paradas": ["Avda. La Merced, s/n (Cabecera)", "Pº Torres Villarroel, 37", "Pº San Vicente, 106", "C/ Mariano Ares y Sanz, 5", "C/ Sequeros", "C/ Alcalde Cruz Hernandez (Cabecera)"]
    },
    {
      "sentido": "Ciudad Jardín",
      "paradas": ["C/ Alcalde Cruz Hernandez (Cabecera)", "C/ Sequeros", "C/ Mariano Ares y Sanz, frente 5", "P° San Vicente, 101", "Pº Torres Villarroel, frente 1", "Avda. San Agustín 44", "Avda. La Merced, s/n (Cabecera)"]
    }
  ],
  "6": [
    {
      "sentido": "San José",
      "paradas": ["Avda. de Los Cedros, 43 (Cabecera)", "C/ María Auxiliadora, 71", "Gabriel y Galan, 14", "Pº San Vicente, 106", "Avda. Saavedra y Fajardo, 18", "C/ Hilario Goyenechea, frente 29", "C/ Joaquín Rodrigo, 48 (Cabecera)"]
    },
    {
      "sentido": "Garrido",
      "paradas": ["C/ Joaquín Rodrigo, 38", "C/ Hilario Goyenechea, 29", "Avda. Saavedra y Fajardo, 27", "P° San Vicente, 101", "Avda. María Auxiliadora, 10", "Avda. María Auxiliadora, 70", "Avda. de Los Cedros, 43 (Cabecera)"]
    }
  ],
  "7": [
    {
      "sentido": "Prosperidad",
      "paradas": ["Pº Transición Española (Hospital)", "Avda. Filiberto Villalobos, 76 (Est. Bus)", "Avda. Portugal, 151", "Plaza Madrid, 5", "Pso. Estación (Vialia)", "Pº Rollo 99", "C/ Alonso del Castillo (Junta CyL)"]
    },
    {
      "sentido": "Hosp. Universitario",
      "paradas": ["C/ Alonso del Castillo (Junta CyL)", "Pso. Estación 117 (Vialia)", "Plaza Madrid, 10", "Pº Torres Villarroel, 37", "C/ Peña de Francia (Escuela Idiomas)", "Pº Transición Española Fren. Hospital)"]
    }
  ],
  "8": [
    {
      "sentido": "Vistahermosa",
      "paradas": ["Aldehuela de los Guzmanes (Cabecera)", "C/ Arias Pinel, 31", "P° San Antonio, 21", "C/ Gran Vía, 38", "Rector Esperabé, (Junto Muralla)", "C/ Mariano Ares y Sanz, 5", "C/ La Beira, 50"]
    },
    {
      "sentido": "Aldehuela",
      "paradas": ["C/ La Beira, 50", "C/ Mariano Ares y Sanz, frente 9", "Rector Esperabé, 12", "C/ Gran Vía, 45", "P° San Antonio, 40", "Alonso del Castillo, frente 1", "Aldehuela de los Guzmanes (Cabecera)"]
    }
  ],
  "9": [
    {
      "sentido": "Zurgúen",
      "paradas": ["C/ Valles Mineros (Cabecera)", "C/ Emigdio de la Riva, 29", "Avda. Portugal, 115", "Plaza del Empresario", "C/ Gran Vía 38", "Avda. Reyes España, 32", "Avda. Saavedra y Fajardo, 18", "C/ Castroverde, 14", "C/ Comisión Europea (Cabecera)"]
    },
    {
      "sentido": "Capuchinos",
      "paradas": ["C/ Comisión Europea (Cabecera)", "C/ Castroverde, frente 14", "Avda. Reyes España, 23", "C/ Gran Vía 45", "Pº Torres Villarroel, frente 1", "C/ Emigdio de la Riva, frente 29", "C/ Valles Mineros (Cabecera)"]
    }
  ],
  "10": [
    {
      "sentido": "Vistahermosa",
      "paradas": ["C/ Toreses 17 (Cabecera)", "Crta. Aldealengua, 43", "Avda. Comuneros, 127", "Plaza España, 7", "Pº San Vicente, 106", "C/ La Beira, 50"]
    },
    {
      "sentido": "Puente Ladrillo",
      "paradas": ["C/ La Beira, 50", "Pº San Vicente, 101", "Plaza España, (Alamedilla)", "C/ Colombia, 26", "C/ Ricardo Pérez Fernández, s/n", "C/ Toreses 17 (Cabecera)"]
    }
  ],
  "11": [
    {
      "sentido": "Buenos Aires",
      "paradas": ["Los Cipreses, frente Multiusos (Cabecera)", "Pº Estación 117 (Frente Vialia)", "Plaza España, 7", "Pº San Vicente, 106", "Pº Transición Española (Hospital)", "Padre Ignacio Ellacuria (Fren. C. Salud)", "Plaza de Tejares", "C/ Coria, 7 (Cabecera)"]
    },
    {
      "sentido": "Los Cipreses",
      "paradas": ["C/ Coria, 7 (Cabecera)", "Plaza de Tejares", "Pº Lunes de Aguas s/n", "Pº Transición Española (Fren. Hospital)", "Pº San Vicente, 101", "Pº Estación, 6", "Pº Estación 117 (Vialia)", "Los Cipreses, frente Multiusos (Cabecera)"]
    }
  ],
  "12": [
    {
      "sentido": "Montalvo II",
      "paradas": ["C/ Marineros, s/n (Cabecera)", "Pº Torres Villarroel, 63", "Avda. de Portugal, 65", "C/ Pontevedra, frente 22", "Pº San Antonio, 21", "Avda. Reyes España, 32", "Avda. Saavedra y Fajardo, 18", "C/ Joaquin Rodrigo, 48", "C/ Hoyamoros, 55", "C/ Pinar de Valsain s/n (Cabecera)"]
    },
    {
      "sentido": "Barrio Blanco",
      "paradas": ["C/ Pinar de Valsain s/n (Cabecera)", "C/ Carlos I, 29 (Plaza de la Vega)", "Avda. Reyes España, 23", "P° San Antonio, 40", "C/ Pontevedra, 22", "Avda. Portugal, 60", "Pº Torres Villarroel, 72", "C/ Marineros, s/n (Cabecera)"]
    }
  ],
  "13": [
    {
      "sentido": "San José",
      "paradas": ["C/ Antonio Ponz s/n (Cabecera)", "C/ George Borrow, s/n", "C/ Peña de Francia s/n", "Avda. Villamayor, 31", "Pº Canalejas 12", "Pº Canalejas 152", "C/ Hilario Goyenechea, 29"]
    },
    {
      "sentido": "Huerta Otea",
      "paradas": ["C/ Hilario Goyenechea, 29", "Pº Canalejas 152", "Pº Canalejas 1", "Avda. Villamayor, 28", "C/ Peña de Francia (Escuela Idiomas)", "C/ George Borrow, s/n", "C/ Antonio Ponz s/n (Cabecera)"]
    }
  ],
  "14": [
    {
      "sentido": "Huerta Otea",
      "paradas": ["C/ Comisión Europea (Cabecera)", "C/ Castroverde, frente 14", "Pº del Progreso (Puente Romano)", "P° San Vicente, 101", "C/ Peña de Francia (Escuela Idiomas)", "C/ George Borrow, s/n", "C/ Antonio Ponz s/n (Cabecera)"]
    },
    {
      "sentido": "Zurguén",
      "paradas": ["C/ Antonio Ponz s/n (Cabecera)", "C/ George Borrow, s/n", "P° San Vicente, 106", "Avda. Saavedra y Fajardo, 18", "C/ Castroverde, 14", "C/ Comisión Europea (Cabecera)"]
    }
  ],
  "15": [
    {
      "sentido": "Hospitales",
      "paradas": ["C/ Maragateria 14", "Crta. Ledesma, frente 52", "C/ Peña de Francia (Escuela Idiomas)", "P° San Vicente, Glorieta Personal Sanitario"]
    },
    {
      "sentido": "Capuchinos",
      "paradas": ["P° San Vicente, Glorieta Personal Sanitario", "C/ Peña de Francia (Escuela Idiomas)", "Crta. Ledesma, 52", "Crta. Ledesma, 140", "C/ Maragateria 14"]
    }
  ]
};

// Relevos concretos de domingos y festivos (hoja «RELEVO -D»).
export const RELEVOS_DOMINGO = [
  {"linea": 5, "orden": 1, "sc": "SC26", "paradas": ["C. J.", "Hosp / T. V.", "ALC."], "horaPaso": "16:45", "relevo": "Releva en cines Van Dyck ( 16:50 )", "horaFin": "17:02", "fin": "Fin enfrente cines Van Dyck"},
  {"linea": 5, "orden": 2, "sc": "SC28", "paradas": ["C. J.", "Hosp / T. V.", "ALC."], "horaPaso": "17:15", "relevo": "Releva en cines Van Dyck ( 17:20 )", "horaFin": "17:32", "fin": "Fin enfrente cines Van Dyck"},
  {"linea": 6, "orden": 2, "sc": "SC32", "paradas": ["GAR", "Hosp", "S. J."], "horaPaso": "17:45", "relevo": "Coge el bus en Av. Mirat, 43 ( 17:48 ) Releva en Mª Auxiliadora, 10. ( 17:50 )", "horaFin": "18:02", "fin": "Fin en Mª Auxiliadora, 1"},
  {"linea": 6, "orden": 1, "sc": "SC30", "paradas": ["GAR", "Hosp", "S. J."], "horaPaso": "18:15", "relevo": "Releva en Mª Auxiliadora, 10 ( 18:20 )", "horaFin": "18:32", "fin": "Fin en Mª Auxiliadora, 1"},
  {"linea": 10, "orden": 1, "sc": "SC52", "paradas": ["P. Lad", "Pza. España", "VIS."], "horaPaso": "19:00", "relevo": "Releva en Plaza España ( Alamedilla )", "horaFin": "19:15", "fin": "Fin en Plaza España, 7"},
  {"linea": 10, "orden": 2, "sc": "SC54", "paradas": ["P. Lad", "Pza. España", "VIS."], "horaPaso": "19:30", "relevo": "Releva en Plaza España ( Alamedilla )", "horaFin": "19:45", "fin": "Fin en Plaza España, 7"},
  {"linea": 11, "orden": 1, "sc": "SC56", "paradas": ["Cip.", "Hosp.", "B A."], "horaPaso": "20:13", "relevo": "Releva en Pº Estación, 6 ( 20:20 )", "horaFin": "20:30", "fin": "Fin en Plaza España, 7"},
  {"linea": 11, "orden": 2, "sc": "SC58", "paradas": ["Cip.", "Hosp.", "B A."], "horaPaso": "20:43", "relevo": "Releva en Pº Estación, 6 ( 20:50 )", "horaFin": "21:00", "fin": "Fin en Plaza España, 7"},
  {"linea": 13, "orden": 2, "sc": "SC68", "paradas": ["H. OT.", "Canalejas", "S. J."], "horaPaso": "21:07", "relevo": "Releva en Canalejas, 12", "horaFin": "21:20", "fin": "Fin en Canalejas, 1"},
  {"linea": 13, "orden": 1, "sc": "SC66", "paradas": ["H. OT.", "Canalejas", "S. J."], "horaPaso": "21:32", "relevo": "Releva en Canalejas, 12", "horaFin": "21:45", "fin": "Fin en Canalejas, 1"},
];
