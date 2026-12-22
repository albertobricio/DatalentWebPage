/**
 * Mosaico de la cabecera de Inicio. Son las cuatro entradas reales que hay
 * hoy. Un caso solo entra aquí con permiso escrito del cliente (PROOF, en
 * pending.ts).
 */
export interface HomeTile {
  readonly type: string;
  readonly title: string;
  readonly summary: string;
  readonly image: string;
  readonly path: string;
  readonly fragment?: string;
  readonly query?: Record<string, string>;
}

const IMG = '/assets/ilustraciones';

export const HOME_TILES: readonly HomeTile[] = [
  {
    type: 'Guía',
    title: 'Qué debe llevar una oferta de empleo',
    summary: 'El sueldo inicial, el convenio y lo que ya no se puede preguntar.',
    image: `${IMG}/oferta-de-empleo.svg`,
    path: '/guias/oferta-de-empleo',
  },
  {
    type: 'Guía',
    title: 'Transparencia retributiva',
    summary: 'Lo que toca a cualquier empresa.',
    image: `${IMG}/transparencia-retributiva.svg`,
    path: '/guias/transparencia-retributiva',
  },
  {
    type: 'Comprobador',
    title: 'Revisa tu oferta en 7 puntos',
    summary: 'Marca lo que ya cumples.',
    image: `${IMG}/siete-puntos.svg`,
    path: '/guias/oferta-de-empleo',
    fragment: 'revisa',
  },
  {
    type: 'Primera conversación',
    title: 'Una revisión de 30 minutos',
    summary: 'Nos cuentas tu caso por videollamada y te decimos por dónde empezar.',
    image: `${IMG}/conversacion.svg`,
    path: '/contacto',
    query: { motivo: 'diagnostico' },
  },
];
