export interface SubTopic {
  id: string;
  title: string;
  content: string;
}

export interface Module {
  id: number;
  title: string;
  introduction: string;
  subTopics: SubTopic[];
  resources: string[];
  quiz: QuizQuestion[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const moduleContent: Module[] = [
  {
    id: 1,
    title: 'Leyes Laborales',
    introduction:
      'Las leyes laborales son el conjunto de normas jurídicas que regulan las relaciones entre empleadores y trabajadores. Estas leyes garantizan derechos fundamentales y establecen obligaciones para ambas partes.',
    subTopics: [
      {
        id: '1.1',
        title: 'Concepto de Leyes Laborales',
        content:
          'Las leyes laborales, también conocidas como derecho laboral o derecho del trabajo, constituyen el marco normativo que regula las relaciones jurídicas entre empleadores y trabajadores. Su objetivo principal es proteger al trabajador como la parte más vulnerable de la relación laboral, garantizando condiciones justas de trabajo, remuneración adecuada y un ambiente seguro. En Perú, la principal norma es el Decreto Supremo N° 003-97-TR, Texto Único Ordenado de la Ley de Productividad y Competitividad Laboral.',
      },
      {
        id: '1.2',
        title: 'Derechos del Trabajador',
        content:
          'Los trabajadores tienen derechos fundamentales que incluyen: derecho a una remuneración justa y puntual, jornada laboral de máximo 8 horas diarias o 48 horas semanales, descanso semanal obligatorio, vacaciones anuales de 30 días calendario, gratificaciones legales (Fiestas Patrias y Navidad), compensación por tiempo de servicios (CTS), seguro de salud (EsSalud), protección contra el despido arbitrario, y el derecho a la sindicalización y negociación colectiva.',
      },
      {
        id: '1.3',
        title: 'Deberes del Trabajador',
        content:
          'Los trabajadores también tienen obligaciones que cumplir: realizar el trabajo con diligencia y eficiencia, cumplir con el horario establecido y las normas de la empresa, acatar las órdenes legítimas del empleador, guardar confidencialidad sobre información sensible de la empresa, cuidar los bienes y materiales de la organización, mantener una conducta apropiada en el lugar de trabajo, y respetar las normas de seguridad y salud ocupacional.',
      },
      {
        id: '1.4',
        title: 'Derechos y Deberes del Empleador',
        content:
          'El empleador tiene derecho a: dirigir y organizar el trabajo, establecer normas internas de conducta, exigir el cumplimiento de las funciones laborales, y sancionar incumplimientos según el reglamento interno. Sus deberes incluyen: pagar la remuneración puntualmente, proporcionar condiciones seguras de trabajo, afiliar al trabajador a EsSalud y al sistema de pensiones, otorgar los beneficios legales (gratificaciones, CTS, vacaciones), respetar los derechos laborales, y no discriminar por ningún motivo.',
      },
    ],
    resources: [
      'Constitución Política del Perú - Artículos sobre derechos laborales',
      'Ley de Productividad y Competitividad Laboral',
      'Reglamento de la Ley General de Inspección del Trabajo',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Cuál es la jornada laboral máxima legal en Perú?',
        options: [
          '6 horas diarias',
          '8 horas diarias o 48 horas semanales',
          '10 horas diarias',
          '12 horas semanales',
        ],
        correctAnswer: 1,
        explanation:
          'La jornada laboral ordinaria en Perú es de 8 horas diarias o 48 horas semanales como máximo.',
      },
      {
        id: 2,
        question: '¿Cuántos días de vacaciones anuales corresponden por ley?',
        options: ['15 días', '20 días', '30 días', '45 días'],
        correctAnswer: 2,
        explanation:
          'Los trabajadores tienen derecho a 30 días calendario de vacaciones anuales por cada año completo de servicios.',
      },
      {
        id: 3,
        question: '¿Cuál de los siguientes NO es un deber del trabajador?',
        options: [
          'Cumplir con el horario establecido',
          'Guardar confidencialidad de la empresa',
          'Establecer su propia jornada de trabajo',
          'Acatar órdenes legítimas del empleador',
        ],
        correctAnswer: 2,
        explanation:
          'El trabajador no puede establecer su propia jornada; debe cumplir con el horario establecido por el empleador.',
      },
      {
        id: 4,
        question: '¿Cuántas gratificaciones legales recibe un trabajador al año?',
        options: ['1 gratificación', '2 gratificaciones', '3 gratificaciones', '4 gratificaciones'],
        correctAnswer: 1,
        explanation:
          'Los trabajadores reciben 2 gratificaciones legales al año: una por Fiestas Patrias (julio) y otra por Navidad (diciembre).',
      },
      {
        id: 5,
        question: '¿Qué institución brinda el seguro de salud a los trabajadores?',
        options: ['AFP', 'ONP', 'EsSalud', 'SUNAFIL'],
        correctAnswer: 2,
        explanation:
          'EsSalud (Seguro Social de Salud) es la institución que brinda cobertura de salud a los trabajadores y sus familias.',
      },
    ],
  },
  {
    id: 2,
    title: 'Contrato Laboral',
    introduction:
      'El contrato de trabajo es el acuerdo entre empleador y trabajador, por el cual este último se compromete a prestar servicios bajo subordinación a cambio de una remuneración.',
    subTopics: [
      {
        id: '2.1',
        title: 'Concepto de Contrato Laboral',
        content:
          'El contrato de trabajo es un acuerdo de voluntades entre el empleador y el trabajador, mediante el cual el trabajador se obliga a prestar sus servicios personales bajo subordinación, a cambio de una remuneración. Los elementos esenciales son: prestación personal de servicios (el trabajador ejecuta el trabajo personalmente), remuneración (pago por los servicios), y subordinación (el trabajador está bajo las órdenes del empleador). Puede ser verbal o escrito, aunque se recomienda que sea por escrito para tener claridad en los términos.',
      },
      {
        id: '2.2',
        title: 'Tipos de Contratos',
        content:
          'Existen varios tipos de contratos: 1) Contrato a plazo indeterminado: sin fecha de término, es el más estable. 2) Contrato a plazo fijo o sujeto a modalidad: tiene una duración determinada (inicio de actividad, necesidades del mercado, obra o servicio específico, etc.). 3) Contrato a tiempo parcial: jornada inferior a 4 horas diarias. 4) Contrato de trabajo intermitente: para actividades discontinuas. 5) Contrato de temporada: para labores en ciertas épocas del año. Los contratos sujetos a modalidad no pueden exceder generalmente los 5 años.',
      },
      {
        id: '2.3',
        title: 'Supervisión del Contrato',
        content:
          'La supervisión del cumplimiento de los contratos laborales está a cargo de SUNAFIL (Superintendencia Nacional de Fiscalización Laboral). Esta entidad realiza inspecciones para verificar que los empleadores cumplan con las normas laborales, que los contratos sean legítimos, que se paguen los beneficios correspondientes, y que se respeten los derechos de los trabajadores. Los trabajadores pueden denunciar infracciones ante SUNAFIL o ante el Ministerio de Trabajo y Promoción del Empleo.',
      },
      {
        id: '2.4',
        title: 'Extinción del Contrato',
        content:
          'El contrato de trabajo puede extinguirse por diversas causas: 1) Renuncia voluntaria del trabajador (debe comunicarse con 30 días de anticipación). 2) Mutuo acuerdo entre las partes. 3) Vencimiento del plazo (en contratos temporales). 4) Despido justificado por causa grave (falta grave del trabajador). 5) Despido por causas objetivas (económicas, tecnológicas, estructurales). 6) Jubilación del trabajador. 7) Fallecimiento del trabajador o del empleador (si es persona natural). 8) Invalidez absoluta permanente. En caso de despido injustificado, el trabajador tiene derecho a una indemnización.',
      },
    ],
    resources: [
      'Ley de Productividad y Competitividad Laboral - D.S. 003-97-TR',
      'Ley de Contratos Sujetos a Modalidad',
      'Reglamento de SUNAFIL',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Cuáles son los tres elementos esenciales de un contrato de trabajo?',
        options: [
          'Salario, horario y uniforme',
          'Prestación personal, remuneración y subordinación',
          'Contrato escrito, firma y testigos',
          'Jornada laboral, descanso y vacaciones',
        ],
        correctAnswer: 1,
        explanation:
          'Los tres elementos esenciales son: prestación personal de servicios, remuneración y subordinación.',
      },
      {
        id: 2,
        question: '¿Cuál es el tipo de contrato más estable?',
        options: [
          'Contrato a plazo fijo',
          'Contrato a tiempo parcial',
          'Contrato a plazo indeterminado',
          'Contrato de temporada',
        ],
        correctAnswer: 2,
        explanation:
          'El contrato a plazo indeterminado no tiene fecha de término y brinda mayor estabilidad laboral.',
      },
      {
        id: 3,
        question: '¿Qué institución supervisa el cumplimiento de los contratos laborales?',
        options: ['EsSalud', 'AFP', 'SUNAFIL', 'SUNAT'],
        correctAnswer: 2,
        explanation:
          'SUNAFIL (Superintendencia Nacional de Fiscalización Laboral) supervisa el cumplimiento de las normas laborales.',
      },
      {
        id: 4,
        question: '¿Con cuánta anticipación debe comunicarse la renuncia voluntaria?',
        options: ['15 días', '30 días', '45 días', '60 días'],
        correctAnswer: 1,
        explanation: 'La renuncia voluntaria debe comunicarse con 30 días de anticipación.',
      },
      {
        id: 5,
        question: '¿Cuánto tiempo máximo puede durar un contrato sujeto a modalidad?',
        options: ['1 año', '3 años', '5 años', '10 años'],
        correctAnswer: 2,
        explanation:
          'Los contratos sujetos a modalidad generalmente no pueden exceder los 5 años en total.',
      },
    ],
  },
  {
    id: 3,
    title: 'Prestaciones y Obligaciones',
    introduction:
      'Las prestaciones laborales son los beneficios que recibe el trabajador además de su remuneración. Las obligaciones son los deberes que deben cumplir tanto empleador como trabajador ante instituciones como EsSalud, AFP y ONP.',
    subTopics: [
      {
        id: '3.1',
        title: 'Concepto de Prestaciones Laborales',
        content:
          'Las prestaciones laborales son beneficios adicionales a la remuneración que recibe el trabajador por mandato legal o por acuerdo entre las partes. Incluyen: gratificaciones (Fiestas Patrias y Navidad), compensación por tiempo de servicios (CTS), vacaciones pagadas, asignación familiar (si tiene hijos menores), utilidades (si la empresa genera ganancias), seguro de vida, y beneficios adicionales según convenio colectivo o política de la empresa (bonos, seguros complementarios, vales de alimentos, etc.).',
      },
      {
        id: '3.2',
        title: 'Concepto de Obligaciones Laborales',
        content:
          'Las obligaciones laborales son los deberes que tanto el empleador como el trabajador deben cumplir ante instituciones del Estado. El empleador debe afiliar al trabajador al seguro de salud (EsSalud), inscribirlo en el sistema de pensiones (AFP u ONP según elección del trabajador), declarar y pagar las planillas ante SUNAT, otorgar los beneficios legales en los plazos establecidos, y cumplir con las normas de seguridad y salud en el trabajo. El trabajador debe aportar a su sistema de pensiones y cumplir con las normas internas de la empresa.',
      },
      {
        id: '3.3',
        title: 'EsSalud',
        content:
          'EsSalud (Seguro Social de Salud del Perú) es una institución del Estado que brinda cobertura de salud a los trabajadores y sus familias. El empleador debe aportar el 9% de la remuneración mensual del trabajador a EsSalud. Este seguro cubre: atención médica ambulatoria y hospitalaria, medicamentos, cirugías, maternidad, emergencias, rehabilitación, y prestaciones económicas por incapacidad temporal. Los derechohabientes incluyen al trabajador, cónyuge o conviviente, hijos menores de edad, y padres en algunos casos.',
      },
      {
        id: '3.4',
        title: 'AFP y ONP',
        content:
          'Son los dos sistemas de pensiones en Perú. AFP (Administradoras de Fondos de Pensiones): sistema privado donde el trabajador aporta aproximadamente 10% de su remuneración a una cuenta individual. Ofrece mayor rentabilidad pero menor garantía. ONP (Oficina de Normalización Previsional): sistema público donde el trabajador aporta 13% de su remuneración a un fondo común. Ofrece pensión garantizada pero generalmente menor. El trabajador elige libremente a cuál sistema afiliarse. Ambos otorgan pensión de jubilación, invalidez y sobrevivencia.',
      },
    ],
    resources: [
      'Ley de Modernización de la Seguridad Social en Salud',
      'Ley del Sistema Privado de Pensiones - AFP',
      'Decreto Ley N° 19990 - Sistema Nacional de Pensiones (ONP)',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Cuántas gratificaciones legales recibe un trabajador al año?',
        options: ['1', '2', '3', '4'],
        correctAnswer: 1,
        explanation:
          'El trabajador recibe 2 gratificaciones legales: una en julio (Fiestas Patrias) y otra en diciembre (Navidad).',
      },
      {
        id: 2,
        question: '¿Qué porcentaje de la remuneración aporta el empleador a EsSalud?',
        options: ['5%', '7%', '9%', '13%'],
        correctAnswer: 2,
        explanation: 'El empleador aporta el 9% de la remuneración mensual del trabajador a EsSalud.',
      },
      {
        id: 3,
        question: '¿Qué institución brinda cobertura de salud a los trabajadores?',
        options: ['AFP', 'ONP', 'EsSalud', 'SUNAT'],
        correctAnswer: 2,
        explanation:
          'EsSalud (Seguro Social de Salud) es la institución que brinda cobertura de salud.',
      },
      {
        id: 4,
        question: '¿Cuál es el porcentaje de aporte del trabajador en la ONP?',
        options: ['9%', '10%', '13%', '15%'],
        correctAnswer: 2,
        explanation: 'En el sistema ONP, el trabajador aporta el 13% de su remuneración.',
      },
      {
        id: 5,
        question: '¿Qué beneficio se deposita dos veces al año en mayo y noviembre?',
        options: ['Gratificaciones', 'CTS', 'Vacaciones', 'Utilidades'],
        correctAnswer: 1,
        explanation:
          'La CTS (Compensación por Tiempo de Servicios) se deposita semestralmente en mayo y noviembre.',
      },
    ],
  },
  {
    id: 4,
    title: 'Mercado Laboral',
    introduction:
      'El mercado laboral es el espacio donde se encuentran la oferta de trabajadores y la demanda de empleadores. Comprender su funcionamiento es clave para una inserción laboral exitosa.',
    subTopics: [
      {
        id: '4.1',
        title: 'Concepto de Mercado Laboral',
        content:
          'El mercado laboral o mercado de trabajo es el entorno económico donde confluyen dos actores principales: los trabajadores que ofrecen su fuerza laboral (oferta) y las empresas que necesitan contratar personal (demanda). Este mercado está influenciado por factores como: el crecimiento económico del país, el nivel educativo de la población, las innovaciones tecnológicas, las políticas gubernamentales, las necesidades de las industrias, y las condiciones sociales. Un mercado laboral saludable se caracteriza por bajas tasas de desempleo, salarios dignos y oportunidades de crecimiento profesional.',
      },
      {
        id: '4.2',
        title: 'Demanda Laboral',
        content:
          'La demanda laboral se refiere a la cantidad de trabajadores que las empresas y organizaciones necesitan contratar. Factores que influyen en la demanda: crecimiento de las empresas, expansión de nuevos mercados, innovación tecnológica que requiere nuevas habilidades, políticas de inversión pública y privada, y estacionalidad de ciertos sectores (turismo, agricultura, retail). Los sectores con mayor demanda actualmente incluyen: tecnología e informática, salud y farmacéutica, comercio electrónico, servicios financieros, construcción, educación, y logística. Las empresas buscan profesionales con habilidades técnicas específicas y también con competencias blandas como trabajo en equipo y adaptabilidad.',
      },
      {
        id: '4.3',
        title: 'Oferta Laboral',
        content:
          'La oferta laboral es la cantidad de personas dispuestas a trabajar y que buscan empleo activamente. Está determinada por: el tamaño de la población en edad de trabajar, el nivel educativo y capacitación, las expectativas salariales, las condiciones laborales ofrecidas, y la disponibilidad geográfica. Los trabajadores ofrecen diferentes tipos de servicios: mano de obra calificada (profesionales con estudios superiores), mano de obra técnica (con formación especializada), y mano de obra no calificada. Para aumentar tu empleabilidad en la oferta laboral debes: actualizarte constantemente, desarrollar habilidades digitales, aprender idiomas, obtener certificaciones, y construir una red de contactos profesionales.',
      },
    ],
    resources: [
      'Informes del INEI sobre empleo en Perú',
      'Estadísticas del Ministerio de Trabajo',
      'Portal de Empleos del Estado Peruano',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué es el mercado laboral?',
        options: [
          'Un lugar físico donde se contrata personal',
          'El espacio donde confluyen la oferta de trabajadores y la demanda de empleadores',
          'Una oficina del gobierno',
          'Un sindicato de trabajadores',
        ],
        correctAnswer: 1,
        explanation:
          'El mercado laboral es el entorno económico donde se encuentran trabajadores (oferta) y empleadores (demanda).',
      },
      {
        id: 2,
        question: '¿Cuál de estos factores NO influye en la demanda laboral?',
        options: [
          'Crecimiento de las empresas',
          'Innovación tecnológica',
          'Color de uniforme de los trabajadores',
          'Políticas de inversión',
        ],
        correctAnswer: 2,
        explanation:
          'El color del uniforme no es un factor que influya en la demanda laboral de las empresas.',
      },
      {
        id: 3,
        question: '¿Qué sector tiene actualmente alta demanda laboral?',
        options: [
          'Tecnología e informática',
          'Telegrafía',
          'Cerámica artesanal',
          'Ninguno de los anteriores',
        ],
        correctAnswer: 0,
        explanation:
          'El sector de tecnología e informática es uno de los que tiene mayor demanda laboral actualmente.',
      },
      {
        id: 4,
        question: '¿Qué determina la oferta laboral?',
        options: [
          'Solo el salario mínimo',
          'Solo la edad de las personas',
          'Población en edad de trabajar, nivel educativo, expectativas salariales, entre otros',
          'Solo las políticas del gobierno',
        ],
        correctAnswer: 2,
        explanation:
          'La oferta laboral está determinada por múltiples factores como población, educación, expectativas y condiciones.',
      },
      {
        id: 5,
        question: '¿Cómo puedes aumentar tu empleabilidad?',
        options: [
          'Esperar que las empresas te busquen',
          'Actualizarte, desarrollar habilidades, aprender idiomas y obtener certificaciones',
          'Cambiar de profesión constantemente',
          'Solo enviar currículums sin prepararte',
        ],
        correctAnswer: 1,
        explanation:
          'Aumentas tu empleabilidad mediante actualización constante, desarrollo de habilidades y certificaciones.',
      },
    ],
  },
  {
    id: 5,
    title: 'FODA y Marketing Personal',
    introduction:
      'El análisis FODA personal y el marketing personal son herramientas esenciales para destacar en el mercado laboral y construir una marca profesional sólida.',
    subTopics: [
      {
        id: '5.1',
        title: 'Análisis FODA Personal',
        content:
          'El FODA es una herramienta de análisis que te permite identificar: FORTALEZAS (características internas positivas): habilidades, conocimientos, experiencia, actitudes, certificaciones. OPORTUNIDADES (factores externos favorables): tendencias del mercado, crecimiento de sectores, programas de capacitación, contactos profesionales. DEBILIDADES (características internas negativas): falta de experiencia, carencias de conocimientos, hábitos contraproducentes. AMENAZAS (factores externos desfavorables): alta competencia, crisis económicas, automatización de puestos. Realizar un FODA personal te ayuda a conocerte mejor, identificar áreas de mejora, aprovechar oportunidades y prepararte ante amenazas.',
      },
      {
        id: '5.2',
        title: 'Marketing Personal - Concepto',
        content:
          'El marketing personal es el conjunto de estrategias que utilizas para promocionarte profesionalmente, destacar tus competencias y construir una marca personal sólida. Consiste en aplicar principios del marketing comercial a tu perfil profesional. Objetivos del marketing personal: diferenciarte de otros candidatos, comunicar tu propuesta de valor, generar una percepción positiva, construir una red de contactos (networking), y aumentar tus oportunidades laborales. Tu marca personal es cómo te perciben los demás en el ámbito profesional: tus valores, habilidades, reputación y la impresión que dejas.',
      },
      {
        id: '5.3',
        title: 'Las 4 P del Marketing Personal',
        content:
          '1) PRODUCTO (tú mismo): tus habilidades, conocimientos, experiencia, valores, actitudes. Define qué te hace único. 2) PRECIO (tu valor): el salario o compensación que mereces según tu preparación y experiencia. Conoce tu valor de mercado. 3) PLAZA (dónde te posicionas): los canales donde te das a conocer: LinkedIn, portales de empleo, eventos de networking, ferias laborales, redes sociales profesionales. 4) PROMOCIÓN (cómo te das a conocer): tu CV, carta de presentación, perfil en redes, participación en eventos, publicaciones profesionales, recomendaciones. Trabajar estas 4 P de manera estratégica aumenta significativamente tus posibilidades de éxito laboral.',
      },
    ],
    resources: [
      'Plantilla de Análisis FODA Personal',
      'Guía de Construcción de Marca Personal',
      'Ejemplos de Marketing Personal Exitoso',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué significa FODA?',
        options: [
          'Fortalezas, Objetivos, Debilidades, Amenazas',
          'Fortalezas, Oportunidades, Debilidades, Amenazas',
          'Fuerza, Objetivos, Desarrollo, Actitudes',
          'Factores, Operaciones, Datos, Análisis',
        ],
        correctAnswer: 1,
        explanation:
          'FODA significa Fortalezas, Oportunidades, Debilidades y Amenazas. Es una herramienta de análisis estratégico.',
      },
      {
        id: 2,
        question: '¿Cuál de estos es un ejemplo de FORTALEZA personal?',
        options: [
          'Alta competencia en el mercado',
          'Dominio de idiomas extranjeros',
          'Crisis económica',
          'Falta de experiencia',
        ],
        correctAnswer: 1,
        explanation:
          'El dominio de idiomas extranjeros es una fortaleza (característica interna positiva).',
      },
      {
        id: 3,
        question: '¿Qué es el marketing personal?',
        options: [
          'Vender productos por internet',
          'Estrategias para promocionarte profesionalmente',
          'Crear una empresa propia',
          'Hacer publicidad en redes sociales',
        ],
        correctAnswer: 1,
        explanation:
          'El marketing personal son estrategias para promocionarte profesionalmente y destacar tus competencias.',
      },
      {
        id: 4,
        question: 'En las 4 P del marketing personal, ¿qué representa "PRODUCTO"?',
        options: [
          'Los productos que vendes',
          'Tú mismo: tus habilidades y conocimientos',
          'Tu salario',
          'Las empresas donde trabajas',
        ],
        correctAnswer: 1,
        explanation:
          'En marketing personal, el PRODUCTO eres tú mismo con tus habilidades, conocimientos y experiencia.',
      },
      {
        id: 5,
        question: '¿Cuál es un ejemplo de "PLAZA" en marketing personal?',
        options: [
          'Tu experiencia laboral',
          'Tu salario esperado',
          'LinkedIn y portales de empleo',
          'Tus debilidades',
        ],
        correctAnswer: 2,
        explanation:
          'La PLAZA son los canales donde te posicionas, como LinkedIn, portales de empleo y eventos de networking.',
      },
    ],
  },
  {
    id: 6,
    title: 'Currículum Vitae',
    introduction:
      'El Currículum Vitae (CV) es tu carta de presentación profesional. Un CV bien elaborado es fundamental para causar una buena primera impresión y acceder a entrevistas laborales.',
    subTopics: [
      {
        id: '6.1',
        title: 'Concepto de Currículum Vitae',
        content:
          'El Currículum Vitae (del latín "carrera de la vida") es un documento que resume tu formación académica, experiencia profesional, habilidades y logros relevantes. Es la primera herramienta que utilizan los reclutadores para evaluar tu perfil profesional. Un buen CV debe ser: claro y conciso (máximo 2 páginas), actualizado, honesto, adaptado al puesto que solicitas, visualmente atractivo pero profesional, sin errores ortográficos ni gramaticales, y debe resaltar tus logros cuantificables. El objetivo del CV no es conseguir el trabajo, sino conseguir una entrevista.',
      },
      {
        id: '6.2',
        title: 'Partes o Estructura del CV',
        content:
          'Un CV completo incluye: 1) DATOS PERSONALES: nombre completo, profesión u objetivo, teléfono, correo profesional, ciudad, LinkedIn (opcional). 2) PERFIL PROFESIONAL: resumen breve de 3-4 líneas sobre ti. 3) EXPERIENCIA LABORAL: puestos en orden cronológico inverso (del más reciente al más antiguo), nombre de empresa, fechas, funciones y logros. 4) FORMACIÓN ACADÉMICA: estudios superiores, técnicos, secundarios. 5) HABILIDADES: técnicas (software, idiomas) y blandas (liderazgo, trabajo en equipo). 6) CURSOS Y CERTIFICACIONES: capacitaciones relevantes. 7) INFORMACIÓN ADICIONAL (opcional): voluntariados, publicaciones, reconocimientos.',
      },
      {
        id: '6.3',
        title: 'Errores Comunes en el CV',
        content:
          'Errores que debes evitar: 1) Información desactualizada o falsa. 2) Errores ortográficos y gramaticales. 3) Usar correos electrónicos poco profesionales (ejemplo@hotmail.com en vez de nombre.apellido@gmail.com). 4) CV demasiado extenso (más de 2 páginas sin experiencia que lo justifique). 5) Diseño recargado con muchos colores y fuentes. 6) Incluir información irrelevante (estado civil, número de DNI, foto no profesional). 7) No adaptar el CV al puesto. 8) Listar tareas en vez de logros. 9) Usar primera persona ("Yo desarrollé..."). 10) No incluir palabras clave del puesto. 11) Formato inadecuado (PDF es mejor que Word).',
      },
    ],
    resources: [
      'Plantilla de CV Profesional',
      'Plantilla de CV Creativo',
      'Ejemplos de Perfiles Profesionales',
      'Lista de Verbos de Acción para CV',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Cuál es el objetivo principal del CV?',
        options: [
          'Conseguir el trabajo directamente',
          'Conseguir una entrevista laboral',
          'Mostrar toda tu vida personal',
          'Tener un documento largo y detallado',
        ],
        correctAnswer: 1,
        explanation:
          'El objetivo del CV es conseguir una entrevista, no el trabajo en sí. El trabajo se consigue en la entrevista.',
      },
      {
        id: 2,
        question: '¿Cuál es la extensión recomendada para un CV?',
        options: [
          '5 páginas o más',
          'Máximo 2 páginas',
          'Solo 1 párrafo',
          'No importa la extensión',
        ],
        correctAnswer: 1,
        explanation:
          'Un CV debe ser conciso, idealmente de máximo 2 páginas, resaltando lo más relevante.',
      },
      {
        id: 3,
        question: '¿En qué orden debe presentarse la experiencia laboral?',
        options: [
          'Del más antiguo al más reciente',
          'Del más reciente al más antiguo (cronológico inverso)',
          'Orden alfabético por empresa',
          'Al azar',
        ],
        correctAnswer: 1,
        explanation:
          'La experiencia laboral debe presentarse en orden cronológico inverso, comenzando por el trabajo más reciente.',
      },
      {
        id: 4,
        question: '¿Cuál de estos es un error común en el CV?',
        options: [
          'Usar formato PDF',
          'Incluir logros cuantificables',
          'Tener errores ortográficos',
          'Adaptar el CV al puesto',
        ],
        correctAnswer: 2,
        explanation:
          'Los errores ortográficos son un error grave que puede descalificarte inmediatamente.',
      },
      {
        id: 5,
        question: '¿Qué tipo de información NO debe incluirse en el CV?',
        options: [
          'Experiencia laboral relevante',
          'Formación académica',
          'Estado civil y número de DNI',
          'Habilidades profesionales',
        ],
        correctAnswer: 2,
        explanation:
          'Información como estado civil y número de DNI no son necesarias y pueden ocupar espacio valioso.',
      },
    ],
  },
  {
    id: 7,
    title: 'Búsqueda de Empleo',
    introduction:
      'La búsqueda de empleo requiere estrategia, persistencia y el uso adecuado de múltiples herramientas y canales. Conocer las diferentes vías para encontrar oportunidades laborales aumenta significativamente tus posibilidades de éxito.',
    subTopics: [
      {
        id: '7.1',
        title: 'Estrategias de Búsqueda',
        content:
          'Una búsqueda efectiva combina múltiples estrategias: 1) Define tu objetivo profesional: qué tipo de trabajo buscas, en qué sector, qué funciones. 2) Actualiza tus herramientas: CV, LinkedIn, portafolio. 3) Investiga el mercado: empresas de tu interés, salarios promedio, requisitos. 4) Usa múltiples canales simultáneamente. 5) Networking: el 70% de empleos se consiguen por contactos. 6) Personaliza cada postulación. 7) Prepárate para entrevistas. 8) Haz seguimiento de tus aplicaciones. 9) Mantén una rutina diaria de búsqueda. 10) Desarrolla habilidades mientras buscas.',
      },
      {
        id: '7.2',
        title: 'Portales de Empleo (Internet)',
        content:
          'Principales portales en Perú: COMPUTRABAJO (www.computrabajo.com.pe): uno de los más grandes, miles de ofertas. BUMERAN (www.bumeran.com.pe): amplia variedad de sectores. LABORUM (www.laborum.pe): empleos calificados. INDEED (pe.indeed.com): buscador global. LINKEDIN (www.linkedin.com): red profesional esencial. APTITUS (aptitus.com): del Diario El Comercio. Consejos: crea alertas de empleo, actualiza tu perfil regularmente, postula temprano a las ofertas, personaliza tu carta de presentación, usa palabras clave relevantes en tu perfil.',
      },
      {
        id: '7.3',
        title: 'Organismos Públicos',
        content:
          'El Estado peruano ofrece servicios gratuitos de empleo: PROGRAMA TRABAJA PERÚ (www.trabajaperu.gob.pe): portal oficial del Ministerio de Trabajo. Ofrece: bolsa de trabajo, orientación vocacional, talleres de empleabilidad, ferias laborales. SERVIR (www.servir.gob.pe): empleos en el sector público. Convocatorias CAS, CAP y otros. EMPLEOS PERÚ: aplicativo para buscar trabajo en entidades del Estado. MINISTERIO DE TRABAJO: ofrece capacitaciones gratuitas, certificaciones y programas de inserción laboral. Ventajas: servicios gratuitos, orientación profesional, capacitaciones certificadas.',
      },
      {
        id: '7.4',
        title: 'Otras Herramientas y Cultura Laboral',
        content:
          'NETWORKING: asiste a eventos, ferias laborales, charlas profesionales. Conecta con excompañeros, profesores, familiares. REDES SOCIALES: mantén perfiles profesionales. Participa en grupos de tu sector. POSTULACIÓN DIRECTA: envía tu CV directamente a empresas aunque no tengan avisos. AGENCIAS DE EMPLEO: empresas especializadas en reclutamiento. CULTURA LABORAL PERUANA: la puntualidad es valorada, la presentación personal importa, la actitud positiva es clave, el respeto y la cordialidad son fundamentales, la adaptabilidad es muy valorada.',
      },
    ],
    resources: [
      'Lista de Portales de Empleo en Perú',
      'Guía de Networking Profesional',
      'Plantilla de Carta de Presentación',
      'Preguntas Frecuentes en Entrevistas',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué porcentaje de empleos se consigue aproximadamente por networking?',
        options: ['20%', '40%', '70%', '90%'],
        correctAnswer: 2,
        explanation:
          'Aproximadamente el 70% de los empleos se consiguen a través de contactos y networking.',
      },
      {
        id: 2,
        question: '¿Cuál es el portal oficial del Ministerio de Trabajo para búsqueda de empleo?',
        options: ['LinkedIn', 'Computrabajo', 'Trabaja Perú', 'Facebook'],
        correctAnswer: 2,
        explanation:
          'Trabaja Perú (www.trabajaperu.gob.pe) es el portal oficial del Ministerio de Trabajo.',
      },
      {
        id: 3,
        question: '¿Qué plataforma es esencial para el networking profesional?',
        options: ['Instagram', 'TikTok', 'LinkedIn', 'Snapchat'],
        correctAnswer: 2,
        explanation: 'LinkedIn es la red social profesional más importante para networking y búsqueda de empleo.',
      },
      {
        id: 4,
        question: '¿Cuál de estas NO es una buena práctica en la búsqueda de empleo?',
        options: [
          'Personalizar cada postulación',
          'Usar múltiples canales',
          'Enviar el mismo CV genérico a todas las empresas',
          'Hacer seguimiento de aplicaciones',
        ],
        correctAnswer: 2,
        explanation:
          'Enviar el mismo CV genérico a todas las empresas es un error. Debes personalizar cada postulación.',
      },
      {
        id: 5,
        question: '¿Qué servicio NO ofrece el programa Trabaja Perú?',
        options: [
          'Bolsa de trabajo',
          'Orientación vocacional',
          'Préstamos bancarios',
          'Talleres de empleabilidad',
        ],
        correctAnswer: 2,
        explanation:
          'Trabaja Perú no ofrece préstamos bancarios. Sus servicios son orientación, bolsa de trabajo y capacitaciones.',
      },
    ],
  },
  {
    id: 8,
    title: 'Riesgos Laborales',
    introduction:
      'Los riesgos laborales son situaciones o condiciones que pueden causar daño a los trabajadores. Identificarlos y gestionarlos adecuadamente es fundamental para garantizar un ambiente de trabajo seguro.',
    subTopics: [
      {
        id: '8.1',
        title: 'Concepto de Riesgos Laborales',
        content:
          'El riesgo laboral es la probabilidad de que un trabajador sufra un daño derivado del trabajo. Comprende tanto enfermedades como accidentes. La Ley N° 29783, Ley de Seguridad y Salud en el Trabajo, obliga a los empleadores a garantizar condiciones seguras. Los riesgos pueden ser: físicos (ruido, temperaturas extremas, radiación), químicos (gases, vapores, sustancias tóxicas), biológicos (virus, bacterias, hongos), ergonómicos (posturas inadecuadas, movimientos repetitivos), psicosociales (estrés, acoso laboral), y mecánicos (maquinaria, herramientas). La prevención es responsabilidad compartida entre empleador y trabajador.',
      },
      {
        id: '8.2',
        title: 'Peligro vs Riesgo',
        content:
          'PELIGRO: es cualquier situación, acto o elemento con potencial de causar daño. Ejemplos: un piso mojado, un cable eléctrico expuesto, una escalera en mal estado, sustancias químicas inflamables. RIESGO: es la probabilidad de que ese peligro cause daño y la severidad del daño. Ejemplo: un piso mojado (peligro) tiene el riesgo de causar una caída que puede provocar una fractura (daño). El riesgo se calcula considerando: probabilidad de que ocurra + severidad del daño potencial. Esta distinción es clave para la prevención.',
      },
      {
        id: '8.3',
        title: 'Seguridad y Prevención',
        content:
          'SEGURIDAD LABORAL: conjunto de medidas para proteger al trabajador. Incluye: uso de EPP (Equipos de Protección Personal): casco, guantes, lentes, arnés, etc. Señalización adecuada: zonas de peligro, salidas de emergencia, rutas de evacuación. Capacitación constante. Mantenimiento de equipos y maquinarias. PREVENCIÓN: identificar peligros antes de que causen daño. Herramientas: Inspecciones regulares, matriz IPERC (Identificación de Peligros, Evaluación de Riesgos y Controles), reportes de actos y condiciones inseguras, simulacros de emergencia, comités de seguridad.',
      },
      {
        id: '8.4',
        title: 'Accidentes e Investigación',
        content:
          'ACCIDENTE LABORAL: suceso repentino que causa lesión al trabajador en el ejercicio de su trabajo o a consecuencia de él. Puede ser leve, incapacitante o mortal. ACTO INSEGURO: acción peligrosa del trabajador (no usar EPP, operar sin autorización, etc.). CONDICIÓN INSEGURA: situación peligrosa en el ambiente (máquina sin protección, piso resbaladizo, mala iluminación). INVESTIGACIÓN: todo accidente debe investigarse para: determinar causas, implementar medidas correctivas, evitar repetición. HERRAMIENTAS DE GESTIÓN: IPERC, auditorías de seguridad, indicadores (índice de frecuencia, severidad), planes de emergencia.',
      },
    ],
    resources: [
      'Ley N° 29783 - Ley de Seguridad y Salud en el Trabajo',
      'Guía de Identificación de Peligros y Riesgos',
      'Manual de Uso de EPP',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué es un peligro laboral?',
        options: [
          'La probabilidad de que ocurra un daño',
          'Cualquier situación con potencial de causar daño',
          'Un accidente que ya ocurrió',
          'El uso de EPP',
        ],
        correctAnswer: 1,
        explanation:
          'Un peligro es cualquier situación, acto o elemento con potencial de causar daño.',
      },
      {
        id: 2,
        question: '¿Qué significan las siglas EPP?',
        options: [
          'Equipos de Protección Personal',
          'Empresas Públicas Peruanas',
          'Elementos de Prevención Policial',
          'Evaluación de Peligros Potenciales',
        ],
        correctAnswer: 0,
        explanation:
          'EPP significa Equipos de Protección Personal (casco, guantes, lentes, etc.).',
      },
      {
        id: 3,
        question: '¿Cuál es un ejemplo de acto inseguro?',
        options: [
          'Una máquina sin protección',
          'Piso mojado sin señalizar',
          'No usar el casco de seguridad obligatorio',
          'Mala iluminación en el área',
        ],
        correctAnswer: 2,
        explanation:
          'No usar el casco de seguridad es un acto inseguro (acción peligrosa del trabajador).',
      },
      {
        id: 4,
        question: '¿Qué ley peruana regula la Seguridad y Salud en el Trabajo?',
        options: [
          'Ley N° 29783',
          'Ley N° 19990',
          'Ley N° 003-97-TR',
          'Ley N° 28015',
        ],
        correctAnswer: 0,
        explanation: 'La Ley N° 29783 es la Ley de Seguridad y Salud en el Trabajo.',
      },
      {
        id: 5,
        question: '¿Cuál NO es un tipo de riesgo laboral?',
        options: [
          'Riesgo físico',
          'Riesgo químico',
          'Riesgo ergonómico',
          'Riesgo financiero personal',
        ],
        correctAnswer: 3,
        explanation:
          'El riesgo financiero personal no es un tipo de riesgo laboral. Los riesgos laborales son físicos, químicos, biológicos, ergonómicos, psicosociales y mecánicos.',
      },
    ],
  },
  {
    id: 9,
    title: 'Enfermedades Laborales',
    introduction:
      'Las enfermedades laborales son patologías que se contraen como resultado directo del trabajo que realiza una persona. A diferencia de los accidentes, se desarrollan gradualmente.',
    subTopics: [
      {
        id: '9.1',
        title: 'Concepto de Enfermedad Laboral',
        content:
          'Una enfermedad laboral u ocupacional es aquella causada directamente por el ejercicio del trabajo que realiza una persona, y que puede producir incapacidad o muerte. Se diferencia del accidente en que se desarrolla de forma gradual y progresiva. Características: es consecuencia directa de la actividad laboral, se desarrolla con el tiempo (no es súbita), está relacionada con factores de riesgo específicos del trabajo, puede ser prevenible con medidas adecuadas. En Perú, EsSalud cubre las enfermedades ocupacionales y el empleador tiene la obligación de prevenir su aparición mediante la implementación de medidas de seguridad y salud ocupacional.',
      },
      {
        id: '9.2',
        title: 'Tipos de Enfermedades Laborales',
        content:
          '1) POR AGENTES FÍSICOS: hipoacusia (pérdida auditiva por ruido), cataratas por radiación, enfermedades por vibraciones. 2) POR AGENTES QUÍMICOS: intoxicaciones, dermatitis por contacto con químicos, asma ocupacional, silicosis (polvo de sílice). 3) POR AGENTES BIOLÓGICOS: tuberculosis (personal de salud), hepatitis, infecciones. 4) ERGONÓMICAS: síndrome del túnel carpiano, lumbalgias, tendinitis, lesiones por esfuerzo repetitivo. 5) PSICOSOCIALES: estrés laboral crónico, síndrome de burnout, depresión, ansiedad. 6) RESPIRATORIAS: asbestosis, neumoconiosis, bronquitis crónica.',
      },
      {
        id: '9.3',
        title: 'Prevención de Enfermedades Laborales',
        content:
          'Medidas de prevención: EVALUACIÓN DE RIESGOS: identificar factores de riesgo en cada puesto. CONTROLES DE INGENIERÍA: ventilación adecuada, insonorización, sistemas de extracción. EPP ADECUADO: mascarillas, protectores auditivos, guantes especializados. PAUSAS ACTIVAS: ejercicios breves cada cierta cantidad de tiempo. ROTACIÓN DE PUESTOS: evitar exposición prolongada. CAPACITACIÓN: entrenar a trabajadores sobre riesgos y prevención. VIGILANCIA MÉDICA: exámenes médicos periódicos. ERGONOMÍA: diseño adecuado de puestos de trabajo. AMBIENTE SALUDABLE: buena iluminación, temperatura adecuada, espacios limpios.',
      },
    ],
    resources: [
      'Lista de Enfermedades Ocupacionales Reconocidas',
      'Guía de Pausas Activas en el Trabajo',
      'Manual de Ergonomía Laboral',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué diferencia a una enfermedad laboral de un accidente laboral?',
        options: [
          'La enfermedad es súbita, el accidente es gradual',
          'La enfermedad se desarrolla gradualmente, el accidente es súbito',
          'No hay diferencia',
          'La enfermedad solo afecta a oficinistas',
        ],
        correctAnswer: 1,
        explanation:
          'La enfermedad laboral se desarrolla gradualmente con el tiempo, mientras que el accidente ocurre de forma súbita.',
      },
      {
        id: 2,
        question: '¿Cuál es un ejemplo de enfermedad laboral ergonómica?',
        options: [
          'Tuberculosis',
          'Síndrome del túnel carpiano',
          'Intoxicación química',
          'Hipoacusia',
        ],
        correctAnswer: 1,
        explanation:
          'El síndrome del túnel carpiano es una enfermedad ergonómica causada por movimientos repetitivos.',
      },
      {
        id: 3,
        question: '¿Qué personal tiene mayor riesgo de contraer tuberculosis laboral?',
        options: [
          'Oficinistas',
          'Personal de salud',
          'Vendedores',
          'Contadores',
        ],
        correctAnswer: 1,
        explanation:
          'El personal de salud tiene mayor riesgo de contraer tuberculosis por exposición a pacientes infectados.',
      },
      {
        id: 4,
        question: '¿Qué son las pausas activas?',
        options: [
          'Vacaciones anuales',
          'Ejercicios breves durante la jornada laboral',
          'Tiempo de almuerzo',
          'Reuniones de trabajo',
        ],
        correctAnswer: 1,
        explanation:
          'Las pausas activas son ejercicios breves que se realizan durante la jornada para prevenir lesiones y fatiga.',
      },
      {
        id: 5,
        question: '¿Cuál es una medida de prevención de enfermedades respiratorias laborales?',
        options: [
          'Trabajar más rápido',
          'Usar sistemas de ventilación y mascarillas',
          'Ignorar el polvo',
          'No hacer exámenes médicos',
        ],
        correctAnswer: 1,
        explanation:
          'Los sistemas de ventilación adecuada y el uso de mascarillas son esenciales para prevenir enfermedades respiratorias.',
      },
    ],
  },
  {
    id: 10,
    title: 'Ergonomía y Salud Ocupacional',
    introduction:
      'La ergonomía y la salud ocupacional buscan adaptar el trabajo a las capacidades humanas, promoviendo el bienestar y previniendo lesiones y enfermedades relacionadas con la actividad laboral.',
    subTopics: [
      {
        id: '10.1',
        title: 'Concepto de Ergonomía',
        content:
          'La ergonomía es la ciencia que estudia la relación entre el trabajador y su entorno laboral, buscando adaptar el trabajo a las capacidades y limitaciones humanas. Objetivos: prevenir lesiones y enfermedades, mejorar la eficiencia y productividad, aumentar el confort y satisfacción laboral, reducir el cansancio y fatiga. Principios ergonómicos: diseño adecuado de puestos de trabajo (altura, iluminación, espacio), herramientas y equipos apropiados, posturas correctas, movimientos eficientes, distribución adecuada de cargas, tiempos de descanso apropiados. Una buena ergonomía beneficia tanto al trabajador (salud, comodidad) como al empleador (mayor productividad, menos ausentismo).',
      },
      {
        id: '10.2',
        title: 'Salud Ocupacional',
        content:
          'La salud ocupacional es el conjunto de actividades multidisciplinarias destinadas a promover y proteger la salud de los trabajadores. Según la OMS, busca mantener el más alto grado de bienestar físico, mental y social. Componentes: PREVENCIÓN: identificar y controlar riesgos. PROMOCIÓN: fomentar hábitos saludables. VIGILANCIA: monitoreo continuo de la salud. REHABILITACIÓN: recuperación tras lesiones o enfermedades. Áreas de acción: exámenes médicos ocupacionales (pre-empleo, periódicos, de retiro), programas de vigilancia epidemiológica, promoción de estilos de vida saludable, gestión de incapacidades, readaptación laboral.',
      },
      {
        id: '10.3',
        title: 'Aplicaciones Prácticas',
        content:
          'ERGONOMÍA EN OFICINAS: silla ajustable con soporte lumbar, monitor a la altura de los ojos, teclado y mouse a distancia cómoda, iluminación adecuada sin reflejos, pausas cada hora. ERGONOMÍA INDUSTRIAL: diseño de líneas de producción que minimicen esfuerzos, herramientas que reduzcan vibración, sistemas de elevación de cargas, rotación de tareas repetitivas. ERGONOMÍA COGNITIVA: distribución lógica de información, sistemas intuitivos, reducción de carga mental, prevención del estrés. SEÑALES DE PROBLEMAS ERGONÓMICOS: dolor muscular frecuente, fatiga excesiva, disminución de productividad, aumento de errores, ausentismo.',
      },
    ],
    resources: [
      'Guía de Ergonomía en Oficinas',
      'Manual de Posturas Correctas',
      'Ejercicios de Estiramiento Laboral',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué es la ergonomía?',
        options: [
          'El estudio de enfermedades',
          'La ciencia que adapta el trabajo a las capacidades humanas',
          'Un tipo de ejercicio físico',
          'Una herramienta de trabajo',
        ],
        correctAnswer: 1,
        explanation:
          'La ergonomía es la ciencia que estudia y adapta el trabajo a las capacidades y limitaciones humanas.',
      },
      {
        id: 2,
        question: '¿Cuál es una característica de una buena ergonomía de oficina?',
        options: [
          'Monitor por debajo del nivel de los ojos',
          'Silla sin soporte lumbar',
          'Monitor a la altura de los ojos',
          'Trabajar sin pausas',
        ],
        correctAnswer: 2,
        explanation:
          'El monitor debe estar a la altura de los ojos para evitar tensión en el cuello y la espalda.',
      },
      {
        id: 3,
        question: '¿Cada cuánto tiempo se recomienda hacer pausas en trabajo de oficina?',
        options: [
          'Cada 15 minutos',
          'Cada hora',
          'Cada 4 horas',
          'No son necesarias las pausas',
        ],
        correctAnswer: 1,
        explanation:
          'Se recomienda hacer pausas breves cada hora para prevenir fatiga y lesiones por esfuerzo repetitivo.',
      },
      {
        id: 4,
        question: '¿Qué busca la salud ocupacional según la OMS?',
        options: [
          'Solo prevenir accidentes',
          'Mantener el más alto grado de bienestar físico, mental y social',
          'Solo curar enfermedades',
          'Aumentar las horas de trabajo',
        ],
        correctAnswer: 1,
        explanation:
          'La salud ocupacional busca mantener el más alto grado de bienestar físico, mental y social de los trabajadores.',
      },
      {
        id: 5,
        question: '¿Cuál NO es un beneficio de la ergonomía?',
        options: [
          'Prevenir lesiones',
          'Aumentar la productividad',
          'Reducir el ausentismo',
          'Aumentar las enfermedades laborales',
        ],
        correctAnswer: 3,
        explanation:
          'La ergonomía reduce, no aumenta, las enfermedades laborales. Ese es uno de sus principales objetivos.',
      },
    ],
  },
  {
    id: 11,
    title: 'Primeros Auxilios',
    introduction:
      'Los primeros auxilios son la atención inmediata y temporal que se brinda a una persona que ha sufrido un accidente o enfermedad súbita, antes de la llegada de personal médico especializado.',
    subTopics: [
      {
        id: '11.1',
        title: 'Concepto de Primeros Auxilios',
        content:
          'Los primeros auxilios son los cuidados inmediatos, adecuados y provisionales que se prestan a una persona accidentada o con enfermedad repentina, en el lugar de los hechos, antes de ser atendida por personal médico. Objetivos: conservar la vida, evitar complicaciones físicas y psicológicas, ayudar a la recuperación, asegurar el traslado adecuado. Principios básicos (PAS): P - PROTEGER: asegurar que el lugar sea seguro para ti, la víctima y otros. A - AVISAR: llamar a emergencias (911 o 105 en Perú). S - SOCORRER: atender a la víctima sin poner en riesgo tu seguridad. IMPORTANTE: nunca actuar sin conocimiento; una mala intervención puede empeorar la situación.',
      },
      {
        id: '11.2',
        title: 'Tipos de Emergencias y Respuestas',
        content:
          'HEMORRAGIAS: presión directa sobre la herida con tela limpia. Elevar la extremidad. No quitar la tela si se empapa, agregar más encima. QUEMADURAS: enfriar con agua (no hielo) por 10-20 minutos. No reventar ampollas. Cubrir con gasa estéril. FRACTURAS: inmovilizar la zona sin mover. No intentar acomodar el hueso. Aplicar hielo (sin contacto directo). ATRAGANTAMIENTO: maniobra de Heimlich. Golpes en la espalda entre omóplatos. RCP (Reanimación Cardiopulmonar): solo si estás capacitado. 30 compresiones, 2 respiraciones. DESMAYO: acostar a la persona, elevar las piernas, aflojar ropa ajustada.',
      },
      {
        id: '11.3',
        title: 'Botiquín y Preparación',
        content:
          'Todo lugar de trabajo debe tener un BOTIQUÍN DE PRIMEROS AUXILIOS con: Material de curación: gasas estériles, vendas, esparadrapo, algodón, tijeras, pinzas. Antisépticos: alcohol, agua oxigenada, yodopovidona. Medicamentos básicos: analgésicos, antiinflamatorios, antialérgicos (con indicación médica). Otros: termómetro, guantes descartables, mascarilla de RCP, linterna, manual de primeros auxilios, números de emergencia. CAPACITACIÓN: las empresas deben capacitar a brigadas de primeros auxilios. Los trabajadores deben conocer ubicación del botiquín y números de emergencia. SIMULACROS regulares de evacuación y atención de emergencias.',
      },
    ],
    resources: [
      'Manual de Primeros Auxilios Cruz Roja',
      'Guía de RCP Básico',
      'Contenido Obligatorio del Botiquín Laboral',
    ],
    quiz: [
      {
        id: 1,
        question: '¿Qué significa PAS en primeros auxilios?',
        options: [
          'Prevenir, Auxiliar, Salvar',
          'Proteger, Avisar, Socorrer',
          'Primero, Atender, Seguir',
          'Paciente, Ambulancia, Socorro',
        ],
        correctAnswer: 1,
        explanation:
          'PAS significa Proteger (el lugar), Avisar (a emergencias) y Socorrer (a la víctima).',
      },
      {
        id: 2,
        question: '¿Qué hacer ante una hemorragia externa?',
        options: [
          'Quitar la tela si se empapa de sangre',
          'Aplicar presión directa con tela limpia',
          'Mover constantemente la herida',
          'Aplicar agua caliente',
        ],
        correctAnswer: 1,
        explanation:
          'Se debe aplicar presión directa sobre la herida con una tela limpia para detener la hemorragia.',
      },
      {
        id: 3,
        question: '¿Cuál es el número de emergencias general en Perú?',
        options: ['911', '105', '116', 'Ambos 911 y 105'],
        correctAnswer: 3,
        explanation: 'En Perú se puede llamar al 911 (emergencias general) o al 105 (bomberos/ambulancia).',
      },
      {
        id: 4,
        question: '¿Qué hacer ante una quemadura?',
        options: [
          'Aplicar hielo directamente',
          'Reventar las ampollas',
          'Enfriar con agua por 10-20 minutos',
          'Aplicar aceite o mantequilla',
        ],
        correctAnswer: 2,
        explanation:
          'Las quemaduras deben enfriarse con agua (no hielo) durante 10-20 minutos para reducir el daño.',
      },
      {
        id: 5,
        question: '¿Cuál NO debe estar en un botiquín de primeros auxilios?',
        options: [
          'Gasas estériles',
          'Alcohol',
          'Medicamentos vencidos',
          'Vendas',
        ],
        correctAnswer: 2,
        explanation:
          'Los medicamentos vencidos nunca deben estar en un botiquín; pueden ser inefectivos o dañinos.',
      },
    ],
  },
];
