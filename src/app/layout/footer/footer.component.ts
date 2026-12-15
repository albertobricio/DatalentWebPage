import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SERVICES, servicePath } from '../../shared/content/services';
import { FOOTER_LEGAL_LINKS } from '../../shared/content/legal';

interface FooterLink {
  readonly label: string;
  readonly path?: string;
  readonly href?: string;
}

/**
 * Columna "Servicios": los tres, cada uno enlazado a su página
 * (mismo patrón que el menú, nav-items.ts). La forma `path?` opcional y el
 * renderizado "Próximamente" se conservan para entradas aún no construidas.
 */
const PRACTICES: readonly FooterLink[] = [
  { label: 'Los tres servicios', path: '/servicios' },
  ...SERVICES.map((service) => ({
    label: service.name,
    path: servicePath(service.id),
  })),
];

const COMPANY_LINKS: readonly FooterLink[] = [
  { label: 'Ofertas de empleo', path: '/ofertas' },
  { label: 'Nuestro enfoque', path: '/por-que-datalent' },
  { label: 'Preguntas frecuentes', path: '/faq' },
  { label: 'Guía de transparencia retributiva', path: '/guias/transparencia-retributiva' },
  { label: 'Contacto', path: '/contacto' },
];

/** Páginas legales completas y, mientras falte, el PDF de privacidad (content/legal.ts). */
const LEGAL_LINKS: readonly FooterLink[] = FOOTER_LEGAL_LINKS;

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly practices = PRACTICES;
  protected readonly companyLinks = COMPANY_LINKS;
  protected readonly legalLinks = LEGAL_LINKS;
  /** El año en curso: lo pone el navegador de quien visita la web. */
  protected readonly currentYear = new Date().getFullYear();
}
