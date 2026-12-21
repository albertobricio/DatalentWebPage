/**
 * Secciones que pidió la auditoría del 15 dic. 2026 y que necesitan datos
 * reales de Gema. El perfil de la fundadora ya está completo y se publica en
 * Sobre Gema. La referencia de precio sigue pendiente. No se inventa
 * nada: cada dato que falta lleva PENDING. Los casos se
 * quitaron el 15 dic. y vuelven el 21 como estructura vacía (PROOF).
 *
 * Los precios solo se ven en la vista previa local (environment.showPending). Para
 * publicarlas: rellenar los datos, quitar el PENDING y mostrarlas también en
 * producción. prerender.mjs no deja publicar una página con PENDING.
 */
import { PENDING } from './legal';
import { ServiceId } from './services';

export { PENDING };

/**
 * Ficha de Sobre Gema. Datos que dio Gema el 21 dic. 2026, sacados de su CV.
 * De DAMA solo consta formación en fundamentos: no hay certificación, así que
 * no se dice ni se da a entender.
 */
export const FOUNDER_PROFILE = {
  name: 'Gema Morales',
  role: 'Fundadora. Especialista en personas y datos',
  quote: 'Creé Datalent para que las pymes cuiden a su equipo sin complicarse.',
  photoAlt: 'Gema Morales, fundadora de Datalent Solutions',
  photo: 'assets/gema-morales.webp',
  background:
    'Grado en Psicología, Máster en Gestión de RR. HH. y Máster en People Analytics. Formación de fundamentos en gobierno y gestión de datos (enfoque DAMA).',
  // Dato de Gema, 15 dic. 2026.
  experience: 'Más de seis años de experiencia profesional en esta especialidad.',
  linkedin: 'https://www.linkedin.com/in/gemamoralesm',
} as const;

/**
 * Casos y testimonios de Inicio (21 dic. 2026). La estructura está lista y
 * solo se ve en la vista previa. Para publicarla: material real, anonimizado
 * en los casos y con permiso por escrito en los testimonios.
 */
export const PROOF = {
  cases: [1, 2].map((n) => ({
    title: `Caso ${n}`,
    rows: [
      { label: 'Tipo de empresa', value: `Sector y tamaño, sin nombre: ${PENDING}` },
      { label: 'Problema', value: `Qué pasaba antes, con su dato: ${PENDING}` },
      { label: 'Qué se entregó', value: `Servicio y documentos: ${PENDING}` },
      { label: 'Resultado medido', value: `Dato de después, cómo se midió y cuándo: ${PENDING}` },
    ],
  })),
  testimonials: [1, 2].map((n) => ({
    quote: `Testimonio ${n}, con sus palabras exactas: ${PENDING}`,
    author: `Nombre, cargo y empresa, con permiso por escrito: ${PENDING}`,
  })),
} as const;

/** Enlace para reservar la llamada. Se verá en Contacto cuando exista. */
export const CALENDAR_LINK = `Enlace de calendario: ${PENDING}`;

export interface PendingPrice {
  readonly time: string;
  readonly typical: string;
  readonly includes: string;
  readonly price: string;
}

/** Referencia de precio por servicio. La LSSI (art. 10.1.f) pide indicar si
 * el precio incluye los impuestos. */
export const SERVICE_PRICES: Record<ServiceId, PendingPrice> = {
  nexum: {
    time: `Plazo orientativo, de cuándo a cuándo: ${PENDING}`,
    typical: `Proyecto típico (por ejemplo, un puesto de qué tipo): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
  praxis: {
    time: `Plazo orientativo, de cuándo a cuándo: ${PENDING}`,
    typical: `Formación típica (duración y número de personas): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
  norma: {
    time: `Plazo orientativo, de cuándo a cuándo: ${PENDING}`,
    typical: `Proyecto típico (por ejemplo, registro retributivo de una pyme de qué tamaño): ${PENDING}`,
    includes: `Qué incluye ese precio: ${PENDING}`,
    price: `Precio orientativo o rango, y si lleva IVA incluido: ${PENDING}`,
  },
};
