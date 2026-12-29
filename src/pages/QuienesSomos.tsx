import { useRef } from 'react'
import { Link } from 'react-router'
import {
  Microscope,
  Stethoscope,
  Sparkles,
  Layers,
  Cpu,
  Award,
} from 'lucide-react'
import WordsPullUp from '../components/effects/WordsPullUp'
import TextRevealOnScroll from '../components/effects/TextRevealOnScroll'
import { BentoGrid, BentoCard, BENTO_RESPONSIVE_CSS } from '../components/effects/BentoGrid'
import AvisoIA from '../components/AvisoIA'
import NumberTicker from '../components/effects/NumberTicker'
import { CargosHospitalarios, TrayectoriaAcademica } from '../components/Credenciales'
import LlamadaFinal from '../components/LlamadaFinal'
import { useAparicion } from '../hooks/useAparicion'
import { useEnNavegador } from '../hooks/useEnNavegador'

/**
 * Quiénes Somos — about page for Centro NextHorizont Health.
 *
 * Editorial content adapted from a separate Kimi project ZIP that the user
 * uploaded. Selectively integrated: only the high-value differentiators,
 * doctor credentials, and KPIs were kept. Hero, footer, header,
 * preloader, login, and tRPC contact form from the ZIP were discarded
 * because they conflict with already-shipping equivalents in this project.
 *
 * Visual decisions:
 *   - Black hero (#0a0a0a) → light credentials section → black KPIs section
 *     → final CTA on light background. Three-band rhythm matches the home.
 *   - No 3D / Three.js (kept the page as editorial typography-driven content)
 *   - Reuses BentoGrid, NumberTicker, WordsPullUp from /components/effects/
 *   - Doctor photo loaded as <img loading="lazy" src=".webp"> with .jpg
 *     fallback for legacy Safari (via <picture>)
 *   - Final CTA scrolls to #precios on the home (handled via window.location)
 */

type DiffValue = {
  icon: React.ReactNode
  title: string
  detail: string
}

const DIFFERENTIATORS: DiffValue[] = [
  {
    icon: <Microscope size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Rigor científico',
    detail:
      'Dirección médica con producción investigadora indexada en revistas internacionales de primer nivel: Chest, Critical Care Medicine, Resuscitation.',
  },
  {
    icon: <Stethoscope size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Experiencia hospitalaria',
    detail:
      'Más de dos décadas en medicina crítica e intensiva, donde cada decisión se basa en la evidencia.',
  },
  {
    icon: <Sparkles size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Experiencia en obesidad',
    detail:
      'Desde 2017 tratamos la obesidad como una enfermedad, con valoración médica, nutrición y seguimiento.',
  },
  {
    icon: <Award size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Pacientes atendidos',
    detail:
      'Más de 5.000 pacientes, con seguimiento personalizado a largo plazo.',
  },
  {
    icon: <Layers size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Enfoque integral',
    detail:
      'No solo prescribimos: integramos farmacología, nutrición, conducta y seguimiento médico estricto en un programa único.',
  },
  {
    icon: <Cpu size={28} color="rgba(255,255,255,0.85)" strokeWidth={1.5} />,
    title: 'Tecnología propia',
    detail:
      'Respaldados por NextHorizont AI, integrando inteligencia artificial al servicio del seguimiento clínico y la personalización.',
  },
]

export default function QuienesSomos() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const anio = useEnNavegador(() => new Date().getFullYear(), __ANIO__)
  useAparicion(sectionRef, 'qs-fade-up')

  const kpis = [
    { value: 5000, prefix: '+', label: 'Pacientes atendidos' },
    { value: anio - 2017, suffix: ' años', label: 'Tratando la obesidad, desde 2017' },
    { value: 50, prefix: '+', label: 'Publicaciones internacionales indexadas' },
    { value: 25, prefix: '+', suffix: ' años', label: 'En medicina hospitalaria' },
  ]

  return (
    <div ref={sectionRef} style={{ backgroundColor: '#ffffff' }}>
      {/* HERO — black band */}
      <section
        style={{
          backgroundColor: '#0a0a0a',
          color: '#ffffff',
          padding: 'clamp(140px, 18vh, 200px) clamp(20px, 4vw, 60px) clamp(80px, 10vh, 120px)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.55)',
              textTransform: 'uppercase',
              marginBottom: '28px',
              margin: 0,
              marginBlockEnd: '28px',
            }}
          >
            Sobre nosotros
          </p>
          <WordsPullUp
            text="Diettissima"
            as="h1"
            style={{
              fontSize: 'clamp(40px, 6.5vw, 88px)',
              fontWeight: 400,
              letterSpacing: '-0.035em',
              lineHeight: 1.02,
              color: '#ffffff',
              margin: 0,
              marginBlockEnd: '28px',
            }}
          />
          <TextRevealOnScroll
            text="Una clínica fundada por especialistas en medicina crítica que, desde 2017, integran farmacología avanzada, nutrición personalizada y tecnología de IA para tratar la obesidad como lo que es: una enfermedad metabólica seria. En El Ejido, Almería."
            style={{
              fontSize: 'clamp(16px, 1.5vw, 20px)',
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.92)',
              maxWidth: '720px',
              margin: 0,
            }}
          />
        </div>
      </section>

      {/* DIFFERENTIATORS — black band continues with bento grid */}
      <section
        style={{
          backgroundColor: '#0a0a0a',
          padding: 'clamp(60px, 8vh, 100px) clamp(20px, 4vw, 60px) clamp(120px, 14vh, 160px)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p
            className="qs-fade-up"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.55)',
              textTransform: 'uppercase',
              marginBottom: '20px',
              margin: 0,
              marginBlockEnd: '20px',
            }}
          >
            Lo que nos diferencia
          </p>
          <h2
            className="qs-fade-up"
            style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 400,
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              color: '#ffffff',
              margin: 0,
              marginBlockEnd: '64px',
              maxWidth: '720px',
            }}
          >
            Seis pilares que definen nuestra forma de hacer medicina.
          </h2>

          <style>{BENTO_RESPONSIVE_CSS}</style>
          <BentoGrid>
            {DIFFERENTIATORS.map((d, i) => (
              <BentoCard key={d.title} colSpan={2} rowSpan={1} index={i}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {d.icon}
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 400,
                      color: '#ffffff',
                      margin: 0,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {d.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: 1.6,
                      color: 'rgba(255,255,255,0.72)',
                      margin: 0,
                    }}
                  >
                    {d.detail}
                  </p>
                </div>
              </BentoCard>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* DR. MARTÍNEZ ESCOBAR — light band, photo + credentials */}
      <section
        style={{
          backgroundColor: '#f4f4f5',
          padding: 'clamp(120px, 14vh, 160px) clamp(20px, 4vw, 60px)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p
            className="qs-fade-up"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(0,0,0,0.6)',
              textTransform: 'uppercase',
              margin: 0,
              marginBlockEnd: '20px',
            }}
          >
            Dirección médica
          </p>
          <h2
            className="qs-fade-up"
            style={{
              fontSize: 'clamp(28px, 4.5vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#0a0a0a',
              margin: 0,
              marginBlockEnd: '60px',
              maxWidth: '720px',
            }}
          >
            Dr. Sergio Martínez Escobar
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: 'clamp(40px, 5vw, 80px)',
              alignItems: 'flex-start',
            }}
          >
            {/* Foto del Dr. con <picture> para fallback JPEG */}
            <div className="qs-fade-up">
              <div style={{ position: 'relative' }}>
              <picture>
                <source
                  srcSet="/equipo/dr-martinez.webp"
                  type="image/webp"
                />
                <img
                  src="/equipo/dr-martinez.jpg"
                  alt="Dr. Sergio Martínez Escobar — director médico de Diettissima"
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    aspectRatio: '1200 / 649',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.10)',
                  }}
                />
              </picture>
              <AvisoIA />
              </div>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: '#666666',
                  margin: 0,
                  marginBlockStart: '20px',
                }}
              >
                Director Médico de Diettissima · Especialista en Medicina Intensiva · Doctor en
                Medicina por la Universidad de Granada (Suma Cum Laude).{' '}
                <Link
                  to="/dr-sergio-martinez-escobar"
                  style={{ color: '#0a0a0a', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  Ver su perfil
                </Link>
              </p>
            </div>

            <div>
              <TrayectoriaAcademica clase="qs-fade-up" style={{ marginBlockEnd: '40px' }} />
              <CargosHospitalarios clase="qs-fade-up" />
            </div>
          </div>
        </div>
      </section>

      {/* KPIs — black band, big numbers */}
      <section
        style={{
          backgroundColor: '#0a0a0a',
          padding: 'clamp(100px, 12vh, 140px) clamp(20px, 4vw, 60px)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p
            className="qs-fade-up"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.55)',
              textTransform: 'uppercase',
              margin: 0,
              marginBlockEnd: '20px',
            }}
          >
            Rigor científico en números
          </p>
          <h2
            className="qs-fade-up"
            style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 400,
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              color: '#ffffff',
              margin: 0,
              marginBlockEnd: '60px',
              maxWidth: '720px',
            }}
          >
            La trayectoria detrás de cada consulta.
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: 'clamp(32px, 4vw, 48px)',
            }}
          >
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="qs-fade-up"
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.18)',
                  paddingBlockStart: '20px',
                }}
              >
                <NumberTicker
                  value={kpi.value}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                  style={{
                    fontSize: 'clamp(40px, 5vw, 64px)',
                    fontWeight: 400,
                    letterSpacing: '-0.025em',
                    lineHeight: 1,
                    color: '#ffffff',
                    display: 'block',
                  }}
                />
                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.5,
                    color: 'rgba(255,255,255,0.65)',
                    margin: 0,
                    marginBlockStart: '14px',
                    maxWidth: '220px',
                  }}
                >
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LlamadaFinal clase="qs-fade-up" mensaje="Hola, vengo de la página Sobre Nosotros de Diettissima. Me gustaría más información." />
    </div>
  )
}
