import { Link } from 'react-router'

const ENLACES = [
  { a: '/', texto: 'Ir a la portada' },
  { a: '/#works', texto: 'Ver programas y servicios' },
  { a: '/preguntas-frecuentes', texto: 'Preguntas frecuentes' },
  { a: '/#ubicacion', texto: 'Dirección y contacto' },
]

/** Dirección que no existe. El servidor la envía con el código 404. */
export default function NotFound() {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        minHeight: '80vh',
        padding: 'clamp(160px, 22vh, 240px) clamp(20px, 4vw, 60px) 120px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.24em', color: '#666666', marginBottom: '20px' }}>
          ERROR 404
        </p>
        <h1
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            marginBottom: '24px',
          }}
        >
          Esta página no existe
        </h1>
        <p style={{ fontSize: '17px', lineHeight: 1.6, color: '#444444', maxWidth: '560px', marginBottom: '40px' }}>
          La dirección ha cambiado o tiene algún error. Desde aquí puedes seguir:
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '16px' }}>
          {ENLACES.map(({ a, texto }) => (
            <li key={a}>
              <Link to={a} style={{ fontSize: '17px', color: '#000000', textDecoration: 'underline', textUnderlineOffset: '5px' }}>
                {texto}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
