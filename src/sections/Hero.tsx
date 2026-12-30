import { useState } from 'react'
import { Link } from 'react-router'
import FondoAnimado from '../components/effects/FondoAnimado'
import { enlaceWhatsApp } from '../lib/sitio'

const WHATSAPP_CONSULTA = enlaceWhatsApp('Hola, me interesa Diettissima y querría preguntar por una consulta.')

export default function Hero() {
  // Hover states for the two CTAs (primary registration, secondary WhatsApp).
  const [primaryHovered, setPrimaryHovered] = useState(false)
  const [secondaryHovered, setSecondaryHovered] = useState(false)

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '700px',
        backgroundColor: '#0b0b0b',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
      }}
    >
      {/* Left: shader */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '420px',
          overflow: 'hidden',
        }}
      >
        <FondoAnimado />
        {/* Oscurece la parte baja para que el texto se lea sobre los tonos claros */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 25%, rgba(0,0,0,0.6) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 'clamp(24px, 4vw, 48px)',
            left: 'clamp(24px, 4vw, 48px)',
            right: 'clamp(24px, 4vw, 48px)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.02,
              color: '#ffffff',
              marginBottom: '16px',
              textShadow: '0 2px 24px rgba(0,0,0,0.25)',
              maxWidth: '520px',
            }}
          >
            Reserva tu{' '}
            <br />
            consulta médica
          </h2>
          <p
            style={{
              fontSize: '13px',
              letterSpacing: '0.18em',
              color: 'rgba(255,255,255,0.9)',
              textTransform: 'uppercase',
            }}
          >
            DIETTISSIMA · Consultas & Reservas
          </p>
        </div>
      </div>

      {/* Right: dual CTA (primary registration + secondary WhatsApp) */}
      <div
        style={{
          backgroundColor: '#0b0b0b',
          color: '#ffffff',
          padding: 'clamp(40px, 5vw, 72px) clamp(24px, 4vw, 60px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ maxWidth: '520px', width: '100%', marginLeft: 'auto', marginRight: 'auto' }}>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.6)',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            Primera evaluación · Sin coste
          </p>
          <h3
            style={{
              fontSize: 'clamp(28px, 3.2vw, 40px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              marginBottom: '20px',
              margin: 0,
            }}
          >
            Solicita tu consulta médica
          </h3>
          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.78)',
              margin: 0,
              marginTop: '20px',
              marginBottom: '40px',
              maxWidth: '460px',
            }}
          >
            Te ayudamos a entender tu situación con un cuestionario clínico de 5 minutos.
            Después agendamos tu consulta.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Primary CTA: navigates to /empezar */}
            <Link
              to="/empezar"
              onMouseEnter={() => setPrimaryHovered(true)}
              onMouseLeave={() => setPrimaryHovered(false)}
              style={{
                padding: '20px 28px',
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                color: primaryHovered ? '#ffffff' : '#0b0b0b',
                backgroundColor: primaryHovered ? 'transparent' : '#ffffff',
                border: '1px solid #ffffff',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
                fontFamily: '"Helvetica Neue", sans-serif',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <span>Evaluación gratis</span>
              <span aria-hidden="true">→</span>
            </Link>

            {/* Secondary CTA: opens WhatsApp directly */}
            <a
              href={WHATSAPP_CONSULTA}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setSecondaryHovered(true)}
              onMouseLeave={() => setSecondaryHovered(false)}
              style={{
                padding: '20px 28px',
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                color: secondaryHovered ? '#0b0b0b' : 'rgba(255,255,255,0.85)',
                backgroundColor: secondaryHovered ? '#ffffff' : 'transparent',
                border: '1px solid rgba(255,255,255,0.4)',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
                fontFamily: '"Helvetica Neue", sans-serif',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <span>Prefiero WhatsApp directo</span>
            </a>
          </div>

          {/* Reassurance row */}
          <p
            style={{
              fontSize: '12px',
              letterSpacing: '0.05em',
              color: 'rgba(255,255,255,0.5)',
              margin: 0,
              marginTop: '32px',
            }}
          >
            5 minutos · Tus datos cifrados · Sin compromiso
          </p>
        </div>
      </div>
    </section>
  )
}
