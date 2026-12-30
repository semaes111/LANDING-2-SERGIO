export interface Room {
  id: string
  /** Dirección propia: https://diettissima.es/<slug>. Sin slug, la tarjeta lleva a href. */
  slug?: string
  /** Título y descripción para buscadores. {precio} se cambia por el importe vigente. */
  seoTitle?: string
  seoDescription?: string
  /** Respuesta directa al principio de la ficha. {precio} y {seguimiento} se cambian por los importes vigentes. */
  respuesta?: { q: string; a: string }
  title: string
  client: string
  img: string
  tagline: string
  description: string[]
  features: string[]
  /** Codigo del producto en la tabla diettissima_products */
  priceCode: string
  priceNote: string
  sqm: string
  occupancy: string
  bed: string
  /** Enlace externo: la tarjeta no abre ficha */
  href?: string
  /** Todavia no se puede contratar */
  pronto?: boolean
}

export const rooms: Room[] = [
  {
    id: '01',
    slug: 'reset-metabolico-90-dias',
    seoTitle: 'Reset Metabólico 90 días: programa médico | Diettissima',
    seoDescription:
      'Programa de 90 días para tratar la obesidad: 1 primera consulta, 4 seguimientos, plan de nutrición y app. {precio}, pago único. Presencial en El Ejido u online.',
    respuesta: {
      q: '¿Cuánto cuesta el Reset Metabólico 90 días?',
      a: 'Cuesta {precio}, en un pago único. Incluye 1 primera consulta, 4 seguimientos, un plan de nutrición individual y la app con recordatorios. Es presencial en El Ejido (Almería) u online. Los medicamentos no están incluidos.',
    },
    title: 'Reset Metabólico 90 días',
    client: 'Pacientes',
    img: '/images/program-reset.webp',
    tagline: 'Programa de 90 días para tratar la obesidad con seguimiento médico continuo.',
    description: [
      'Reset Metabólico 90 días es el programa principal de Diettissima. Empieza con una valoración médica completa y combina un plan de nutrición individual, seguimiento médico y apoyo de inteligencia artificial. Si hay un medicamento indicado, lo prescribe el médico y se compra aparte, en la farmacia y con receta.',
      'Incluye 1 primera consulta y 4 seguimientos, la app con recordatorios y la comunidad privada de pacientes.',
    ],
    features: [
      'Evaluación completa y plan individualizado',
      'Seguimiento médico continuo durante 90 días',
      'Acceso a app con recordatorios y adherencia',
      'Sesiones en directo con el equipo médico',
      'Comunidad privada de pacientes',
      'WhatsApp directo prioritario',
      'Telemedicina incluida',
      'Garantía de reembolso de 30 días',
    ],
    priceCode: 'reset_metabolico_90',
    priceNote: 'pago único, incluye 90 días',
    sqm: '90 días',
    occupancy: '1 paciente',
    bed: 'Online + Presencial',
  },
  {
    id: '02',
    slug: 'primera-consulta',
    seoTitle: 'Primera consulta de obesidad en El Ejido | Diettissima',
    seoDescription:
      'Historia clínica, valoración de tu caso y plan de tratamiento individual con el Dr. Sergio Martínez Escobar. {precio}. Presencial en El Ejido u online.',
    respuesta: {
      q: '¿Cuánto cuesta la primera consulta de obesidad?',
      a: 'Cuesta {precio}, presencial en El Ejido (Almería) u online. La hace el Dr. Sergio Martínez Escobar e incluye la historia clínica completa, la valoración de tu caso y un plan de tratamiento individual. Cada consulta de seguimiento cuesta {seguimiento}.',
    },
    title: 'Primera consulta',
    client: 'Pacientes',
    img: '/images/program-glp1.webp',
    tagline: 'Valoración médica completa para decidir contigo el tratamiento de la obesidad.',
    description: [
      'La primera consulta con el Dr. Sergio Martínez Escobar incluye la historia clínica completa, la valoración de tu caso y un plan de tratamiento individual. Si hay un medicamento indicado, te lo prescribe.',
      'Antes de venir rellenas un cuestionario clínico, con apoyo de inteligencia artificial, y el médico lo lee antes de verte. Sales con un plan de nutrición inicial. Los medicamentos no están incluidos: se compran en la farmacia con receta privada.',
    ],
    features: [
      'Consulta médica con Dr. Martínez Escobar',
      'Pre-evaluación IA gratuita',
      'Prescripción del tratamiento si está indicado',
      'Plan nutricional inicial personalizado',
      'Receta privada para farmacia',
      'WhatsApp directo para preguntas',
      'Seguimiento telefónico a 7 días',
    ],
    priceCode: 'primera_consulta',
    priceNote: 'primera visita',
    sqm: 'Consulta',
    occupancy: '1 paciente',
    bed: 'Presencial / Online',
  },
  {
    id: '03',
    slug: 'curso-de-nutricion-clinica',
    seoTitle: 'Curso de Nutrición Clínica (próximamente) | Diettissima',
    seoDescription:
      'Curso digital para aprender a comer desde la evidencia científica, sin dogmas ni dietas milagro. En preparación: todavía no se puede contratar.',
    respuesta: {
      q: '¿Ya se puede contratar el curso?',
      a: 'No, todavía está en preparación. Será un curso 100 % online para pacientes, con 12 módulos en vídeo.',
    },
    title: 'Curso de Nutrición Clínica',
    client: 'Pacientes',
    img: '/images/program-nutricion.webp',
    tagline: 'Para aprender a comer desde la evidencia científica, no desde la moda.',
    description: [
      'Curso digital en preparación, pensado para pacientes que quieren entender qué comer, cuándo y por qué, sin dogmas ni dietas milagro.',
      'Incluirá módulos sobre metabolismo, macronutrientes, ayuno intermitente, lectura de etiquetas, planificación de menús y estrategias para comer fuera de casa.',
    ],
    features: [
      '12 módulos en video con el equipo médico',
      'Guías descargables y planificador de menús',
      'Foro privado para resolver dudas',
      'Certificado de finalización',
      'Actualizaciones de contenido gratuitas',
      'Acceso desde app y web',
    ],
    pronto: true,
    priceCode: 'curso_nutricion_clinica',
    priceNote: 'todavía no se puede contratar',
    sqm: '12 módulos',
    occupancy: '1 estudiante',
    bed: '100% online',
  },
  {
    id: '04',
    href: 'https://libros.diettissima.es/',
    title: 'Guía para Aprender a Comer',
    client: 'Pacientes',
    img: '/images/program-guias.webp',
    tagline: 'Una guía práctica para reconstruir tu relación con la comida.',
    description: [
      'Guía digital práctica enfocada en la reeducación alimentaria: comer con atención plena, identificar hambre emocional, gestionar antojos y construir hábitos sostenibles. Basada en terapia cognitivo-conductual y nutrición conductual.',
      'Diseñada para pacientes que han terminado el Reset Metabólico 90 días o que buscan un recurso autónomo para mantener resultados. Incluye ejercicios diarios, diario de alimentación estructurado y checklists de progreso.',
    ],
    features: [
      'Guía PDF interactiva + ejercicios',
      'Diario de alimentación estructurado',
      'Estrategias para antojos y hambre emocional',
      'Plan de 21 días de hábitos',
      'Compatible con Reset Metabólico 90 días',
      'Acceso inmediato tras compra',
    ],
    priceCode: 'guia_aprender_comer',
    priceNote: 'guía digital descargable',
    sqm: '1 guía',
    occupancy: '1 usuario',
    bed: '100% digital',
  },
  {
    id: '05',
    slug: 'control-del-peso-premium',
    seoTitle: 'Control del Peso Premium: seguimiento mensual | Diettissima',
    seoDescription:
      'Revisión médica al mes, control de la analítica, ajuste del tratamiento y app de seguimiento. {precio}, sin permanencia. Presencial en El Ejido u online.',
    respuesta: {
      q: '¿Cuánto cuesta el seguimiento médico mensual?',
      a: 'Control del Peso Premium cuesta {precio}, sin permanencia. Incluye una revisión médica al mes, control de la analítica, ajuste del tratamiento y la app de seguimiento. Es presencial en El Ejido (Almería) u online.',
    },
    title: 'Control del Peso Premium',
    client: 'Pacientes',
    img: '/images/program-peso.webp',
    tagline: 'Seguimiento médico mensual para consolidar lo conseguido.',
    description: [
      'Plan mensual con el Dr. Martínez Escobar. Incluye una revisión médica al mes, control de la analítica, ajuste del tratamiento, análisis de composición corporal y acceso a la app de seguimiento.',
      'Pensado para quien ha terminado el Reset Metabólico 90 días o necesita supervisión continua. El objetivo es reducir el riesgo de recuperar peso y consolidar hábitos, con apoyo médico.',
    ],
    features: [
      'Revisión médica mensual',
      'Ajuste continuo del plan y del tratamiento',
      'Análisis de composición corporal',
      'App de seguimiento con dashboards',
      'WhatsApp directo para preguntas',
      'Acceso a sesiones grupales en directo',
      'Cancelable en cualquier momento',
    ],
    priceCode: 'control_peso_premium',
    priceNote: 'sin permanencia',
    sqm: 'Mensual',
    occupancy: '1 paciente',
    bed: 'Online + Presencial',
  },
  {
    id: '06',
    slug: 'programa-para-profesionales',
    seoTitle: 'Formación en obesidad para profesionales | Diettissima',
    seoDescription:
      'Formación continua en medicina metabólica y tratamiento de la obesidad para médicos, endocrinos, nutricionistas y farmacéuticos. 20 horas online, {precio}.',
    respuesta: {
      q: '¿Cuánto cuesta y cuánto dura la formación?',
      a: 'Cuesta {precio}, en un pago único. Son 20 horas de vídeo online, con acceso durante 1 año, para médicos, endocrinos, nutricionistas y farmacéuticos.',
    },
    title: 'Programa para Profesionales',
    client: 'Profesionales',
    img: '/images/dr-receta-biomarcadores.webp',
    tagline: 'Formación avanzada en medicina metabólica y tratamiento de la obesidad.',
    description: [
      'Programa de formación continua para médicos, endocrinos, nutricionistas y farmacéuticos que desean incorporar el tratamiento farmacológico de la obesidad a su práctica. Incluye casos clínicos reales, protocolos de tratamiento y manejo de efectos adversos.',
      'Dictado por el Dr. Sergio Martínez Escobar con ponentes invitados de SEEDO y SEMICYUC. Incluye acceso a bibliografía indexada, foro privado de profesionales y certificado con créditos de formación.',
    ],
    features: [
      '20 horas de contenido en video',
      'Casos clínicos reales anonimizados',
      'Protocolos de dosis y escalado',
      'Bibliografía indexada actualizada',
      'Foro privado de profesionales',
      'Certificado con créditos de formación',
    ],
    priceCode: 'programa_profesionales',
    priceNote: 'pago único, acceso 1 año',
    sqm: '20 h',
    occupancy: '1 profesional',
    bed: '100% online',
  },
]
