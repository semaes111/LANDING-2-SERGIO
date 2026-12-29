import { useEffect, useState, type RefObject } from 'react'

/** true mientras el elemento está en pantalla o a punto de entrar. Sirve para no trabajar fuera de la vista. */
export function useCerca(ref: RefObject<Element | null>, margen = '200px'): boolean {
  const [cerca, setCerca] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setCerca(e.isIntersecting), { rootMargin: margen })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margen])
  return cerca
}
