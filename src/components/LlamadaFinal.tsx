import type { CSSProperties, MouseEvent } from 'react'
import { Link } from 'react-router'
import { enlaceWhatsApp } from '../lib/sitio'

const BOTON: CSSProperties = {
  display: 'inline-block',
  padding: '14px 28px',
  fontSize: '13px',
  fontWeight: 500,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  border: '1px solid #0a0a0a',
  borderRadius: '10px',
  textDecoration: 'none',
  fontFamily: '"Helvetica Neue", sans-serif',
}

const estilo = (cambio: (s: CSSStyleDeclaration) => void) => (e: MouseEvent<HTMLAnchorElement>) =>
  cambio(e.currentTarget.style)

/** Cierre de página: ver precios o preguntar por WhatsApp. */
export default function LlamadaFinal({ clase, mensaje }: { clase: string; mensaje: string }) {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(100px, 12vh, 140px) clamp(20px, 4vw, 60px)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <h2
          className={clase}
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 400,
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
            color: '#0a0a0a',
            margin: 0,
            marginBlockEnd: '24px',
          }}
        >
          ¿Listo para empezar?
        </h2>
        <p
          className={clase}
          style={{ fontSize: '16px', lineHeight: 1.6, color: '#555555', margin: 0, marginBlockEnd: '40px' }}
        >
          La primera consulta incluye una evaluación clínica completa y un plan personalizado. Atención médica directa, sin
          formularios largos.
        </p>
        <div className={clase} style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/#precios"
            style={{ ...BOTON, color: '#ffffff', backgroundColor: '#0a0a0a', transition: 'transform 0.18s ease' }}
            onMouseEnter={estilo((s) => (s.transform = 'translateY(-1px)'))}
            onMouseLeave={estilo((s) => (s.transform = 'translateY(0)'))}
          >
            Ver planes y precios
          </Link>
          <a
            href={enlaceWhatsApp(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...BOTON, color: '#0a0a0a', backgroundColor: 'transparent', transition: 'background-color 0.18s ease' }}
            onMouseEnter={estilo((s) => (s.backgroundColor = 'rgba(0,0,0,0.05)'))}
            onMouseLeave={estilo((s) => (s.backgroundColor = 'transparent'))}
          >
            Pregúntanos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
