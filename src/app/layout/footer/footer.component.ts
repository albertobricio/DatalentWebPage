import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SERVICES, servicePath } from '../../shared/content/services';
import { CookieConsentService } from '../../shared/cookie-consent.service';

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

const LEGAL_LINKS: readonly FooterLink[] = [
  { label: 'Política de privacidad', href: 'assets/data-privacy.pdf' },
  { label: 'Política de cookies', href: 'assets/cookie-policy.pdf' },
];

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
  /** Desde dic. 2026 el pie dice 2027. A partir de 2028 sigue el año en curso. */
  protected readonly currentYear = Math.max(2027, new Date().getFullYear());

  private readonly consent = inject(CookieConsentService);

  /** Reabre el aviso de cookies para cambiar la decisión (RGPD, art. 7.3). */
  protected openCookieSettings(): void {
    this.consent.reopen();
  }
}
