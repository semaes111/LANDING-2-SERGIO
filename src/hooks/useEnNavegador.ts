import { useSyncExternalStore } from 'react'

const sinCambios = () => () => {}

/**
 * Valor que solo se conoce en el navegador (tamaño de pantalla, fecha de hoy...). El primer dibujo usa `inicial`,
 * que es lo que lleva el HTML, y enseguida pasa al valor real.
 */
export function useEnNavegador<T extends string | number | boolean>(leer: () => T, inicial: T): T {
  return useSyncExternalStore(sinCambios, leer, () => inicial)
}
