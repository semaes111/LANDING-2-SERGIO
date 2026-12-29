import type { CSSProperties } from 'react'

/** Etiqueta para imagenes y videos creados con IA que podrian parecer reales (art. 50 del Reglamento de IA). */
export default function AvisoIA({
  texto = 'Imagen creada con IA',
  posicion = { top: '14px', right: '14px' },
  className,
}: {
  texto?: string
  posicion?: CSSProperties
  className?: string
}) {
  return (
    <span
      className={className}
      style={{
        position: 'absolute',
        ...posicion,
        zIndex: 3,
        fontSize: '11px',
        lineHeight: 1,
        letterSpacing: '0.04em',
        color: '#ffffff',
        backgroundColor: 'rgba(0,0,0,0.62)',
        padding: '7px 10px',
        borderRadius: '999px',
        pointerEvents: 'none',
      }}
    >
      {texto}
    </span>
  )
}
