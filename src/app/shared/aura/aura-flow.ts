import { SITE_FAQ_ITEMS } from '../content/faq-items';
import { SERVICES } from '../content/services';

/**
 * El guion de Aura. Determinista y cerrado: cada respuesta que Aura puede dar
 * está escrita aquí o viene de SITE_FAQ_ITEMS, la misma fuente que alimenta
 * /faq. No hay generación de texto, así que no hay superficie por la que se
 * pueda colar una afirmación inventada. Eso no es una limitación técnica que
 * arrastramos, es el motivo por el que se eligió este motor.
 */

export interface AuraAction {
  readonly label: string;
  /** Ruta interna a la que lleva la acción. */
  readonly path: string;
  /** Ancla dentro de la ruta, p. ej. la ficha de un servicio. */
  readonly fragment?: string;
  /** Parámetro `motivo`, el mismo que ya usan las CTA del sitio. */
  readonly motivo?: 'diagnostico';
}

export interface AuraOption {
  readonly label: string;
  readonly nextId: string;
}

export interface AuraStep {
  readonly id: string;
  /** Lo que dice Aura al llegar aquí. Texto plano: nada se inyecta como HTML. */
  readonly says: readonly string[];
  readonly options?: readonly AuraOption[];
  readonly actions?: readonly AuraAction[];
}

/** Quita el marcado de las respuestas del FAQ para poder mostrarlas como texto. */
function aTextoPlano(html: string): string {
  return html
    .replace(/<\/p>\s*<p[^>]*>/g, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/** Construye un paso a partir de una pregunta frecuente ya publicada. */
function desdeFaq(id: string, indice: number, options: readonly AuraOption[], actions?: readonly AuraAction[]): AuraStep {
  const item = SITE_FAQ_ITEMS[indice];
  return {
    id,
    says: aTextoPlano(item.answer).split('\n\n').filter(Boolean),
    options,
    actions,
  };
}

const VOLVER: AuraOption = { label: 'Volver al inicio', nextId: 'inicio' };
const OTRA_DUDA: AuraOption = { label: 'Tengo otra duda', nextId: 'faq' };
const OTRO_PROBLEMA: AuraOption = { label: 'Ver otro servicio', nextId: 'practicas' };
const PERSONA: AuraOption = { label: 'Hablar con una persona', nextId: 'persona' };

const IR_A_CONTACTO: AuraAction = {
  label: 'Cuéntanos tu caso',
  path: '/contacto',
  motivo: 'diagnostico',
};
const IR_A_FAQ: AuraAction = { label: 'Ver todas las preguntas frecuentes', path: '/faq' };

/**
 * Los servicios, contados como los cuenta una pyme. Los textos salen de
 * shared/content/services.ts, la misma fuente que /servicios: Aura no puede
 * decir algo que la ficha no diga.
 */
const PRACTICAS: readonly { id: string; label: string; path: string; fragment?: string; resumen: readonly string[] }[] = [
  ...SERVICES.map((service) => ({
    id: `p-${service.id}`,
    label: service.need,
    path: '/servicios',
    fragment: service.id as string,
    resumen: [
      `Para eso está ${service.name}. ${service.subtitle.replace(/\.$/, '')}.`,
      service.summary,
      ...(service.note ? [`${service.note.title}. ${service.note.text}`] : []),
    ],
  })),
  {
    id: 'p-nose',
    label: 'Todavía no lo sé',
    path: '/servicios',
    resumen: [
      'Es lo más normal. Cuéntanos qué pasa con dos o tres frases y hablamos 30 minutos sin coste. Te decimos por dónde empezar, o que no podemos ayudarte si es lo que vemos.',
    ],
  },
];

/** Índices de SITE_FAQ_ITEMS que Aura ofrece, en el orden en que los ofrece. */
const FAQ_OFRECIDAS: readonly { indice: number; etiqueta: string }[] = [
  { indice: 12, etiqueta: '¿Trabajáis con empresas pequeñas?' },
  { indice: 10, etiqueta: '¿Cuánto cuesta?' },
  { indice: 9, etiqueta: '¿Cómo empiezo?' },
  { indice: 2, etiqueta: '¿Quién hace el trabajo?' },
  { indice: 3, etiqueta: '¿Usáis IA para elegir a las personas?' },
  { indice: 5, etiqueta: '¿Cómo cuidáis los sesgos?' },
  { indice: 4, etiqueta: '¿Qué hacéis con mis datos?' },
  { indice: 7, etiqueta: '¿Norma sustituye a mi asesoría?' },
  { indice: 8, etiqueta: '¿Necesito algún programa especial?' },
  { indice: 11, etiqueta: '¿Imponéis permanencia?' },
];

export const AURA_FLOW: readonly AuraStep[] = [
  {
    id: 'inicio',
    // La declaración de qué es Aura vive aquí, en el saludo, y no en un bloque
    // fijo. El bloque ocupaba un tercio del panel en móvil para repetir algo
    // que este mensaje ya dice. Primero la ayuda y después la transparencia:
    // que se sepa que es un sistema automático (art. 50 del Reglamento
    // Europeo de IA) y que no envía nada fuera del navegador.
    says: [
      'Hola, soy Aura. Te ayudo a encontrar lo que buscas en esta web.',
      'Soy un asistente automático y funciono con opciones, sin campo para escribir. No hay una persona al otro lado y no envío nada fuera de tu navegador.',
      '¿Qué te trae por aquí?',
    ],
    options: [
      { label: 'Busco ayuda con mi equipo', nextId: 'practicas' },
      { label: 'Tengo una duda', nextId: 'faq' },
      { label: 'Prefiero hablar con una persona', nextId: 'persona' },
    ],
  },
  {
    id: 'practicas',
    says: ['¿Cuál se parece más a lo que te pasa?'],
    options: [...PRACTICAS.map((p) => ({ label: p.label, nextId: p.id })), VOLVER],
  },
  ...PRACTICAS.map(
    (p): AuraStep => ({
      id: p.id,
      says: [...p.resumen],
      options: [OTRO_PROBLEMA, PERSONA, VOLVER],
      actions: [IR_A_CONTACTO, { label: 'Leer más sobre esto', path: p.path, fragment: p.fragment }],
    }),
  ),
  {
    id: 'faq',
    says: [
      'Estas son las dudas que más nos llegan. Te contesto lo mismo que pone en nuestra página de preguntas frecuentes.',
    ],
    options: [
      ...FAQ_OFRECIDAS.map((f) => ({ label: f.etiqueta, nextId: `faq-${f.indice}` })),
      VOLVER,
    ],
  },
  ...FAQ_OFRECIDAS.map((f) =>
    desdeFaq(`faq-${f.indice}`, f.indice, [OTRA_DUDA, PERSONA, VOLVER], [IR_A_CONTACTO, IR_A_FAQ]),
  ),
  {
    id: 'persona',
    says: [
      'Muy bien. Escríbenos desde el formulario de contacto y te responderá la persona que haría el trabajo, en menos de 24 horas hábiles.',
    ],
    options: [VOLVER],
    actions: [IR_A_CONTACTO],
  },
];

/**
 * Lo que dice Aura si se pide un paso que no existe. Solo puede pasar por un
 * error al editar este archivo, pero en ese caso el visitante no debe ver un
 * panel mudo: se le ofrece salir por contacto o volver a empezar.
 */
export const AURA_PASO_PERDIDO: AuraStep = {
  id: 'perdido',
  says: [
    'Vaya, me he perdido. Puedes volver al inicio o escribirnos y te contesta una persona.',
  ],
  options: [VOLVER],
  actions: [IR_A_CONTACTO],
};

export const AURA_INICIO = 'inicio';
