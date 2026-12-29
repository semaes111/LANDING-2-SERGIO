import { useEffect, useState } from 'react'
import { SUPABASE_URL, supabaseHeaders } from './supabase'
import preciosGuardados from '../data/precios.json'

export type Precio = {
  code: string
  priceEur: number
  billingPeriod: 'monthly' | 'one_time'
}
export type Precios = Record<string, Precio>

type FilaProducto = {
  code: string | null
  price_eur: number | string
  billing_period: string
}

/** Precios del día en que se generó la web (scripts/precios.mjs). Van escritos en el HTML. */
export const PRECIOS_GUARDADOS = preciosGuardados as Precios

let enMemoria: Precios | null = null
let peticion: Promise<Precios> | null = null

async function cargarPrecios(): Promise<Precios> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/diettissima_products?select=code,price_eur,billing_period&active=eq.true&order=sort_order.asc`,
    { headers: { ...supabaseHeaders, Accept: 'application/json' } },
  )
  if (!res.ok) throw new Error(`products ${res.status}`)
  const filas = (await res.json()) as FilaProducto[]
  const precios: Precios = {}
  for (const fila of filas) {
    const priceEur = typeof fila.price_eur === 'number' ? fila.price_eur : Number(fila.price_eur)
    if (!fila.code || Number.isNaN(priceEur)) continue
    precios[fila.code] = {
      code: fila.code,
      priceEur,
      billingPeriod: fila.billing_period === 'monthly' ? 'monthly' : 'one_time',
    }
  }
  return precios
}

/**
 * Precios de la tabla diettissima_products. Empieza con los guardados y, al abrir la página, pregunta por los
 * vigentes: una sola petición por visita. Si falla, se quedan los guardados.
 */
export function usePrecios(): { prices: Precios; error: boolean } {
  const [prices, setPrices] = useState<Precios>(enMemoria ?? PRECIOS_GUARDADOS)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (enMemoria) return
    if (!peticion) peticion = cargarPrecios()
    let vivo = true
    peticion
      .then((p) => {
        enMemoria = p
        if (vivo) setPrices(p)
      })
      .catch(() => {
        peticion = null
        if (vivo) setError(true)
      })
    return () => {
      vivo = false
    }
  }, [])

  return { prices, error }
}

export function textoPrecio(precio: Precio | undefined): string {
  if (!precio) return '—'
  const base = `${Number.isInteger(precio.priceEur) ? precio.priceEur.toFixed(0) : precio.priceEur.toFixed(2)}€`
  return precio.billingPeriod === 'monthly' ? `${base}/mes` : base
}

/** Precio para frases: «120 €», «99 €/mes». */
export function importe(precio: Precio | undefined): string {
  if (!precio) return ''
  const cifra = precio.priceEur.toLocaleString('es-ES', { maximumFractionDigits: 2 })
  return precio.billingPeriod === 'monthly' ? `${cifra} €/mes` : `${cifra} €`
}
