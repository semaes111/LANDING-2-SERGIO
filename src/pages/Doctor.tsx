import { useRef } from 'react'
import DoctorSection from '../sections/DoctorSection'
import { CargosHospitalarios, TrayectoriaAcademica } from '../components/Credenciales'
import LlamadaFinal from '../components/LlamadaFinal'
import { useAparicion } from '../hooks/useAparicion'

/** Perfil del director médico: /dr-sergio-martinez-escobar */
export default function Doctor() {
  const ref = useRef<HTMLDivElement>(null)
  useAparicion(ref, 'doc-fade-up')

  return (
    <div ref={ref}>
      <DoctorSection pagina />
      <section style={{ backgroundColor: '#f4f4f5', padding: 'clamp(80px, 12vh, 140px) clamp(20px, 4vw, 60px)' }}>
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 'clamp(40px, 5vw, 80px)',
            alignItems: 'flex-start',
          }}
        >
          <TrayectoriaAcademica clase="doc-fade-up" nivel="h2" />
          <CargosHospitalarios clase="doc-fade-up" nivel="h2" />
        </div>
      </section>
      <LlamadaFinal
        clase="doc-fade-up"
        mensaje="Hola, vengo de la página del Dr. Martínez Escobar en Diettissima. Me gustaría más información."
      />
    </div>
  )
}
