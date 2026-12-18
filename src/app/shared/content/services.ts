/**
 * Los tres servicios de Datalent, en un único sitio (dic. 2026).
 *
 * De aquí salen la portada, /servicios, la página de cada servicio
 * (/servicios/<id>, desde dic. 2026), el menú, el pie, el desplegable de
 * /contacto y Aura. Un servicio descrito en dos archivos acaba diciendo dos
 * cosas distintas, y estos textos afirman obligaciones legales.
 *
 * REGLAS DE CONTENIDO
 *   · Público: pymes. Nada de arquitecturas técnicas, ingeniería de datos ni
 *     sistemas agénticos, y nada que aparente una gran consultora.
 *   · Toda mención a IA lleva su nivel de riesgo y el punto en que revisa una
 *     persona (regla 3 de .claude/CLAUDE.md).
 *   · Toda obligación legal lleva su norma. Consultadas el 1 de diciembre de
 *     2026: Real Decreto-ley 39/2026 (BOE-A-2026-24121), RD 902/2020 (art.
 *     5.1), Estatuto de los Trabajadores (art. 28.2), Ley 3/2023 (art. 5.g).
 *     Reglamento (UE) 2024/1689: arts. 4 y 113 leídos en el espejo del Diario
 *     Oficial que publica el BOE (DOUE-L-2026-81147). El anexo III no figura
 *     entre lo que modifica.
 */
export type ServiceId = 'nexum' | 'praxis' | 'norma';

export interface ServiceInclude {
  readonly text: string;
  /** Subpuntos, solo cuando el punto es una lista a elegir. */
  readonly items?: readonly string[];
}

export interface Service {
  readonly id: ServiceId;
  readonly name: string;
  readonly subtitle: string;
  /** Cómo lo contaría una pyme. Entrada de la portada. */
  readonly situation: string;
  /** Lo mismo en corto: desplegable de contacto y opciones de Aura. */
  readonly need: string;
  readonly summary: string;
  readonly audience: string;
  readonly includes: readonly ServiceInclude[];
  readonly gain: string;
  readonly note?: { readonly title: string; readonly text: string };
  /** Título, descripción y palabras clave de su página. */
  readonly seo: { readonly title: string; readonly description: string; readonly keywords: string };
  /**
   * Preguntas de SITE_FAQ_ITEMS que se muestran en su página, por su
   * posición, igual que hace Aura: al reordenar faq-items.ts hay que
   * revisarlas aquí.
   */
  readonly faq: readonly number[];
  /** Guía práctica relacionada, si la hay. */
  readonly guide?: { readonly label: string; readonly path: string };
}

/** Dirección de la página de un servicio. */
export function servicePath(id: ServiceId): string {
  return `/servicios/${id}`;
}

export const SERVICES: readonly Service[] = [
  {
    id: 'nexum',
    name: 'Nexum',
    subtitle: 'Selección de personal con criterio',
    situation: 'Tengo que contratar y no quiero equivocarme.',
    need: 'Tengo que contratar',
    summary:
      'Definimos el puesto contigo, evaluamos a las personas candidatas con método y te explicamos por qué te proponemos a cada una.',
    audience:
      'Para pymes que van a cubrir un puesto y no tienen quien lleve la selección, para equipos de RR. HH. que quieren un método de selección estructurado y documentado, o para quien ya contrató a alguien que no encajó y quiere entender por qué.',
    includes: [
      {
        text: 'Definición del puesto contigo: qué hará la persona, qué necesita saber y en qué equipo entra.',
      },
      {
        text: 'Una oferta clara, con la retribución inicial y el convenio aplicable. Son obligatorios desde el 19 de noviembre de 2026 (art. 5.g de la Ley 3/2023, añadido por el Real Decreto-ley 39/2026).',
      },
      {
        text: 'Lectura de cada candidatura por una persona, con criterios fijados antes de empezar.',
      },
      {
        text: 'Entrevistas estructuradas con base en psicología: las mismas preguntas y la misma forma de valorar para todos. No preguntamos por el historial salarial, porque la ley no lo permite.',
      },
      {
        text: 'Valoración del encaje con el puesto, el equipo y la forma de trabajar de tu empresa.',
      },
      { text: 'Un informe breve por finalista: a favor, dudas y motivos.' },
    ],
    gain: 'Decides entre pocas candidaturas bien valoradas y sabes por qué te proponemos cada una.',
    note: {
      title: 'Si se usa IA',
      text: 'Te avisamos antes. El Reglamento europeo de IA clasifica como de alto riesgo los sistemas que filtran o evalúan candidaturas (anexo III, punto 4), con obligaciones que se aplican desde el 2 de diciembre de 2027. Sin esperar a esa fecha, una persona revisa cada caso antes de descartar o proponer a nadie, y la contratación la decides tú.',
    },
    seo: {
      title: 'Nexum: selección de personal para pymes | Datalent',
      description:
        'Selección de personal con criterio para pymes: definimos el puesto contigo, evaluamos con método y te explicamos cada propuesta. Pide tu videollamada inicial.',
      keywords:
        'selección de personal para pymes, entrevista estructurada, oferta de empleo con salario y convenio, contratar en una pyme',
    },
    // IA en la selección, sesgos, datos de las candidaturas y precio.
    faq: [3, 5, 4, 10],
    guide: {
      label: 'Qué debe llevar una oferta de empleo desde noviembre de 2026',
      path: '/guias/oferta-de-empleo',
    },
  },
  {
    id: 'praxis',
    name: 'Praxis',
    subtitle: 'Formación aplicada en personas, datos e IA',
    situation: 'Mi equipo necesita manejarse mejor con personas, datos o IA.',
    need: 'Quiero formar a mi equipo',
    summary:
      'Formación práctica para quienes gestionan personas: entrevistar con método, leer los datos de la plantilla y usar IA con criterio.',
    audience:
      'Para responsables de administración y mandos que gestionan personas sin tener perfil técnico, y para equipos de RR. HH. que empiezan a trabajar con datos e IA y quieren hacerlo con criterio.',
    includes: [
      { text: 'Sesiones prácticas con situaciones de tu empresa y datos ficticios o anonimizados.' },
      {
        text: 'Contenidos a elegir:',
        items: [
          'Entrevistar y evaluar con método.',
          'Leer los datos de tu plantilla: rotación, absentismo, estructura.',
          'Usar IA en RR. HH. con criterio: qué pedirle, qué datos no darle y qué revisar siempre. Cubre la alfabetización en IA del artículo 4 del Reglamento europeo de IA.',
          'Fundamentos de calidad y gestión de los datos de personas (enfoque DAMA).',
        ],
      },
      { text: 'Material para el trabajo diario: guiones, plantillas y listas de comprobación.' },
    ],
    gain: 'Cada asistente sale con algo que puede usar esa misma semana, y la empresa deja de depender de la única persona que «sabe de Excel».',
    seo: {
      title: 'Praxis: formación en personas, datos e IA | Datalent',
      description:
        'Formación práctica para quien gestiona personas en una pyme: entrevistar con método, leer los datos de la plantilla y usar la IA con criterio. Pide información.',
      keywords:
        'formación en RR. HH. para pymes, formación en IA para RR. HH., alfabetización en IA, formación para mandos',
    },
    // Datos ficticios o anonimizados, quién forma, precio y permanencia.
    faq: [4, 2, 10, 11],
  },
  {
    id: 'norma',
    name: 'Norma',
    subtitle: 'Orden de datos, IA y cumplimiento en RR. HH.',
    situation: 'Tengo los datos de personal repartidos y no sé qué me exige la ley.',
    need: 'Necesito ordenar datos y cumplimiento',
    summary:
      'Ponemos en orden los datos de tu plantilla, aclaramos qué te obliga en sueldos, privacidad e IA y te decimos por dónde empezar.',
    audience:
      'Para pymes con los datos de personal repartidos entre hojas de cálculo, correos y programas que no coinciden, para departamentos de RR. HH. que están digitalizando su gestión y quieren hacerlo con los datos en orden, y para quien tiene dudas sobre qué le obliga en sueldos, privacidad e IA.',
    includes: [
      {
        text: 'Revisión inicial: qué datos de personas tienes, dónde están, quién accede y de cuáles no te puedes fiar.',
      },
      {
        text: 'Reglas sencillas: qué significa cada dato, quién responde de él, quién lo ve y cuánto se conserva, de acuerdo con el RGPD.',
      },
      {
        text: 'Transparencia retributiva: registro retributivo, obligatorio para cualquier empresa sea cual sea su tamaño (art. 28.2 del Estatuto de los Trabajadores y art. 5.1 del RD 902/2020), criterios salariales por escrito y un procedimiento para responder en plazo a quien pregunte por su retribución.',
      },
      {
        text: 'IA en RR. HH.: lista de las herramientas que usáis, nivel de riesgo de cada una según el Reglamento europeo de IA y una pauta de uso que indica qué revisa una persona y en qué momento. Las obligaciones de las de alto riesgo del anexo III, entre ellas las de empleo, se aplican desde el 2 de diciembre de 2027.',
      },
      { text: 'Un plan corto con lo que falta, por orden de urgencia.' },
    ],
    gain: 'Sabes qué tienes, qué te obliga y por dónde empezar. Cuando alguien pregunte, la respuesta está localizada.',
    note: {
      title: 'Hasta dónde llega',
      text: 'Norma no sustituye a tu asesoría laboral ni a tu delegado de protección de datos. Les entrega la información ordenada.',
    },
    seo: {
      title: 'Norma: datos, IA y cumplimiento en RR. HH. | Datalent',
      description:
        'Datos de personal en orden, transparencia retributiva y pautas de uso de IA en RR. HH. para pymes. Sabrás qué te obliga y por dónde empezar. Cuéntanos tu caso.',
      keywords:
        'registro retributivo pymes, transparencia retributiva, protección de datos de la plantilla, Reglamento de IA en RR. HH.',
    },
    // Transparencia retributiva, límites de Norma, programas y precio.
    faq: [6, 7, 8, 10, 13],
    guide: {
      label: 'Transparencia retributiva: qué te exige la ley si tienes una pyme',
      path: '/guias/transparencia-retributiva',
    },
  },
];

/** «Cómo se complementan». Es un ejemplo, y el texto lo dice: no es un cliente. */
/**
 * Los dos tipos de empresa con los que trabaja Datalent (decidido por Gema el
 * 15 de diciembre de 2026): sin departamento de RR. HH., o con uno que necesita
 * acompañamiento para trabajar con datos e IA. Datalent no vende ni implanta
 * programas: el acompañamiento es Nexum, Praxis y Norma.
 */
export const AUDIENCES = {
  title: 'Con o sin departamento de RR.\u00A0HH.',
  items: [
    {
      title: 'Si no tienes departamento de RR.\u00A0HH.',
      text: 'La selección, la formación y los datos de la plantilla los lleva la dirección o administración, además de todo lo demás. Te damos método para contratar, formación para quien gestiona personas y los datos y las obligaciones en orden, sin tener que montar un departamento.',
      // Selector de Inicio (18 dic. 2026): el mismo texto, partido en dos.
      tab: 'No tengo departamento de RR.\u00A0HH.',
      diagnosis:
        'La selección, la formación y los datos de la plantilla los lleva la dirección o administración, además de todo lo demás.',
      how: 'Te doy método para contratar, formación para quien gestiona personas y los datos y las obligaciones en orden, sin tener que montar un departamento.',
      service: 'nexum',
    },
    {
      title: 'Si ya tienes departamento de RR.\u00A0HH.',
      text: 'Tu equipo quiere trabajar con datos y con IA, y necesita hacerlo con orden. Te acompañamos en ese paso: datos de personal fiables, pautas para usar la IA, formación práctica y un método de selección común. Trabajamos con las herramientas que ya usáis y no vendemos programas.',
      tab: 'Ya tengo departamento de RR.\u00A0HH.',
      diagnosis: 'Tu equipo quiere trabajar con datos y con IA, y necesita hacerlo con orden.',
      how: 'Os acompaño en ese paso: datos de personal fiables, pautas para usar la IA, formación práctica y un método de selección común. Trabajo con las herramientas que ya usáis y no vendo programas.',
      service: 'norma',
    },
  ],
} as const;

export const SERVICES_TOGETHER = {
  title: 'Cómo se complementan',
  intro: 'Imagina una empresa de 30 personas que abre una vacante.',
  steps: [
    {
      label: 'Con Nexum',
      service: 'nexum',
      title: 'Se define el puesto y se evalúa',
      description: 'Se define el puesto y se evalúa a quienes se presentan.',
    },
    {
      label: 'Con Norma',
      service: 'norma',
      title: 'El sueldo y los datos, con criterio',
      description:
        'El sueldo de la oferta sale de un criterio escrito y los datos de las candidaturas se guardan el tiempo justo.',
    },
    {
      label: 'Con Praxis',
      service: 'praxis',
      title: 'Quien entrevista aprende a valorar igual',
      description:
        'Quienes entrevistan aprenden a preguntar y valorar igual, también en la próxima vacante.',
    },
  ],
  closing: 'Puedes contratar uno solo: cada servicio funciona por separado.',
} as const;
