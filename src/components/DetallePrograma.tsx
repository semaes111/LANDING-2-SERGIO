import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import type { Ficha, Lista } from '../data/fichas'
import Fuente from './Fuente'

const PARRAFO: CSSProperties = { fontSize: '16px', lineHeight: 1.75, color: '#333333', margin: '0 0 20px' }

/** Texto con enlaces escritos como [texto](/ruta). */
function Texto({ children }: { children: string }) {
  return children.split(/\[([^\]]+)\]\(([^)]+)\)/).map((parte, i, partes) => {
    // split devuelve, por turnos, texto suelto, nombre del enlace y su destino
    if (i % 3 !== 1) return i % 3 === 0 ? parte : null
    const destino = partes[i + 1]
    return destino.startsWith('/') ? (
      <Link key={i} to={destino} style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
        {parte}
      </Link>
    ) : (
      <Fuente key={i} texto={parte} url={destino} />
    )
  })
}

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: 'clamp(48px, 5vw, 64px)', paddingTop: '32px', borderTop: '1px solid #1a1a1a' }}>
      <h2
        style={{
          fontSize: 'clamp(22px, 2.2vw, 28px)',
          fontWeight: 400,
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
          color: '#000000',
          margin: '0 0 24px',
        }}
      >
        {titulo}
      </h2>
      {children}
    </section>
  )
}

function Guiones({ puntos }: { puntos: string[] }) {
  return (
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: '0 0 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: '14px 40px',
      }}
    >
      {puntos.map((punto) => (
        <li key={punto} style={{ fontSize: '16px', lineHeight: 1.6, color: '#333333', paddingLeft: '20px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, top: '12px', width: '8px', height: '1px', backgroundColor: '#000000' }} />
          <Texto>{punto}</Texto>
        </li>
      ))}
    </ul>
  )
}

/** Pasos o conceptos: cada uno con su nombre y una explicación. */
function Conceptos({ numerada, puntos }: { numerada?: boolean; puntos: [string, string][] }) {
  const Etiqueta = numerada ? 'ol' : 'ul'
  return (
    <Etiqueta style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
      {puntos.map(([nombre, texto], i) => (
        <li
          key={nombre}
          style={{ display: 'flex', gap: '20px', padding: '18px 0', borderTop: i ? '1px solid #e5e5e5' : undefined }}
        >
          {numerada && (
            <span aria-hidden="true" style={{ flex: '0 0 20px', fontSize: '16px', lineHeight: 1.7, color: '#666666' }}>
              {i + 1}
            </span>
          )}
          <p style={{ ...PARRAFO, margin: 0 }}>
            <strong style={{ fontWeight: 500, color: '#000000' }}>{nombre}.</strong> <Texto>{texto}</Texto>
          </p>
        </li>
      ))}
    </Etiqueta>
  )
}

const esConceptos = (puntos: Lista['puntos']): puntos is [string, string][] => Array.isArray(puntos[0])

function Bloque({ children }: { children: string | Lista }) {
  if (typeof children === 'string')
    return (
      <p style={PARRAFO}>
        <Texto>{children}</Texto>
      </p>
    )
  const { numerada, puntos } = children
  return esConceptos(puntos) ? <Conceptos numerada={numerada} puntos={puntos} /> : <Guiones puntos={puntos as string[]} />
}

/** Lo que va debajo de la introducción en la ficha de un programa. */
export default function DetallePrograma({ incluye, tituloIncluye, ficha }: { incluye: string[]; tituloIncluye: string; ficha?: Ficha }) {
  return (
    <div style={{ maxWidth: '680px' }}>
      <Seccion titulo={tituloIncluye}>
        <Guiones puntos={incluye} />
      </Seccion>

      {ficha?.apartados.map(({ titulo, cuerpo }) => (
        <Seccion key={titulo} titulo={titulo}>
          {cuerpo.map((bloque, i) => (
            <Bloque key={i}>{bloque}</Bloque>
          ))}
        </Seccion>
      ))}

      {ficha && (
        <>
          <Seccion titulo="Preguntas frecuentes">
            {ficha.preguntas.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: '28px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.4, color: '#000000', margin: '0 0 8px' }}>
                  {q}
                </h3>
                <p style={{ ...PARRAFO, margin: 0 }}>
                  <Texto>{a}</Texto>
                </p>
              </div>
            ))}
          </Seccion>

          <section style={{ marginTop: '56px', paddingTop: '24px', borderTop: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 500, color: '#000000', margin: '0 0 12px' }}>Fuentes</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {ficha.fuentes.map(({ texto, url }) => (
                <li key={url} style={{ fontSize: '13px', lineHeight: 1.6, color: '#666666', marginBottom: '8px' }}>
                  <Fuente texto={texto} url={url} />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  )
}
