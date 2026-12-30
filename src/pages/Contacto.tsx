import LocationSection from '../sections/LocationSection'

/** Dirección, horario, correo y WhatsApp: /contacto */
export default function Contacto() {
  return (
    <div style={{ backgroundColor: '#0b0b0b', color: '#ffffff' }}>
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: 'clamp(140px, 18vh, 200px) clamp(20px, 4vw, 60px) 0',
          boxSizing: 'content-box',
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(40px, 6.5vw, 80px)',
            fontWeight: 400,
            letterSpacing: '-0.035em',
            lineHeight: 1.02,
            margin: '0 0 24px',
          }}
        >
          Contacto
        </h1>
        <p style={{ fontSize: '17px', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)', margin: 0, maxWidth: '640px' }}>
          Pide cita o pregunta por WhatsApp o por correo, para venir a El Ejido o para una consulta online. No envíes datos de
          salud por estos medios: los vemos contigo en la consulta.
        </p>
      </div>
      <LocationSection />
    </div>
  )
}
