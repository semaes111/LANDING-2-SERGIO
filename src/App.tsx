import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router'
import Header from './sections/Header'
import Footer from './sections/Footer'
import Preloader from './sections/Preloader'
import WhatsAppFloat from './components/WhatsAppFloat'
import MobileStickyCTA from './components/MobileStickyCTA'
import CookieBanner from './components/CookieBanner'
import SmoothScroll from './components/effects/SmoothScroll'
import { metaDe } from './data/seo'
import { ponerCabecera } from './lib/cabecera'
import { PRECIOS_GUARDADOS } from './lib/precios'

// Cada página va en su archivo. Las más visitadas se traen por adelantado: ver useAdelantar.
const PRINCIPALES = {
  Inicio: () => import('./pages/Inicio'),
  Programa: () => import('./pages/Programa'),
  Doctor: () => import('./pages/Doctor'),
  QuienesSomos: () => import('./pages/QuienesSomos'),
  PreguntasFrecuentes: () => import('./pages/PreguntasFrecuentes'),
  Empezar: () => import('./pages/Empezar'),
}
const Inicio = lazy(PRINCIPALES.Inicio)
const Programa = lazy(PRINCIPALES.Programa)
const Doctor = lazy(PRINCIPALES.Doctor)
const QuienesSomos = lazy(PRINCIPALES.QuienesSomos)
const PreguntasFrecuentes = lazy(PRINCIPALES.PreguntasFrecuentes)
const Empezar = lazy(PRINCIPALES.Empezar)
const Contacto = lazy(() => import('./pages/Contacto'))
const AvisoLegal = lazy(() => import('./pages/AvisoLegal'))
const Privacidad = lazy(() => import('./pages/Privacidad'))
const Cookies = lazy(() => import('./pages/Cookies'))
const ComplianceAI = lazy(() => import('./pages/ComplianceAI'))
const InformePaciente = lazy(() => import('./pages/InformePaciente'))
const NotFound = lazy(() => import('./pages/NotFound'))

type ScrollRef = React.MutableRefObject<{ y: number; speed: number }>

/** Cabecera, contenido y pie. En la portada la cabecera es transparente sobre el vídeo. */
function Marco({ scrollRef }: { scrollRef: ScrollRef }) {
  const { pathname } = useLocation()
  return (
    <>
      <Header scrollRef={scrollRef} forceLight={pathname !== '/'} />
      <main>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

/**
 * Coloca la página al cambiar de dirección: arriba al abrir una nueva, en su sección si lleva ancla (/#works)
 * y donde estaba al volver atrás. En la primera carga la coloca el navegador.
 */
function useDesplazamiento() {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()
  const posiciones = useRef(new Map<string, number>())
  const anterior = useRef<string | null>(null)

  useLayoutEffect(() => {
    const venimosDe = anterior.current
    anterior.current = pathname
    if (venimosDe === null) return
    if (tipo === 'POP') {
      // Atrás o adelante dentro de la misma página ya lo resuelve el navegador.
      if (venimosDe !== pathname) window.scrollTo(0, posiciones.current.get(key) ?? 0)
      return
    }
    const seccion = hash ? document.getElementById(hash.slice(1)) : null
    if (seccion) seccion.scrollIntoView({ behavior: venimosDe === pathname ? 'smooth' : 'auto' })
    else window.scrollTo(0, 0)
  }, [pathname, hash, key, tipo])

  useEffect(() => {
    const guardar = () => posiciones.current.set(key, window.scrollY)
    window.addEventListener('scroll', guardar, { passive: true })
    return () => window.removeEventListener('scroll', guardar)
  }, [key])
}

/** Con la página ya abierta y en calma, trae las demás (unos 40 KB) para que cambiar de una a otra sea inmediato. */
function useAdelantar() {
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (connection?.saveData) return
    const id = window.setTimeout(() => {
      // Si falla, no pasa nada: se pedirán al abrirlas.
      for (const traer of Object.values(PRINCIPALES)) traer().catch(() => {})
    }, 3000)
    return () => window.clearTimeout(id)
  }, [])
}

export default function App() {
  const scrollRef = useRef({ y: 0, speed: 0 })
  const { pathname } = useLocation()
  const [abiertaPorPortada] = useState(pathname === '/')

  useDesplazamiento()
  useAdelantar()
  useEffect(() => ponerCabecera(metaDe(pathname, PRECIOS_GUARDADOS)), [pathname])

  useEffect(() => {
    let rafId: number
    let prevY = window.scrollY

    const tick = () => {
      const y = window.scrollY
      const delta = y - prevY
      scrollRef.current.y = y
      scrollRef.current.speed = delta
      prevY = y
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <SmoothScroll>
      {abiertaPorPortada && <Preloader />}
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Routes>
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/compliance-ai" element={<ComplianceAI />} />
          <Route path="/informe/:token" element={<InformePaciente />} />
          <Route element={<Marco scrollRef={scrollRef} />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/programas/:slug" element={<Programa />} />
            <Route path="/dr-sergio-martinez-escobar" element={<Doctor />} />
            <Route path="/quienes-somos" element={<QuienesSomos />} />
            <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
            <Route path="/empezar" element={<Empezar />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
      <aside aria-label="Contacto por WhatsApp">
        <WhatsAppFloat />
      </aside>
      <MobileStickyCTA />
      <CookieBanner />
    </SmoothScroll>
  )
}
