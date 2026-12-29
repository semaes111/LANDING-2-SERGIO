// Guarda en src/data/precios.json los precios vigentes de la tabla diettissima_products (lectura pública).
import fs from 'node:fs'

const origen = fs.readFileSync(new URL('../src/lib/supabase.ts', import.meta.url), 'utf8')
const url = origen.match(/SUPABASE_URL = '([^']+)'/)[1]
const clave = origen.match(/'(eyJ[^']+)'/)[1]
const destino = new URL('../src/data/precios.json', import.meta.url)

const res = await fetch(
  `${url}/rest/v1/diettissima_products?select=code,price_eur,billing_period&active=eq.true&order=sort_order.asc`,
  { headers: { apikey: clave, Authorization: `Bearer ${clave}`, Accept: 'application/json' } },
)
if (!res.ok) throw new Error(`No se han podido leer los precios: ${res.status}`)

const precios = {}
for (const p of await res.json()) {
  const priceEur = Number(p.price_eur)
  if (!p.code || Number.isNaN(priceEur)) continue
  precios[p.code] = {
    code: p.code,
    priceEur,
    billingPeriod: p.billing_period === 'monthly' ? 'monthly' : 'one_time',
  }
}
if (!precios.primera_consulta || !precios.seguimiento) throw new Error('Faltan precios básicos')
fs.writeFileSync(destino, JSON.stringify(precios, null, 2) + '\n')
console.log(Object.values(precios).map((p) => `${p.code}: ${p.priceEur} €`).join('\n'))
