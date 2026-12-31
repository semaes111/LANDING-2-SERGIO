import { PRECIOS_GUARDADOS, importe, type Precios } from '../lib/precios'
import { enlaceWhatsApp } from '../lib/sitio'

/**
 * Sección de precios: las tres formas de empezar, de mayor a menor importe, y aparte lo que paga quien ya es paciente.
 * Los textos son los del documento «Wireframe y Especificaciones de Precios» (enero de 2027). Los importes, también los
 * calculados (480 € por separado, menos de 6 € al día), salen de la tabla de precios.
 */
export type Puerta = {
  etiqueta: string
  titulo: string
  precio: string
  unidad: string
  subtitulo: string
  /** Lo principal va primero; la garantía o la flexibilidad, al final, junto al botón. */
  lista: string[]
  boton: string
  /** Ruta de la web o dirección completa. */
  destino: string
  pie: string
  destacada?: boolean
}

const DIAS = 90
const SEGUIMIENTOS = 4

/** Lo que costarían sueltas las consultas del Reset: la primera y los seguimientos. */
export const costePorSeparado = (precios: Precios): number =>
  precios.primera_consulta.priceEur + SEGUIMIENTOS * precios.seguimiento.priceEur

export function puertasDeEntrada(vigentes: Precios): Puerta[] {
  const precios = { ...PRECIOS_GUARDADOS, ...vigentes }
  const reset = precios.reset_metabolico_90
  const alDia = Math.floor(reset.priceEur / DIAS) + 1

  return [
    {
      etiqueta: 'Recomendado',
      titulo: 'Reset Metabólico 90 días',
      precio: importe(reset),
      unidad: 'pago único',
      subtitulo: `Menos de ${alDia} € al día durante ${DIAS} días. Incluye primera consulta y ${SEGUIMIENTOS} seguimientos (${costePorSeparado(precios)} € por separado) + app, sesiones, comunidad y WhatsApp prioritario.`,
      lista: [
        `1 primera consulta + ${SEGUIMIENTOS} seguimientos`,
        'App, sesiones en directo y comunidad',
        'WhatsApp directo prioritario',
        'Garantía de reembolso de 30 días',
      ],
      boton: 'Ver si encaja contigo',
      destino: '/programas/reset-metabolico-90-dias',
      pie: '30 días de garantía · Pago fraccionado disponible abajo.',
      destacada: true,
    },
    {
      etiqueta: 'Visita inicial',
      titulo: 'Primera consulta médica',
      precio: importe(precios.primera_consulta),
      unidad: 'primera visita',
      subtitulo: 'Evaluación clínica completa, plan individualizado y receta si está indicada.',
      lista: [
        'Historia clínica completa con el Dr. Martínez Escobar',
        'WhatsApp directo para dudas',
        'Presencial u online · Sin permanencia',
      ],
      boton: 'Reservar primera visita',
      destino: enlaceWhatsApp('Hola, quiero reservar la primera consulta médica.'),
      pie: 'Cancelación gratuita 24 h antes.',
    },
    {
      etiqueta: 'Primer paso',
      titulo: 'Pre-evaluación con IA',
      precio: '0 €',
      unidad: 'gratuita',
      subtitulo: 'Cuestionario inicial de 5 minutos para conocer tu punto de partida antes de reservar.',
      lista: ['Valoración orientativa inicial', 'Sin compromiso ni datos bancarios', 'Cierre con recomendación de plan'],
      boton: 'Empezar evaluación',
      destino: '/empezar',
      pie: 'Uso educativo y administrativo; la decisión clínica es siempre médica.',
    },
  ]
}

export const TRANSPARENCIA =
  'La medicación, si se indica, se adquiere aparte en farmacia con receta privada. Opciones de pago fraccionado disponibles en el paso de reserva. El diagnóstico y la prescripción corresponden siempre al Dr. Martínez Escobar.'

export type Tarifa = { nombre: string; precio: string; detalle: string }

export function tarifasDeSeguimiento(vigentes: Precios): Tarifa[] {
  const precios = { ...PRECIOS_GUARDADOS, ...vigentes }
  return [
    {
      nombre: 'Visita de seguimiento',
      precio: `${precios.seguimiento.priceEur} € / visita`,
      detalle: 'revisión clínica, ajuste, renovación de receta, cancelación 24 h',
    },
    {
      nombre: 'Plan de mantenimiento mensual',
      precio: `${precios.mantenimiento_mensual.priceEur} € / mes`,
      detalle: 'seguimiento continuo, telemedicina y WhatsApp directo',
    },
  ]
}
