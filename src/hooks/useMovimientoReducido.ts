import { useSyncExternalStore } from 'react'

const consulta = () => window.matchMedia('(prefers-reduced-motion: reduce)')

function suscribir(avisar: () => void) {
  const c = consulta()
  c.addEventListener('change', avisar)
  return () => c.removeEventListener('change', avisar)
}

/** Si la persona ha pedido menos movimiento en su dispositivo. */
export function useMovimientoReducido(): boolean {
  return useSyncExternalStore(
    suscribir,
    () => consulta().matches,
    () => false,
  )
}
