import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router'

interface HeaderProps {
  scrollRef: React.MutableRefObject<{ y: number; speed: number }>
  forceLight?: boolean
}

/**
 * Cabecera de la web.
 *
 *   - Se esconde al bajar y reaparece al subir (a partir de 200 px).
 *   - Se encoge de 88 a 64 px después de bajar 100 px.
 *   - Sobre el vídeo de la portada es transparente con letras blancas. `forceLight` lo desactiva en las demás páginas.
 *   - Todos los destinos son enlaces normales. Los que llevan ancla (/#works) bajan a su sección: ver
 *     useDesplazamiento en App.tsx.
 */
type NavItem = { label: string; to: string } | { label: string; href: string }

const navItems: NavItem[] = [
  { label: 'Programas', to: '/#works' },
  { label: 'Libros', href: 'https://libros.diettissima.es/' },
  { label: 'Cómo funciona', to: '/#capabilities' },
  { label: 'Contacto', to: '/contacto' },
  { label: 'Sobre nosotros', to: '/quienes-somos' },
]

export default function Header({ scrollRef, forceLight = false }: HeaderProps) {
  const [isCompact, setIsCompact] = useState(false)
  const [overHeroRaw, setOverHeroRaw] = useState(true)
  const [hidden, setHidden] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const rafRef = useRef<number>(0)
  const lastYRef = useRef<number>(0)

  useEffect(() => {
    const check = () => {
      const y = scrollRef.current.y
      setIsCompact(y > 100)
      setOverHeroRaw(y < window.innerHeight * 0.85)

      // Floating Navbar: hide on scroll down (after threshold), show on scroll up.
      const lastY = lastYRef.current
      const delta = y - lastY
      if (Math.abs(delta) > 4) {
        if (y > 200 && delta > 0) {
          setHidden(true)
        } else if (delta < 0) {
          setHidden(false)
        }
        lastYRef.current = y
      }

      rafRef.current = requestAnimationFrame(check)
    }
    rafRef.current = requestAnimationFrame(check)
    return () => cancelAnimationFrame(rafRef.current)
  }, [scrollRef])

  const overHero = overHeroRaw && !forceLight
  const { pathname } = useLocation()

  /**
   * Body scroll lock while mobile overlay is open.
   * Without this, the user can still scroll the page behind the overlay,
   * which feels broken (overlay slides relative to the page).
   * Restore the original overflow on cleanup so navigation away doesn't
   * leave the body permanently locked.
   */
  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileOpen])

  /**
   * Escape key closes the mobile overlay (a11y + usability convention).
   */
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const textColor = overHero ? '#ffffff' : '#000000'

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: isCompact ? '64px' : '88px',
        backgroundColor: overHero ? 'transparent' : '#ffffff',
        borderBottom: overHero
          ? '1px solid rgba(255,255,255,0.18)'
          : '1px solid #000000',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(16px, 4vw, 60px)',
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition:
          'height 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease, border-color 0.4s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <Link
        to="/"
        aria-label="Diettissima, ir a la portada"
        style={{
          fontSize: 'clamp(14px, 1.4vw, 18px)',
          fontWeight: 500,
          letterSpacing: '0.22em',
          color: textColor,
          textDecoration: 'none',
          transition: 'color 0.4s ease',
          whiteSpace: 'nowrap',
        }}
        onClick={(e) => {
          if (pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey) return
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        DIETTISSIMA
      </Link>

      <nav
        style={{
          display: 'flex',
          alignItems: 'stretch',
          height: '100%',
        }}
      >
        {/* Anchor items (hidden on small screens via the CSS rule below) */}
        <div className="header-nav-items" style={{ display: 'flex', height: '100%' }}>
          {navItems.map((item) => (
            <EnlaceMenu key={item.label} item={item} overHero={overHero} />
          ))}
        </div>

        {/* Primary CTA — always visible, even on small screens */}
        <CtaButton overHero={overHero} />

        {/* Hamburger trigger — visible only on small screens (CSS controlled) */}
        <button
          className="header-hamburger"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-overlay"
          style={{
            display: 'none', // overridden by media query below
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            marginLeft: '8px',
            padding: 0,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: textColor,
            transition: 'color 0.25s ease',
          }}
        >
          {/* Three bars icon — pure SVG, no extra deps */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        </button>
      </nav>

      {/* ============= Mobile drawer overlay =============
          Rendered via Portal directly under document.body to escape any
          stacking context or clipping created by this <header> (which has
          position:fixed + transforms applied for show/hide animation).
          Without the Portal the drawer's fixed-position inset was clipped
          to the header's 88px height, leaving the menu items floating
          transparent over the hero content with no background. */}
      {mobileOpen &&
        createPortal(
          <MobileOverlay items={navItems} onClose={() => setMobileOpen(false)} />,
          document.body,
        )}

      {/* Responsive rules:
          - <900px: hide desktop anchor items, show hamburger
          - >=900px: hide hamburger (default), show desktop items
          The CTA stays visible at all widths (per UX decision). */}
      <style>{`
        @media (max-width: 1200px) {
          .header-nav-items { display: none !important; }
          .header-hamburger { display: inline-flex !important; }
          .header-hamburger { align-self: center; }
        }
        @media (max-width: 480px) {
          .cta-halo-button { padding: 10px 12px !important; font-size: 11px !important; letter-spacing: 0.04em !important; }
          .cta-halo-button > span[aria-hidden] { display: none !important; }
        }
      `}</style>
    </header>
  )
}

// ---------------------- Components ----------------------

function EnlaceMenu({ item, overHero }: { item: NavItem; overHero: boolean }) {
  const [hovered, setHovered] = useState(false)

  const baseColor = overHero ? '#ffffff' : '#000000'
  const hoverBg = overHero ? '#ffffff' : '#000000'
  const hoverFg = overHero ? '#000000' : '#ffffff'

  const estilo: React.CSSProperties = {
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 20px',
        fontSize: '13px',
        fontWeight: 400,
        letterSpacing: '0.08em',
        backgroundColor: hovered ? hoverBg : 'transparent',
        color: hovered ? hoverFg : baseColor,
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.25s ease, color 0.25s ease',
        whiteSpace: 'nowrap',
        fontFamily: '"Helvetica Neue", sans-serif',
        textTransform: 'uppercase',
      }
  const alPasar = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  }

  return 'href' in item ? (
    <a href={item.href} {...alPasar} style={estilo}>
      {item.label}
    </a>
  ) : (
    <Link to={item.to} {...alPasar} style={estilo}>
      {item.label}
    </Link>
  )
}

function CtaButton({ overHero }: { overHero: boolean }) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  // Filled solid color contrasted with the header background.
  // Over hero (transparent header) -> filled white CTA with black text.
  // Off hero (white header)        -> filled black CTA with white text.
  const filledBg = overHero ? '#ffffff' : '#000000'
  const filledFg = overHero ? '#000000' : '#ffffff'

  // On hover invert: become outline transparent with the original-side colors.
  const hoverFg = overHero ? '#ffffff' : '#000000'
  const hoverBorder = overHero ? '#ffffff' : '#000000'

  // Brand "medical sky" blue for the pulse + halo.
  // Chosen to harmonize with:
  //   - The Hero's procedural shader, whose dominant tone is cyan-blue
  //     (cos(len-0.05)*0.45+0.55 emits ~rgb(140,200,225))
  //   - The Spatial section's blue molecule visualization
  // Saturation is moderate (not electric blue) to feel "clinical light"
  // rather than "marketing accent".
  const pulseBlue = '#5BB9FF'
  // Pulse ring is slightly more transparent for a softer expanding wave.
  // The halo (box-shadow on the button) is denser to give the feeling that
  // the button itself is glowing.
  const haloIntensity = hovered ? 0.65 : 0.45
  const pulseAnimation = pressed ? 'none' : 'cta-pulse-ring 2.4s ease-out infinite'

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-flex',
        marginLeft: '12px',
        alignItems: 'center',
      }}
    >
      {/* Inject keyframes once. Multiple instances of <style> with same content
          are deduplicated by the browser, so this is safe to render in each
          CtaButton render. We do this here (rather than a global stylesheet)
          to keep the animation co-located with the only consumer. */}
      <style>{`
        @keyframes cta-pulse-ring {
          0%   { transform: scale(1);   opacity: 0.7; }
          75%  { transform: scale(1.6); opacity: 0;   }
          100% { transform: scale(1.6); opacity: 0;   }
        }
        @keyframes cta-halo-breathe {
          0%, 100% { box-shadow: 0 0 0 0 rgba(91,185,255,0.0), 0 0 14px 2px rgba(91,185,255,0.45); }
          50%      { box-shadow: 0 0 0 0 rgba(91,185,255,0.0), 0 0 22px 5px rgba(91,185,255,0.65); }
        }
        @keyframes cta-halo-breathe-strong {
          0%, 100% { box-shadow: 0 0 0 0 rgba(91,185,255,0.0), 0 0 22px 5px rgba(91,185,255,0.65); }
          50%      { box-shadow: 0 0 0 0 rgba(91,185,255,0.0), 0 0 32px 9px rgba(91,185,255,0.85); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-pulse-ring,
          .cta-halo-button { animation: none !important; box-shadow: 0 0 14px 2px rgba(91,185,255,0.45) !important; }
        }
      `}</style>

      {/* Expanding pulse ring — pure CSS, position: absolute, behind the button */}
      <span
        className="cta-pulse-ring"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '4px',
          border: `1.5px solid ${pulseBlue}`,
          pointerEvents: 'none',
          opacity: 0,
          animation: pulseAnimation,
          transformOrigin: 'center',
          willChange: 'transform, opacity',
        }}
      />

      <Link
        to="/empezar"
        className="cta-halo-button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '10px 20px',
          alignSelf: 'center',
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.14em',
          backgroundColor: hovered ? 'transparent' : filledBg,
          color: hovered ? hoverFg : filledFg,
          border: `1px solid ${hovered ? hoverBorder : filledBg}`,
          textDecoration: 'none',
          transition:
            'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
          whiteSpace: 'nowrap',
          fontFamily: '"Helvetica Neue", sans-serif',
          textTransform: 'uppercase',
          // Halo: animated box-shadow breathing in the brand blue.
          // We use the exported keyframe both for idle and hover (different
          // intensity range), so the transition is smooth.
          animation: hovered
            ? 'cta-halo-breathe-strong 2.4s ease-in-out infinite'
            : 'cta-halo-breathe 2.4s ease-in-out infinite',
          // Inline fallback for the very first frame before keyframes kick in
          boxShadow: `0 0 14px 2px rgba(91,185,255,${haloIntensity})`,
          willChange: 'box-shadow',
        }}
      >
        <span>Evaluación gratis</span>
        <span aria-hidden="true">→</span>
      </Link>
    </span>
  )
}


// ====================================================================
// MobileOverlay — Right-side drawer with translucent backdrop
// ====================================================================

/**
 * Drawer-style mobile menu rendered via React Portal under document.body.
 *
 * Visual structure:
 *
 *   ┌──────────────────────────────────────────────┐
 *   │ Backdrop (semi-transparent, click-to-close)  │
 *   │      ┌───────────────────────────────────┐   │
 *   │      │ Drawer (340px / 86vw, full height)│   │
 *   │      │  · close button                   │   │
 *   │      │  · nav items (vertical stack)     │   │
 *   │      │  · CTA Evaluación gratis          │   │
 *   │      └───────────────────────────────────┘   │
 *   └──────────────────────────────────────────────┘
 *
 * Implementation choices:
 *   - Backdrop and drawer are SEPARATE divs (not nested) so the backdrop's
 *     opacity transition doesn't affect the drawer.
 *   - Backdrop uses 'fixed inset:0' with semi-transparent black (rgba 0.55)
 *     and a backdrop-filter blur(4px) for the iOS-style frosted look.
 *   - Drawer uses 'fixed top:0 right:0 bottom:0' with a fixed width that
 *     adapts to small screens via min(340px, 86vw).
 *   - Both fade-in / slide-in via CSS keyframes (180ms, ease-out).
 *   - z-index 100 for backdrop, 101 for drawer (drawer ABOVE backdrop).
 *   - Portal target is document.body, NOT the header element. This is
 *     critical: the header is position:fixed with transforms which create
 *     a stacking context that would clip any 'fixed' descendant.
 */
function MobileOverlay({ items, onClose }: { items: NavItem[]; onClose: () => void }) {
  return (
    <>
      <style>{`
        @keyframes mobile-drawer-backdrop-fade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes mobile-drawer-slide-in {
          from { transform: translateX(100%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      {/* Backdrop — click anywhere outside the drawer to close */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          animation: 'mobile-drawer-backdrop-fade 0.18s ease-out',
          willChange: 'opacity',
        }}
      />

      {/* Drawer panel — slides in from the right */}
      <aside
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(340px, 86vw)',
          zIndex: 101,
          backgroundColor: '#0a0a0a',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px 24px 32px',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.5)',
          animation: 'mobile-drawer-slide-in 0.22s ease-out',
          willChange: 'transform',
          overflowY: 'auto',
        }}
      >
        {/* Top row: close button (right-aligned, no brand label since the
            drawer is narrow and the brand is already in the visible header
            behind the backdrop) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '32px',
          }}
        >
          <button
            onClick={onClose}
            autoFocus
            aria-label="Cerrar menú"
            style={{
              width: '44px',
              height: '44px',
              padding: 0,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        {/* Nav items — vertical stack with subtle dividers */}
        <nav
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
          }}
        >
          {items.map((item, idx) => {
            const estilo: React.CSSProperties = {
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '18px 4px',
                fontSize: '20px',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                color: '#ffffff',
                background: 'transparent',
                border: 'none',
                borderTop: idx === 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                width: '100%',
              }
            const contenido = (
              <>
              <span>{item.label}</span>
              <span aria-hidden="true" style={{ opacity: 0.4, fontSize: '18px' }}>→</span>
              </>
            )
            return 'href' in item ? (
              <a key={item.label} href={item.href} style={estilo}>
                {contenido}
              </a>
            ) : (
              <Link key={item.label} to={item.to} onClick={onClose} style={estilo}>
                {contenido}
              </Link>
            )
          })}
        </nav>

        {/* Bottom CTA — same Evaluación gratis with subtle blue glow */}
        <div style={{ marginTop: '32px' }}>
          <Link
            to="/empezar"
            onClick={onClose}
            style={{
              width: '100%',
              padding: '18px 24px',
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.16em',
              color: '#0a0a0a',
              backgroundColor: '#ffffff',
              border: '1px solid #ffffff',
              textDecoration: 'none',
              textTransform: 'uppercase',
              fontFamily: '"Helvetica Neue", sans-serif',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              boxShadow: '0 0 16px 3px rgba(91,185,255,0.5)',
            }}
          >
            <span>Evaluación gratis</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </aside>
    </>
  )
}
