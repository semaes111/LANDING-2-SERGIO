import { DOCTOR } from '../data/doctor'
import { PREGUNTAS_CONSULTA, PREGUNTAS_CUESTIONARIO, preguntasBasicas } from '../data/faq'
import { rooms, type Room } from '../data/rooms'
import { metaDe, rutaDe, sinRevisar } from '../data/seo'
import type { Precio, Precios } from './precios'
import { EMAIL, INSTAGRAM, SITIO, TIKTOK, WHATSAPP } from './sitio'

/**
 * Datos estructurados (schema.org) de cada página, para buscadores y asistentes de IA.
 * Solo se usan al generar el HTML (scripts/generar.mjs) y solo dicen lo que también se ve en la página.
 */
type Nodo = Record<string, unknown>

const REVISADO = '2026-12-29'
const id = (nombre: string) => ({ '@id': `${SITIO}/#${nombre}` })
const LABORABLES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

function oferta(precio: Precio, ruta: string): Nodo {
  const importe = { price: precio.priceEur, priceCurrency: 'EUR' }
  return {
    '@type': 'Offer',
    url: SITIO + ruta,
    availability: 'https://schema.org/InStock',
    ...(precio.billingPeriod === 'monthly'
      ? { priceSpecification: { '@type': 'UnitPriceSpecification', ...importe, unitCode: 'MON', unitText: 'mes' } }
      : importe),
  }
}

/** Consultas sin página propia, que se ven en la sección de precios. */
const CONSULTAS = [
  { codigo: 'seguimiento', nombre: 'Consulta de seguimiento' },
  { codigo: 'mantenimiento_mensual', nombre: 'Plan de mantenimiento mensual' },
]

/** Del importe más bajo al más alto de lo que paga un paciente: «49 € - 499 €». */
function rangoDePrecios(precios: Precios): string {
  const importes = ['mantenimiento_mensual', 'seguimiento', 'primera_consulta', 'reset_metabolico_90'].flatMap(
    (codigo) => precios[codigo]?.priceEur ?? [],
  )
  return `${Math.min(...importes)} € - ${Math.max(...importes)} €`
}

function clinica(precios: Precios): Nodo {
  const programas = rooms
    .filter((room) => room.slug && !room.pronto && precios[room.priceCode])
    .map((room) => ({
      ...oferta(precios[room.priceCode], rutaDe(room) ?? '/'),
      itemOffered: { '@type': 'Service', name: room.title, url: SITIO + rutaDe(room) },
    }))
  const evaluacion = {
    ...oferta({ code: 'evaluacion', priceEur: 0, billingPeriod: 'one_time' }, '/empezar'),
    itemOffered: { '@type': 'Service', name: 'Pre-evaluación con IA (cuestionario inicial)', url: `${SITIO}/empezar` },
  }
  const consultas = CONSULTAS.filter(({ codigo }) => precios[codigo]).map(({ codigo, nombre }) => ({
    ...oferta(precios[codigo], '/#precios'),
    itemOffered: { '@type': 'Service', name: nombre },
  }))
  return {
    // MedicalClinic ya es un LocalBusiness; se escribe también porque algunos lectores no conocen la jerarquía.
    '@type': ['MedicalClinic', 'LocalBusiness'],
    ...id('clinica'),
    name: 'Diettissima',
    legalName: 'NEXT HORIZONT AI, S.L.',
    taxID: 'B22793418',
    description: 'Consulta médica de obesidad en El Ejido (Almería), presencial y online.',
    url: `${SITIO}/`,
    logo: `${SITIO}/apple-touch-icon.png`,
    image: `${SITIO}/images/diettissima-social.png`,
    email: EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Citas e información por WhatsApp',
      telephone: `+${WHATSAPP}`,
      url: `https://wa.me/${WHATSAPP}`,
      availableLanguage: 'es',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C/ Bulevar de El Ejido 231, Portal I, 3B',
      postalCode: '04700',
      addressLocality: 'El Ejido',
      addressRegion: 'Almería',
      addressCountry: 'ES',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 36.77318, longitude: -2.81514 },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: LABORABLES, opens: '09:00', closes: '14:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: LABORABLES, opens: '16:30', closes: '20:30' },
    ],
    priceRange: rangoDePrecios(precios),
    medicalSpecialty: 'https://schema.org/DietNutrition',
    employee: id('doctor'),
    sameAs: [INSTAGRAM, TIKTOK],
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Programas y servicios', itemListElement: [...programas, ...consultas, evaluacion] },
  }
}

const doctor: Nodo = {
  '@type': 'Person',
  ...id('doctor'),
  name: 'Sergio Martínez Escobar',
  honorificPrefix: 'Dr.',
  jobTitle: 'Director médico',
  description: `Especialista en Medicina Intensiva y doctor en Medicina. Nº de colegiado ${DOCTOR.colegiado}, ${DOCTOR.colegio}.`,
  url: `${SITIO}/dr-sergio-martinez-escobar`,
  sameAs: [INSTAGRAM, TIKTOK],
  worksFor: id('clinica'),
  identifier: { '@type': 'PropertyValue', propertyID: `Nº de colegiado (${DOCTOR.colegio})`, value: DOCTOR.colegiado },
  memberOf: { '@type': 'Organization', name: DOCTOR.colegio },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Granada' },
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Especialista en Medicina Intensiva',
      credentialCategory: 'Especialidad médica',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Doctorado en Medicina (Suma Cum Laude)',
      credentialCategory: 'Doctorado',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Universidad de Granada' },
    },
  ],
  award: 'Premio Mejor Tesis Doctoral 2004, Ilustre Colegio de Médicos de Almería',
  knowsAbout: ['Obesidad', 'Medicina metabólica', 'Medicina Intensiva'],
}

function servicio(room: Room, precios: Precios): Nodo[] {
  const precio = precios[room.priceCode]
  const ruta = rutaDe(room) ?? '/'
  if (room.pronto || !precio) return []
  const comun = {
    '@id': `${SITIO}${ruta}#servicio`,
    name: room.title,
    description: room.description.join(' '),
    url: SITIO + ruta,
    provider: id('clinica'),
    offers: oferta(precio, ruta),
  }
  return room.client === 'Profesionales'
    ? [
        {
          '@type': 'Course',
          ...comun,
          inLanguage: 'es',
          hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'PT20H' },
        },
      ]
    : [
        {
          '@type': 'Service',
          ...comun,
          serviceType: 'Tratamiento médico de la obesidad',
          areaServed: [
            { '@type': 'City', name: 'El Ejido' },
            { '@type': 'Country', name: 'España' },
          ],
        },
      ]
}

const LEGALES = ['/aviso-legal', '/privacidad', '/cookies', '/compliance-ai']

const TIPO_DE_PAGINA: Record<string, string> = {
  '/quienes-somos': 'AboutPage',
  '/dr-sergio-martinez-escobar': 'ProfilePage',
  '/preguntas-frecuentes': 'FAQPage',
  '/contacto': 'ContactPage',
}

export function datosDe(ruta: string, precios: Precios): Nodo {
  const { titulo, descripcion } = metaDe(ruta, precios)
  const url = SITIO + ruta
  const room = rooms.find((r) => rutaDe(r) === ruta)
  const principal = room
    ? servicio(room, precios)[0] && { '@id': `${url}#servicio` }
    : ruta === '/' || ruta === '/contacto'
      ? id('clinica')
      : ruta === '/dr-sergio-martinez-escobar'
        ? id('doctor')
        : undefined

  const pagina: Nodo = {
    '@type': TIPO_DE_PAGINA[ruta] ?? 'WebPage',
    '@id': url,
    url,
    name: titulo,
    description: descripcion,
    inLanguage: 'es',
    isPartOf: id('web'),
    ...(!LEGALES.includes(ruta) && !sinRevisar(ruta) && { lastReviewed: REVISADO, reviewedBy: id('doctor') }),
    ...(principal && { mainEntity: principal }),
    ...(ruta === '/preguntas-frecuentes' && {
      mainEntity: [...preguntasBasicas(precios), ...PREGUNTAS_CONSULTA, ...PREGUNTAS_CUESTIONARIO].map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    }),
  }

  const migas: Nodo = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
      { '@type': 'ListItem', position: 2, name: titulo.split(/[|:]/)[0].trim(), item: url },
    ],
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', ...id('web'), name: 'Diettissima', url: `${SITIO}/`, inLanguage: 'es', publisher: id('clinica') },
      clinica(precios),
      doctor,
      pagina,
      ...(room ? servicio(room, precios) : []),
      ...(ruta === '/' ? [] : [migas]),
    ],
  }
}
