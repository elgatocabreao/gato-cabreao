// Notas de ley superior y ejemplos prácticos, por id de artículo.
// NADA de esto es texto del convenio: la interfaz lo etiqueta como nota informativa.
// Formato: 'art-18': { leyes: [{ norma, mejora, texto }], ejemplos: [{ titulo, texto }], revisado }
// mejora: true => la ley da algo que el convenio NO recoge. Muestra la etiqueta "Mejora el convenio".
export const NOTAS = {
  // ─── Cap. VII: Jornada laboral ───
  'art-14': {
    leyes: [
      {
        norma: 'Art. 34.1 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La duración máxima de la jornada ordinaria es de 40 horas semanales de promedio en cómputo anual. El convenio puede reducirla, pero no ampliarla. La distribución irregular debe respetar el descanso semanal y los límites diarios.'
      },
      {
        norma: 'Art. 34.3 y 34.4 Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Entre el final de una jornada y el inicio de la siguiente debe haber un descanso mínimo de 12 horas. Si la jornada continuada supera 6 horas, debe establecerse una pausa de al menos 15 minutos (computable como tiempo de trabajo si así lo fija el convenio).'
      }
    ],
    ejemplos: [
      {
        titulo: 'Descanso entre jornadas',
        texto: 'Si un trabajador termina a las 22:00, no puede iniciar la siguiente jornada antes de las 10:00 del día siguiente. Un turno que empezara a las 08:00 incumpliría el descanso mínimo de 12 horas del art. 34.3 ET.'
      }
    ],
    revisado: '2026-11'
  },
  'art-16': {
    leyes: [
      {
        norma: 'Art. 35.1, 35.2 y 35.4 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'Las horas extraordinarias se abonan, como mínimo, al valor de la hora ordinaria, o se compensan con descanso retribuido, según lo que pacte el convenio (si no hay pacto, se compensan con descanso dentro de los cuatro meses siguientes). El máximo es de 80 al año, sin contar las compensadas con descanso en ese plazo ni las trabajadas para prevenir o reparar siniestros (art. 35.3). Son voluntarias salvo que se hayan pactado en convenio o contrato.'
      },
      {
        norma: 'Art. 35.5 y 34.9 Estatuto de los Trabajadores',
        mejora: false,
        texto: 'La jornada se registra día a día y se totaliza en el periodo de pago, con copia del resumen en el recibo de salarios. Además, la empresa debe garantizar un registro diario de jornada, con la hora de inicio y fin de cada persona trabajadora, y conservarlo cuatro años.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Horas extra al cerrar el cuatrimestre',
        texto: 'Según el art. 14 del convenio, al final de cada cuatrimestre se cobran como horas extra las trabajadas por encima del límite de ese cuatrimestre. Si te salen 6 horas de más, esas 6 horas se pagan como extraordinarias, cuentan para el máximo de 80 al año y deben aparecer en el resumen del recibo de nómina.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. VIII: Vacaciones, permisos y excedencias ───
  'art-17': {
    leyes: [
      {
        norma: 'Art. 38.1 y 38.3 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'El mínimo legal son 30 días naturales de vacaciones anuales retribuidas, que no se pueden sustituir por dinero. El convenio fija exactamente ese mínimo, así que no lo mejora. Las fechas deben conocerse al menos dos meses antes de empezar el disfrute.'
      },
      {
        norma: 'Art. 38.3 (párrafos 2 y 3) Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Si tus vacaciones coinciden con una baja por incapacidad temporal que te impide disfrutarlas, puedes disfrutarlas cuando termine la baja, siempre que no hayan pasado más de 18 meses desde el final del año en que se generaron. Si la baja deriva de embarazo, parto o lactancia, o coincide con la suspensión por nacimiento, se disfrutan al terminar la baja o la suspensión aunque haya acabado el año natural.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Cálculo proporcional por tiempo trabajado',
        texto: 'Un trabajador que ha prestado servicios durante 6 meses en el año tiene derecho a la parte proporcional de los 30 días naturales: 15 días naturales de vacaciones (30 días × 6/12).'
      },
      {
        titulo: 'Baja que coincide con la quincena',
        texto: 'Si tu quincena de vacaciones de 2026 coincide con una baja y no puedes disfrutarla, puedes pedirla cuando te den el alta, siempre que no hayan pasado más de 18 meses desde el final de 2026 (hasta el 30 de junio de 2028).'
      }
    ],
    revisado: '2026-11'
  },
  'art-18': {
    leyes: [
      {
        norma: 'Art. 37.3 Estatuto de los Trabajadores (mínimos legales)',
        mejora: false,
        texto: 'La ley fija 15 días naturales por matrimonio o pareja de hecho, 5 días por accidente o enfermedad grave, hospitalización o intervención quirúrgica con reposo de familiares hasta segundo grado, 2 días por fallecimiento (4 si hay desplazamiento) y 1 día por traslado de domicilio. El convenio iguala esos mínimos y los mejora en dos puntos: 2 días por traslado de domicilio y un día más por fallecimiento de familiares de primer grado.'
      },
      {
        norma: 'Art. 37.9 Estatuto de los Trabajadores',
        mejora: true,
        texto: 'La ley reconoce el derecho a ausentarse por fuerza mayor familiar: motivos familiares urgentes e imprevisibles, por enfermedad o accidente de familiares o convivientes, que hagan indispensable tu presencia inmediata. Prevé que se retribuyan las horas de ausencia equivalentes a cuatro días al año, en los términos que fije el convenio o un acuerdo con la representación de las personas trabajadoras. Este convenio no desarrolla ese permiso.'
      },
      {
        norma: 'Art. 37.3.g Estatuto de los Trabajadores',
        mejora: true,
        texto: 'Hasta cuatro días de permiso retribuido si no puedes acceder al centro de trabajo o desplazarte por recomendaciones o prohibiciones de las autoridades, o por una situación de riesgo grave e inminente (catástrofe o fenómeno meteorológico adverso). El convenio no lo recoge.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Hospitalización de un familiar',
        texto: 'Si hospitalizan a tu madre durante una semana, tienes 5 días laborables de permiso retribuido. Si no necesitas desplazarte, el convenio permite fraccionarlos mientras siga ingresada.'
      },
      {
        titulo: 'Fallecimiento de un familiar de primer grado',
        texto: 'Si fallece tu padre y tienes que desplazarte: 2 días del permiso base + 2 por el desplazamiento + 1 que añade el convenio por ser familiar de primer grado = 5 días, disfrutados de forma consecutiva. Sin desplazamiento serían 3 días.'
      }
    ],
    revisado: '2026-11'
  },
  'art-19': {
    leyes: [
      {
        norma: 'Art. 46.2 y 46.5 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La excedencia voluntaria exige un año de antigüedad y dura entre 4 meses y 5 años. Solo se puede volver a pedir si han pasado 4 años desde el final de la anterior. Durante ella no hay reserva del puesto: solo derecho preferente al reingreso en vacantes de igual o similar categoría.'
      },
      {
        norma: 'Art. 46.3 Estatuto de los Trabajadores (redacción RD-ley 5/2023)',
        mejora: true,
        texto: 'Las excedencias por cuidado de hijo (hasta 3 años) y de familiar (hasta 2 años, salvo que se pacte más) tienen reserva del puesto durante el primer año; después, la reserva es de un puesto del mismo grupo profesional o categoría equivalente. Si formas parte de una familia numerosa, la reserva llega a 15 meses (categoría general) o 18 meses (categoría especial), y también a 18 meses si ambos progenitores la ejercen con la misma duración y régimen. La ley incluye además el cuidado del cónyuge o pareja de hecho y de familiares con discapacidad, y obliga a la empresa que limite el disfrute simultáneo a ofrecer un plan alternativo. El convenio (art. 19.3) no recoge estas ampliaciones.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Excedencia por cuidado de hijo',
        texto: 'Pides excedencia por cuidado de hijo menor de 3 años. Durante el primer año tienes reservado tu puesto. Pasado ese año, la reserva ya no es de tu puesto exacto, pero sí de uno del mismo grupo profesional o categoría equivalente. No es solo un derecho preferente al reingreso.'
      },
      {
        titulo: 'Familia numerosa de categoría especial',
        texto: 'Si tu familia tiene reconocida la categoría especial, la reserva de tu puesto se extiende hasta 18 meses en vez de 12, según el art. 46.3 ET.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. IX: Retribuciones ───
  'art-20': {
    leyes: [
      {
        norma: 'Art. 26.3 y 27 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'El convenio fija la estructura del salario (salario base y complementos). El salario mínimo interprofesional (SMI) se compara con tu salario en conjunto y en cómputo anual, no concepto por concepto, y es inembargable. La cuantía del SMI cambia cada año: consulta la vigente.'
      },
      {
        norma: 'Art. 29.1 Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Tienes derecho a percibir anticipos a cuenta del trabajo ya realizado antes de que llegue el día señalado para el pago. El convenio (art. 20) lo confirma.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Anticipo a cuenta',
        texto: 'Faltan diez días para cobrar y necesitas dinero: puedes pedir un anticipo a cuenta de lo ya trabajado en el mes, que se descuenta en la nómina.'
      }
    ],
    revisado: '2026-11'
  },
  'art-22': {
    leyes: [
      {
        norma: 'STS 4/11/1994 (ECLI:ES:TS:1994:7130)',
        mejora: false,
        texto: 'El Tribunal Supremo declaró que el quebranto de moneda no es salario: es una compensación de los riesgos de manejar dinero (errores en cobros y pagos, pérdidas involuntarias), por lo que no entra por defecto en la paga de vacaciones. En este convenio, sin embargo, el art. 17.4 lo incluye expresamente en la retribución de vacaciones.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Dónde cuenta y dónde no en este convenio',
        texto: 'Las vacaciones se abonan sobre salario base, antigüedad, plus de actividad y quebranto de moneda (art. 17.4). Las pagas extraordinarias se calculan solo sobre salario base, antigüedad y plus de actividad (art. 29), así que el quebranto no entra en ellas.'
      }
    ],
    revisado: '2026-11'
  },
  'art-24': {
    leyes: [
      {
        norma: 'Art. 37.1 y 37.2 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley fija un descanso semanal mínimo de día y medio ininterrumpido, acumulable por periodos de hasta 14 días, y declara las fiestas laborales (máximo 14 al año) retribuidas y no recuperables. No fija ningún recargo económico por trabajar en domingo o festivo: lo establece el convenio.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Festivos especiales',
        texto: 'Si trabajas el 25 de diciembre, el 1 o el 6 de enero, cobras el plus de festivos especiales y no el plus de domingo o festivo ordinario (art. 24). Los importes están en la pestaña Salarios.'
      }
    ],
    revisado: '2026-11'
  },
  'art-25': {
    leyes: [
      {
        norma: 'Art. 36.1 y 36.2 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'Es trabajo nocturno el realizado entre las 22:00 y las 06:00. Se considera trabajador nocturno a quien realiza normalmente en ese periodo al menos 3 horas de su jornada diaria; su jornada no puede superar 8 horas diarias de promedio en 15 días y no puede hacer horas extraordinarias. El trabajo nocturno tiene una retribución específica que fija el convenio, salvo que el salario ya contemple que el trabajo es nocturno por su propia naturaleza o que se compense con descansos.'
      },
      {
        norma: 'Art. 36.4 Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Los trabajadores nocturnos tienen derecho a una evaluación gratuita de su estado de salud antes de empezar y después a intervalos regulares. Si se reconocen problemas de salud ligados al trabajo nocturno, tienen derecho a ser destinados a un puesto diurno que exista en la empresa y para el que sean aptos.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Turno de tarde que acaba a las 23:30',
        texto: 'Tienes 1,5 horas nocturnas (de 22:00 a 23:30). El convenio paga el plus por cada hora nocturna trabajada (Anexo I), aunque no seas trabajador nocturno a efectos legales, que exige al menos 3 horas en ese periodo. Los guardas-conductores no lo cobran porque su salario ya contempla que el trabajo es nocturno.'
      }
    ],
    revisado: '2026-11'
  },
  'art-29': {
    leyes: [
      {
        norma: 'Art. 31 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley garantiza dos gratificaciones extraordinarias al año: una en Navidad y otra en el mes que fije el convenio, con la cuantía que fije el convenio. Solo se pueden prorratear en las doce mensualidades si el convenio lo pacta. Este convenio da tres pagas (julio, Navidad y beneficios) y no las prorratea.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Cómo se calculan',
        texto: 'Cada paga son 30 días de salario base más antigüedad y plus de actividad. La de julio se abona el 15 de julio y la de Navidad el 15 de diciembre (el día anterior si es festivo). La de beneficios se paga por año vencido antes del 15 de marzo.'
      },
      {
        titulo: 'Menos de un año en la empresa',
        texto: 'Si entras a trabajar en octubre, la paga de beneficios del año se te abona en la parte proporcional al tiempo trabajado (art. 29).'
      }
    ],
    revisado: '2026-11'
  },
  'art-30': {
    leyes: [
      {
        norma: 'Art. 26.3 y 25.1 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley no reconoce un derecho automático a un complemento de antigüedad: deja al convenio decidir si existe, cómo se calcula y cuánto vale. Aquí el convenio lo regula por bienios y quinquenios, con un tope de dos bienios y cinco quinquenios (art. 30).'
      }
    ],
    ejemplos: [
      {
        titulo: 'El tope',
        texto: 'Al alcanzar dos bienios y cinco quinquenios la antigüedad deja de aumentar. El importe mensual de cada bienio y quinquenio está en la pestaña Salarios.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. X: Asistencia y acción social ───
  'art-32': {
    leyes: [
      {
        norma: 'Arts. 171 y 173 Ley General de la Seguridad Social (RDL 8/2015)',
        mejora: false,
        texto: 'En baja por enfermedad común o accidente no laboral no hay subsidio los 3 primeros días; del día 4 al 15 lo paga la empresa y desde el día 16 la Seguridad Social. En accidente de trabajo o enfermedad profesional el subsidio se abona desde el día siguiente a la baja, y la empresa paga el salario íntegro del día de la baja. El subsidio es un porcentaje de la base reguladora.'
      },
      {
        norma: 'Art. 43 Ley General de la Seguridad Social',
        mejora: false,
        texto: 'El complemento que paga la empresa hasta el 100 % es una mejora voluntaria de la Seguridad Social, pactada en el convenio. Según el art. 32, se calcula sobre la base de cotización (no sobre el salario real).'
      }
    ],
    ejemplos: [
      {
        titulo: 'Hospitalización',
        texto: 'Si te ingresan en el hospital, el complemento hasta el 100 % de la base de cotización rige desde el primer día (art. 32, último párrafo). Lo mismo en accidente o intervención quirúrgica.'
      },
      {
        titulo: 'Resto de bajas',
        texto: 'En el resto de casos, el complemento se aplica a partir del segundo mes de baja y hasta el decimosegundo, ambos inclusive. Se puede prorrogar hasta el decimosexto si el INSS prorroga expresamente la baja.'
      }
    ],
    revisado: '2026-11'
  },
  'art-34': {
    leyes: [
      {
        norma: 'Art. 14.1 y 14.2 Ley 31/1995 (LPRL)',
        mejora: false,
        texto: 'El seguro de accidentes del convenio es una mejora pactada. No sustituye el deber de la empresa de proteger tu seguridad y salud, que sigue siendo suyo aunque exista póliza.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Cobertura de 24 horas',
        texto: 'El seguro cubre las 24 horas del día, accidente laboral o común: un accidente en tu tiempo libre también está cubierto. Cubre además el infarto de miocardio si se produce en tiempo de trabajo.'
      }
    ],
    revisado: '2026-11'
  },
  'art-35': {
    leyes: [
      {
        norma: 'Art. 42.1.c Ley General de la Seguridad Social (RDL 8/2015)',
        mejora: false,
        texto: 'Es un pago directo de la empresa fijado por el convenio, no una prestación de la Seguridad Social. Las prestaciones públicas por fallecimiento (pensión de viudedad, orfandad, auxilio por defunción) se rigen por la ley y son independientes.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Quién cobra y cuándo',
        texto: 'Si fallece un trabajador en activo por causa que no sea accidente y tenía al menos un año de antigüedad, la empresa abona cuatro mensualidades (30 días de salario base más antigüedad y plus de actividad) a sus herederos forzosos. Si fallece por accidente, aplica el seguro del art. 34.'
      }
    ],
    revisado: '2026-11'
  },
  'art-36': {
    leyes: [
      {
        norma: 'Art. 42 RDL 1/2013 (Ley General de derechos de las personas con discapacidad)',
        mejora: false,
        texto: 'Las empresas públicas y privadas de 50 o más trabajadores deben tener al menos un 2 % de personas con discapacidad en plantilla. Solo de forma excepcional pueden quedar exentas, total o parcialmente, aplicando las medidas alternativas que fije la normativa.'
      },
      {
        norma: 'Art. 4.2.c Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Los trabajadores tienen derecho a no ser discriminados, directa o indirectamente, para el empleo o una vez empleados, por razón de discapacidad, entre otras causas.'
      },
      {
        norma: 'Art. 49.1.n Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Si te reconocen una incapacidad permanente total, absoluta o gran incapacidad, tienes 10 días naturales desde la notificación para comunicar por escrito que quieres mantener la relación laboral. La empresa dispone de 3 meses para hacer ajustes razonables o cambiarte a un puesto vacante compatible. Solo puede extinguir el contrato si el ajuste es una carga excesiva, no hay puesto vacante o rechazas el cambio adecuadamente propuesto.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Incapacidad permanente total',
        texto: 'Un conductor al que reconocen una incapacidad permanente total para conducir comunica por escrito, en 10 días, que quiere seguir en la empresa. La empresa tiene 3 meses para ofrecerle un puesto vacante compatible (por ejemplo, taller o administración) o hacer los ajustes razonables.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XI: Condiciones de trabajo ───
  'art-37': {
    leyes: [
      {
        norma: 'Art. 52.a Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley no regula la retirada del carnet de conducir. Sin la garantía del convenio, la empresa podría acudir a la ineptitud sobrevenida como causa de extinción objetiva del contrato, que los tribunales valoran caso por caso. Por eso importa lo que dice el art. 37 del convenio: ocupación efectiva en otro puesto durante la retirada, conservando el sueldo base de tu categoría.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Retirada temporal por resolución administrativa',
        texto: 'Te retiran el carnet tres meses por una resolución administrativa, sin que sea por embriaguez o drogas en el puesto de trabajo. La empresa te da ocupación efectiva en otro puesto conservando el sueldo base de tu categoría. Como la retirada supera un mes, debes disfrutar tus vacaciones anuales durante ese tiempo.'
      }
    ],
    revisado: '2026-11'
  },
  'art-38': {
    leyes: [
      {
        norma: 'Art. 58.1 y 58.3 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La empresa solo puede sancionar según la graduación de faltas y sanciones del convenio, y la ley prohíbe las sanciones que consistan en multa de haber. En este convenio, además, la empresa asume la responsabilidad subsidiaria por lo que no cubra el seguro del vehículo.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Accidente con un autobús de la empresa',
        texto: 'Si tienes un accidente de tráfico con un autobús de la empresa y el seguro no cubre todos los daños, la empresa responde subsidiariamente del resto, incluso si quiebra la aseguradora, y tú quedas excluido de toda responsabilidad económica. La excepción es que el accidente ocurra en estado de embriaguez o tras consumir estupefacientes.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XII: Salud laboral ───
  'art-39': {
    leyes: [
      {
        norma: 'Art. 14.2 y 19.1 Ley 31/1995 (LPRL)',
        mejora: false,
        texto: 'La empresa debe garantizar la seguridad y salud en todos los aspectos del trabajo: plan de prevención, evaluación de riesgos, información, formación y vigilancia de la salud. Debe formarte en prevención al contratarte y cuando cambien tus funciones o los equipos.'
      },
      {
        norma: 'Art. 22 Ley 31/1995 (LPRL)',
        mejora: false,
        texto: 'La vigilancia de la salud exige tu consentimiento, salvo excepciones previstas en la ley. Los resultados te los comunican a ti. La empresa solo puede ser informada de las conclusiones sobre tu aptitud para el puesto y las medidas de prevención necesarias, no de tus datos médicos personales.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Revisión médica anual',
        texto: 'El convenio obliga a la empresa a ofrecerte una revisión médica anual y a exigir al servicio de prevención que entregue los resultados en 30 días como máximo. La empresa puede saber si eres apto para tu puesto, pero no tu historial médico.'
      }
    ],
    revisado: '2026-11'
  },
  'art-40': {
    leyes: [
      {
        norma: 'Art. 17.2 y 14.5 Ley 31/1995 (LPRL) y RD 773/1997',
        mejora: false,
        texto: 'La empresa debe proporcionar los equipos de protección individual (EPI) adecuados, y el coste de las medidas de seguridad y salud no puede recaer sobre los trabajadores. La ropa de trabajo ordinaria no es un EPI salvo que esté destinada a proteger frente a un riesgo concreto. El uniforme lo regula el convenio (art. 40).'
      }
    ],
    ejemplos: [
      {
        titulo: 'Uniforme y botas de seguridad',
        texto: 'El uniforme del personal de movimiento es ropa de trabajo que entrega la empresa según el convenio. Las botas de seguridad del personal de taller son un EPI: la empresa las proporciona sin coste cuando las necesitas.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XIII: Acción social ───
  'art-41': {
    ejemplos: [
      {
        titulo: 'Quién tiene pase',
        texto: 'El pase gratuito es para el empleado en activo, su cónyuge o asimilado, sus hijos y sus padres (los hijos y padres, solo si conviven con él o ella), y también para los jubilados y su cónyuge o asimilado. Es un derecho que viene del convenio.'
      }
    ],
    revisado: '2026-11'
  },
  'art-42': {
    leyes: [
      {
        norma: 'Art. 34.5 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La jornada se computa desde que estás en tu puesto de trabajo al empezar hasta que sales al terminar. Por regla general, el trayecto de casa al centro de trabajo no es tiempo de trabajo. El bus de recogida y reparto de personal es una mejora que viene del convenio.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Horarios sin transporte público',
        texto: 'Cuando no hay transporte público urbano a tu hora, la empresa facilita el bus de recogida y reparto a agentes únicos, cobradores, agentes de movilidad y control y mecánicos. En los horarios en que no hay transporte de personal, el plus de transportes del art. 23 compensa tus gastos de desplazamiento.'
      }
    ],
    revisado: '2026-11'
  },
  'art-45': {
    leyes: [
      {
        norma: 'Art. 12.1 Reglamento General de Conductores (RD 818/2009)',
        mejora: false,
        texto: 'El permiso de clase D (autobús) tiene una vigencia de 5 años mientras el titular no cumpla 65 y de 3 años a partir de esa edad. La renovación exige acreditar las aptitudes psicofísicas. Este artículo del convenio se refiere al permiso de conducir; el CAP (la formación obligatoria y su tarjeta) se regula en el art. 46.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Ayuda para la renovación del permiso',
        texto: 'Al renovar tu permiso de conducción de autobús, la empresa te abona hasta 75 € de los gastos imprescindibles que justifiques (por ejemplo, reconocimiento médico y tasas), una vez hecha la renovación en la fecha que legalmente corresponda.'
      }
    ],
    revisado: '2026-11'
  },
  'art-46': {
    leyes: [
      {
        norma: 'Art. 14.5 y 19.2 Ley 31/1995 (LPRL)',
        mejora: false,
        texto: 'El coste de las medidas de seguridad y salud no puede recaer en modo alguno sobre los trabajadores. La formación en prevención debe impartirse, siempre que sea posible, dentro de la jornada o, si no, en otras horas descontando ese tiempo de la jornada, y su coste no recae nunca en el trabajador.'
      },
      {
        norma: 'STS 29/04/2021, rec. 2688/2018 (ECLI:ES:TS:2021:1672) y STS 9/09/2025 (ECLI:ES:TS:2025:3821)',
        mejora: false,
        texto: 'El Tribunal Supremo vincula la formación obligatoria del CAP al deber de protección del art. 19 LPRL. En un conflicto promovido por CGT contra una empresa de autobuses, razonó que la tasa que se paga al renovar la tarjeta de cualificación forma parte de los costes que no pueden recaer en los conductores, junto con el resto del coste de la formación. En otras sentencias, recogidas en la de 2025, ha considerado el tiempo de la formación obligatoria necesaria para mantener la habilitación como tiempo de trabajo efectivo.'
      },
      {
        norma: 'Art. 23.1.d Estatuto de los Trabajadores',
        mejora: false,
        texto: 'La formación necesaria para adaptarte a modificaciones de tu puesto corre a cargo de la empresa y se considera tiempo de trabajo efectivo.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Renovación del CAP cada 5 años',
        texto: 'Para renovar el CAP hay que completar 35 horas de formación continua cada 5 años. Es formación obligatoria: no la pagas tú, la empresa la organiza (art. 46) y te reembolsa la tasa de la tarjeta una vez que la obtienes y la justificas.'
      },
      {
        titulo: 'Curso del CAP organizado por la empresa',
        texto: 'El curso se imparte en 5 días laborables consecutivos (lunes a viernes no festivos), en horario de mañana. Cada día computa 7 horas y 30 minutos de jornada ordinaria.'
      },
      {
        titulo: 'Otro curso obligatorio fuera de jornada (art. 46 bis)',
        texto: 'Un curso obligatorio de 4 horas fuera de tu jornada se compensa con 28 € por hora: 112 €. Se paga al presentar el diploma o certificado de finalización. Puedes pedir hacerlo en horario laboral con medios de la empresa; en ese caso no hay compensación económica.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XIV: Régimen disciplinario ───
  'art-47': {
    leyes: [
      {
        norma: 'Art. 58.1 y 58.2 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'Los trabajadores pueden ser sancionados según la graduación de faltas y sanciones del convenio. La valoración de las faltas y las sanciones es siempre revisable ante la jurisdicción social.'
      },
      {
        norma: 'Art. 60.2 Estatuto de los Trabajadores',
        mejora: false,
        texto: 'Las faltas prescriben a los 10 días (leves), 20 días (graves) y 60 días (muy graves) desde que la empresa tuvo conocimiento de su comisión, y en todo caso a los 6 meses de haberse cometido.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Prescripción por los seis meses',
        texto: 'Si una falta se cometió el 1 de marzo y la empresa se entera el 5 de septiembre, ya han pasado más de 6 meses desde que se cometió: la falta está prescrita aunque no hayan pasado los 20 o 60 días desde que la empresa la conoció.'
      }
    ],
    revisado: '2026-11'
  },
  'art-48': {
    leyes: [
      {
        norma: 'Art. 58.1 y 58.2 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley remite la graduación de faltas y sanciones al convenio, y toda sanción puede revisarse ante la jurisdicción social. El art. 48 del convenio añade que la reiteración de una falta del mismo grupo dentro de un año puede clasificarla en el grupo inmediatamente superior.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Escalada en faltas de puntualidad',
        texto: 'Una sola falta de puntualidad injustificada no encaja en el art. 49.a, que exige dos en un mes (falta leve). Con tres o más en un mes pasa a grave (art. 50.a). Con más de cuatro en tres meses es muy grave (art. 51.b).'
      }
    ],
    revisado: '2026-11'
  },
  'art-49': {
    leyes: [
      {
        norma: 'Art. 58.1 y 58.3 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La ley remite la graduación al convenio, y prohíbe las sanciones de multa de haber o reducción de vacaciones o descansos. Para faltas leves, el convenio prevé (art. 52) amonestación verbal o escrita y uno o dos días de suspensión de empleo y sueldo.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Dos retrasos en un mes',
        texto: 'Llegas tarde dos veces en el mismo mes sin justificación: es una falta leve (art. 49.a). La empresa puede amonestarte o suspenderte de empleo y sueldo uno o dos días. Si llegaras tarde tres o más veces, el art. 50.a la pasa a falta grave.'
      }
    ],
    revisado: '2026-11'
  },
  'art-50': {
    leyes: [
      {
        norma: 'Art. 58.2 y 58.3 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La sanción de las faltas graves requiere comunicación escrita con la fecha y los hechos que la motivan, y no puede consistir en multa de haber. Para faltas graves, el convenio prevé suspensión de empleo y sueldo de 3 a 20 días o postergación para el ascenso hasta 5 años (art. 52).'
      }
    ],
    ejemplos: [
      {
        titulo: 'Dos faltas de asistencia en un mes',
        texto: 'Faltar dos días en el mismo mes sin justificar ni avisar es falta grave (art. 50.c). La sanción debe comunicarse por escrito con las fechas y los hechos. Una sola falta ya bastaría si tenías que relevar a un compañero o causó perjuicio al servicio.'
      }
    ],
    revisado: '2026-11'
  },
  'art-51': {
    leyes: [
      {
        norma: 'Art. 54.1 y 54.2 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'El despido disciplinario exige un incumplimiento grave y culpable. Entre los incumplimientos que la ley recoge están las faltas repetidas e injustificadas de asistencia o puntualidad, la indisciplina o desobediencia, las ofensas, la transgresión de la buena fe y la embriaguez habitual o toxicomanía si repercuten negativamente en el trabajo. Que el convenio tipifique una conducta como muy grave no significa que el despido sea automático: el convenio prevé también otras sanciones, y la sanción siempre es revisable ante la jurisdicción social.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Puntualidad reiterada',
        texto: 'Más de cuatro faltas de puntualidad injustificadas en tres meses es falta muy grave (art. 51.b) y encaja con las faltas repetidas del art. 54.2.a ET. La empresa puede elegir entre las sanciones del art. 52 (por ejemplo, suspensión de 21 a 60 días o despido), y si despide, el trabajador puede impugnar y el juez valora si la sanción es proporcionada.'
      },
      {
        titulo: 'Alcoholemia en conducción',
        texto: 'El art. 51.g tipifica como muy grave superar la tasa de alcoholemia durante el trabajo. La ley (art. 54.2.f) exige que la embriaguez sea habitual para ser causa de despido por sí sola. En un caso concreto, los tribunales valoran los hechos, por lo que conviene consultar con el delegado.'
      }
    ],
    revisado: '2026-11'
  },
  'art-52': {
    leyes: [
      {
        norma: 'Art. 58.2 y 58.3 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'La sanción de las faltas graves y muy graves requiere comunicación escrita con la fecha y los hechos que la motivan. No se pueden imponer sanciones que consistan en multa de haber o en reducir las vacaciones o los descansos. El art. 52 del convenio añade expediente previo y audiencia de 10 días para faltas graves y muy graves.'
      },
      {
        norma: 'Art. 10.3.3º Ley Orgánica 11/1985 de Libertad Sindical',
        mejora: false,
        texto: 'En empresas de más de 250 trabajadores, los delegados sindicales deben ser oídos por la empresa antes de la adopción de sanciones a afiliados a su sindicato.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Carta de sanción',
        texto: 'La empresa debe entregarte una carta escrita con las fechas y los hechos, y a la representación de los trabajadores. Si la sanción es por falta grave o muy grave, antes debe haber expediente con 10 días de audiencia. Una sanción sin comunicación escrita o sin expediente puede ser impugnada.'
      }
    ],
    revisado: '2026-11'
  },
  'art-53': {
    leyes: [
      {
        norma: 'Art. 49.1.d Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'Quien dimite debe preavisar con el plazo que fije el convenio o la costumbre del lugar. Aquí el plazo lo fija el art. 53 del convenio, y también el descuento por incumplirlo.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Preaviso incumplido',
        texto: 'Si eres de las categorías «resto de personal» (15 días de preaviso) y avisas con solo 5 días, incumples 10 días. La empresa puede descontar de tu finiquito el importe de tus emolumentos de esos 10 días, no más.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XV: Derechos sindicales ───
  'art-54': {
    leyes: [
      {
        norma: 'Art. 10 Ley Orgánica 11/1985 de Libertad Sindical',
        mejora: false,
        texto: 'En empresas o centros de más de 250 trabajadores, las secciones sindicales de los sindicatos con presencia en el comité están representadas por delegados sindicales. Si no forman parte del comité, tienen las mismas garantías que sus miembros y derecho a acceder a la misma información, asistir a las reuniones de seguridad y salud con voz y ser oídos antes de medidas colectivas y, especialmente, antes de despidos y sanciones a afiliados a su sindicato.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Sanción a un afiliado',
        texto: 'Si la empresa va a sancionar a un afiliado de tu sindicato y la plantilla supera las 250 personas, el delegado sindical debe ser oído antes de que se adopte la sanción.'
      }
    ],
    revisado: '2026-11'
  },

  // ─── Cap. XVI: Subrogación ───
  'art-55': {
    leyes: [
      {
        norma: 'Art. 44.1, 44.2 y 44.4 Estatuto de los Trabajadores (RDL 2/2015)',
        mejora: false,
        texto: 'El cambio de titularidad de una empresa, centro de trabajo o unidad productiva autónoma no extingue la relación laboral: el nuevo empresario se subroga en los derechos y obligaciones laborales y de Seguridad Social del anterior. Hay sucesión cuando se transmite una entidad económica que mantiene su identidad. Salvo pacto, los trabajadores siguen rigiéndose por el convenio de origen hasta que expire o entre uno nuevo aplicable. En transporte urbano, la subrogación viene también del convenio y del acuerdo marco regional que cita el art. 55.'
      }
    ],
    ejemplos: [
      {
        titulo: 'Cambio de empresa adjudicataria',
        texto: 'Si el Ayuntamiento adjudica el servicio a otra empresa, tu relación laboral no se extingue: la nueva adjudicataria (o el propio Ayuntamiento) se subroga en tus derechos y obligaciones, con tu antigüedad y tus condiciones.'
      }
    ],
    revisado: '2026-11'
  }
}