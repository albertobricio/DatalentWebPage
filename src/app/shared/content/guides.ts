/**
 * Página «Guías descargables» (/guias, dic. 2026): un resumen de buenas
 * prácticas de cada guía y la descarga de su lista en PDF.
 *
 * Los puntos del resumen salen de los archivos de cada guía, con su mismo
 * texto y su mismo artículo, para que no se separen. Si cambias una guía,
 * esta página cambia sola.
 *
 * FECHA DE REVISIÓN (`reviewed` en cada guía)
 *   1. Es el día en que alguien leyó en el BOE todos los artículos que cita la
 *      guía. No es la fecha de publicación de la norma, que va en `lawLabel`.
 *   2. Para cambiarla: abrir cada fuente en el texto consolidado del BOE,
 *      comprobar artículo por artículo, corregir lo que haya cambiado en la
 *      guía y en su lista en PDF (`npm run lista`), y poner la fecha de ese día.
 *   3. Si no se ha leído el BOE, la fecha no se toca.
 *   Comprobado el 21 dic. 2026 con la API del BOE: los artículos citados del
 *   Estatuto, el RD 902/2020, la Ley 3/2023 y la LISOS no han cambiado desde
 *   el 18 nov. 2026.
 */
import { GUIDE_ALL_COMPANIES, PAY_GUIDE } from './pay-transparency-guide';
import { OFFER_AI, OFFER_GUIDE, OFFER_MUST_AVOID, OFFER_MUST_INCLUDE } from './job-offer-guide';

export interface GuidePractice {
  readonly text: string;
  readonly source: string;
}

export interface DownloadableGuide {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly practices: readonly GuidePractice[];
  readonly path: string;
  readonly pdf: string;
  readonly pdfName: string;
  readonly reviewedLabel: string;
  readonly image: string;
  readonly topic: string;
  /** Minutos de lectura: palabras de la página publicada entre 200. */
  readonly minutes: number;
  /** Norma principal y su fecha de publicación en el BOE. */
  readonly lawLabel: string;
}

/** Quien firma las guías (Gema, 21 dic. 2026). */
export const GUIDES_AUTHOR = {
  name: 'Gema Morales',
  path: '/sobre-gema',
  jsonLd: { '@type': 'Person', '@id': 'https://datalentsolutions.com/sobre-gema/#gema-morales', name: 'Gema Morales' },
} as const;

const PAY_LAW = 'Real Decreto-ley 39/2026, publicado en el BOE el 18 de noviembre de 2026';

export const GUIDES_PAGE = {
  path: '/guias',
  seo: {
    title: 'Guías descargables para pymes: ofertas y sueldos | Datalent',
    description:
      'Buenas prácticas de RR. HH. para pymes en un minuto: qué debe llevar una oferta de empleo y qué pide la transparencia retributiva. Descarga las listas en PDF.',
    keywords:
      'guías RR. HH. pymes, lista oferta de empleo PDF, transparencia retributiva PDF, buenas prácticas selección de personal',
  },
  eyebrow: 'Guías descargables',
  title: 'Buenas prácticas para tu pyme, en una página',
  intro:
    'Dos guías con lo que la ley pide hoy a cualquier pyme cuando contrata y cuando paga. Aquí tienes el resumen de cada una y su lista en PDF para imprimir y marcar.',
  limits: 'Las guías resumen la norma en palabras sencillas. No sustituyen a tu asesoría laboral.',
} as const;

/** Busca un punto de una guía por su título exacto, para no copiar el texto. */
function pick<T extends { readonly title: string; readonly source: string }>(
  list: readonly T[],
  title: string,
  text: string,
): GuidePractice {
  const found = list.find((item) => item.title === title);
  if (!found) throw new Error(`Guías: no existe el punto «${title}»`);
  return { text, source: found.source };
}

export const DOWNLOADABLE_GUIDES: readonly DownloadableGuide[] = [
  {
    id: 'oferta-de-empleo',
    title: 'Ofertas de empleo',
    summary: 'Lo que debe llevar cada oferta y lo que no se puede pedir en la selección.',
    practices: [
      pick(OFFER_MUST_INCLUDE, 'El sueldo inicial del puesto', 'Pon el sueldo inicial y el convenio que se aplica.'),
      pick(OFFER_MUST_INCLUDE, 'Un nombre del puesto y un anuncio neutros', 'Usa un nombre de puesto neutro y un formato que se pueda leer con lector de pantalla.'),
      pick(OFFER_MUST_AVOID, 'Preguntas sobre el sueldo anterior', 'No preguntes cuánto cobraba la persona en otros trabajos.'),
      pick(OFFER_MUST_AVOID, 'Requisitos que excluyan a alguien por quién es', 'No pidas requisitos que dejen fuera a nadie por sexo, edad, origen u otra circunstancia personal.'),
      pick(OFFER_MUST_AVOID, 'Preguntas sobre la salud', 'No preguntes por la salud de las personas candidatas.'),
      { text: 'Si un programa filtra candidaturas, que una persona revise cada una antes de descartarla. Es IA de alto riesgo.', source: OFFER_AI.sources },
    ],
    path: OFFER_GUIDE.path,
    pdf: '/assets/guias/lista-oferta-de-empleo.pdf',
    pdfName: 'Lista para revisar una oferta de empleo',
    reviewedLabel: OFFER_GUIDE.reviewedLabel,
    image: '/assets/ilustraciones/oferta-de-empleo.svg',
    topic: 'Selección',
    minutes: 6,
    lawLabel: PAY_LAW,
  },
  {
    id: 'transparencia-retributiva',
    title: 'Transparencia retributiva',
    summary: 'Lo que toca a cualquier empresa para pagar con criterios claros y poder explicarlos.',
    practices: [
      pick(GUIDE_ALL_COMPANIES, 'Igual sueldo por un trabajo de igual valor', 'Paga igual por un trabajo de igual valor, sin diferencias por sexo.'),
      pick(GUIDE_ALL_COMPANIES, 'Registro retributivo de toda la plantilla', 'Ten el registro retributivo del año, separado por sexo, y guárdalo cuatro años.'),
      pick(GUIDE_ALL_COMPANIES, 'Criterios salariales a la vista', 'Deja por escrito cómo fijas los sueldos y que tu plantilla pueda consultarlo.'),
      pick(GUIDE_ALL_COMPANIES, 'Responder a quien pregunte por su sueldo', 'Contesta por escrito, en dos meses como máximo, a quien pregunte por su sueldo.'),
      pick(GUIDE_ALL_COMPANIES, 'Cada cual puede contar lo que cobra', 'No prohíbas en los contratos contar lo que cobra cada persona.'),
    ],
    path: PAY_GUIDE.path,
    pdf: '/assets/guias/lista-transparencia-retributiva.pdf',
    pdfName: 'Lista de transparencia retributiva',
    reviewedLabel: PAY_GUIDE.reviewedLabel,
    image: '/assets/ilustraciones/transparencia-retributiva.svg',
    topic: 'Sueldos',
    minutes: 9,
    lawLabel: PAY_LAW,
  },
];

/** Miga de pan común a las guías. */
export const GUIDES_CRUMB = { label: 'Guías descargables', url: GUIDES_PAGE.path } as const;
