/**
 * Ofertas de empleo, en un único sitio (dic. 2026).
 *
 * De aquí salen /ofertas, la ficha /ofertas/<id> de cada una, sus datos
 * estructurados para Google y las rutas que prerender.mjs genera y anuncia en
 * el sitemap. Este archivo no importa nada en tiempo de ejecución: el script
 * de prerender lo lee tal cual con Node.
 *
 * QUIÉN PUBLICA. Solo Datalent, de procesos de selección que lleva para sus
 * clientes (Nexum). La inscripción se hace en el portal que indica cada
 * oferta: esta web no recoge candidaturas.
 *
 * LO QUE EXIGE LA LEY EN CADA OFERTA (art. 5.g de la Ley 3/2023, añadido por
 * el Real Decreto-ley 39/2026, leído en el BOE el 1 de diciembre de 2026):
 * retribución inicial, convenio aplicable y denominación del puesto neutra.
 * `salary` y `agreement` son obligatorios en el tipo, así que una oferta sin
 * ellos no compila. Lo neutro del título lo revisa una persona.
 *
 * EL NOMBRE DE LA EMPRESA CLIENTE solo se publica con su permiso. Sin nombre,
 * la ficha describe la empresa y no lleva datos estructurados JobPosting,
 * porque Google pide en ellos el nombre de quien contrata.
 *
 * PARA PUBLICAR UNA OFERTA: añadirla a OFFERS con un `id` corto y sin
 * tildes (será su dirección). Para retirarla, borrarla de la lista. Una
 * oferta cuya fecha de cierre ha pasado sigue en su dirección, marcada como
 * cerrada y sin botón de inscripción, y sale de la lista y del sitemap.
 */

export type Workplace = 'onsite' | 'hybrid' | 'remote';
export type Schedule = 'full-time' | 'part-time';
export type Contract = 'indefinite' | 'temporary' | 'fixed-discontinuous' | 'training';
export type SalaryPeriod = 'year' | 'month' | 'hour';

export interface OfferSalary {
  /** Bruto. Si solo hay una cifra, va aquí. */
  readonly min: number;
  readonly max?: number;
  readonly period: SalaryPeriod;
  /** Lo que acompaña a la cifra: pagas, variable, pluses. */
  readonly note?: string;
}

export interface Offer {
  /** Dirección de la ficha: /ofertas/<id>. Minúsculas, sin tildes, con guiones. */
  readonly id: string;
  /** Denominación neutra del puesto. */
  readonly title: string;
  readonly employer: {
    /** Solo con permiso del cliente. */
    readonly name?: string;
    /** Sector, tamaño y lo que haga falta para situarse. */
    readonly about: string;
  };
  readonly location: { readonly city: string; readonly region: string };
  readonly workplace: Workplace;
  readonly schedule: Schedule;
  readonly weeklyHours?: number;
  readonly contract: Contract;
  readonly salary: OfferSalary;
  /** Convenio colectivo aplicable, con su nombre completo. */
  readonly agreement: string;
  /** Una o dos frases. Sale en la lista y en la descripción para buscadores. */
  readonly summary: string;
  /** Qué hará la persona en los primeros meses. */
  readonly tasks: readonly string[];
  readonly required: readonly string[];
  readonly niceToHave?: readonly string[];
  /** Qué se va a valorar, fijado antes de leer candidaturas. */
  readonly criteria: readonly string[];
  /** Fases del proceso, en orden. */
  readonly process: readonly string[];
  /** AAAA-MM-DD */
  readonly published: string;
  /** AAAA-MM-DD. Último día para inscribirse. */
  readonly closes: string;
  readonly apply: { readonly platform: string; readonly url: string };
}

export const OFFERS: readonly Offer[] = [];

/** La fecha de hoy en la hora local del navegador, como AAAA-MM-DD. */
export function today(): string {
  const d = new Date();
  const dd = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dd(d.getMonth() + 1)}-${dd(d.getDate())}`;
}

/** Abierta hasta el final del día de cierre. */
export function isOpen(offer: Offer, on: string = today()): boolean {
  return offer.published <= on && on <= offer.closes;
}
