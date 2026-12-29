import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Cada elemento con la clase indicada aparece, subiendo un poco, cuando entra en pantalla al bajar. */
export function useAparicion(raiz: RefObject<HTMLElement | null>, clase: string) {
  useEffect(() => {
    if (!raiz.current) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(`.${clase}`).forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, raiz.current)

    // Recalcula las posiciones cuando la página nueva ya está colocada.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 50)

    return () => {
      window.clearTimeout(id)
      ctx.revert()
    }
  }, [raiz, clase])
}
