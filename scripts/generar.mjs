// Escribe el HTML completo de cada página, con sus textos y precios, a partir de la web ya compilada.
// Uso: pnpm build:web   (precios -> compilación -> páginas). Resultado: dist/public
import fs from 'node:fs'
import path from 'node:path'
import { RUTAS, SITIO, PRECIOS_GUARDADOS, metaDe, datosDe, pintar } from '../dist/servidor/entry-server.js'
import { datosMcp, fichaMcp, llmsTxt, markdownDe, rutaMarkdown } from './agentes.mjs'

const salida = path.resolve(import.meta.dirname, '../dist/public')
const plantilla = fs.readFileSync(`${salida}/index.html`, 'utf8')
if (!plantilla.includes('<!--contenido-->')) throw new Error('Las páginas ya están escritas: compila otra vez antes de generarlas.')
const manifiesto = JSON.parse(fs.readFileSync(`${salida}/.vite/manifest.json`, 'utf8'))

const PAGINA = {
  '/': 'Inicio',
  '/quienes-somos': 'QuienesSomos',
  '/dr-sergio-martinez-escobar': 'Doctor',
  '/preguntas-frecuentes': 'PreguntasFrecuentes',
  '/contacto': 'Contacto',
  '/empezar': 'Empezar',
  '/aviso-legal': 'AvisoLegal',
  '/privacidad': 'Privacidad',
  '/cookies': 'Cookies',
  '/compliance-ai': 'ComplianceAI',
}
const componente = (ruta) => PAGINA[ruta] ?? (ruta.startsWith('/programas/') ? 'Programa' : ruta.startsWith('/informe/') ? 'InformePaciente' : 'NotFound')

/** Archivos de JavaScript que necesita una página, además del principal. */
function modulos(nombre) {
  const vistos = new Set()
  const visitar = (clave) => {
    if (vistos.has(clave)) return
    vistos.add(clave)
    for (const otra of manifiesto[clave].imports ?? []) visitar(otra)
  }
  visitar('index.html')
  const comunes = new Set(vistos)
  visitar(`src/pages/${nombre}.tsx`)
  return [...vistos].filter((clave) => !comunes.has(clave)).map((clave) => manifiesto[clave].file)
}

const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function cabecera(ruta) {
  const { titulo, descripcion, indexar } = metaDe(ruta, PRECIOS_GUARDADOS)
  const lineas = [
    `<title>${esc(titulo)}</title>`,
    `<meta name="description" content="${esc(descripcion)}" />`,
    `<meta name="robots" content="${indexar ? 'index, follow, max-image-preview:large' : 'noindex'}" />`,
  ]
  if (indexar) {
    const url = esc(SITIO + ruta)
    lineas.push(
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" type="text/markdown" href="${SITIO}${rutaMarkdown(ruta)}" />`,
      `<meta property="og:site_name" content="Diettissima" />`,
      `<meta property="og:locale" content="es_ES" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${esc(titulo)}" />`,
      `<meta property="og:description" content="${esc(descripcion)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITIO}/images/diettissima-social.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Diettissima, consulta médica de obesidad en El Ejido (Almería)" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<script type="application/ld+json">${JSON.stringify(datosDe(ruta, PRECIOS_GUARDADOS)).replace(/</g, '\\u003c')}</script>`,
    )
  }
  if (ruta === '/')
    lineas.push(
      `<link rel="preload" as="image" href="/images/portada-movil.webp" media="(max-width: 640px)" fetchpriority="high" />`,
      `<link rel="preload" as="image" href="/images/portada.webp" media="(min-width: 640.1px)" fetchpriority="high" />`,
    )
  for (const archivo of modulos(componente(ruta))) lineas.push(`<link rel="modulepreload" crossorigin href="/${archivo}" />`)
  return lineas.join('\n    ')
}

function guardar(archivo, contenido) {
  const destino = path.join(salida, archivo)
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, contenido)
  console.log(`${String(Buffer.byteLength(contenido)).padStart(8)}  ${archivo}`)
}

const pagina = (ruta, contenido) =>
  plantilla.replace('<!--cabecera-->', () => cabecera(ruta)).replace('<!--contenido-->', () => contenido)

/** Archivo de cada ruta. /programas/x -> paginas/programa-x.html */
const archivoDe = (ruta) => (ruta === '/' ? 'index.html' : `paginas/${ruta.slice(1).replace('programas/', 'programa-')}.html`)

/** Su versión en Markdown. / -> paginas/index.md */
const archivoMarkdown = (ruta) => (ruta === '/' ? 'paginas/index.md' : archivoDe(ruta).replace('.html', '.md'))

// La fecha de una página solo cambia si su texto es distinto del que hay en publicado/: es la que lee Google en el
// mapa del sitio para saber qué páginas tiene que volver a visitar.
const hoy = new Date().toISOString().slice(0, 10)
const LINEA_FECHA = /^date: (.*)$/m
const fechas = {}
function fechaDe(ruta, contenido) {
  const copia = path.resolve(import.meta.dirname, '../publicado', archivoMarkdown(ruta))
  if (!fs.existsSync(copia)) return hoy
  const anterior = fs.readFileSync(copia, 'utf8')
  const fecha = anterior.match(LINEA_FECHA)?.[1] ?? hoy
  return markdownDe(ruta, contenido, fecha) === anterior ? fecha : hoy
}

for (const ruta of RUTAS) {
  const contenido = await pintar(ruta)
  fechas[ruta] = fechaDe(ruta, contenido)
  guardar(archivoDe(ruta), pagina(ruta, contenido))
  guardar(archivoMarkdown(ruta), markdownDe(ruta, contenido, fechas[ruta]))
}
guardar('404.html', pagina('/404', await pintar('/404')))
guardar('paginas/informe.html', pagina('/informe/-', ''))

guardar(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${RUTAS.map((ruta) => `  <url><loc>${SITIO}${ruta}</loc><lastmod>${fechas[ruta]}</lastmod></url>`).join('\n')}
</urlset>
`,
)
guardar(
  'robots.txt',
  `# Buscadores y asistentes de IA pueden leer toda la web.
# Uso del contenido: sí para buscar (search) y para responder citando la web (ai-input); no para entrenar modelos (ai-train).
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${SITIO}/sitemap.xml
`,
)

guardar('llms.txt', llmsTxt)
guardar('paginas/mcp.json', JSON.stringify(datosMcp))
guardar('paginas/server-card.json', JSON.stringify(fichaMcp, null, 2) + '\n')

const sueltas = RUTAS.filter((r) => /^\/[a-z0-9-]+$/.test(r)).map((r) => r.slice(1))
const programas = RUTAS.filter((r) => r.startsWith('/programas/')).map((r) => r.slice('/programas/'.length))
guardar(
  '.htaccess',
  `# Diettissima: páginas HTML ya escritas, en Apache/LiteSpeed (Hostinger).
# Lo genera scripts/generar.mjs: no editar a mano.
Options -Indexes
AddDefaultCharset UTF-8
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddType text/markdown .md
AddCharset UTF-8 .md

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Una sola dirección para cada página: sin www, sin index.html y sin barra final
  RewriteCond %{HTTP_HOST} ^www\\. [NC]
  RewriteCond %{THE_REQUEST} !\\s/\\.well-known/
  RewriteRule ^(.*)$ ${SITIO}/$1 [R=301,L]
  RewriteCond %{THE_REQUEST} \\s/index\\.html
  RewriteRule ^index\\.html$ ${SITIO}/ [R=301,L]
  RewriteRule ^((?:${[...sueltas, 'programas'].join('|')})(?:/[a-z0-9-]+)?)/$ ${SITIO}/$1 [R=301,L]
  RewriteRule ^programas$ ${SITIO}/#works [R=301,NE,L]

  # El asistente de IA que pide Markdown (Accept: text/markdown) lo recibe en la dirección de siempre
  RewriteCond %{HTTP_ACCEPT} text/markdown [NC]
  RewriteRule ^$ paginas/index.md [L]
  RewriteCond %{HTTP_ACCEPT} text/markdown [NC]
  RewriteRule ^(${sueltas.join('|')})$ paginas/$1.md [L]
  RewriteCond %{HTTP_ACCEPT} text/markdown [NC]
  RewriteRule ^programas/(${programas.join('|')})$ paginas/programa-$1.md [L]
  # Esa misma versión, con dirección propia: /index.md, /contacto.md
  RewriteRule ^(index|${sueltas.join('|')})\\.md$ paginas/$1.md [L]
  RewriteRule ^programas/(${programas.join('|')})\\.md$ paginas/programa-$1.md [L]
  # Servidor MCP y su ficha
  RewriteRule ^mcp$ paginas/mcp.php [L]
  RewriteRule ^(\\.well-known/mcp/server-card\\.json|mcp/server-card)$ paginas/server-card.json [L]

  # Páginas
  RewriteRule ^(${sueltas.join('|')})$ paginas/$1.html [L]
  RewriteRule ^programas/(${programas.join('|')})$ paginas/programa-$1.html [L]
  # Informe del paciente: lo carga la aplicación con el código de la dirección
  RewriteRule ^informe/[^/]+/?$ paginas/informe.html [L]
  # Los archivos de esa carpeta no tienen dirección propia
  RewriteCond %{THE_REQUEST} \\s/paginas/
  RewriteCond %{REQUEST_URI} !^/404\\.html$
  RewriteRule ^ - [R=404,L]
</IfModule>

<IfModule mod_headers.c>
  # JS/CSS con hash en el nombre: cache inmutable 1 anyo
  <FilesMatch "\\.(js|css)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  # Media sin hash: 7 dias
  <FilesMatch "\\.(png|jpe?g|webp|svg|ico|mp4|webm|woff2?)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  # Vídeos que solo usaba la web anterior: si un navegador los pide, es que guarda una copia vieja de la página.
  # Con esta cabecera la borra y la próxima vez abre la nueva. Se puede quitar en febrero de 2027.
  <FilesMatch "^(hero|spatial)-medical\\.mp4$">
    Header set Clear-Site-Data '"cache"'
  </FilesMatch>
  # Paginas: el navegador pregunta siempre si hay version nueva. HTML y Markdown comparten dirección, según lo que se pida
  <FilesMatch "\\.(html|md)$">
    Header set Cache-Control "no-cache"
    Header append Vary Accept
  </FilesMatch>
  # Para asistentes de IA: cada página anuncia llms.txt; la portada, además, su versión en Markdown y el servidor MCP
  <FilesMatch "\\.html$">
    Header set Link '</llms.txt>; rel="describedby"; type="text/plain"'
  </FilesMatch>
  <Files "index.html">
    Header set Link '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"'
  </Files>
  <FilesMatch "^(llms\\.txt|server-card\\.json)$|\\.md$">
    Header set Access-Control-Allow-Origin "*"
  </FilesMatch>
  <FilesMatch "^(llms\\.txt|robots\\.txt|server-card\\.json)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  # La versión en Markdown señala a la página: los buscadores no la cuentan como otra
${RUTAS.map((ruta) => `  <Files "${path.basename(archivoMarkdown(ruta))}">
    Header set Link '<${SITIO}${ruta}>; rel="canonical"'
  </Files>`).join('\n')}
</IfModule>
`,
)
