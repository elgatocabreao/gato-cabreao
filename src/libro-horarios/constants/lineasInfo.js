// src/libro-horarios/constants/lineasInfo.js
//
// Aspecto de cada línea en la pantalla de «Líneas»: colores y nombres tal como los muestra la app
// «Bus Urbano Salamanca» (muestreados de capturas de pantalla). Archivo HECHO A MANO (no lo genera el script).
//   color / texto → fondo de la barra, y color del texto y del círculo con el número
//   origen / destino / nota → «CHINCHIBARRA / BUENOS AIRES (Por centro)»
// Los refuerzos 26 (línea 13) y 28 (línea 10) están suprimidos y no se incluyen.

export const INFO_POR_DEFECTO = { color: '#5F5F5F', texto: '#FFFFFF' };

export const LINEAS_INFO = {
  1: { color: '#414141', texto: '#FFFFFF', origen: 'Chinchibarra', destino: 'Buenos Aires', nota: 'Por Gran Vía' },
  2: { color: '#EC5F58', texto: '#000000', origen: 'Pizarrales', destino: 'San Julián' },
  3: { color: '#387EBA', texto: '#FFFFFF', origen: 'Garrido', destino: 'San José', nota: 'Por Gran Vía' },
  4: { color: '#387F47', texto: '#FFFFFF', origen: 'Cementerio', destino: 'Puente Ladrillo' },
  5: { color: '#75FA61', texto: '#000000', origen: 'Ciudad Jardín', destino: 'Los Alcaldes' },
  6: { color: '#EF8750', texto: '#000000', origen: 'Garrido', destino: 'San José', nota: 'Por Hospitales' },
  7: { color: '#911C50', texto: '#FFFFFF', origen: 'Hospital Universitario', destino: 'Prosperidad' },
  8: { color: '#8F8F8F', texto: '#000000', origen: 'Aldehuela', destino: 'Vistahermosa' },
  9: { color: '#8080FF', texto: '#000000', origen: 'Capuchinos', destino: 'Zurguén' },
  10: { color: '#FF3C9D', texto: '#000000', origen: 'Puente Ladrillo', destino: 'Vistahermosa' },
  11: { color: '#FFFF00', texto: '#000000', origen: 'Los Cipreses', destino: 'Buenos Aires', nota: 'Por Hospitales' },
  12: { color: '#7D3F00', texto: '#FFFFFF', origen: 'Barrio Blanco', destino: 'Montalvo II' },
  13: { color: '#0074E8', texto: '#FFFFFF', origen: 'Huerta Otea', destino: 'San José' },
  14: { color: '#408080', texto: '#FFFFFF', origen: 'Zurguén', destino: 'Huerta Otea' },
  15: { color: '#FF80FF', texto: '#000000', origen: 'Capuchinos', destino: 'Hospital Universitario' },
  // búhos: en el libro son una sola línea («N»); en la app son la 91 (Norte) y la 92 (Sur)
  91: { color: '#00007D', texto: '#FFFFFF', origen: 'Servicio nocturno', destino: '', nota: 'Sentido Norte' },
  92: { color: '#B00000', texto: '#FFFFFF', origen: 'Servicio nocturno', destino: '', nota: 'Sentido Sur' },
  // servicios especiales
  93: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Aldehuela', destino: '' },
  94: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Rastro Pizarrales', destino: '' },
  95: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Lunes de Aguas', destino: '' },
  96: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Todos los Santos', destino: '' },
  97: { color: '#FF00FF', texto: '#FFFFFF', origen: 'Rastro Aldehuela', destino: '', nota: 'Solo domingos' },
  98: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Ferias de Salamanca', destino: '' },
  99: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Feria Agropecuaria (SALAMAQ)', destino: '' },
  699: { color: '#000000', texto: '#FFFFFF', origen: 'Especial ECO RAYA', destino: '' },
  // sin número de línea (la clave es la de «clave» en SERVICIOS_ESPECIALES)
  tejares: { color: '#000000', texto: '#FFFFFF', origen: 'Especial Fiesta de Tejares', destino: '' },
};