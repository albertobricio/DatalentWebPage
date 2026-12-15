/**
 * Secciones que pidió la auditoría del 15 dic. 2026 y que necesitan datos
 * reales de Gema: su perfil con foto y una referencia de precio. No se
 * inventa nada: cada dato que falta lleva PENDING. Los casos por servicio se
 * quitaron el 15 dic. a petición de Gema.
 *
 * Solo se ven en la vista previa local (environment.showPending). Para
 * publicarlas: rellenar los datos, quitar el PENDING y mostrarlas también en
 * producción. prerender.mjs no deja publicar una página con PENDING.
 */
import { PENDING } from './legal';
import { ServiceId } from './services';

export { PENDING };

/** Perfil de la fundadora para Nuestro enfoque. Formación: la única versión
 * aprobada (.claude/memory/positioning-decisions.md), sin certificación DAMA. */
export const FOUNDER_PROFILE = {
  heading: 'Quién hace el trabajo',
  name: 'Gema Morales',
  role: 'Fundadora de Datalent Solutions',
  photoAlt: 'Gema Morales, fundadora de Datalent Solutions',
  photo: 'assets/gema-morales.webp',
  background:
    'Formación en Psicología y Recursos Humanos, especialización en People Analytics y Gestión del Talento Digital, y formación de fundamentos en gobierno y gestión de datos (enfoque DAMA).',
  experience: `Años de experiencia y en qué: ${PENDING}`,
  linkedin: `Enlace a tu perfil personal de LinkedIn: ${PENDING}`,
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
