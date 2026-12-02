/**
 * Single source of truth for the site navigation tree, shared by
 * HeaderComponent (desktop dropdown + CTA bar) and MobileMenuComponent (the
 * expanded panel) so the two never drift into two different nav structures.
 *
 * See projects/datalent-v2/site-map.md's "Navigation Structure". An item
 * with no `path` is a documented Wave 1/Wave 2 page that isn't built yet —
 * shown so the information architecture doesn't need re-work later, but
 * never rendered as a clickable link, per site-map.md's explicit rule
 * against dead/unfinished-looking nav links (docs/website-audit.md's
 * "chatbot button that does nothing" finding).
 */
import { SERVICES } from '../shared/content/services';

export interface NavChild {
  readonly label: string;
  readonly path?: string;
  /** Ancla dentro de `path`, p. ej. la tarjeta de un servicio en /servicios. */
  readonly fragment?: string;
}

export interface NavItem {
  readonly label: string;
  readonly path?: string;
  readonly children?: readonly NavChild[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', path: '/' },
  {
    // Deliberately no `path` on the parent: HeaderComponent checks
    // `item.children` before `item.path`, so a parent carrying both would
    // render as a dropdown trigger and silently swallow the link, leaving
    // the hub unreachable from the header. Exposing it as the first child
    // is the conventional fix and needs no change to the dropdown's
    // keyboard/aria behaviour.
    label: 'Servicios',
    children: [
      { label: 'Ver los tres servicios', path: '/servicios' },
      ...SERVICES.map((service) => ({
        label: `${service.name}: ${service.subtitle}`,
        path: '/servicios',
        fragment: service.id,
      })),
    ],
  },
  { label: 'Ofertas', path: '/ofertas' },
  { label: 'Nuestro enfoque', path: '/por-que-datalent' },
  { label: 'Preguntas frecuentes', path: '/faq' },
  { label: 'Contacto', path: '/contacto' },
];
