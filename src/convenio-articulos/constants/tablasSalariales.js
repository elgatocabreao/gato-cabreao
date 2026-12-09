// Datos extraídos del BOP de Salamanca (BOP-SA-20260305-001, publicado el 05/03/2026).
// Tabla salarial 2026 aprobada por la Comisión Negociadora del Convenio (acta 28/01/2026).
// NO modificar los importes sin cotejar con el BOP y con el acta de la Comisión.
// Para actualizar un año nuevo: sustituir el bloque completo, no editar línea a línea.

export const TABLAS_SALARIALES = {
  meta: {
    anyo: 2026,
    codigo: '37101472012026',
    expediente: '37/01/0011/2026',
    bop: 'BOP-SA-20260305-001',
    fechaPublicacion: '27/02/2026',
    fechaActa: '28/01/2026',
    baseLegal: 'Art. 31 del Convenio Colectivo (Revisión salarial) y art. 90 del Estatuto de los Trabajadores',
    nota: 'Tabla aprobada por la Comisión Negociadora y publicada en el BOP de Salamanca. Tiene eficacia general desde su publicación y sustituye a la tabla del año anterior.',
  },
  tablas: [
    {
      id: 'salario-base-plus',
      titulo: 'Salario base y plus de actividad',
      descripcion: 'Retribución fija mensual o diaria según categoría profesional.',
      columnas: [
        { key: 'categoria', label: 'Categoría', align: 'left' },
        { key: 'salarioBase', label: 'Salario base', align: 'right' },
        { key: 'plusActividad', label: 'Plus de actividad', align: 'right' },
      ],
      filas: [
        { categoria: 'Jefe/a de negociado', salarioBase: '2.530,71 €/mes', plusActividad: '230,88 €/mes' },
        { categoria: 'Administrativo/a', salarioBase: '2.025,54 €/mes', plusActividad: '230,88 €/mes' },
        { categoria: 'Encargado/a general', salarioBase: '1.806,72 €/mes', plusActividad: '464,86 €/mes' },
        { categoria: 'Auxiliar administrativo/a', salarioBase: '1.347,12 €/mes', plusActividad: '183,57 €/mes' },
        { categoria: 'Auxiliar de ventas', salarioBase: '1.200,00 €/mes', plusActividad: '183,57 €/mes' },
        { categoria: 'Mozo/a de servicio', salarioBase: '1.054,68 €/mes', plusActividad: '183,57 €/mes' },
        { categoria: 'Agente de movilidad y control', salarioBase: '63,94 €/día', plusActividad: '362,62 €/mes' },
        { categoria: 'Agente único/a Oficial de primera', salarioBase: '58,71 €/día', plusActividad: '320,31 €/mes' },
        { categoria: 'Conductor/a', salarioBase: '45,65 €/día', plusActividad: '—' },
        { categoria: 'Cobrador/a', salarioBase: '43,19 €/día', plusActividad: '—' },
        { categoria: 'Oficial de primera', salarioBase: '58,71 €/día', plusActividad: '320,31 €/mes' },
        { categoria: 'Oficial de segunda', salarioBase: '54,15 €/día', plusActividad: '237,97 €/mes' },
        { categoria: 'Oficial de tercera', salarioBase: '43,19 €/día', plusActividad: '—' },
        { categoria: 'Guarda-conductor/a', salarioBase: '59,76 €/día', plusActividad: '139,59 €/mes' },
        { categoria: 'Guarda de noche', salarioBase: '41,09 €/día', plusActividad: '139,59 €/mes' },
        { categoria: 'Guarda de día', salarioBase: '40,64 €/día', plusActividad: '—' },
      ],
    },
    {
      id: 'nocturnidad',
      titulo: 'Nocturnidad',
      descripcion: 'Complemento por hora trabajada en horario nocturno (22:00 a 06:00).',
      columnas: [
        { key: 'categoria', label: 'Categoría', align: 'left' },
        { key: 'importe', label: 'Importe', align: 'right' },
      ],
      filas: [
        { categoria: 'Agente de movilidad y control', importe: '1,86 €/hora nocturna' },
        { categoria: 'Agente único/a Oficial de primera', importe: '1,76 €/hora nocturna' },
        { categoria: 'Oficial de primera', importe: '1,76 €/hora nocturna' },
        { categoria: 'Oficial de segunda', importe: '1,55 €/hora nocturna' },
        { categoria: 'Guarda de noche', importe: '1,17 €/hora nocturna' },
      ],
    },
    {
      id: 'otros-conceptos',
      titulo: 'Otros conceptos',
      descripcion: 'Complementos, pluses y conceptos varios del Convenio.',
      columnas: [
        { key: 'concepto', label: 'Concepto', align: 'left' },
        { key: 'importe', label: 'Importe', align: 'right' },
      ],
      filas: [
        { concepto: 'Quebranto de moneda', importe: '58,40 €' },
        { concepto: 'Quebranto de moneda (Administrativo/a o superior)', importe: '89,63 €' },
        { concepto: 'Plus de Festivos especiales', importe: '72,94 €' },
        { concepto: 'Plus de Domingos y resto de Festivos', importe: '23,75 €' },
        { concepto: 'Entrega de cuentas', importe: '3,49 €' },
        { concepto: 'Plus de servicios especiales (Agente de movilidad y control y Taller)', importe: '154,15 €' },
        { concepto: 'Plus de servicios especiales (Guardas de noche)', importe: '50,09 €' },
        { concepto: 'Plus de transportes', importe: '79,27 €' },
        { concepto: 'Hora no descansada', importe: '5,96 €' },
        { concepto: 'Bolsa de vacaciones', importe: '665,89 €' },
        { concepto: 'Bienio', importe: '52,66 €' },
        { concepto: 'Quinquenio', importe: '105,33 €' },
        { concepto: 'Hora extra', importe: 'Según Ley' },
      ],
    },
  ],
}