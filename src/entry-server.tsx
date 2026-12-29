/* eslint-disable react-refresh/only-export-components -- solo se ejecuta al generar las páginas */
import { text } from 'node:stream/consumers'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from './App'

export { RUTAS, metaDe } from './data/seo'
export { PRECIOS_GUARDADOS } from './lib/precios'
export { datosDe } from './lib/datosEstructurados'
export { SITIO } from './lib/sitio'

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
