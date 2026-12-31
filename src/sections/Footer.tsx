import { Link, useLocation } from 'react-router'
import { rooms } from '../data/rooms'
import { rutaDe, sinRevisar } from '../data/seo'
import { EMAIL, INSTAGRAM, TIKTOK, enlaceWhatsApp } from '../lib/sitio'

export default function Footer() {
  const { pathname } = useLocation()
  return (
    <footer
      id="footer"
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #000000',
        padding: '80px clamp(20px, 4vw, 60px) 0',
        minHeight: '600px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Top: Navigation + Office Info */}
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '48px',
          paddingBottom: '80px',
        }}
      >
        {/* Col 1: Programas. Un enlace por cada programa con página propia */}
        <div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#000000',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Programas
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {rooms.map((room) => {
              const ruta = rutaDe(room)
              return ruta && <FooterLink key={room.id} to={ruta}>{room.title}</FooterLink>
            })}
          </ul>
        </div>

        {/* Col 2: Información */}
        <div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#000000',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Información
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FooterLink to="/#works">Tratamiento</FooterLink>
            <FooterLink to="/#capabilities">Cómo funciona</FooterLink>
            <FooterLink to="/#precios">Precios</FooterLink>
            <FooterLink to="/#calculadora">Calcula tu IMC</FooterLink>
            <FooterLink to="/preguntas-frecuentes">Preguntas frecuentes</FooterLink>
            <FooterLink to="/#ubicacion">Llegar</FooterLink>
          </ul>
        </div>

        {/* Col 3: Clínica */}
        <div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#000000',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Clínica
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FooterLink to="/quienes-somos">Sobre nosotros</FooterLink>
            <FooterLink to="/dr-sergio-martinez-escobar">Dr. Martínez Escobar</FooterLink>
            <FooterLink to="/#ubicacion">Diettissima</FooterLink>
            <FooterLink to="/#hero">Telemedicina</FooterLink>
            <FooterLink to="/contacto">Contacto</FooterLink>
          </ul>
        </div>

        {/* Col 4: Legal */}
        <div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#000000',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Legal
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FooterLink to="/aviso-legal">Aviso legal</FooterLink>
            <FooterLink to="/privacidad">Privacidad RGPD</FooterLink>
            <FooterLink to="/cookies">Cookies</FooterLink>
            <li>
              <button
                type="button"
                onClick={() => window.openCookieSettings?.()}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  margin: 0,
                  fontSize: '13px',
                  color: '#666666',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#000000'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#666666'
                }}
              >
                Configurar cookies
              </button>
            </li>
            <FooterLink to="/compliance-ai">Compliance AI Act</FooterLink>
          </ul>
        </div>

        {/* Col 5: Contacto */}
        <div>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: '#000000',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}
          >
            Contacto
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FooterLink to={`mailto:${EMAIL}`}>{EMAIL}</FooterLink>
            <FooterLink to={enlaceWhatsApp('Hola, me interesa Diettissima. ¿Pueden darme más información?')}>
              WhatsApp Business
            </FooterLink>
            <FooterLink to={INSTAGRAM}>Instagram: @dr.sergiomartinez_nutricion</FooterLink>
            <FooterLink to={TIKTOK}>TikTok: @noadelgazo</FooterLink>
          </ul>
        </div>
      </div>

      {/* Legal strip */}
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
          paddingBottom: '32px',
        }}
      >
        <p
          style={{
            fontSize: '13px',
            color: '#444444',
            lineHeight: 1.6,
            maxWidth: '900px',
            marginBottom: '12px',
          }}
        >
          {sinRevisar(pathname)
            ? 'Textos, imágenes y vídeos creados con ayuda de inteligencia artificial.'
            : 'Textos revisados por el Dr. Sergio Martínez Escobar, especialista en Medicina Intensiva, el 29 de diciembre de 2026. Imágenes y vídeos creados con inteligencia artificial.'}
        </p>
        <p
          style={{
            fontSize: '11px',
            color: '#666666',
            lineHeight: 1.6,
            maxWidth: '900px',
          }}
        >
          NEXT HORIZONT AI, S.L. · CIF B22793418 · Dr. Sergio Martínez Escobar · Médico colegiado nº 04/1809464 · Colegio de Médicos de Almería.
          Información médica con finalidad informativa y educativa; no sustituye consulta presencial.
          Tratamientos farmacológicos sujetos a prescripción individualizada. Cumplimiento RGPD y EU AI Act. · DPO: privacidad@diettissima.es
        </p>
      </div>

      {/* Bottom: Giant Wordmark */}
      <div
        style={{
          width: '100%',
          overflow: 'hidden',
          lineHeight: 0.85,
          paddingBottom: '0',
        }}
      >
        <span
          style={{
            display: 'block',
            fontSize: 'clamp(80px, 18vw, 320px)',
            fontWeight: 400,
            letterSpacing: '-0.04em',
            color: '#000000',
            whiteSpace: 'nowrap',
            transform: 'translateY(15%)',
            userSelect: 'none',
          }}
        >
          DIETTISSIMA
        </span>
      </div>
    </footer>
  )
}

const ENLACE: React.CSSProperties = {
  fontSize: '14px',
  color: '#666666',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
  display: 'inline-block',
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  const comun = {
    style: ENLACE,
    onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.currentTarget.style.color = '#000000'
    },
    onMouseLeave: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.currentTarget.style.color = '#666666'
    },
  }

  return (
    <li>
      {to.startsWith('/') ? (
        <Link to={to} {...comun}>
          {children}
        </Link>
      ) : (
        <a href={to} {...(to.startsWith('https:') && { target: '_blank', rel: 'noopener noreferrer' })} {...comun}>
          {children}
        </a>
      )}
    </li>
  )
}
