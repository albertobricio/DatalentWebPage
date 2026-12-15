/**
 * Secciones que pidió la auditoría del 15 dic. 2026 y que necesitan datos
 * reales de Gema: su perfil con foto, un caso por servicio y una referencia
 * de precio. No se inventa nada: cada dato que falta lleva PENDING.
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
  photo: `Foto: ${PENDING}`,
  background:
    'Formación en Psicología y Recursos Humanos, especialización en People Analytics y Gestión del Talento Digital, y formación de fundamentos en gobierno y gestión de datos (enfoque DAMA).',
  experience: `Años de experiencia y en qué: ${PENDING}`,
  linkedin: `Enlace a tu perfil personal de LinkedIn: ${PENDING}`,
} as const;

export interface PendingCase {
  readonly situation: string;
  readonly work: string;
  readonly result: string;
}

/** Un caso por servicio, anonimizado y con permiso del cliente. */
export const SERVICE_CASES: Record<ServiceId, PendingCase> = {
  nexum: {
    situation: `Situación de la empresa (sector, tamaño y puesto, sin nombres): ${PENDING}`,
    work: `Qué se hizo en el proceso: ${PENDING}`,
    result: `Resultado comprobable y con permiso del cliente para contarlo: ${PENDING}`,
  },
  praxis: {
    situation: `Situación de la empresa y quién se formó: ${PENDING}`,
    work: `Qué se trabajó en la formación: ${PENDING}`,
    result: `Qué cambió después, con permiso del cliente para contarlo: ${PENDING}`,
  },
  norma: {
    situation: `Situación de la empresa y qué tenía sin ordenar: ${PENDING}`,
    work: `Qué se hizo: ${PENDING}`,
    result: `Con qué se quedó la empresa, con permiso del cliente para contarlo: ${PENDING}`,
  },
};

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
