import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { MAINTENANCE } from '../../shared/content/maintenance';
import { CookieConsentService } from '../../shared/cookie-consent.service';
import { SeoService } from '../../shared/seo.service';

/**
 * Lo único que se ve mientras MAINTENANCE.active es true (content/maintenance.ts).
 *
 * Las páginas no se crean, así que nadie más fija las etiquetas SEO: lo hace
 * este componente en cada navegación. Cada dirección conserva su canónico
 * (las retiradas, el de la página a la que redirigen) y la de error sigue con
 * noindex, como piden las comprobaciones de prerender.mjs.
 */
@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [LogoComponent, ButtonComponent],
  templateUrl: './maintenance.component.html',
  styleUrl: './maintenance.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaintenanceComponent {
  protected readonly content = MAINTENANCE;
  protected readonly linkedin = 'https://linkedin.com/company/datalent-solutions';
  protected readonly infojobs =
    'https://www.infojobs.net/datalent-solutions/em-i48525450525097711011099025226467807809';
  /** Igual que el pie: 2027 desde dic. 2026 y, a partir de 2028, el año en curso. */
  protected readonly currentYear = Math.max(2027, new Date().getFullYear());

  private readonly consent = inject(CookieConsentService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.setSeo(event.urlAfterRedirects));
    if (this.router.navigated) {
      this.setSeo(this.router.url);
    }
  }

  /** Reabre el aviso de cookies para cambiar la decisión (RGPD, art. 7.3). */
  protected openCookieSettings(): void {
    this.consent.reopen();
  }

  private setSeo(url: string): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const notFound = route.routeConfig?.path === '**';
    this.seo.set({
      title: this.content.seoTitle,
      description: this.content.seoDescription,
      path: notFound ? '/404' : url.split(/[?#]/)[0] || '/',
      noindex: notFound,
    });
  }
}
