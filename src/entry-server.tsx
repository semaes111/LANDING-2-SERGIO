/* eslint-disable react-refresh/only-export-components -- solo se ejecuta al generar las páginas */
import { text } from 'node:stream/consumers'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from './App'

export { RUTAS, metaDe, rutaDe } from './data/seo'
export { PRECIOS_GUARDADOS, importe } from './lib/precios'
export { datosDe } from './lib/datosEstructurados'
export { DIRECCION, EMAIL, HORARIO, INSTAGRAM, SITIO, TIKTOK, WHATSAPP, enlaceWhatsApp } from './lib/sitio'
export { DOCTOR } from './data/doctor'
export { PREGUNTAS_CONSULTA, PREGUNTAS_CUESTIONARIO, preguntasBasicas } from './data/faq'
export { TRANSPARENCIA, puertasDeEntrada, tarifasDeSeguimiento } from './data/puertas'
export { rooms } from './data/rooms'
export { default as HERRAMIENTAS } from './data/herramientas.json'

/** HTML de una página, con todo su texto. */
export async function pintar(ruta: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={ruta}>
      <App />
    </StaticRouter>,
    // Sin partir el contenido: todo el texto queda en su sitio y no al final de la página.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  )
  return text(prelude)
}
