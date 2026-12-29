import type { Meta } from '../data/seo'
import { SITIO } from './sitio'

const atributo = (selector: string, nombre: string, valor: string) =>
  document.head.querySelector(selector)?.setAttribute(nombre, valor)

/** Pone el título y los datos de la página al navegar sin recargar. En la carga inicial ya vienen en el HTML. */
export function ponerCabecera({ ruta, titulo, descripcion, indexar }: Meta) {
  const url = SITIO + ruta
  document.title = titulo
  atributo('meta[name="description"]', 'content', descripcion)
  atributo('meta[name="robots"]', 'content', indexar ? 'index, follow, max-image-preview:large' : 'noindex')
  atributo('link[rel="canonical"]', 'href', url)
  atributo('meta[property="og:title"]', 'content', titulo)
  atributo('meta[property="og:description"]', 'content', descripcion)
  atributo('meta[property="og:url"]', 'content', url)
}
