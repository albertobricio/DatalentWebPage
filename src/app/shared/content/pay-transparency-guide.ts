/**
 * Guía práctica de transparencia retributiva para pymes (dic. 2026).
 *
 * Cada obligación lleva su artículo. Todo se leyó en el BOE el 3 de diciembre
 * de 2026, en la publicación oficial o en el texto consolidado:
 *   · Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121), en
 *     vigor desde el 19 de noviembre de 2026 (disposición final séptima).
 *     Convalidado por la Diputación Permanente del Congreso el 26 de
 *     noviembre de 2026 (BOE-A-2026-25022).
 *   · Estatuto de los Trabajadores, arts. 28 y 59 (BOE-A-2015-11430).
 *   · RD 902/2020, arts. 3, 4, 5, 7, 8, 10, 11 y 15 y disposición
 *     transitoria segunda (BOE-A-2020-12215).
 *   · Ley 3/2023, de Empleo, art. 5.g (BOE-A-2023-5365).
 *   · Ley Orgánica 3/2007, art. 45 (BOE-A-2007-6115).
 *   · LISOS, arts. 7.15, 8.12, 8.12 bis y 40.1 (BOE-A-2000-15060).
 * Ese día no había cambios posteriores al Real Decreto-ley en ninguno de esos
 * artículos (análisis de la legislación consolidada del BOE).
 *
 * ANTES DE TOCAR ESTE ARCHIVO
 *   · La parte que modifica el RD 902/2020 se puede cambiar por real decreto
 *     (disposición final cuarta del Real Decreto-ley). Vuelve a leer el BOE y
 *     actualiza `reviewed` cada vez que se revise.
 *   · Qué sanción corresponde a una oferta sin sueldo no está claro en la
 *     LISOS: no se afirma ninguna (.claude/memory/compliance-glossary.md).
 *   · El preámbulo del Real Decreto-ley dice 7 de junio de 2027 y el
 *     articulado 8 de junio: vale el articulado.
 *   · La lista en PDF (src/assets/guias/lista-transparencia-retributiva.pdf)
 *     resume esta guía: sale de scripts/lista-transparencia.html con
 *     `npm run lista`. Si cambias una obligación aquí, cámbiala allí y
 *     vuelve a generar el PDF.
 *   · Lo que se ofrece al final tiene que coincidir con services.ts. La
 *     auditoría retributiva no forma parte de Norma, y la guía lo dice.
 */

export interface GuideObligation {
  readonly title: string;
  readonly text: string;
  /** Norma y artículo, tal como se leen en el BOE. */
  readonly source: string;
}

/** Obligación que depende del tamaño. `max` incluido; sin `max`, sin tope. */
export interface SizedObligation {
  readonly min: number;
  readonly max?: number;
  readonly text: string;
  readonly source: string;
}

export interface SizeBand {
  readonly id: string;
  readonly label: string;
  /** Cómo se dice en una frase: «Con menos de 50 personas en plantilla…». */
  readonly phrase: string;
  /** Un valor cualquiera dentro del tramo, para filtrar las obligaciones. */
  readonly sample: number;
}

export interface GuideSource {
  readonly label: string;
  readonly url: string;
}

export const PAY_GUIDE = {
  path: '/guias/transparencia-retributiva',
  /** Fecha de la última lectura en el BOE, en ISO y en texto. */
  reviewed: '2026-12-03',
  reviewedLabel: '3 de diciembre de 2026',
  published: '2026-12-03',
  seo: {
    title: 'Transparencia retributiva en pymes: guía práctica | Datalent',
    description:
      'Qué te exige la ley a tu pyme desde el 19 de noviembre de 2026: sueldo en las ofertas, registro retributivo y plazos. Mira qué te aplica según tu tamaño.',
    keywords:
      'transparencia retributiva pymes, Real Decreto-ley 39/2026, registro retributivo obligatorio, salario en ofertas de empleo, igualdad retributiva',
  },
  eyebrow: 'Guía práctica',
  title: 'Transparencia retributiva: qué te exige la ley si tienes una pyme',
  intro:
    'Desde el 19 de noviembre de 2026, el Real Decreto-ley 39/2026 obliga a cualquier empresa, sea del tamaño que sea, a poner el sueldo en sus ofertas de empleo y a explicar cómo fija los salarios. Aquí tienes lo que te toca, con el artículo de cada obligación, y por dónde empezar.',
  limits:
    'Esta guía resume la norma en palabras sencillas. No sustituye a tu asesoría laboral.',
} as const;

/** Lo que obliga a cualquier empresa, sea cual sea su tamaño. */
export const GUIDE_ALL_COMPANIES: readonly GuideObligation[] = [
  {
    title: 'Ofertas de empleo con sueldo y convenio',
    text: 'Cada oferta tiene que indicar la retribución inicial del puesto, fijada con criterios objetivos y neutros respecto al género, y el convenio colectivo que se aplica. El anuncio y el nombre del puesto deben ser neutros y estar en un formato accesible para personas con discapacidad.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo, añadido por el Real Decreto-ley 39/2026.',
  },
  {
    title: 'Ninguna pregunta sobre el sueldo anterior',
    text: 'Ni la empresa ni quien haga la selección por ella pueden preguntar a las personas candidatas cuánto cobran o cobraban en otros trabajos.',
    source: 'Art. 5.g de la Ley 3/2023, de Empleo.',
  },
  {
    title: 'Igual sueldo por un trabajo de igual valor',
    text: 'Dos puestos tienen igual valor cuando las funciones, la formación que exigen, lo que pide el desempeño y las condiciones en que se trabaja son equivalentes, aunque se llamen distinto. A igual valor, igual retribución, sin diferencias por sexo en ningún concepto.',
    source: 'Art. 28.1 del Estatuto de los Trabajadores y art. 4 del RD 902/2020.',
  },
  {
    title: 'Registro retributivo de toda la plantilla',
    text: 'Necesitas un registro con lo que cobra de media tu plantilla, separado por sexo y con la dirección incluida. Para cada grupo, categoría o puesto recoge la media y la mediana de lo cobrado de verdad, al año y por hora, desglosado en salario base, cada complemento y cada percepción extrasalarial. Se hace por año natural y se guarda cuatro años, junto con los datos que lo sostienen. Si hay representación legal de la plantilla, hay que consultarla al menos diez días antes de hacerlo o de cambiarlo.',
    source: 'Art. 28.2 del Estatuto de los Trabajadores y art. 5 del RD 902/2020.',
  },
  {
    title: 'Quién puede ver el registro',
    text: 'Si hay representación legal de la plantilla, esta conoce el registro completo y es la vía por la que accede el resto del personal. Lo que recibe cada persona son las diferencias, en porcentaje, entre lo que cobran de media hombres y mujeres, por concepto y por grupo. Si no hay representación, se lo das directamente a quien lo pida.',
    source: 'Art. 28.2 del Estatuto de los Trabajadores y art. 5.3 del RD 902/2020.',
  },
  {
    title: 'Criterios salariales a la vista',
    text: 'Tu plantilla tiene que poder consultar, explicados de forma comprensible, los criterios con los que fijas los sueldos y los niveles de cada puesto. Si están en el convenio, basta con indicar en qué artículos. Si pagas pluses o mejoras por tu cuenta, explica directamente con qué criterio. Cada vez que cambien, vuelve a informar.',
    source: 'Art. 3.4 del RD 902/2020.',
  },
  {
    title: 'Responder a quien pregunte por su sueldo',
    text: 'Cualquier persona de la plantilla puede pedirte, una vez al año o cuando haya cambios, que le informes por escrito de su retribución desglosada y de la media, por sexo, de quienes hacen su mismo trabajo o uno de igual valor, al año y por hora. Tienes dos meses para contestar, y quince días si después pide aclaraciones. También puede pedirlo quien haya dejado la empresa, durante el año siguiente a su salida. Y una vez al año tienes que recordar a todo el personal que tiene este derecho y cómo ejercerlo.',
    source: 'Art. 10 del RD 902/2020.',
  },
  {
    title: 'Cada cual puede contar lo que cobra',
    text: 'Las cláusulas de un contrato que prohíben revelar el propio sueldo son nulas.',
    source: 'Art. 28.4 del Estatuto de los Trabajadores.',
  },
];

/** Lo que depende del número de personas en plantilla. */
export const GUIDE_BY_SIZE: readonly SizedObligation[] = [
  {
    min: 50,
    text: 'Informar de los criterios de progresión salarial, es decir, de cómo se pasa a cobrar más, si en tu empresa está prevista.',
    source: 'Art. 3.4.c del RD 902/2020.',
  },
  {
    min: 50,
    text: 'Tener un plan de igualdad, negociado con la representación legal de la plantilla, que incluya una auditoría retributiva. Las diferencias de sueldo que no estén justificadas se corrigen en seis meses como máximo.',
    source: 'Art. 45.2 de la Ley Orgánica 3/2007 y arts. 7 y 8.1.c del RD 902/2020.',
  },
  {
    min: 50,
    max: 99,
    text: 'Justificar en el registro que la diferencia no tiene que ver con el sexo cuando lo que cobra de media un sexo supera al otro en un 25 % o más, en el conjunto de la empresa.',
    source: 'Art. 28.3 del Estatuto de los Trabajadores.',
  },
  {
    min: 100,
    text: 'Justificar en el registro que la diferencia no tiene que ver con el sexo cuando lo que cobra de media un sexo supera al otro en un 5 % o más, en el conjunto de la empresa.',
    source: 'Art. 28.3 del Estatuto de los Trabajadores.',
  },
  {
    min: 50,
    max: 149,
    text: 'Enviar cada tres años a la Comisión para el seguimiento de la transparencia retributiva los datos de brecha salarial entre mujeres y hombres. La primera vez, antes del 8 de junio de 2031. La brecha por categorías o grupos de puestos de igual valor se da también a toda la plantilla.',
    source: 'Art. 11 y disposición transitoria segunda del RD 902/2020.',
  },
  {
    min: 150,
    max: 249,
    text: 'Enviar cada tres años a la Comisión para el seguimiento de la transparencia retributiva los datos de brecha salarial entre mujeres y hombres. La primera vez, antes del 8 de junio de 2027. La brecha por categorías o grupos de puestos de igual valor se da también a toda la plantilla.',
    source: 'Art. 11 y disposición transitoria segunda del RD 902/2020.',
  },
  {
    min: 250,
    text: 'Enviar cada año a la Comisión para el seguimiento de la transparencia retributiva los datos de brecha salarial entre mujeres y hombres. La primera vez, antes del 8 de junio de 2027. La brecha por categorías o grupos de puestos de igual valor se da también a toda la plantilla.',
    source: 'Art. 11 y disposición transitoria segunda del RD 902/2020.',
  },
];

export const GUIDE_SIZE_BANDS: readonly SizeBand[] = [
  { id: 'menos-50', label: 'Menos de 50', phrase: 'menos de 50 personas', sample: 10 },
  { id: '50-99', label: 'De 50 a 99', phrase: 'entre 50 y 99 personas', sample: 75 },
  { id: '100-149', label: 'De 100 a 149', phrase: 'entre 100 y 149 personas', sample: 125 },
  { id: '150-249', label: 'De 150 a 249', phrase: 'entre 150 y 249 personas', sample: 200 },
  { id: '250-mas', label: '250 o más', phrase: '250 personas o más', sample: 300 },
];

/**
 * Lo que se dice a quien tiene menos de 50 personas. El plan de igualdad
 * también es obligatorio si lo pide el convenio (art. 45.3 de la Ley
 * Orgánica 3/2007).
 */
export const GUIDE_UNDER_50 =
  'Con menos de 50 personas no se te añade ninguna de las obligaciones que dependen del tamaño, salvo que tu convenio te pida un plan de igualdad (art. 45.3 de la Ley Orgánica 3/2007).';

/** «De 50 a 99 personas», «250 personas o más». */
export function sizeLabel(item: SizedObligation): string {
  return item.max === undefined ? `${item.min} personas o más` : `De ${item.min} a ${item.max} personas`;
}

/** Obligaciones por tamaño que corresponden a una plantilla de `people` personas. */
export function obligationsFor(people: number): readonly SizedObligation[] {
  return GUIDE_BY_SIZE.filter((item) => people >= item.min && (item.max === undefined || people <= item.max));
}

/** Qué pasa si no se cumple. */
export const GUIDE_CONSEQUENCES: readonly GuideObligation[] = [
  {
    title: 'Registro retributivo',
    text: 'No cumplir las obligaciones del registro es una infracción grave, con multa de 751 a 7.500 euros.',
    source: 'Arts. 7.15 y 40.1.b de la Ley sobre Infracciones y Sanciones en el Orden Social (LISOS).',
  },
  {
    title: 'Discriminación y represalias',
    text: 'Las decisiones de la empresa que discriminan en las condiciones de trabajo son una infracción muy grave, con multa de 7.501 a 225.018 euros. También lo es tratar peor a alguien por haber reclamado sus derechos.',
    source: 'Arts. 8.12, 8.12 bis y 40.1.c de la LISOS.',
  },
  {
    title: 'Plazo para reclamar',
    text: 'Quien sufra una discriminación en el sueldo tiene tres años para reclamar, contados desde que termina esa situación.',
    source: 'Art. 59.3 del Estatuto de los Trabajadores.',
  },
];

/** Por dónde empezar, en orden. */
export const GUIDE_FIRST_STEPS: readonly string[] = [
  'Revisa las ofertas que tengas publicadas: sueldo inicial, convenio y nombre del puesto neutro. Quita de formularios y guiones de entrevista cualquier pregunta sobre el sueldo anterior.',
  'Busca en tu convenio los artículos que fijan sueldos y complementos, y apunta qué pluses pagas fuera de convenio y con qué criterio.',
  'Pide a tu gestoría los datos de nómina del último año natural, por persona, sexo, grupo y concepto: con ellos se calcula el registro. Guárdalos con acceso restringido, porque la norma pide usar solo los datos necesarios y controlar quién los ve (art. 15 del RD 902/2020). Para el registro puedes usar el formato que publican los ministerios de Trabajo y de Igualdad en sus webs.',
  'Decide quién recibe las peticiones de información sobre sueldos y cómo se contestan antes de dos meses. Recuerda ese derecho a la plantilla al menos una vez al año.',
  'Revisa los contratos: si alguno prohíbe contar el propio sueldo, esa cláusula no vale.',
  'Si tienes 50 personas o más, comprueba que tu plan de igualdad incluye la auditoría retributiva y apunta la fecha de tu primer envío de datos de brecha. Las auditorías de planes ya vigentes se adaptan a la norma nueva cuando el plan termine o se revise (disposición transitoria primera del Real Decreto-ley 39/2026).',
];

export const GUIDE_SOURCES: readonly GuideSource[] = [
  {
    label: 'Real Decreto-ley 39/2026, de 17 de noviembre (BOE-A-2026-24121)',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24121',
  },
  {
    label: 'Convalidación del Real Decreto-ley 39/2026 por el Congreso, 26 de noviembre de 2026 (BOE-A-2026-25022)',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25022',
  },
  {
    label: 'Estatuto de los Trabajadores, texto consolidado (BOE-A-2015-11430)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430',
  },
  {
    label: 'Real Decreto 902/2020, de igualdad retributiva entre mujeres y hombres (BOE-A-2020-12215)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2020-12215',
  },
  {
    label: 'Ley 3/2023, de Empleo (BOE-A-2023-5365)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365',
  },
  {
    label: 'Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres (BOE-A-2007-6115)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115',
  },
  {
    label: 'Ley sobre Infracciones y Sanciones en el Orden Social (BOE-A-2000-15060)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-15060',
  },
];
