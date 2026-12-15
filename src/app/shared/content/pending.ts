/**
 * Secciones que pidió la auditoría del 15 dic. 2026 y que necesitan datos
 * reales de Gema. El perfil de la fundadora ya está completo y se publica en
 * Nuestro enfoque. La referencia de precio sigue pendiente. No se inventa
 * nada: cada dato que falta lleva PENDING. Los casos por servicio se
 * quitaron el 15 dic. a petición de Gema.
 *
 * Los precios solo se ven en la vista previa local (environment.showPending). Para
 * publicarlas: rellenar los datos, quitar el PENDING y mostrarlas también en
 * producción. prerender.mjs no deja publicar una página con PENDING.
 */
import { PENDING } from './legal';
import { ServiceId } from './services';

export { PENDING };

/** Perfil de la fundadora para Nuestro enfoque. Formación: la única versión
 * aprobada (.claude/memory/positioning-decisions.md), sin certificación DAMA. */
export const FOUNDER_PROFILE = {
  name: 'Gema Morales',
  role: 'Fundadora de Datalent Solutions',
  // Frase elegida por Gema el 15 dic. 2026 (sustituye a «Creé Datalent para
  // que las pymes cuiden a su equipo sin complicarse.»).
  quote:
    'Decidí crear Datalent Solutions para que en una pyme las personas y los resultados vayan en la misma dirección.',
  photoAlt: 'Gema Morales, fundadora de Datalent Solutions',
  photo: 'assets/gema-morales.webp',
  background:
    'Formación en Psicología y Recursos Humanos, especialización en People Analytics y Gestión del Talento Digital, y formación de fundamentos en gobierno y gestión de datos (enfoque DAMA).',
  // Dato de Gema, 15 dic. 2026: «más de 6 años trabajando dentro de este área
  // de especialización».
  experience: 'Más de seis años de experiencia profesional en esta especialidad.',
  // Gema escribió www.linkedin.com/gemamoralesm, que da 404; los perfiles
  // personales van bajo /in/. Pendiente de que Gema confirme que abre el suyo.
  linkedin: 'https://www.linkedin.com/in/gemamoralesm',
} as const;

export interface PendingPrice {
  readonly typical: string;
  readonly includes: string;
  readonly price: string;
}

/** Referencia de precio por servicio. La LSSI (art. 10.1.f) pide indicar si
 * el precio incluye los impuestos. */
export const SERVICE_PRICES: Record<ServiceId, PendingPrice> = {
  nexum: {
    typical: `Proyecto típico (por ejemplo, un puesto de qué tipo): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
  praxis: {
    typical: `Formación típica (duración y número de personas): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
  norma: {
    typical: `Proyecto típico (por ejemplo, registro retributivo de una pyme de qué tamaño): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
};
