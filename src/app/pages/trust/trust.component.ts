import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { SeoService } from '../../shared/seo.service';

/**
 * Confianza y cumplimiento (nov. 2026; adaptada en dic. 2026 a Nexum, Praxis
 * y Norma).
 *
 * Para quién es: quien revisa a un proveedor antes de firmar. En una pyme
 * suele ser la asesoría o quien lleve compras, legal o informática.
 *
 * REGLA DE CONTENIDO. Esta página no afirma nada nuevo:
 *   · "En cada proyecto" y "Lo que recibes por escrito" repiten lo que ya
 *     dicen shared/content/services.ts y SITE_FAQ_ITEMS. Si cambian, esta
 *     tiene que cambiar.
 *   · "Esta web" solo recoge hechos comprobables en el código del sitio
 *     (CSP de index.html, fuentes autoalojadas, guion cerrado de Aura,
 *     EmailJS como único destino de connect-src). Ver docs/seguridad.md.
 *
 * Lo que deliberadamente NO dice: nada sobre cookies (el aviso se mantiene
 * por decisión de Gema y la política publicada está pendiente de revisión,
 * ver docs/seguridad.md), nada sobre dónde se aloja el sitio, y ninguna
 * certificación.
 */
@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [RouterLink, HeroComponent, CardComponent, CtaComponent, SectionComponent],
  templateUrl: './trust.component.html',
  styleUrl: './trust.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustComponent {
  protected readonly contactEmail = environment.contactEmail;

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Confianza y cumplimiento' },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Confianza y cumplimiento: RGPD y Reglamento de IA | Datalent',
      description:
        'Cómo tratamos los datos en cada proyecto y en esta web: solo los necesarios, revisión humana, aviso si se usa IA y ningún rastreador de terceros.',
      keywords:
        'cumplimiento RGPD recursos humanos, Reglamento Europeo de IA RRHH, protección de datos selección de personal',
      path: '/confianza',
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Confianza y cumplimiento | Datalent Solutions',
        description:
          'Reglas sobre datos, IA y revisión humana que Datalent Solutions aplica en cada proyecto y en su propia web.',
        about: { '@id': 'https://datalentsolutions.com/#organization' },
      },
    });
  }
}
