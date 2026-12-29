/** Datos fijos de la web que se usan en varios sitios. */
export const SITIO = 'https://diettissima.es'
export const WHATSAPP = '34640056272'
export const EMAIL = 'hola@diettissima.es'
export const INSTAGRAM = 'https://www.instagram.com/noadelgazo/'
export const TIKTOK = 'https://www.tiktok.com/@noadelgazo'

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}
