import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router'
import { useCookieConsent } from '../components/CookieBanner'
import { EMAIL, enlaceWhatsApp } from '../lib/sitio'

gsap.registerPlugin(ScrollTrigger)

const DIRECCION = encodeURIComponent('Bulevar de El Ejido 231, 04700 El Ejido, Almería')
const ENLACE: React.CSSProperties = { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' }

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mapsAllowed = useCookieConsent('maps')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.from('.loc-animate', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%', once: true },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      style={{
        backgroundColor: '#0b0b0b',
        padding: '120px clamp(20px, 4vw, 60px)',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
          gap: '60px',
          alignItems: 'start',
        }}
      >
        {/* Left: map placeholder with iframe embed. data-solo-pantalla: no va en la versión en Markdown */}
        <div className="loc-animate" data-solo-pantalla>
          <div
            style={{
              width: '100%',
              aspectRatio: '16/10',
              minHeight: '320px', // en el móvil, para que quepa el aviso del mapa
              backgroundColor: '#1a1a1a',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {mapsAllowed ? (
              <iframe
                title="Diettissima"
                src={`https://www.google.com/maps?q=${DIRECCION}&z=16&hl=es&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '16px',
                  padding: '32px',
                  textAlign: 'center',
                }}
              >
                <p
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.5)',
                    margin: 0,
                  }}
                >
                  Mapa desactivado
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.72)',
                    margin: 0,
                    maxWidth: '320px',
                  }}
                >
                  El mapa de Google requiere cookies de terceros. Acepta las cookies de Google
                  Maps para ver la localización aquí, o ábrelo en Google Maps directamente.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    type="button"
                    onClick={() => window.openCookieSettings?.()}
                    style={{
                      padding: '10px 18px',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: '#0a0a0a',
                      backgroundColor: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    Configurar cookies
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${DIRECCION}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '10px 18px',
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: '#ffffff',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(255,255,255,0.32)',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontFamily: 'inherit',
                    }}
                  >
                    Abrir en Maps ↗
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: info */}
        <div>
          <p
            className="loc-animate"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.6)',
              textTransform: 'uppercase',
              marginBottom: '18px',
            }}
          >
            Ubicación y contacto
          </p>
          <h2
            className="loc-animate"
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ffffff',
              marginBottom: '32px',
            }}
          >
            Diettissima · Consulta Dr. Martínez Escobar
          </h2>

          <div className="loc-animate" style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)', marginBottom: '8px' }}>
              C/ Bulevar de El Ejido 231, Portal I, 3B
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
              04700 El Ejido (Almería) · España
            </p>
          </div>

          <div className="loc-animate" style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '10px' }}>
              Horario
            </p>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(255,255,255,0.75)' }}>
              Lunes a viernes 09:00 – 14:00 y 16:30 – 20:30
              <br />
              Sábados 09:00 – 14:00 (telemedicina)
            </p>
          </div>

          <div className="loc-animate" style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '10px' }}>
              Contacto directo
            </p>
            <p style={{ fontSize: '14px', lineHeight: 2, color: 'rgba(255,255,255,0.75)' }}>
              ✉️{' '}
              <a href={`mailto:${EMAIL}`} style={ENLACE}>
                {EMAIL}
              </a>
              <br />
              💬{' '}
              <a
                href={enlaceWhatsApp('Hola, me interesa Diettissima y querría preguntar por una consulta.')}
                target="_blank"
                rel="noopener noreferrer"
                style={ENLACE}
              >
                WhatsApp Business
              </a>
              <br />
              📞 Teléfono disponible en consulta
            </p>
          </div>

          <div className="loc-animate" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${DIRECCION}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                color: '#ffffff',
                border: '1px solid #ffffff',
                padding: '14px 28px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Cómo llegar
            </a>
            <Link
              to="/#hero"
              style={{
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                color: '#0b0b0b',
                backgroundColor: '#ffffff',
                border: '1px solid #ffffff',
                padding: '14px 28px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Reservar online
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
