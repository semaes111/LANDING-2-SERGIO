import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import WordsPullUp from '../components/effects/WordsPullUp'
import TiltCard from '../components/effects/TiltCard'
import { PREGUNTAS_CONSULTA } from '../data/faq'
import { TRANSPARENCIA, puertasDeEntrada, tarifasDeSeguimiento, type Puerta } from '../data/puertas'
import { usePrecios } from '../lib/precios'

gsap.registerPlugin(ScrollTrigger)

/**
 * Precios de la portada: /#precios
 *
 *   - Tres puertas de entrada, de mayor a menor importe: programa, primera consulta y pre-evaluación gratuita. En el
 *     móvil se apilan en ese mismo orden.
 *   - Debajo, a la vista y no en las preguntas: lo que no está incluido y el pago fraccionado.
 *   - Las tarifas de quien ya es paciente van en un bloque aparte, para no comparar visitas con programas.
 *   - Textos e importes: src/data/puertas.ts. Van escritos en el HTML, y los botones son enlaces normales.
 */
const ACENTO = '#0f766e'
const FONDO_ACENTO = '#e9f5f2'
const FUENTE = '"Helvetica Neue", sans-serif'

const ANTETITULO: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.24em',
  color: 'rgba(0,0,0,0.6)',
  textTransform: 'uppercase',
}

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { prices } = usePrecios()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.pricing-card-anim', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="precios"
      ref={sectionRef}
      style={{
        backgroundColor: '#f4f4f5',
        padding: '120px clamp(20px, 4vw, 60px)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ ...ANTETITULO, marginBottom: '18px' }}>Puertas de entrada</p>
          <WordsPullUp
            text="Consigue 90 días de acompañamiento médico continuo"
            as="h2"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#000000',
              margin: '0 auto',
              maxWidth: '900px',
            }}
          />
          <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#555555', margin: '20px auto 0', maxWidth: '600px' }}>
            Elige cómo empezar. Atención clínica sin culpa, presencial u online.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 max-lg:mx-auto max-lg:max-w-[560px]">
          {puertasDeEntrada(prices).map((puerta) => (
            <div key={puerta.titulo} className="pricing-card-anim" style={{ display: 'flex' }}>
              <TiltCard maxTilt={6} scaleOnHover={1.015} style={{ width: '100%', display: 'flex' }}>
                <Tarjeta puerta={puerta} />
              </TiltCard>
            </div>
          ))}
        </div>

        <p
          style={{
            position: 'relative', // por encima de la sombra de la tarjeta destacada
            marginTop: '24px',
            padding: '20px 24px',
            border: '1px solid #d4d4d8',
            borderRadius: '12px',
            backgroundColor: '#ffffff',
            fontSize: '14px',
            lineHeight: 1.65,
            color: '#444444',
          }}
        >
          <strong style={{ fontWeight: 600, color: '#0a0a0a' }}>Transparencia antes de reservar:</strong> {TRANSPARENCIA}
        </p>

        <div
          className="grid items-center gap-x-10 gap-y-5 md:grid-cols-[1fr_2fr]"
          style={{
            marginTop: '56px',
            padding: '28px 32px',
            border: '1px solid #d4d4d8',
            borderLeft: '4px solid #52525b',
            borderRadius: '12px',
            backgroundColor: '#ffffff',
          }}
        >
          <h3 style={{ fontSize: '20px', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.25, color: '#0a0a0a', margin: 0 }}>
            Para pacientes ya en seguimiento
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px' }}>
            {tarifasDeSeguimiento(prices).map(({ nombre, precio, detalle }) => (
              <li key={nombre} style={{ fontSize: '14px', lineHeight: 1.6, color: '#555555' }}>
                <strong style={{ fontWeight: 600, color: '#0a0a0a' }}>
                  {nombre}: {precio}
                </strong>{' '}
                ({detalle}).
              </li>
            ))}
          </ul>
        </div>

        {/* Preguntas frecuentes */}
        <div style={{ marginTop: '88px', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
          <p style={{ ...ANTETITULO, marginBottom: '28px', textAlign: 'center' }}>Preguntas frecuentes</p>
          {PREGUNTAS_CONSULTA.map((p) => (
            <FAQItem key={p.q} {...p} />
          ))}
          <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '14px' }}>
            <Link
              to="/preguntas-frecuentes"
              style={{ color: '#000000', textDecoration: 'underline', textUnderlineOffset: '5px' }}
            >
              Ver todas las preguntas
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

function Tarjeta({ puerta }: { puerta: Puerta }) {
  const { destacada } = puerta

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: destacada ? FONDO_ACENTO : '#ffffff',
        border: destacada ? `2px solid ${ACENTO}` : '1px solid #d4d4d8',
        borderRadius: '16px',
        boxShadow: destacada ? '0 20px 44px rgba(15,118,110,0.18)' : '0 4px 12px rgba(0,0,0,0.04)',
      }}
    >
      <p
        style={{
          margin: 0,
          padding: '11px 16px',
          textAlign: 'center',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: destacada ? '#ffffff' : '#3f3f46',
          backgroundColor: destacada ? ACENTO : '#ececee',
        }}
      >
        {puerta.etiqueta}
      </p>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '30px 26px 26px' }}>
        <h3
          style={{
            fontSize: 'clamp(21px, 2vw, 25px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            textAlign: 'center',
            color: '#0a0a0a',
            margin: 0,
          }}
        >
          {puerta.titulo}
        </h3>
        <p style={{ margin: '14px 0 0', textAlign: 'center', color: '#555555', fontSize: '14px' }}>
          <span
            style={{
              fontSize: 'clamp(44px, 5vw, 56px)',
              fontWeight: 500,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              color: '#0a0a0a',
              whiteSpace: 'nowrap',
            }}
          >
            {puerta.precio}
          </span>{' '}
          <span style={{ marginLeft: '4px' }}>{puerta.unidad}</span>
        </p>
        <p style={{ margin: '12px 0 0', textAlign: 'center', fontSize: '14px', lineHeight: 1.6, color: '#444444' }}>
          {puerta.subtitulo}
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: '24px 0 26px', display: 'grid', gap: '12px' }}>
          {puerta.lista.map((punto) => (
            <li key={punto} style={{ display: 'flex', gap: '10px', fontSize: '14px', lineHeight: 1.5, color: '#27272a' }}>
              <Check size={17} strokeWidth={2.4} color={ACENTO} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
              {punto}
            </li>
          ))}
        </ul>

        {/* Los botones quedan a la misma altura en las tres tarjetas. */}
        <div style={{ marginTop: 'auto' }}>
          <Boton puerta={puerta} />
          <p
            className="lg:min-h-[3em]"
            style={{
              margin: '14px 0 0',
              textAlign: 'center',
              fontSize: '12.5px',
              lineHeight: 1.5,
              color: '#52525b',
            }}
          >
            {puerta.pie}
          </p>
        </div>
      </div>
    </div>
  )
}

function Boton({ puerta: { boton, destino, destacada } }: { puerta: Puerta }) {
  const [encima, setEncima] = useState(false)
  const solido = destacada || encima
  const comun = {
    onMouseEnter: () => setEncima(true),
    onMouseLeave: () => setEncima(false),
    style: {
      display: 'block',
      padding: '15px 20px',
      textAlign: 'center',
      fontSize: '14px',
      fontWeight: 500,
      letterSpacing: '0.02em',
      textDecoration: 'none',
      color: solido ? '#ffffff' : '#0a0a0a',
      backgroundColor: solido ? '#0a0a0a' : 'transparent',
      border: '1.5px solid #0a0a0a',
      borderRadius: '10px',
      boxShadow: destacada ? '0 4px 14px rgba(0,0,0,0.18)' : 'none',
      transition: 'background-color 0.18s ease, color 0.18s ease, transform 0.18s ease',
      transform: encima ? 'translateY(-1px)' : 'none',
      fontFamily: FUENTE,
    } satisfies React.CSSProperties,
  }

  return destino.startsWith('/') ? (
    <Link to={destino} {...comun}>
      {boton}
    </Link>
  ) : (
    <a href={destino} target="_blank" rel="noopener noreferrer" {...comun}>
      {boton}
    </a>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div
      style={{
        borderBottom: '1px solid #e5e5e5',
        padding: '18px 0',
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          textAlign: 'left',
          fontSize: '15px',
          fontWeight: 500,
          color: '#000000',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {q}
        <span aria-hidden="true" style={{ fontSize: '18px', marginLeft: '12px' }}>{open ? '−' : '+'}</span>
      </button>
      <p
        id={id}
        hidden={!open}
        style={{
          fontSize: '14px',
          lineHeight: 1.6,
          color: '#555555',
          marginTop: '12px',
          maxWidth: '680px',
        }}
      >
        {a}
      </p>
    </div>
  )
}
