/**
 * Modo mantenimiento (3 dic. 2026, a petición de Gema).
 *
 * Con `active: true`, todas las direcciones de la web muestran solo este
 * aviso: sin menú, sin Aura y sin formulario. Para volver a abrir la web,
 * cambia `active` a `false` y publica.
 *
 * Mientras dure, no pidas a Google que indexe páginas: indexaría el aviso.
 * Conviene que dure pocos días. GitHub Pages no deja responder con el código
 * 503 («vuelvo enseguida»), así que el buscador ve una página normal.
 */
export interface MaintenanceContent {
  readonly active: boolean;
  readonly heading: string;
  readonly text: string;
  readonly linksIntro: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
}

export const MAINTENANCE: MaintenanceContent = {
  active: true,
  heading: 'Web en mantenimiento',
  text: 'Estamos revisando la web de Datalent Solutions y volverá a estar disponible pronto.',
  linksIntro: 'Mientras tanto, puedes encontrarnos en LinkedIn y ver nuestras ofertas en InfoJobs.',
  seoTitle: 'Web en mantenimiento | Datalent Solutions',
  seoDescription:
    'Estamos revisando la web de Datalent Solutions. Mientras tanto, puedes encontrarnos en LinkedIn y ver nuestras ofertas en InfoJobs.',
};
