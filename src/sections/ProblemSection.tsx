import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Fuente from '../components/Fuente'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    value: '55,8 %',
    label: 'de los adultos en España tiene sobrepeso u obesidad',
    src: 'AESAN, estudio ENE-COVID (2020)',
    url: 'https://www.aesan.gob.es/nutricion/datos-sobrepeso-obesidad',
  },
  {
    value: '>3 kg',
    label: 'es la pérdida que se mantiene, de media, 5 años después de un programa estructurado',
    src: 'Anderson y cols., Am J Clin Nutr (2001), con estudios de EE. UU.',
    url: 'https://doi.org/10.1093/ajcn/74.5.579',
  },
  {
    value: '5–10 %',
    label: 'de peso perdido ya se asocia a mejor glucosa, tensión y triglicéridos en personas con diabetes tipo 2',
    src: 'Wing y cols., Diabetes Care (2011)',
    url: 'https://doi.org/10.2337/dc10-2415',
  },
]

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      })
      gsap.from(statsRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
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
      id="problem"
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 540px), 1fr))',
          gap: '80px',
          alignItems: 'center',
        }}
      >
        {/* Left: text */}
        <div ref={textRef}>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              color: 'rgba(255,255,255,0.6)',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            La realidad médica
          </p>
          <h2
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#ffffff',
              marginBottom: '36px',
            }}
          >
            La obesidad es una enfermedad metabólica crónica, no un fallo de carácter.
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '520px' }}>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
              La{' '}
              <Fuente
                texto="Organización Mundial de la Salud"
                url="https://www.who.int/es/news-room/fact-sheets/detail/obesity-and-overweight"
              />{' '}
              considera la obesidad una enfermedad crónica, con tendencia a recaer. No es un problema de voluntad.
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
              Al perder peso, el cuerpo reacciona: baja la leptina, sube la grelina y aumenta el hambre. Un año después,
              esos cambios seguían ahí (
              <Fuente texto="Sumithran y cols., N Engl J Med, 2011" url="https://doi.org/10.1056/NEJMoa1105816" />
              ).
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
              Por eso es frecuente recuperar parte del peso, y por eso el seguimiento médico forma parte del tratamiento
              desde el principio.
            </p>
          </div>
        </div>

        {/* Right: stats */}
        <div
          ref={statsRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.value}
              style={{
                borderLeft: '1px solid rgba(255,255,255,0.25)',
                paddingLeft: '28px',
              }}
            >
              <p
                style={{
                  fontSize: 'clamp(48px, 6vw, 72px)',
                  fontWeight: 400,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: '#ffffff',
                  marginBottom: '10px',
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: 1.5,
                  color: 'rgba(255,255,255,0.65)',
                }}
              >
                {stat.label}
              </p>
              <p
                style={{
                  fontSize: '12px',
                  lineHeight: 1.5,
                  color: 'rgba(255,255,255,0.65)',
                  marginTop: '6px',
                }}
              >
                Fuente: <Fuente texto={stat.src} url={stat.url} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
