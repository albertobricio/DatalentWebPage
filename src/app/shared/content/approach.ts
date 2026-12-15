/**
 * «Nuestro enfoque»: el bloque que comparten la portada y /por-que-datalent.
 *
 * La formación de la fundadora es la que ha declarado Gema (1 de diciembre de
 * 2026). De DAMA se declara formación en fundamentos: no hay certificación
 * CDMP, así que aquí no puede aparecer ninguna.
 */
export const APPROACH = {
  title: 'El mismo criterio para elegir, formar y ordenar',
  founder:
    'Detrás de Datalent Solutions está su fundadora, con formación en Psicología y Recursos Humanos, especializada en People Analytics y Gestión del Talento Digital, y con fundamentos en gobierno y gestión de datos (enfoque DAMA).',
  /** Entradilla de Nuestro enfoque. La formación ya está en el bloque de la
   * fundadora, justo debajo: aquí no se repite (Gema, 15 dic. 2026). */
  pageIntro:
    'Cada proyecto lo lleva su fundadora de principio a fin. Aquí tienes quién es y en qué se apoya para trabajar.',
  lead: 'Cada base tiene un uso concreto:',
  bases: [
    { name: 'Psicología', use: 'Evaluar con método y vigilar los sesgos al entrevistar.' },
    {
      name: 'Recursos Humanos',
      use: 'Proponer cosas que una pyme puede sostener con la gente que tiene.',
    },
    {
      name: 'People Analytics',
      use: 'Mirar los datos antes de opinar, y avisar cuando son pocos para concluir nada.',
    },
    {
      name: 'Enfoque DAMA',
      use: 'Que cada dato tenga una definición, un responsable y una calidad conocida.',
    },
  ],
  closing:
    'Quien habla contigo es quien hace el trabajo. No vendemos programas ni sistemas de IA. Si tu caso necesita un perfil técnico o jurídico, te lo decimos al principio.',
} as const;

/** Cierre de todas las páginas. El texto del bloque de contacto, en corto. */
export const CONTACT_CLOSING = {
  title: 'Cuéntanos qué te está costando',
  text: 'Te respondemos en menos de 24 horas.',
} as const;

/**
 * Cierre de Inicio: foto y frase de la fundadora. Frase y foto, de Gema
 * (15 dic. 2026). La foto es la original que pasó Gema el 15 dic. 2026, recortada en cuadrado (480 px).
 */
export const FOUNDER_QUOTE = {
  heading: 'Habla con quien hace el trabajo',
  quote: 'Creé Datalent para que las pymes cuiden a su equipo sin complicarse.',
  name: 'Gema Morales',
  role: 'fundadora de Datalent Solutions',
  photo: 'assets/gema-morales.webp',
  photoAlt: 'Gema Morales',
  note: CONTACT_CLOSING.text,
} as const;
