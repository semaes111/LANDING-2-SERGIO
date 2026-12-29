export type Pregunta = { q: string; a: string }

/** Preguntas sobre precios y consulta. Se ven en la portada y en /preguntas-frecuentes. */
export const PREGUNTAS_CONSULTA: Pregunta[] = [
  {
    q: '¿Incluye el medicamento?',
    a: 'No. Si hay un medicamento indicado, se compra aparte en la farmacia con receta privada.',
  },
  {
    q: '¿Hay financiación?',
    a: 'Consulta las opciones de pago y financiación disponibles al reservar tu consulta.',
  },
  {
    q: '¿Reembolso?',
    a: '30 días de garantía en Reset Metabólico 90 días. Cancelable en cualquier momento.',
  },
  {
    q: '¿Telemedicina?',
    a: 'Sí. Todas las modalidades disponibles presencial u online, con horario flexible.',
  },
]

/** Preguntas sobre el cuestionario clínico. Se ven en /empezar y en /preguntas-frecuentes. */
export const PREGUNTAS_CUESTIONARIO: Pregunta[] = [
  {
    q: '¿Cuánto tarda realmente?',
    a: 'Entre 4 y 7 minutos. El cuestionario tiene 5 pasos y la mayoría son botones (no escribir). Si te paras, lo retomas con el mismo enlace durante 7 días.',
  },
  {
    q: '¿Es realmente gratis? ¿Qué hay después?',
    a: 'El cuestionario clínico es gratis y sin compromiso. Te sirve a ti (entiendes tu situación) y a tu doctor (te recibe sabiendo lo que importa). Si después decides venir a consulta, tienes los precios de primera consulta y seguimiento siempre actualizados en la sección de precios de esta web.',
  },
  {
    q: '¿Quién verá mis datos?',
    a: 'Sólo el doctor que te atienda y el equipo clínico autorizado. Cumplimos RGPD: datos cifrados, derecho a borrado, no se venden ni se ceden a terceros. Política completa en el enlace de Privacidad.',
  },
  {
    q: '¿Y si no quiero ir a consulta presencial?',
    a: 'Sin problema. El seguimiento puede hacerse íntegramente online por telemedicina. El cuestionario te sirve igual: te dice qué tipo de abordaje encaja con tu caso.',
  },
  {
    q: '¿Y si me equivoco al rellenar?',
    a: 'Puedes ir hacia atrás en cualquier momento. Cuando llegues a tu consulta, el doctor revisará todo contigo y matizamos lo que haga falta. No es un examen.',
  },
]
