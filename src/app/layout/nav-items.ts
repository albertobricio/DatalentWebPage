/**
 * El menú de la web, en un único sitio: lo usan la cabecera y el menú móvil.
 *
 * 21 dic. 2026: los tres servicios van sueltos, sin desplegable. Servicios,
 * Preguntas frecuentes y Ofertas quedan en el pie.
 */
import { SERVICES, servicePath } from '../shared/content/services';

export interface NavItem {
  readonly label: string;
  readonly path: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Inicio', path: '/' },
  ...SERVICES.map((service) => ({ label: service.name, path: servicePath(service.id) })),
  { label: 'Guías', path: '/guias' },
  { label: 'Confianza', path: '/confianza' },
  { label: 'Sobre Gema', path: '/sobre-gema' },
  { label: 'Contacto', path: '/contacto' },
];
