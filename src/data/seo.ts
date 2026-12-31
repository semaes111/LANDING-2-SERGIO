import { rooms, type Room } from './rooms'
import { importe, type Precios } from '../lib/precios'

/** Título y descripción de cada página para buscadores. {codigo} se cambia por el precio vigente. */
type Ficha = { titulo: string; descripcion: string }

const PAGINAS: Record<string, Ficha> = {
  '/': {
    titulo: 'Consulta médica de obesidad en El Ejido (Almería) | Diettissima',
    descripcion:
      'Valoración y tratamiento médico de la obesidad en El Ejido con el Dr. Sergio Martínez Escobar. Primera consulta {primera_consulta}, seguimiento {seguimiento}. Presencial u online.',
  },
  '/quienes-somos': {
    titulo: 'Quiénes somos: consulta de obesidad en El Ejido | Diettissima',
    descripcion:
      'Tratamos la obesidad como una enfermedad desde 2017, con valoración médica, nutrición y seguimiento. Dirección médica: Dr. Sergio Martínez Escobar.',
  },
  '/dr-sergio-martinez-escobar': {
    titulo: 'Dr. Sergio Martínez Escobar, médico en El Ejido | Diettissima',
    descripcion:
      'Doctor en Medicina y especialista en Medicina Intensiva, colegiado 04/1809464 en Almería. Dirige la consulta de obesidad de Diettissima, en El Ejido.',
  },
  '/preguntas-frecuentes': {
    titulo: 'Preguntas frecuentes sobre la consulta | Diettissima',
    descripcion:
      'Medicamento, pago, garantía, consulta online y cuestionario clínico: respuestas a las dudas más habituales antes de pedir consulta en Diettissima.',
  },
  '/contacto': {
    titulo: 'Contacto y cita: consulta en El Ejido (Almería) | Diettissima',
    descripcion:
      'Dirección, horario, WhatsApp y correo de Diettissima, consulta médica de obesidad en Bulevar de El Ejido 231, El Ejido (Almería). También online.',
  },
  '/empezar': {
    titulo: 'Evaluación gratis: cuestionario de 5 minutos | Diettissima',
    descripcion:
      'Rellena gratis un cuestionario clínico de 5 minutos. El médico lo lee antes de tu consulta de obesidad, presencial en El Ejido u online.',
  },
  '/aviso-legal': {
    titulo: 'Aviso legal | Diettissima',
    descripcion: 'Titular de diettissima.es, finalidad de la web, propiedad intelectual, responsabilidad y contacto.',
  },
  '/privacidad': {
    titulo: 'Política de privacidad | Diettissima',
    descripcion: 'Qué datos personales y de salud trata Diettissima, para qué, durante cuánto tiempo y cómo ejercer tus derechos.',
  },
  '/cookies': {
    titulo: 'Política de cookies | Diettissima',
    descripcion: 'Qué cookies usa diettissima.es, cuáles necesitan tu permiso y cómo cambiar tu elección.',
  },
  '/compliance-ai': {
    titulo: 'Uso de la inteligencia artificial (AI Act) | Diettissima',
    descripcion:
      'Cómo usa Diettissima la inteligencia artificial, qué avisos muestra y por qué las decisiones clínicas las toma siempre el médico.',
  },
}

const NO_ENCONTRADA: Ficha = {
  titulo: 'Página no encontrada | Diettissima',
  descripcion: 'La página que buscas no existe o ha cambiado de dirección.',
}
const INFORME: Ficha = { titulo: 'Tu informe | Diettissima', descripcion: 'Informe personal de la evaluación clínica.' }

export const rutaDe = (room: Room): string | undefined => (room.slug ? `/programas/${room.slug}` : undefined)

/**
 * Páginas con textos nuevos que el Dr. Martínez Escobar todavía no ha leído (fichas de programas, 31 de diciembre de
 * 2026): ni el pie ni los datos para buscadores dicen que los ha revisado. Cuando los revise, quitar esto y poner la
 * fecha nueva en el pie (sections/Footer.tsx) y en REVISADO (lib/datosEstructurados.ts).
 */
export const sinRevisar = (ruta: string): boolean => ruta.startsWith('/programas/')

/** Páginas que deben salir en buscadores, en el orden del sitemap. */
export const RUTAS: string[] = [
  '/',
  ...rooms.flatMap((room) => rutaDe(room) ?? []),
  ...Object.keys(PAGINAS).filter((ruta) => ruta !== '/'),
]

export type Meta = Ficha & { ruta: string; indexar: boolean }

export function metaDe(pathname: string, precios: Precios): Meta {
  const ruta = pathname.replace(/(.)\/+$/, '$1')
  const room = rooms.find((r) => rutaDe(r) === ruta)
  const ficha: Ficha | undefined = room
    ? { titulo: room.seoTitle ?? room.title, descripcion: (room.seoDescription ?? room.tagline).replace('{precio}', `{${room.priceCode}}`) }
    : PAGINAS[ruta]
  const { titulo, descripcion } = ficha ?? (ruta.startsWith('/informe/') ? INFORME : NO_ENCONTRADA)
  return {
    ruta,
    titulo,
    descripcion: descripcion.replace(/\{(\w+)\}/g, (_todo, codigo: string) => importe(precios[codigo])),
    indexar: ficha !== undefined,
  }
}
