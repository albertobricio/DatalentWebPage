/**
 * Aviso legal, política de privacidad y política de cookies (15 dic. 2026).
 *
 * Sustituyen a los PDF de octubre de 2025, que describían cookies de Google,
 * Meta, LinkedIn, TikTok, Microsoft y Braze que esta web no usa, tenían el
 * código postal mal (26400) y dos correos de DPD distintos.
 *
 * Todo lo marcado con [PENDIENTE DE CONFIRMAR POR LA FUNDADORA] es un dato
 * que falta. prerender.mjs no deja publicar ninguna página que lo contenga.
 *
 * Fuentes, leídas el 15 dic. 2026:
 * - LSSI, arts. 10 y 22.2: BOE-A-2002-13758 (texto consolidado, API de datos
 *   abiertos del BOE).
 * - RGPD, arts. 6, 13 y 15 a 22: Reglamento (UE) 2016/679.
 * - GitHub Pages guarda la IP de quien visita el sitio por seguridad:
 *   docs.github.com, «GitHub Pages limits».
 * - EmailJS 4.4.1 no guarda nada en el navegador si no se activa su límite
 *   de envíos (limitRate), y aquí no se activa (node_modules/@emailjs/browser).
 */

export const PENDING = '[PENDIENTE DE CONFIRMAR POR LA FUNDADORA]';

export interface LegalTable {
  readonly caption: string;
  readonly head: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly list?: readonly string[];
  readonly table?: LegalTable;
  readonly after?: readonly string[];
}

export interface LegalPage {
  readonly path: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly updated: string;
  readonly sections: readonly LegalSection[];
}

const UPDATED = '15 de diciembre de 2026';

/**
 * Los datos del titular, iguales en las tres páginas. Gema trabaja por cuenta
 * propia (dato suyo, 19 dic. 2026): el titular es la persona, Datalent
 * Solutions es el nombre comercial y no hay inscripción en el Registro
 * Mercantil que indicar. El NIF de los PDF antiguos (A04624452) empieza por A,
 * propia de una sociedad anónima, así que no se usa.
 */
export const OWNER = {
  name: 'Gema Morales Martínez',
  tradeName: 'Datalent Solutions (actividad profesional por cuenta propia)',
  taxId: `${PENDING}: NIF de la persona titular`,
  address: `${PENDING}: dirección completa. El art. 10.1.a de la LSSI pide residencia o domicilio`,
  town: 'Tarancón (Cuenca), España',
  email: 'privacidad@datalentsolutions.com',
} as const;

/** Aviso legal: lo que pide el art. 10.1 de la LSSI, con NIF y domicilio. */
const NOTICE_OWNER: readonly string[] = [
  `Titular: ${OWNER.name}`,
  `Nombre comercial: ${OWNER.tradeName}`,
  `NIF: ${OWNER.taxId}`,
  `Domicilio: ${OWNER.address}`,
  `Correo electrónico: ${OWNER.email}`,
];

/**
 * Privacidad: el art. 13.1.a del RGPD pide la identidad y los datos de
 * contacto del responsable. No pide NIF ni calle, así que no se publican.
 */
const PRIVACY_OWNER: readonly string[] = [
  `Responsable: ${OWNER.name}`,
  `Nombre comercial: ${OWNER.tradeName}`,
  `Localidad: ${OWNER.town}`,
  `Correo electrónico: ${OWNER.email}`,
];

export const LEGAL_NOTICE: LegalPage = {
  path: '/aviso-legal',
  eyebrow: 'Legal',
  title: 'Aviso legal',
  intro: 'Quién está detrás de esta web y en qué condiciones puedes usarla.',
  seoTitle: 'Aviso legal | Datalent Solutions',
  seoDescription:
    'Datos de Datalent Solutions como titular de esta web: nombre, NIF, domicilio y correo, según el artículo 10 de la LSSI, y condiciones de uso del sitio.',
  updated: UPDATED,
  sections: [
    {
      heading: 'Datos del titular',
      paragraphs: [
        'En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI), estos son los datos del titular de datalentsolutions.com:',
      ],
      list: NOTICE_OWNER,
    },
    {
      heading: 'Para qué sirve esta web',
      paragraphs: [
        'Esta web informa sobre los servicios de Datalent Solutions para pymes: Nexum (selección de personal), Praxis (formación) y Norma (orden de datos, IA y cumplimiento en RR. HH.). Desde ella puedes pedirnos una videollamada inicial con el formulario de contacto. No se vende nada en línea.',
      ],
    },
    {
      heading: 'Uso de la web',
      paragraphs: [
        'Puedes navegar libremente y sin registrarte. Te pedimos que no la uses para fines ilícitos ni para dañar su funcionamiento.',
        'Los textos de la web, como las guías, son información general. No sustituyen al asesoramiento jurídico o laboral sobre tu caso concreto.',
      ],
    },
    {
      heading: 'Propiedad intelectual',
      paragraphs: [
        'Los textos, el diseño y el logotipo de esta web son de Datalent Solutions. Puedes citarlos indicando la fuente y enlazando a la página. Para cualquier otro uso, escríbenos.',
      ],
    },
    {
      heading: 'Enlaces a otras webs',
      paragraphs: [
        'Enlazamos al BOE y a nuestras páginas en LinkedIn e InfoJobs. No controlamos el contenido de esas webs ni su forma de tratar los datos: consulta sus propias condiciones.',
      ],
    },
    {
      heading: 'Ley aplicable',
      paragraphs: ['Esta web y este aviso se rigen por la legislación española.'],
    },
  ],
};

export const PRIVACY_POLICY: LegalPage = {
  path: '/politica-de-privacidad',
  eyebrow: 'Legal',
  title: 'Política de privacidad',
  intro: 'Qué datos tratamos cuando usas esta web, para qué, durante cuánto tiempo y cómo ejercer tus derechos.',
  seoTitle: 'Política de privacidad | Datalent Solutions',
  seoDescription:
    'Qué datos personales trata Datalent Solutions a través de su web, para qué, con qué base legal, durante cuánto tiempo y cómo ejercer tus derechos del RGPD.',
  updated: '21 de diciembre de 2026',
  sections: [
    {
      heading: 'Quién trata tus datos',
      list: PRIVACY_OWNER,
    },
    {
      heading: 'Qué datos tratamos',
      paragraphs: ['Solo los que nos das en el formulario de contacto:'],
      list: [
        'Nombre y correo electrónico.',
        'El nombre de tu empresa, si decides darlo.',
        'El mensaje que escribas y el servicio por el que preguntas, si llegas desde su página.',
      ],
      after: [
        'Te pedimos que no incluyas datos de otras personas, como candidaturas o trabajadores de tu empresa.',
        'Esta web no usa cookies de análisis ni de publicidad. El proveedor que la aloja, GitHub, registra la dirección IP de cada visita por motivos de seguridad.',
      ],
    },
    {
      heading: 'Para qué y con qué base legal',
      table: {
        caption: 'Finalidades, base legal y plazo de conservación',
        head: ['Para qué', 'Base legal (art. 6 RGPD)', 'Cuánto tiempo'],
        rows: [
          [
            'Responder a tu consulta y preparar la videollamada inicial',
            'Aplicar medidas precontractuales a petición tuya, art. 6.1.b',
            'Mientras dure la conversación y, si no llegamos a trabajar juntos, un año desde el último mensaje',
          ],
          [
            'Prestar el servicio si lo contratas',
            'Ejecución del contrato, art. 6.1.b',
            'Mientras dure el servicio y, después, durante los plazos que fijen las leyes fiscales y mercantiles',
          ],
          [
            'Proteger la web frente a abusos',
            'Interés legítimo, art. 6.1.f',
            'Lo decide GitHub, que aloja la web',
          ],
        ],
      },
      after: ['No enviamos comunicaciones comerciales ni tomamos decisiones automatizadas sobre ti con estos datos.'],
    },
    {
      heading: 'Quién más los recibe',
      // Proveedores comprobados el 15 dic. 2026: EmailJS en
      // emailjs.com/legal/privacy-policy (8 sep. 2026) y su DPA (28 sep. 2026);
      // el correo de datalentsolutions.com es Google (registro MX
      // smtp.google.com) y la adhesión de Google LLC al DPF está en
      // policies.google.com/privacy/frameworks; GitHub en su General Privacy
      // Statement (27 abr. 2026). Gema confirma que estos son sus proveedores.
      list: [
        'EmailJS Pte. Ltd., que envía por correo el formulario cuando pulsas «Enviar y hablar». Sus servidores están en Estados Unidos y la transferencia se ampara en las cláusulas contractuales tipo de la Comisión Europea.',
        'Google, que presta el servicio de correo electrónico de Datalent Solutions (Google Workspace). Google LLC está adherida al Marco de Privacidad de Datos UE-EE. UU. y Google usa además las cláusulas contractuales tipo de la Comisión Europea.',
        'GitHub, Inc. (Estados Unidos), que aloja la web y registra las direcciones IP de las visitas. GitHub está adherida al Marco de Privacidad de Datos UE-EE. UU. y usa además las cláusulas contractuales tipo de la Comisión Europea.',
        'Las administraciones públicas y juzgados, solo cuando una ley nos obligue.',
      ],
      after: ['No vendemos ni cedemos tus datos a nadie más.'],
    },
    {
      heading: 'Tus derechos',
      paragraphs: [
        `Puedes pedirnos el acceso a tus datos, su rectificación o supresión, la limitación de su tratamiento, la portabilidad y oponerte a que los tratemos (arts. 15 a 21 del RGPD). Escríbenos a ${OWNER.email}. Si hace falta, te pediremos que acredites tu identidad.`,
        'Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos en www.aepd.es.',
      ],
    },
    {
      heading: 'Procesos de selección',
      // Textos de la oferta y del primer mensaje: docs/textos-candidaturas.md.
      paragraphs: [
        'Las candidaturas a las ofertas de Nexum llegan por LinkedIn o InfoJobs, no por esta web. Cada oferta enlaza a esta página, y en el primer mensaje te recordamos quién trata tus datos y para qué.',
      ],
      list: [
        'Qué datos: los de tu perfil y tu currículum, y lo que nos cuentes en las entrevistas. Si escribimos a alguien que no se ha apuntado, partimos de su perfil en esas webs.',
        'Para qué: valorar tu candidatura para el puesto y proponerte, si encajas, a la empresa que contrata. La base legal es aplicar medidas precontractuales a petición tuya (art. 6.1.b del RGPD). Si te escribimos nosotros primero, es nuestro interés legítimo en encontrar a la persona adecuada (art. 6.1.f), y puedes decirnos que no en cualquier momento.',
        'Quién los recibe: la empresa que contrata, si llegas a ser finalista.',
        'Cuánto tiempo: un mes desde que se cierra el proceso. Después borramos tus datos.',
        'Quién decide: una persona lee cada candidatura. No se descarta a nadie solo con un programa.',
      ],
      after: [`Puedes retirar tu candidatura o pedir que borremos tus datos en ${OWNER.email}.`],
    },
    {
      heading: 'Cambios en esta política',
      paragraphs: ['Si cambiamos lo que hacemos con los datos, actualizaremos esta página y su fecha.'],
    },
  ],
};

export const COOKIE_POLICY: LegalPage = {
  path: '/cookies',
  eyebrow: 'Legal',
  title: 'Política de cookies',
  intro: 'Esta web no usa cookies. Solo guarda datos técnicos en tu navegador cuando usas el formulario, la lista de la guía de ofertas o la brújula de Inicio.',
  seoTitle: 'Política de cookies | Datalent Solutions',
  seoDescription:
    'Esta web no usa cookies de análisis ni de publicidad ni contenido de terceros. Solo guarda datos técnicos si usas algunas funciones. Aquí tienes el detalle.',
  updated: '19 de diciembre de 2026',
  sections: [
    {
      heading: 'Qué guarda esta web en tu navegador',
      paragraphs: [
        'Ninguna cookie. Tampoco hay herramientas de análisis, publicidad, botones de redes sociales ni vídeos o tipografías de otras webs: todo se sirve desde datalentsolutions.com.',
        'Solo hay tres datos técnicos. Cada uno se guarda cuando usas la función a la que sirve, y ninguno sale de tu navegador:',
      ],
      table: {
        caption: 'Almacenamiento que usa esta web',
        head: ['Nombre', 'Quién lo pone', 'Para qué', 'Cuánto dura'],
        rows: [
          [
            'datalentLastContactAt (almacenamiento de sesión)',
            'Esta web',
            'Evitar que el mismo mensaje se envíe dos veces seguidas',
            'Se borra al cerrar la pestaña',
          ],
          [
            'datalentRevisionOferta (almacenamiento local)',
            'Esta web',
            'Recordar las casillas que marcas en la guía de ofertas de empleo',
            'Hasta que desmarques todas las casillas o borres los datos del navegador',
          ],
          [
            'datalentBrujula (almacenamiento local)',
            'Esta web',
            'Recordar la opción que eliges en la brújula de Inicio',
            'Hasta que borres los datos del navegador',
          ],
        ],
      },
      after: [
        'Estos datos son necesarios para lo que tú pides (enviar tu mensaje y conservar lo que has marcado), así que no requieren tu consentimiento (art. 22.2 de la LSSI). Por eso esta web no muestra un aviso de cookies.',
        'Hasta el 15 de diciembre de 2026 la web guardaba también tu respuesta al antiguo aviso de cookies. Ese dato se borra solo la próxima vez que entres.',
      ],
    },
    {
      heading: 'Servicios de otras empresas',
      paragraphs: [
        'Al pulsar «Enviar y hablar», tu navegador manda el mensaje a EmailJS para que nos llegue por correo. EmailJS no guarda nada en tu navegador. Más detalle en la política de privacidad.',
        'Los enlaces a LinkedIn, InfoJobs y el BOE te llevan a esas webs, que tienen sus propias políticas de cookies.',
      ],
    },
    {
      heading: 'Cómo borrar lo guardado',
      paragraphs: [
        'Puedes borrar en cualquier momento lo que una web guarda desde la configuración de privacidad de tu navegador.',
      ],
    },
    {
      heading: 'Cambios en esta política',
      paragraphs: [
        'Si algún día añadimos cookies que no sean técnicas, te pediremos permiso antes de usarlas y lo contaremos aquí.',
      ],
    },
  ],
};

export const LEGAL_PAGES: readonly LegalPage[] = [LEGAL_NOTICE, PRIVACY_POLICY, COOKIE_POLICY];

/**
 * Una página legal se publica solo cuando no le falta ningún dato. Hasta
 * entonces no tiene ruta en producción ni entra en el sitemap, y el pie y el
 * formulario enlazan al PDF de privacidad anterior (decisión de Gema, 15 dic.
 * 2026). En cuanto se rellenan sus datos, todo pasa solo a la página nueva.
 */
export function isLegalPageReady(page: LegalPage): boolean {
  return !JSON.stringify(page).includes(PENDING);
}

export const READY_LEGAL_PAGES: readonly LegalPage[] = LEGAL_PAGES.filter(isLegalPageReady);

export interface LegalLink {
  readonly label: string;
  /** Página de la web. */
  readonly path?: string;
  /** PDF que se abre en otra pestaña. */
  readonly href?: string;
}

export const PRIVACY_LINK: LegalLink = { label: 'Política de privacidad', path: PRIVACY_POLICY.path };

/** Enlaces de la columna «Legal» del pie, en este orden. */
export const FOOTER_LEGAL_LINKS: readonly LegalLink[] = [
  ...(isLegalPageReady(LEGAL_NOTICE) ? [{ label: 'Aviso legal', path: LEGAL_NOTICE.path }] : []),
  PRIVACY_LINK,
  ...(isLegalPageReady(COOKIE_POLICY) ? [{ label: 'Política de cookies', path: COOKIE_POLICY.path }] : []),
  { label: 'Cómo tratamos los datos', path: '/confianza' },
];
