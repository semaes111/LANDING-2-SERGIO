export type Credencial = { title: string; detail: string }

export const DOCTOR = {
  nombre: 'Dr. Sergio Martínez Escobar',
  colegiado: '04/1809464',
  colegio: 'Colegio de Médicos de Almería',
}

export const ACADEMIC_CREDENTIALS: Credencial[] = [
  { title: 'Doctorado Suma Cum Laude', detail: 'Universidad de Granada' },
  { title: 'Premio Mejor Tesis Doctoral 2004', detail: 'Ilustre Colegio de Médicos de Almería' },
  { title: 'Beca Río Hortega · ISCIII', detail: 'Bio-nanoingeniería' },
  { title: 'Especialista en Medicina Intensiva', detail: 'Hospital Torrecárdenas' },
  { title: 'Postdoctorado', detail: 'Arizona State University · Bioengineering' },
  { title: 'Postdoctorado', detail: 'Georgia Tech · Physics of Soft Matter' },
]

export const CLINICAL_ROLES: string[] = [
  'Director Médico Asistencial del Hospital de Poniente (El Ejido) y Hospital de Alta Resolución del Toyo (Almería)',
  'Director del Área Integrada de Cuidados Críticos y Urgencias · APHPO',
  'Responsable de UCI · Agencia Pública Hospital de Poniente',
]
