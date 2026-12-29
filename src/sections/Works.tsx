import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { rooms, type Room } from '../data/rooms'
import { rutaDe } from '../data/seo'
import AvisoIA from '../components/AvisoIA'
import { useCerca } from '../hooks/useCerca'

gsap.registerPlugin(ScrollTrigger)

const azar = () => [Math.random(), Math.random(), Math.random(), Math.random()]

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null)
  const cerca = useCerca(sectionRef)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.work-item', {
        y: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  // Al desplazarse, las fotos se distorsionan un instante. El efecto se dibuja en un lienzo encima de cada foto,
  // que queda vacío (y sin gastar batería) en cuanto la página se para.
  useEffect(() => {
    const section = sectionRef.current
    if (!section || !cerca || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const fotos = [...section.querySelectorAll<HTMLElement>('.work-foto')].map((foto) => ({
      canvas: foto.querySelector('canvas')!,
      img: foto.querySelector('img')!,
      rands: azar(),
      pintada: false,
    }))
    let fuerza = 0
    let scrollAnterior = window.scrollY
    let rafId: number

    const animate = () => {
      const scrollY = window.scrollY
      const dt = 1 / 60
      fuerza = fuerza * Math.exp(-dt * 10) + Math.min((Math.abs(scrollY - scrollAnterior) * 10) / window.innerHeight, 5)
      scrollAnterior = scrollY
      const strength = Math.min(1, fuerza)

      for (const foto of fotos) {
        const { canvas, img } = foto
        if (!img.complete || !img.naturalWidth) continue
        if (strength < 0.01) {
          if (foto.pintada) canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height)
          foto.pintada = false
          continue
        }
        const dpr = Math.min(window.devicePixelRatio, 2)
        const ancho = Math.round(canvas.clientWidth * dpr)
        const alto = Math.round(canvas.clientHeight * dpr)
        if (!ancho || !alto) continue // la página se está cerrando
        if (canvas.width !== ancho || canvas.height !== alto) {
          canvas.width = ancho
          canvas.height = alto
        }
        if (Math.random() > Math.exp(-dt * 25 * (1 + strength))) foto.rands = azar()
        drawImage(canvas, img, strength, foto.rands)
        foto.pintada = true
      }

      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [cerca])

  return (
    <section
      id="works"
      ref={sectionRef}
      style={{
        backgroundColor: '#f4f4f5',
        padding: '120px clamp(20px, 4vw, 60px)',
      }}
    >
      <div style={{ maxWidth: '1560px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '60px',
            borderBottom: '1px solid #1a1a1a',
            paddingBottom: '20px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: '#000000',
            }}
          >
            Programas y Servicios
          </h2>
          <span
            style={{
              fontSize: '12px',
              letterSpacing: '0.18em',
              color: '#666666',
              textTransform: 'uppercase',
            }}
          >
            Especialidades
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 640px), 1fr))',
            gap: '2px',
          }}
        >
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  )
}

function RoomCard({ room }: { room: Room }) {
  const estilo: React.CSSProperties = {
    textDecoration: 'none',
    border: '1px solid #000000',
    backgroundColor: '#ffffff',
    padding: 0,
    cursor: 'pointer',
    textAlign: 'left',
    display: 'block',
    fontFamily: 'inherit',
  }
  const contenido = (
    <>
      <div
        className="work-foto"
        style={{
          position: 'relative',
          width: '100%',
          paddingBottom: '56.25%',
          overflow: 'hidden',
          backgroundColor: '#e5e5e5',
        }}
      >
        <img
          src={room.img}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <canvas
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
        <AvisoIA />
      </div>
      <div
        style={{
          padding: '20px 24px',
          borderTop: '1px solid #000000',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: '#666666',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            {room.id} · {room.client}
          </p>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#000000',
              letterSpacing: '-0.01em',
              lineHeight: 1.3,
            }}
          >
            {room.title}
          </h3>
        </div>
        <span
          style={{
            fontSize: '12px',
            letterSpacing: '0.14em',
            color: '#000000',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {room.href ? 'Ver libros →' : room.pronto ? 'Próximamente →' : 'Ver más →'}
        </span>
      </div>
    </>
  )

  const ruta = rutaDe(room)
  return ruta ? (
    <Link to={ruta} className="work-item" style={estilo}>
      {contenido}
    </Link>
  ) : (
    <a href={room.href} className="work-item" style={estilo}>
      {contenido}
    </a>
  )
}

function drawImage(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  strength: number,
  rands: number[]
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const cw = canvas.width
  const ch = canvas.height

  const imgRatio = img.naturalWidth / img.naturalHeight
  const canvasRatio = cw / ch
  let sw = img.naturalWidth
  let sh = img.naturalHeight
  let sx = 0
  let sy = 0
  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / canvasRatio
    sy = (img.naturalHeight - sh) / 2
  }

  ctx.clearRect(0, 0, cw, ch)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)

  const numStrips = Math.floor(3 + strength * 12)
  for (let s = 0; s < numStrips; s++) {
    const stripY = Math.floor(rands[s % 4] * ch * (0.3 + s * 0.15)) % ch
    const stripH = Math.floor(2 + Math.random() * ch * 0.06 * strength)
    const offsetX = (rands[(s + 1) % 4] - 0.5) * cw * 0.15 * strength

    if (rands[(s + 2) % 4] > 0.7) {
      ctx.drawImage(canvas, 0, stripY, cw, stripH, offsetX, stripY, cw, stripH)
    }
  }

  if (strength > 0.05) {
    const shiftAmount = strength * 6
    ctx.globalCompositeOperation = 'screen'
    ctx.globalAlpha = strength * 0.3
    ctx.drawImage(canvas, shiftAmount, 0, cw, ch, 0, 0, cw, ch)
    ctx.drawImage(canvas, -shiftAmount, 0, cw, ch, 0, 0, cw, ch)
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
  }

  if (strength > 0.3) {
    ctx.fillStyle = `rgba(255,255,255,${(strength - 0.3) * 0.15})`
    ctx.fillRect(0, 0, cw, ch)
  }
}
