import type { CSSProperties, ReactNode } from 'react'
import { GraduationCap, Stethoscope } from 'lucide-react'
import { ACADEMIC_CREDENTIALS, CLINICAL_ROLES } from '../data/doctor'

type Props = {
  /** Clase para la animación de entrada de cada fila */
  clase: string
  /** Nivel del título, según la página */
  nivel?: 'h2' | 'h3'
  style?: CSSProperties
}

function Titulo({ clase, nivel: Nivel = 'h3', icono, children }: Omit<Props, 'style'> & { icono: ReactNode; children: string }) {
  return (
    <div className={clase} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBlockEnd: '20px' }}>
      {icono}
      <Nivel
        style={{
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#0a0a0a',
          margin: 0,
        }}
      >
        {children}
      </Nivel>
    </div>
  )
}

const LISTA: CSSProperties = { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' }
const FILA: CSSProperties = { borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '14px 0' }

export function TrayectoriaAcademica({ clase, nivel, style }: Props) {
  return (
    <div style={style}>
      <Titulo clase={clase} nivel={nivel} icono={<GraduationCap size={20} color="#0a0a0a" strokeWidth={1.5} />}>
        Trayectoria académica
      </Titulo>
      <ul style={LISTA}>
        {ACADEMIC_CREDENTIALS.map((c) => (
          <li key={c.title + c.detail} className={clase} style={FILA}>
            <p style={{ fontSize: '15px', fontWeight: 500, color: '#0a0a0a', margin: 0 }}>{c.title}</p>
            <p style={{ fontSize: '13px', color: '#555555', margin: 0, marginBlockStart: '4px' }}>{c.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CargosHospitalarios({ clase, nivel, style }: Props) {
  return (
    <div style={style}>
      <Titulo clase={clase} nivel={nivel} icono={<Stethoscope size={20} color="#0a0a0a" strokeWidth={1.5} />}>
        Cargos hospitalarios desempeñados
      </Titulo>
      <ul style={LISTA}>
        {CLINICAL_ROLES.map((role) => (
          <li key={role} className={clase} style={{ ...FILA, fontSize: '14px', lineHeight: 1.5, color: '#333333' }}>
            {role}
          </li>
        ))}
      </ul>
    </div>
  )
}
