/**
 * El menú de la web, en un único sitio: lo usan la cabecera, el panel lateral
 * y el pie.
 *
 * 22 dic. 2026 (encargo de Gema): Servicios, Guías y Nosotros se despliegan;
 * Contacto es un enlace.
 */
import { DOWNLOADABLE_GUIDES, GUIDES_PAGE } from '../shared/content/guides';
import { SERVICES, servicePath } from '../shared/content/services';

export interface NavLink {
  readonly label: string;
  readonly path: string;
}

export interface NavGroup {
  readonly id: string;
  readonly label: string;
  readonly items: readonly NavLink[];
}

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: 'servicios',
    label: 'Servicios',
    items: [
      ...SERVICES.map((service) => ({ label: service.name, path: servicePath(service.id) })),
      { label: 'Los tres servicios', path: '/servicios' },
    ],
  },
  {
    id: 'guias',
    label: 'Guías',
    items: [
      { label: GUIDES_PAGE.eyebrow, path: GUIDES_PAGE.path },
      ...DOWNLOADABLE_GUIDES.map((guide) => ({ label: `Guía de ${guide.title.toLowerCase()}`, path: guide.path })),
    ],
  },
  {
    id: 'nosotros',
    label: 'Nosotros',
    items: [
      { label: 'La fundadora', path: '/sobre-gema' },
      { label: 'Confianza', path: '/confianza' },
      { label: 'Preguntas frecuentes', path: '/faq' },
      { label: 'Ofertas de empleo', path: '/ofertas' },
    ],
  },
];

export const CONTACT_LINK: NavLink = { label: 'Contacto', path: '/contacto' };

/** La acción de la cabecera. Sin «gratuita»: decisión de Gema, 21 dic. 2026. */
export const REVIEW_LABEL = 'Pedir la revisión';
