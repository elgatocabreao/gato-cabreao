// Correcciones de presentación sobre convenioData.js (generado; no se edita a mano).
// El extractor no unió algunos títulos que continúan en la línea siguiente del PDF:
// aquí se completan, y se quita del texto el primer párrafo cuando era la continuación del título.

export const TITULOS_CAPITULO = {
  'cap-3': 'Comisión paritaria de interpretación y vigilancia',
};

export const CORRECCIONES_ARTICULO = {
  'art-28': {
    titulo: 'Plus de servicios especiales del personal de talleres y agentes de movilidad y control',
    quitarPrimerParrafo: true, // "AGENTES DE MOVILIDAD Y CONTROL." era parte del título
  },
  'disp-adicional-segunda': {
    titulo: 'Legislación supletoria',
  },
  'disp-adicional-cuarta': {
    titulo: 'Violencia de género. Igualdad de oportunidades y mujer trabajadora',
    quitarPrimerParrafo: true, // "TRABAJADORA." era parte del título
  },
  'disp-adicional-quinta': {
    titulo: 'Medidas para la igualdad y no discriminación de las personas LGTBIQ+ en Salamanca de Transportes',
    quitarPrimerParrafo: true, // "LGTBIQ+ EN SALAMANCA DE TRANSPORTES." era parte del título
  },
};