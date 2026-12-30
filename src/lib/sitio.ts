/** Datos fijos de la web que se usan en varios sitios. */
export const SITIO = 'https://diettissima.es'
export const WHATSAPP = '34640056272'
export const EMAIL = 'hola@diettissima.es'
export const INSTAGRAM = 'https://www.instagram.com/dr.sergiomartinez_nutricion/'
export const TIKTOK = 'https://www.tiktok.com/@noadelgazo'
export const DIRECCION = 'C/ Bulevar de El Ejido 231, Portal I, 3B, 04700 El Ejido (Almería)'
export const HORARIO =
  'De lunes a viernes, de 09:00 a 14:00 y de 16:30 a 20:30. Los sábados, de 09:00 a 14:00, solo por telemedicina.'

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}
