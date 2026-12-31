import { PRECIOS_GUARDADOS, importe, type Precios } from '../lib/precios'
import { DIRECCION, HORARIO } from '../lib/sitio'
import { DOCTOR } from './doctor'
import type { Pregunta } from './faq'
import { costePorSeparado } from './puertas'

/**
 * Cuerpo de cada ficha de programa (/programas/<slug>): apartados, preguntas y fuentes. Solo lo carga esa página.
 * El título, la introducción, lo que incluye y el precio están en rooms.ts.
 * Los textos admiten enlaces: [texto](/ruta).
 */
export type Lista = {
  numerada?: boolean
  /** Un texto, o un nombre en negrita seguido de su texto. */
  puntos: (string | [nombre: string, texto: string])[]
}
export type Apartado = { titulo: string; cuerpo: (string | Lista)[] }
export type Ficha = { apartados: Apartado[]; preguntas: Pregunta[]; fuentes: { texto: string; url: string }[] }

const RUBINO = {
  texto: 'Rubino y cols. Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol, 2025.',
  url: 'https://pubmed.ncbi.nlm.nih.gov/39824205/',
}

const FICHAS: Record<string, (precios: Precios) => Ficha> = {
  'reset-metabolico-90-dias': (precios) => ({
    apartados: [
      {
        titulo: 'Cómo se desarrolla el programa',
        cuerpo: [
          {
            numerada: true,
            puntos: [
              [
                'Cuestionario previo',
                'Rellenas en casa un [cuestionario clínico gratuito](/empezar) de unos 5 minutos y el médico lo lee antes de verte.',
              ],
              [
                'Primera consulta',
                'Historia clínica completa, valoración de tu caso y plan de tratamiento, con tu plan de nutrición. Es la misma visita que explicamos en [Primera consulta](/programas/primera-consulta).',
              ],
              [
                'Cuatro seguimientos',
                'A lo largo de los 90 días, el médico ve contigo qué funciona, qué te está costando y qué hay que cambiar.',
              ],
              [
                'Entre visita y visita',
                'Tienes la app con recordatorios, las sesiones en directo con el equipo médico, la comunidad privada de pacientes y un WhatsApp prioritario para dudas.',
              ],
              [
                'Al acabar',
                'Decides con el médico cómo seguir: con visitas sueltas, con un plan mensual o por tu cuenta.',
              ],
            ],
          },
        ],
      },
      {
        titulo: 'Para quién está pensado',
        cuerpo: [
          'Puede encajarte si:',
          {
            puntos: [
              'Tienes obesidad y quieres tratarla con un médico, en lugar de probar otra dieta por tu cuenta.',
              'Has perdido peso otras veces y lo has recuperado.',
              'Prefieres saber desde el principio lo que vas a pagar por los tres primeros meses.',
            ],
          },
          'Si solo quieres una valoración o una segunda opinión, te basta con la [primera consulta](/programas/primera-consulta). Si ya has terminado un tratamiento y buscas mantenerte, mira [Control del Peso Premium](/programas/control-del-peso-premium).',
          'Si estás embarazada o dando el pecho, tienes menos de 18 años o has tenido un trastorno de la conducta alimentaria, coméntalo en el cuestionario o en la primera consulta, porque necesitas otro enfoque.',
        ],
      },
      {
        titulo: 'Qué puedes esperar en 90 días',
        cuerpo: [
          'Tres meses dan para encontrar un plan que puedas mantener, ver cómo respondes y corregir lo que no funciona. No te prometemos una cifra de kilos, porque cada persona responde de una manera distinta.',
          'Tampoco es una cura. La Organización Mundial de la Salud considera la obesidad una enfermedad crónica, así que conviene decidir antes de terminar cómo vas a continuar.',
        ],
      },
      {
        titulo: 'Qué pagas y qué no está incluido',
        cuerpo: [
          `El programa cuesta ${importe(precios.reset_metabolico_90)}, en un pago único. Las mismas cinco consultas por separado saldrían por ${costePorSeparado(precios)} €: ${importe(precios.primera_consulta)} la primera y ${importe(precios.seguimiento)} cada seguimiento. El programa añade la app, las sesiones en directo, la comunidad y el WhatsApp prioritario.`,
          'Los medicamentos no están incluidos. Si hay uno indicado, lo prescribe el médico y lo compras en la farmacia con receta privada.',
        ],
      },
    ],
    preguntas: [
      {
        q: '¿Se puede hacer todo online?',
        a: 'Sí. Las consultas pueden ser por videollamada o presenciales en El Ejido, y puedes combinarlas.',
      },
      {
        q: '¿Se renueva solo al terminar?',
        a: 'No. Es un pago único por los 90 días. Si quieres continuar, eliges tú cómo.',
      },
      {
        q: '¿Cómo funciona la garantía de reembolso?',
        a: 'El programa tiene una garantía de 30 días. Pide las condiciones por WhatsApp antes de contratarlo.',
      },
      {
        q: '¿Puedo pagarlo a plazos?',
        a: 'Hay opciones de pago fraccionado. Te las explicamos al reservar.',
      },
      {
        q: '¿Qué hace la inteligencia artificial y qué hace el médico?',
        a: 'La inteligencia artificial ayuda a preparar la visita y a enviarte recordatorios. El diagnóstico, el tratamiento y cualquier decisión clínica son del médico. [Cómo la usamos](/compliance-ai).',
      },
    ],
    fuentes: [
      {
        texto: 'Organización Mundial de la Salud. Obesidad y sobrepeso, nota descriptiva, 2026.',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/obesity-and-overweight',
      },
    ],
  }),

  'primera-consulta': (precios) => ({
    apartados: [
      {
        titulo: 'Cómo es la visita, paso a paso',
        cuerpo: [
          {
            numerada: true,
            puntos: [
              [
                'Cuestionario previo',
                'Lo rellenas gratis en unos 5 minutos, con apoyo de inteligencia artificial, y el médico lo lee antes de verte. [Empezar el cuestionario](/empezar).',
              ],
              [
                'Historia clínica',
                'El Dr. Martínez Escobar repasa contigo cómo ha cambiado tu peso, qué has probado antes, cómo comes, duermes y te mueves, qué enfermedades tienes y qué medicamentos tomas.',
              ],
              [
                'Valoración de tu caso',
                'Con esa información, y con las medidas y analíticas que hagan falta, el médico busca qué mantiene el problema y si ya está afectando a tu salud.',
              ],
              [
                'Plan de tratamiento',
                'Acordáis un tratamiento individual y sales con un plan de nutrición inicial. Si hay un medicamento indicado, te lo prescribe.',
              ],
              ['Llamada a los 7 días', 'Una semana después te llamamos para saber cómo vas y resolver dudas.'],
            ],
          },
        ],
      },
      {
        titulo: 'Por qué no basta con el IMC',
        cuerpo: [
          'El índice de masa corporal (IMC) relaciona el peso con la altura. Sirve para orientarse, y puedes [calcular el tuyo](/#calculadora) en un momento, pero no distingue la grasa del músculo ni dice dónde se acumula.',
          'En 2025, un grupo internacional de 58 expertos recomendó no juzgar la salud de una persona solo por su IMC: el exceso de grasa se confirma con otra medida, como la cintura. La excepción son los IMC muy altos, por encima de 40.',
          'Hay una regla fácil de recordar: que tu cintura mida menos de la mitad de tu altura. Si mides 1,70 m, menos de 85 cm. En un estudio con 1.453 adultos británicos, entre quienes tenían un IMC normal, los que pasaban de ese límite tenían más altos algunos factores de riesgo.',
        ],
      },
      {
        titulo: 'Qué conviene que traigas',
        cuerpo: [
          {
            puntos: [
              'Tu última analítica, si es reciente.',
              'Los medicamentos y suplementos que tomas, con la dosis.',
              'Informes de otras enfermedades u operaciones.',
              'Una idea de cómo ha ido cambiando tu peso y de lo que ya has probado.',
            ],
          },
          'No nos envíes informes ni datos de salud por WhatsApp o por correo: se ven en la consulta.',
        ],
      },
      {
        titulo: 'En El Ejido o por videollamada',
        cuerpo: [
          {
            puntos: [
              ['Dirección', `${DIRECCION}. [Cómo llegar](/contacto).`],
              ['Horario', HORARIO],
              ['Precio', 'El mismo si vienes o si te conectas desde casa.'],
            ],
          },
        ],
      },
      {
        titulo: 'Qué pasa después',
        cuerpo: [
          `No hay permanencia. Según lo que acordéis, puedes seguir con visitas sueltas de seguimiento (${importe(precios.seguimiento)} cada una), con el programa [Reset Metabólico 90 días](/programas/reset-metabolico-90-dias) o con el plan mensual [Control del Peso Premium](/programas/control-del-peso-premium).`,
        ],
      },
    ],
    preguntas: [
      {
        q: '¿Me van a recetar un medicamento?',
        a: 'Solo si está indicado en tu caso. No todo el mundo lo necesita ni puede tomarlo. Si el médico te lo prescribe, lo compras aparte en la farmacia con receta privada.',
      },
      {
        q: '¿Necesito una analítica antes de ir?',
        a: 'Si tienes una reciente, tráela. Si hace falta otra, el médico te lo dirá en la consulta.',
      },
      { q: '¿Puedo anular la cita?', a: 'Sí. La cancelación es gratuita hasta 24 horas antes.' },
      {
        q: '¿Quién me atiende?',
        a: `El ${DOCTOR.nombre}, doctor en Medicina y especialista en Medicina Intensiva, colegiado ${DOCTOR.colegiado} en Almería. [Ver su trayectoria](/dr-sergio-martinez-escobar).`,
      },
    ],
    fuentes: [
      RUBINO,
      {
        texto: 'Ashwell y Gibson. Waist-to-height ratio as an indicator of early health risk. BMJ Open, 2016.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26975935/',
      },
    ],
  }),

  'curso-de-nutricion-clinica': (precios) => ({
    apartados: [
      {
        titulo: 'Qué aprenderás',
        cuerpo: [
          {
            puntos: [
              ['Metabolismo', 'En qué gasta energía tu cuerpo y por qué ese gasto cambia cuando adelgazas.'],
              [
                'Macronutrientes',
                'Qué hacen las proteínas, las grasas y los hidratos, y cómo repartirlos sin prohibir alimentos.',
              ],
              [
                'Ayuno intermitente',
                'A quién puede servirle y a quién no. Un adelanto: al reunir 99 ensayos con 6.582 adultos, ayunar a ratos y comer algo menos cada día dieron resultados parecidos en el peso.',
              ],
              [
                'Etiquetas',
                'Qué mirar primero. Los ingredientes aparecen de mayor a menor cantidad, y la tabla nutricional se da por 100 g o 100 ml, lo que permite comparar productos.',
              ],
              [
                'Menús',
                'Cómo organizar la semana. La agencia española de seguridad alimentaria, AESAN, recomienda al menos 3 raciones de hortalizas y 2 o 3 de fruta al día, y como mínimo 4 de legumbres a la semana.',
              ],
              [
                'Comer fuera de casa',
                'Cómo elegir en un restaurante, en el trabajo o de viaje sin estar todo el día pendiente de la dieta.',
              ],
            ],
          },
        ],
      },
      {
        titulo: 'Para quién es',
        cuerpo: [
          'Para pacientes que quieren entender lo que comen. No hace falta formación sanitaria.',
          'Es formación, no una consulta: no valora tu caso ni sustituye un tratamiento. Si tienes diabetes, una enfermedad renal u otra enfermedad, o tomas medicación, habla con tu médico antes de cambiar tu forma de comer.',
          'Si eres profesional sanitario, te interesa más el [Programa para Profesionales](/programas/programa-para-profesionales).',
        ],
      },
      {
        titulo: 'Mientras llega',
        cuerpo: [
          {
            puntos: [
              '[Cuestionario clínico gratuito](/empezar): unos 5 minutos para entender tu punto de partida.',
              '[Guía para Aprender a Comer](https://libros.diettissima.es/): ejercicios y un diario de alimentación para trabajar por tu cuenta.',
              `[Primera consulta](/programas/primera-consulta), ${importe(precios.primera_consulta)}: si quieres una valoración médica y un plan de nutrición hecho para ti.`,
            ],
          },
        ],
      },
    ],
    preguntas: [
      {
        q: '¿Cuándo se podrá contratar?',
        a: 'Todavía no hay fecha anunciada. Escríbenos por WhatsApp si quieres preguntar por él.',
      },
      { q: '¿Cuánto costará?', a: 'Publicaremos el precio en esta página cuando se pueda contratar.' },
      { q: '¿Será todo online?', a: 'Sí. Se podrá seguir desde la app y desde la web.' },
    ],
    fuentes: [
      {
        texto: 'Semnani-Azad y cols. Intermittent fasting strategies and body weight, metaanálisis en red. BMJ, 2025.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/40533200/',
      },
      {
        texto: 'AESAN. Recomendaciones dietéticas saludables y sostenibles, 2022.',
        url: 'https://www.aesan.gob.es/actualidad/actualidad-noticias/recomendaciones_dieteticas',
      },
      {
        texto: 'Reglamento (UE) 1169/2011, sobre la información alimentaria al consumidor.',
        url: 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2011-82311',
      },
    ],
  }),

  'control-del-peso-premium': (precios) => ({
    apartados: [
      {
        titulo: 'Por qué seguir cuando ya has perdido peso',
        cuerpo: [
          'Después de adelgazar es frecuente recuperar parte del peso, y no es por falta de voluntad. Al perder peso aumenta el hambre, y en un estudio con 50 personas seguía aumentada un año después.',
          'Mantener el contacto ayuda. Una revisión de 11 estudios sobre programas de cambio de hábitos calculó que quienes siguieron teniendo apoyo mantenían una pérdida de peso mayor, cerca de año y medio después, que quienes no lo tuvieron.',
        ],
      },
      {
        titulo: 'Qué revisamos cada mes',
        cuerpo: [
          {
            puntos: [
              ['Cómo te encuentras', 'Hambre, energía, descanso y lo que más te está costando.'],
              ['Peso y composición corporal', 'Cuánto cambia la grasa y cuánto el músculo.'],
              ['Analítica', 'Los resultados nuevos, cuando los haya.'],
              ['Tratamiento', 'Si sigue siendo el adecuado o hay que ajustarlo.'],
              ['Mes siguiente', 'Uno o dos objetivos concretos.'],
            ],
          },
        ],
      },
      {
        titulo: 'Por qué miramos el músculo y no solo la báscula',
        cuerpo: [
          'Al adelgazar se pierde sobre todo grasa, pero también músculo, y la báscula no los distingue. Por eso el plan incluye el análisis de composición corporal.',
          'El ejercicio ayuda a conservar el músculo, y el de fuerza además te hace más fuerte. También cuenta tomar proteína suficiente, sin excederse.',
        ],
      },
      {
        titulo: '¿Plan mensual o visitas sueltas?',
        cuerpo: [
          `Una visita suelta de seguimiento cuesta ${importe(precios.seguimiento)} e incluye la revisión clínica, el ajuste del tratamiento y la renovación de la receta. Premium cuesta ${importe(precios.control_peso_premium)}: tienes una revisión cada mes y, además, el control de la analítica, el análisis de composición corporal, la app con tus gráficas, las sesiones grupales en directo y el WhatsApp directo.`,
          'Si necesitas ver al médico todos los meses, te compensa el plan. Si estás estable y te basta con una revisión de vez en cuando, la visita suelta te saldrá mejor.',
        ],
      },
    ],
    preguntas: [
      {
        q: '¿Tengo que haber hecho antes el Reset Metabólico 90 días?',
        a: 'No. También es para quien necesita supervisión continua. Si el médico todavía no te conoce, empieza por la [primera consulta](/programas/primera-consulta).',
      },
      { q: '¿Puedo dejarlo cuando quiera?', a: 'Sí. No hay permanencia y se cancela en cualquier momento.' },
      { q: '¿Las revisiones pueden ser online?', a: 'Sí. Puedes elegir entre videollamada y consulta en El Ejido.' },
      {
        q: '¿Incluye los medicamentos?',
        a: 'No. Si tienes un tratamiento indicado, se compra aparte en la farmacia con receta privada.',
      },
    ],
    fuentes: [
      {
        texto: 'Sumithran y cols. Long-term persistence of hormonal adaptations to weight loss. N Engl J Med, 2011.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/22029981/',
      },
      {
        texto: 'Middleton y cols. The impact of extended care on the long-term maintenance of weight loss. Obes Rev, 2012.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/22212682/',
      },
      {
        texto: 'Cava y cols. Preserving healthy muscle during weight loss. Adv Nutr, 2017.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28507015/',
      },
    ],
  }),

  'programa-para-profesionales': () => ({
    apartados: [
      {
        titulo: 'Por qué formarse en obesidad',
        cuerpo: [
          'En España pasan de media seis años desde que una persona con obesidad empieza a preocuparse por su peso hasta que lo habla con un profesional sanitario. Es uno de los resultados de ACTION-IO, una encuesta a 1.500 personas con obesidad y 306 profesionales.',
          'En la muestra internacional, con 2.331 profesionales de 11 países, quienes no tenían formación avanzada en obesidad comunicaban menos el diagnóstico y programaban menos revisiones.',
          'Los criterios también están cambiando. En 2024, la Asociación Europea para el Estudio de la Obesidad (EASO) propuso un nuevo marco para diagnosticar, clasificar y tratar la obesidad en adultos. En 2025, una comisión internacional separó la obesidad clínica de la preclínica.',
        ],
      },
      {
        titulo: 'Para qué te sirve según tu profesión',
        cuerpo: [
          {
            puntos: [
              [
                'Médicos y endocrinos',
                'Indicar el tratamiento, ajustar la dosis y manejar los efectos adversos, con protocolos y casos reales.',
              ],
              [
                'Nutricionistas',
                'Entender el tratamiento que lleva tu paciente, adaptar su plan de alimentación y saber cuándo derivar.',
              ],
              ['Farmacéuticos', 'Reconocer los efectos adversos, resolver dudas en la farmacia y reforzar el seguimiento.'],
            ],
          },
          'El programa no da competencias para prescribir: las fija la ley para cada profesión.',
        ],
      },
      {
        titulo: 'Cómo se sigue',
        cuerpo: [
          'Son 20 horas de vídeo online con casos clínicos reales, siempre anonimizados. Tienes acceso durante 1 año, así que marcas tú el ritmo, y un foro privado para comentar dudas con otros profesionales.',
        ],
      },
      {
        titulo: 'Quién lo imparte',
        cuerpo: [
          `El ${DOCTOR.nombre}, doctor en Medicina y especialista en Medicina Intensiva, que dirige Diettissima y trata la obesidad desde 2017, con ponentes invitados de SEEDO y SEMICYUC. [Ver su trayectoria](/dr-sergio-martinez-escobar).`,
        ],
      },
    ],
    preguntas: [
      { q: '¿Cómo me inscribo?', a: 'Escríbenos por WhatsApp y te explicamos cómo hacerlo.' },
      { q: '¿Es un título oficial?', a: 'No. Es formación continua, no un título universitario oficial.' },
      {
        q: '¿Sirve para pacientes?',
        a: 'No. Si quieres tratarte, empieza por la [primera consulta](/programas/primera-consulta). Para aprender a comer mejor estamos preparando el [Curso de Nutrición Clínica](/programas/curso-de-nutricion-clinica).',
      },
    ],
    fuentes: [
      {
        texto:
          'Salvador y cols. Perceptions, attitudes, and barriers to obesity management in Spain. J Clin Med, 2020. Estudio patrocinado por una farmacéutica.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32887239/',
      },
      {
        texto: 'Alfadda y cols. The 3Ds: discussion, diagnosis and direction. Eur J Intern Med, 2021. Datos del mismo estudio.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33495083/',
      },
      {
        texto: 'Busetto y cols. A new framework for the diagnosis, staging and management of obesity in adults. Nat Med, 2024.',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38969880/',
      },
      RUBINO,
    ],
  }),
}

export function fichaDe(slug: string, vigentes: Precios): Ficha | undefined {
  return FICHAS[slug]?.({ ...PRECIOS_GUARDADOS, ...vigentes })
}
