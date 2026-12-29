import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useCerca } from '../hooks/useCerca'
import { useMovimientoReducido } from '../hooks/useMovimientoReducido'

/**
 * Vídeo decorativo sin sonido, con una imagen debajo que se ve mientras carga. Hay una versión para móvil
 * (hasta 640 px) de cada archivo: /videos/<nombre>-movil.mp4 y /images/<nombre>-movil.webp.
 * Solo se descarga y se reproduce cuando está en pantalla.
 */
export default function VideoFondo({ nombre, principal = false, style }: { nombre: string; principal?: boolean; style?: CSSProperties }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cerca = useCerca(videoRef)
  const reducido = useMovimientoReducido()
  const [enMarcha, setEnMarcha] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // El navegador puede rechazar la reproducción (ahorro de batería): se queda la imagen.
    if (cerca && !reducido) video.play().catch(() => {})
    else video.pause()
  }, [cerca, reducido])

  const capa: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    ...style,
  }

  return (
    <>
      <picture>
        <source media="(max-width: 640px)" srcSet={`/images/${nombre}-movil.webp`} />
        <img
          src={`/images/${nombre}.webp`}
          alt=""
          decoding="async"
          loading={principal ? undefined : 'lazy'}
          fetchPriority={principal ? 'high' : undefined}
          style={capa}
        />
      </picture>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setEnMarcha(true)}
        style={{ ...capa, opacity: enMarcha ? 1 : 0 }}
      >
        <source media="(max-width: 640px)" src={`/videos/${nombre}-movil.mp4`} type="video/mp4" />
        <source src={`/videos/${nombre}.mp4`} type="video/mp4" />
      </video>
    </>
  )
}
