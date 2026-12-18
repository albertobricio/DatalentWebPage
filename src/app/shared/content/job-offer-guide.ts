/**
 * Guía práctica: qué debe llevar una oferta de empleo (dic. 2026).
 *
 * Cada punto lleva su artículo. Leído en el BOE el 18 de diciembre de 2026,
 * en el texto consolidado:
 *   · Ley 3/2023, de Empleo, art. 5.g, añadido por el Real Decreto-ley
 *     39/2026 (BOE-A-2023-5365, última actualización 18/11/2026, en vigor
 *     desde el 19/11/2026).
 *   · Ley 15/2022, de igualdad de trato, arts. 2.1, 9.1, 9.2 y 9.5
 *     (BOE-A-2022-11589).
 *   · Estatuto de los Trabajadores, art. 4.2.c (BOE-A-2015-11430).
 *   · Ley Orgánica 3/2007, art. 5 (BOE-A-2007-6115).
 *   · LISOS, arts. 15.5, 16.1.c y 40.1 (BOE-A-2000-15060).
 * El Reglamento (UE) 2024/1689 (anexo III, punto 4) y la fecha del 2 de
 * diciembre de 2027 tras el Reglamento (UE) 2026/1744 se leyeron el 1 de
 * diciembre de 2026 (.claude/memory/compliance-glossary.md). EUR-Lex no se
 * pudo volver a abrir el 18 de diciembre.
 *
 * ANTES DE TOCAR ESTE ARCHIVO
 *   · Qué multa corresponde a una oferta sin sueldo no lo dice la LISOS de
 *     forma expresa: la guía cita los artículos sin afirmar cuál se aplica.
 *   · La obligación de sueldo y convenio también está en la guía de
 *     transparencia retributiva (pay-transparency-guide.ts). Si cambia una,
 *     cambia la otra.
 *   · Lo que se ofrece al final tiene que coincidir con services.ts (Nexum).
 *   · La lista en PDF (src/assets/guias/lista-oferta-de-empleo.pdf) resume
 *     esta guía: sale de scripts/lista-oferta-de-empleo.html con
 *     `npm run lista`. Si cambias un punto aquí, cámbialo allí y vuelve a
 *     generar el PDF.
 */

export interface OfferPoint {
  /** Identificador estable para el comprobador. */
  readonly id: string;
  readonly title: string;
  readonly text: string;
  /** Norma y artículo, tal como se leen en el BOE. */
  readonly source: string;
  /** Pregunta del comprobador, en forma afirmativa: «Indica el sueldo inicial». */
  readonly check: string;
}

export interface OfferConsequence {
  readonly title: string;
  readonly text: string;
  readonly source: string;
}

export interface OfferSource {
  readonly label: string;
  readonly url: string;
}

export const OFFER_GUIDE = {
  path: '/guias/oferta-de-empleo',
  /** Fecha de la última lectura en el BOE, en ISO y en texto. */
  reviewed: '2026-12-18',
  reviewedLabel: '18 de diciembre de 2026',
  published: '2026-12-18',
  seo: {
    title: 'Qué debe llevar una oferta de empleo en 2026 | Datalent',
    description:
      'Sueldo inicial, convenio, nombre neutro y formato accesible: lo que la ley pide a cada oferta de empleo desde noviembre de 2026. Revisa la tuya en un minuto.',
    keywords:
      'qué debe llevar una oferta de empleo, salario en ofertas de empleo, convenio en la oferta de empleo, Real Decreto-ley 39/2026, oferta de empleo neutra',
  },
  eyebrow: 'Guía práctica',
  title: 'Qué debe llevar una oferta de empleo si tienes una pyme',
  intro:
    'Desde el 19 de noviembre de 2026, toda oferta de empleo tiene que indicar el sueldo inicial y el convenio que se aplica, sea cual sea el tamaño de la empresa. Aquí tienes lo que debe llevar, lo que no puede pedirse a las personas candidatas y una lista para revisar tu oferta.',
  limits:
    'Esta guía resume la norma en palabras sencillas. No sustituye a tu asesoría laboral.',
} as const;

/** Lo que tiene que llevar cada oferta. */
export const OFFER_MUST_INCLUDE: readonly OfferPoint[] = [
  {
    id: 'sueldo',
    title: 'El sueldo inicial del puesto',
    text: 'La oferta indica la retribución inicial, fijada con criterios objetivos y neutros respecto al género. Vale para cualquier empresa y cualquier puesto.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo, añadido por el Real Decreto-ley 39/2026.',
    check: 'Indica el sueldo inicial del puesto',
  },
  {
    id: 'convenio',
    title: 'El convenio colectivo que se aplica',
    text: 'La oferta nombra el convenio colectivo del puesto. Si no sabes cuál es, tu asesoría laboral te lo dice.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo.',
    check: 'Nombra el convenio colectivo que se aplica',
  },
  {
    id: 'neutro',
    title: 'Un nombre del puesto y un anuncio neutros',
    text: 'El nombre del puesto y el texto del anuncio no se dirigen a hombres ni a mujeres. Por ejemplo, «Administrativo o administrativa» o «Persona de administración».',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo.',
    check: 'El nombre del puesto y el anuncio son neutros',
  },
  {
    id: 'accesible',
    title: 'Un formato accesible',
    text: 'La oferta se puede leer en un formato accesible para personas con discapacidad. Por ejemplo, publica el texto de la oferta y evita que todo vaya dentro de una imagen, que un lector de pantalla no puede leer.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo.',
    check: 'Se puede leer en formato accesible',
  },
];

/** Lo que no puede pedirse ni aparecer en la oferta o en la selección. */
export const OFFER_MUST_AVOID: readonly OfferPoint[] = [
  {
    id: 'sueldo-anterior',
    title: 'Preguntas sobre el sueldo anterior',
    text: 'Ni la empresa ni quien haga la selección por ella pueden preguntar a las personas candidatas cuánto cobran o cobraban en otros trabajos.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo.',
    check: 'No pregunta por el sueldo actual ni el anterior',
  },
  {
    id: 'requisitos',
    title: 'Requisitos que excluyan a alguien por quién es',
    text: 'La oferta no puede dejar fuera a nadie por sexo, edad, origen, estado civil, discapacidad, religión, orientación o identidad sexual, enfermedad u otra circunstancia personal o social. Tampoco de forma indirecta, con un requisito que en la práctica produzca el mismo efecto. En el caso del sexo, la ley solo admite una diferencia cuando es un requisito profesional esencial y determinante del puesto: antes de usarla, consúltalo con tu asesoría.',
    source:
      'Arts. 2.1, 9.1 y 9.2 de la Ley 15/2022, art. 4.2.c del Estatuto de los Trabajadores y art. 5 de la Ley Orgánica 3/2007.',
    check: 'No excluye a nadie por sexo, edad, origen u otra circunstancia personal',
  },
  {
    id: 'salud',
    title: 'Preguntas sobre la salud',
    text: 'La empresa no puede preguntar a quien opta al puesto por su estado de salud.',
    source: 'Art. 9.5 de la Ley 15/2022.',
    check: 'No pregunta por la salud de las personas candidatas',
  },
];

/**
 * Si la selección usa IA o filtros automáticos. Regla de la casa: cualquier
 * mención de IA lleva su nivel de riesgo y el punto en que revisa una persona.
 */
export const OFFER_AI = {
  text: 'Si usas un programa que filtra o puntúa candidaturas de forma automática, tienes que garantizar que no discrimina. El Reglamento europeo de IA clasifica como de alto riesgo los sistemas que filtran o evalúan candidaturas, con obligaciones que se aplican desde el 2 de diciembre de 2027.',
  advice:
    'Sin esperar a esa fecha, te recomendamos que una persona revise cada candidatura antes de descartarla.',
  sources:
    'Art. 5.g de la Ley 3/2023, de Empleo; anexo III, punto 4, del Reglamento (UE) 2024/1689, con la fecha del Reglamento (UE) 2026/1744.',
} as const;

export const OFFER_CONSEQUENCES: readonly OfferConsequence[] = [
  {
    title: 'Ofertas con condiciones que no cumplen la norma',
    text: 'Publicar ofertas que no responden a las condiciones reales del puesto, o que contienen condiciones contrarias a la normativa, es una infracción grave: multa de 751 a 7.500 euros.',
    source: 'Arts. 15.5 y 40.1.b de la LISOS.',
  },
  {
    title: 'Discriminar en el acceso al empleo',
    text: 'Pedir datos personales prohibidos en un proceso de intermediación o colocación, o fijar en la publicidad condiciones que discriminen en el acceso al empleo, es una infracción muy grave: multa de 7.501 a 225.018 euros.',
    source: 'Arts. 16.1.c y 40.1.c de la LISOS.',
  },
  {
    title: 'Una oferta sin sueldo',
    text: 'La ley no dice de forma expresa qué multa corresponde a una oferta que no lleva el sueldo inicial ni el convenio. Si tienes dudas sobre una oferta ya publicada, consúltalo con tu asesoría laboral.',
    source: 'Lectura de la LISOS en el BOE, 18 de diciembre de 2026.',
  },
];

/** Modelo de oferta con huecos: no lleva ningún dato inventado. */
export const OFFER_TEMPLATE: readonly { readonly label: string; readonly value: string }[] = [
  { label: 'Puesto', value: 'Nombre neutro del puesto, por ejemplo «Persona de administración»' },
  { label: 'Sueldo inicial', value: '[importe] euros brutos al año, en [número] pagas' },
  { label: 'Convenio', value: '[nombre del convenio colectivo que se aplica]' },
  { label: 'Jornada y contrato', value: '[horas a la semana], [tipo de contrato]' },
  { label: 'Qué harás', value: '[tres o cuatro funciones principales]' },
  { label: 'Qué buscamos', value: '[formación y experiencia que de verdad necesita el puesto]' },
  { label: 'Cómo inscribirte', value: '[dónde y hasta cuándo]' },
];

export const OFFER_SOURCES: readonly OfferSource[] = [
  {
    label: 'Ley 3/2023, de Empleo, texto consolidado (BOE-A-2023-5365)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365',
  },
  {
    label: 'Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121)',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24121',
  },
  {
    label: 'Ley 15/2022, integral para la igualdad de trato y la no discriminación (BOE-A-2022-11589)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589',
  },
  {
    label: 'Estatuto de los Trabajadores, texto consolidado (BOE-A-2015-11430)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430',
  },
  {
    label: 'Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres (BOE-A-2007-6115)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115',
  },
  {
    label: 'Ley sobre Infracciones y Sanciones en el Orden Social (BOE-A-2000-15060)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-15060',
  },
  {
    label: 'Reglamento (UE) 2024/1689 de inteligencia artificial, modificado por el Reglamento (UE) 2026/1744 (EUR-Lex)',
    url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
  },
];
