/** Enlace a la fuente de una cifra. */
export default function Fuente({ texto, url }: { texto: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
    >
      {texto}
    </a>
  )
}
