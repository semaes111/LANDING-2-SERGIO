import { useRef } from 'react'
import { Link } from 'react-router'
import { PREGUNTAS_CONSULTA, PREGUNTAS_CUESTIONARIO, preguntasBasicas, type Pregunta } from '../data/faq'
import LlamadaFinal from '../components/LlamadaFinal'
import { useAparicion } from '../hooks/useAparicion'
import { usePrecios } from '../lib/precios'

function Grupo({ titulo, preguntas, enlace }: { titulo: string; preguntas: Pregunta[]; enlace: { a: string; texto: string } }) {
  return (
    <section style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>
      <h2
        className="faq-fade-up"
        style={{
          fontSize: 'clamp(24px, 3vw, 36px)',
          fontWeight: 400,
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
          margin: 0,
          marginBottom: '40px',
        }}
      >
        {titulo}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {preguntas.map(({ q, a }) => (
          <div key={q} className="faq-fade-up" style={{ borderTop: '1px solid rgba(10,10,10,0.12)', paddingTop: '24px' }}>
            <h3
              style={{
                fontSize: '20px',
                fontWeight: 500,
                color: '#0a0a0a',
                margin: 0,
                marginBottom: '12px',
                letterSpacing: '-0.01em',
              }}
            >
              {q}
            </h3>
            <p style={{ fontSize: '16px', lineHeight: 1.6, color: 'rgba(10,10,10,0.7)', margin: 0 }}>{a}</p>
          </div>
        ))}
      </div>
      <p className="faq-fade-up" style={{ marginTop: '32px', fontSize: '16px' }}>
        <Link to={enlace.a} style={{ color: '#0a0a0a', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          {enlace.texto}
        </Link>
      </p>
    </section>
  )
}

/** Todas las preguntas, con la respuesta a la vista: /preguntas-frecuentes */
export default function PreguntasFrecuentes() {
  const ref = useRef<HTMLDivElement>(null)
  useAparicion(ref, 'faq-fade-up')
  const { prices } = usePrecios()

  return (
    <div ref={ref}>
      <div
        style={{
          backgroundColor: '#f4f4f5',
          color: '#0a0a0a',
          padding: 'clamp(140px, 18vh, 200px) clamp(20px, 6vw, 80px) clamp(80px, 10vw, 140px)',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
          <h1
            style={{
              fontSize: 'clamp(40px, 6.5vw, 80px)',
              fontWeight: 400,
              letterSpacing: '-0.035em',
              lineHeight: 1.02,
              margin: 0,
            }}
          >
            Preguntas frecuentes
          </h1>
          <Grupo
            titulo="Precio, dirección y primera visita"
            preguntas={preguntasBasicas(prices)}
            enlace={{ a: '/programas/primera-consulta', texto: 'Ver la primera consulta en detalle' }}
          />
          <Grupo
            titulo="Medicación, pago y consulta online"
            preguntas={PREGUNTAS_CONSULTA}
            enlace={{ a: '/#precios', texto: 'Ver planes y precios' }}
          />
          <Grupo
            titulo="Cuestionario clínico"
            preguntas={PREGUNTAS_CUESTIONARIO}
            enlace={{ a: '/empezar', texto: 'Empezar la evaluación gratis' }}
          />
        </div>
      </div>
      <LlamadaFinal clase="faq-fade-up" mensaje="Hola, tengo una pregunta sobre la consulta de Diettissima." />
    </div>
  )
}
