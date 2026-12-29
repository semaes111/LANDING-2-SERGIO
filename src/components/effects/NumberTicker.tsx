import { useEffect, useRef } from 'react'

/**
 * Number Ticker — animates from 0 to target value when scrolled into view.
 *
 * Design choices for medical/sober brand:
 * - 1.8s duration with ease-out cubic (fast start, slow end — feels confident)
 * - Triggers once (no re-animation, professional feel)
 * - Optional prefix/suffix strings ('+' for "50+ publicaciones", '€' for prices)
 * - Locale-aware number formatting via toLocaleString (es-ES separators)
 * - rAF-based, not setInterval — 60fps smooth
 *
 * Usage:
 *   <NumberTicker value={480} suffix="" />
 *   <NumberTicker value={50} suffix="+" />
 *   <NumberTicker value={15} suffix="+" />
 *   <NumberTicker value={99} prefix="" suffix="€" />
 */

type NumberTickerProps = {
  /** Target value to animate to */
  value: number
  /** String prepended to the number (e.g., '€') */
  prefix?: string
  /** String appended to the number (e.g., '+', '%') */
  suffix?: string
  /** Animation duration in milliseconds. Default 1800 */
  duration?: number
  /** Locale for number formatting. Default 'es-ES' */
  locale?: string
  /** Inline styles passed to the wrapping span */
  style?: React.CSSProperties
  /** className passed to the wrapping span */
  className?: string
}

export default function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  duration = 1800,
  locale = 'es-ES',
  style,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)

  // La cifra final va siempre en el HTML. Si el contador queda por debajo de la pantalla, se pone a 0 y cuenta
  // cuando se llega a él.
  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top <= window.innerHeight) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pintar = (n: number) => {
      el.textContent = prefix + n.toLocaleString(locale) + suffix
    }
    pintar(0)

    let rafId = 0
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        io.disconnect()
        const inicio = performance.now()
        const paso = (ahora: number) => {
          const t = Math.min(Math.max((ahora - inicio) / duration, 0), 1)
          pintar(Math.round(value * (1 - (1 - t) ** 3))) // rápido al principio, suave al final
          if (t < 1) rafId = requestAnimationFrame(paso)
        }
        rafId = requestAnimationFrame(paso)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(rafId)
      pintar(value)
    }
  }, [value, prefix, suffix, duration, locale])

  return (
    <span ref={ref} style={style} className={className} suppressHydrationWarning>
      {prefix + value.toLocaleString(locale) + suffix}
    </span>
  )
}
