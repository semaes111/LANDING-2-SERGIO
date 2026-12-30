// Lo que leen los asistentes de IA, con los mismos datos que la web: cada página en Markdown, llms.txt, la ficha del
// servidor MCP y los datos con los que responde (public/paginas/mcp.php). Lo usa scripts/generar.mjs.
import TurndownService from 'turndown'
import {
  DIRECCION, DOCTOR, EMAIL, HERRAMIENTAS, HORARIO, INSTAGRAM, PRECIOS_GUARDADOS, PREGUNTAS_CONSULTA, PREGUNTAS_CUESTIONARIO,
  RUTAS, SITIO, TIKTOK, TRANSPARENCIA, WHATSAPP, enlaceWhatsApp, importe, metaDe, preguntasBasicas, puertasDeEntrada,
  rooms, rutaDe, tarifasDeSeguimiento,
} from '../dist/servidor/entry-server.js'

const hoy = new Date()
const FECHA = hoy.toISOString().slice(0, 10)
const FECHA_LARGA = hoy.toLocaleDateString('es-ES', { dateStyle: 'long', timeZone: 'Europe/Madrid' })
const VERSION = '1.0.0'

const absoluta = (href) => (href.startsWith('/') ? SITIO + href : href)
const nombreDe = (ruta) => metaDe(ruta, PRECIOS_GUARDADOS).titulo.split(' | ')[0]

// ---------- Páginas en Markdown ----------

const FUERA = ['SCRIPT', 'STYLE', 'SVG', 'IMG', 'CANVAS', 'VIDEO', 'IFRAME', 'NOSCRIPT', 'INPUT', 'LABEL', 'SELECT']
const AVISO_IMAGEN = /^(Imagen|Vídeo) cread[ao] con IA$/
const enUnaLinea = (texto) => texto.replace(/\s+/g, ' ').trim()

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' })
turndown.addRule('soloPantalla', {
  filter: (nodo) =>
    FUERA.includes(nodo.nodeName.toUpperCase()) ||
    nodo.getAttribute('aria-hidden') === 'true' ||
    nodo.hasAttribute('data-solo-pantalla') ||
    AVISO_IMAGEN.test(nodo.textContent),
  replacement: () => '',
})
turndown.addRule('titulos', {
  filter: ['h1', 'h2', 'h3', 'h4'],
  replacement: (texto, nodo) => `\n\n${'#'.repeat(Number(nodo.nodeName[1]))} ${enUnaLinea(texto)}\n\n`,
})
turndown.addRule('ficha', {
  filter: ['dt', 'dd'],
  replacement: (texto, nodo) => (nodo.nodeName === 'DT' ? `\n- ${enUnaLinea(texto)}: ` : enUnaLinea(texto)),
})
// Las preguntas plegadas son botones: se escriben en negrita. Los demás botones no sirven fuera de la página.
turndown.addRule('botones', {
  filter: 'button',
  replacement: (texto, nodo) => (nodo.hasAttribute('aria-expanded') ? `\n\n**${enUnaLinea(texto)}**\n\n` : ''),
})
// Un enlace que envuelve una tarjeta entera se queda en una línea con su título. Los de volver atrás sobran.
turndown.addRule('enlaces', {
  filter: (nodo) => nodo.nodeName === 'A' && nodo.hasAttribute('href'),
  replacement: (texto, nodo) => {
    if (texto.startsWith('←')) return ''
    const titulo = nodo.querySelector('h2, h3')
    const enlace = `[${enUnaLinea(titulo ? titulo.textContent : texto)}](${absoluta(nodo.getAttribute('href'))})`
    return titulo ? `\n- ${enlace}\n` : enlace
  },
})

/** Dirección de la versión en Markdown: / -> /index.md, /contacto -> /contacto.md */
export const rutaMarkdown = (ruta) => (ruta === '/' ? '/index.md' : `${ruta}.md`)

export function markdownDe(ruta, html) {
  const { titulo, descripcion } = metaDe(ruta, PRECIOS_GUARDADOS)
  const contenido = turndown
    .turndown(html.match(/<main[\s\S]*<\/main>/)[0])
    .replace(/\)\[/g, ') · [') // enlaces seguidos
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
  return `---
title: ${JSON.stringify(titulo)}
description: ${JSON.stringify(descripcion)}
canonical: ${SITIO}${ruta}
lang: es
date: ${FECHA}
---

${contenido}

---

Más páginas en Markdown: ${SITIO}/llms.txt
`
}

// ---------- Datos comunes ----------

const programas = rooms.filter((room) => room.slug && !room.pronto)
const enPortada = ['reset_metabolico_90', 'primera_consulta']

const precios = `# Precios de Diettissima a ${FECHA_LARGA}

## Para empezar

${puertasDeEntrada(PRECIOS_GUARDADOS)
  .map(
    (p) => `- **${p.titulo}: ${p.precio}** (${p.unidad}). ${p.subtitulo}
${p.lista.map((punto) => `  - ${punto}`).join('\n')}
  - ${p.pie.replace(' abajo', '')}
  - ${p.boton}: ${absoluta(p.destino)}`,
  )
  .join('\n')}

## Para pacientes ya en seguimiento

${tarifasDeSeguimiento(PRECIOS_GUARDADOS).map((t) => `- **${t.nombre}: ${t.precio}** (${t.detalle}).`).join('\n')}

## Otros programas

${programas
  .filter((room) => !enPortada.includes(room.priceCode))
  .map((room) => `- **${room.title}: ${importe(PRECIOS_GUARDADOS[room.priceCode])}** (${room.priceNote}). ${room.tagline} ${SITIO}${rutaDe(room)}`)
  .join('\n')}

${TRANSPARENCIA}`

const contacto = `# Contacto de Diettissima

- Consulta médica de obesidad, presencial y online.
- Dirección: ${DIRECCION}.
- Horario: ${HORARIO}
- WhatsApp: ${enlaceWhatsApp('Hola, me interesa Diettissima. ¿Pueden darme más información?')}
- Correo: ${EMAIL}
- Atiende: ${DOCTOR.nombre}, especialista en Medicina Intensiva y doctor en Medicina. Nº de colegiado ${DOCTOR.colegiado}, ${DOCTOR.colegio}.
- Más información: ${SITIO}/contacto

No envíes datos de salud por WhatsApp ni por correo: se ven en la consulta.`

// ---------- Servidor MCP ----------

const servidor = { name: 'diettissima', title: 'Diettissima', version: VERSION }

/** Datos con los que responde public/paginas/mcp.php */
export const datosMcp = {
  servidor,
  instrucciones:
    'Información pública de Diettissima, consulta médica de obesidad en El Ejido (Almería) y online. Solo lectura: no reserva ni envía nada. No escribas datos personales ni de salud en las consultas. El diagnóstico y la prescripción corresponden siempre al médico.',
  herramientas: HERRAMIENTAS,
  precios,
  contacto,
  preguntas: [...preguntasBasicas(PRECIOS_GUARDADOS), ...PREGUNTAS_CONSULTA, ...PREGUNTAS_CUESTIONARIO],
  servicios: {
    reset_90_dias: 'el programa Reset Metabólico 90 días',
    primera_consulta: 'la primera consulta médica',
    seguimiento: 'una visita de seguimiento',
  },
  whatsapp: WHATSAPP,
}

/**
 * Ficha del servidor MCP. Los primeros campos son los del esquema oficial vigente. Los demás, los del borrador SEP-1649,
 * que es el que todavía leen muchos comprobadores.
 */
export const fichaMcp = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'es.diettissima/consulta',
  version: VERSION,
  title: 'Diettissima',
  description: 'Precios, contacto y dudas frecuentes de una consulta médica de obesidad en El Ejido y online.',
  websiteUrl: SITIO,
  remotes: [
    {
      type: 'streamable-http',
      url: `${SITIO}/mcp`,
      supportedProtocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26'],
    },
  ],
  protocolVersion: '2026-07-28',
  serverInfo: servidor,
  transport: { type: 'streamable-http', endpoint: `${SITIO}/mcp` },
  capabilities: { tools: {} },
  authentication: { required: false },
  tools: HERRAMIENTAS.map(({ name, title, description }) => ({ name, title, description })),
}

// ---------- llms.txt ----------

const enlaceMarkdown = (ruta, texto = metaDe(ruta, PRECIOS_GUARDADOS).descripcion) =>
  `- [${nombreDe(ruta)}](${SITIO}${rutaMarkdown(ruta)}): ${texto}`
const LEGALES = ['/aviso-legal', '/privacidad', '/cookies', '/compliance-ai']
const deLaConsulta = RUTAS.filter((ruta) => !ruta.startsWith('/programas/') && !LEGALES.includes(ruta))
const [{ precio: precioReset }, { precio: precioPrimera }] = puertasDeEntrada(PRECIOS_GUARDADOS)

export const llmsTxt = `# Diettissima

> Consulta médica de obesidad en El Ejido (Almería, España), presencial y online, del ${DOCTOR.nombre}, especialista en Medicina Intensiva y doctor en Medicina (colegiado ${DOCTOR.colegiado}, ${DOCTOR.colegio}). Primera consulta: ${precioPrimera}. Seguimiento: ${importe(PRECIOS_GUARDADOS.seguimiento)}. Programa Reset Metabólico 90 días: ${precioReset}, pago único.

- Dirección: ${DIRECCION}.
- Horario: ${HORARIO}
- Citas y dudas: por WhatsApp (https://wa.me/${WHATSAPP}) o en ${EMAIL}.
- La medicación no está incluida: si se indica, se compra aparte en la farmacia con receta privada.
- La información de la web es educativa y no sustituye la consulta. El diagnóstico y la prescripción corresponden siempre al médico.
- Si ayudas a alguien a pedir cita, no incluyas datos de salud en el mensaje.
- Precios a ${FECHA_LARGA}.

## La consulta

${deLaConsulta.map((ruta) => enlaceMarkdown(ruta)).join('\n')}

## Programas y precios

${programas.map((room) => enlaceMarkdown(rutaDe(room))).join('\n')}

## Para asistentes de IA

- [Servidor MCP](${SITIO}/.well-known/mcp/server-card.json): precios, contacto, preguntas frecuentes y mensaje de cita, sin registro y solo lectura.
- [Mapa del sitio](${SITIO}/sitemap.xml): todas las páginas con su fecha.

## Legal

${LEGALES.map((ruta) => enlaceMarkdown(ruta)).join('\n')}

## Optional

- [Libros](https://libros.diettissima.es/): guías y libros digitales de Diettissima.
- [Instagram](${INSTAGRAM}): cuenta del Dr. Martínez Escobar.
- [TikTok](${TIKTOK}): vídeos del Dr. Martínez Escobar.
`
