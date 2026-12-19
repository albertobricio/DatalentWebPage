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
import { SERVICES, ServiceId, servicePath } from '../shared/content/services';

export interface NavChild {
  readonly label: string;
  readonly path?: string;
  /** Solo en los servicios: el desplegable muestra símbolo, nombre y frase. */
  readonly service?: ServiceId;
  readonly name?: string;
  readonly description?: string;
}

export interface NavItem {
  readonly label: string;
  readonly path?: string;
  readonly children?: readonly NavChild[];
}

// Rediseño del 18 dic. 2026: barra limpia con Servicios, Nuestro enfoque y
// Preguntas frecuentes, más el botón «Cuéntanos tu caso». Inicio va en el
// logo. Guías y Contacto entran en el menú el 19 dic. 2026; Ofertas sigue en
// el pie.
export const NAV_ITEMS: readonly NavItem[] = [
  {
    // Sin `path` en el padre: la cabecera mira `children` antes que `path` y
    // un padre con los dos se tragaría el enlace. La página de servicios va
    // como último hijo del desplegable.
    label: 'Servicios',
    children: [
      ...SERVICES.map((service) => ({
        label: `${service.name}: ${service.subtitle}`,
        path: servicePath(service.id),
        service: service.id,
        name: service.name,
        description: service.subtitle,
      })),
      { label: 'Ver los tres servicios', path: '/servicios' },
    ],
  },
  { label: 'Nuestro enfoque', path: '/por-que-datalent' },
  { label: 'Guías', path: '/guias' },
  { label: 'Preguntas frecuentes', path: '/faq' },
  { label: 'Contacto', path: '/contacto' },
];
