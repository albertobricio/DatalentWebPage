import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { CtaComponent } from '../../../shared/components/cta/cta.component';
import { CardComponent } from '../../../shared/components/card/card.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { ServiceSymbolComponent } from '../../../shared/components/service-symbol/service-symbol.component';
import { TimelineComponent, TimelineStep } from '../../../shared/components/timeline/timeline.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { CONTACT_CLOSING } from '../../../shared/content/approach';
import { AUDIENCES, SERVICES, SERVICES_TOGETHER, servicePath } from '../../../shared/content/services';
import { SeoService, pageUrl } from '../../../shared/seo.service';

/**
 * Resumen de Nexum, Praxis y Norma, con un enlace a la página de cada uno
 * (/servicios/<id>, ServiceDetailComponent) y el ejemplo de cómo se
 * complementan.
 *
 * Hasta dic. 2026 aquí estaban las fichas completas, cada una con su ancla
 * (/servicios#nexum). Esos enlaces siguen circulando: quien llega con el
 * ancla de un servicio pasa a su página. Cada tarjeta conserva además el id,
 * por si el navegador no ejecuta JavaScript.
 */
@Component({
  selector: 'app-services-hub',
  standalone: true,
  imports: [RouterLink, HeroComponent, CtaComponent, SectionComponent, CardComponent, ServiceSymbolComponent, TimelineComponent],
  templateUrl: './services-hub.component.html',
  styleUrl: './services-hub.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesHubComponent {
  protected readonly services = SERVICES;
  protected readonly audiences = AUDIENCES;
  protected readonly together = SERVICES_TOGETHER;
  protected readonly closing = CONTACT_CLOSING;
  protected readonly steps: TimelineStep[] = SERVICES_TOGETHER.steps.map((step) => ({ ...step }));
  protected readonly servicePath = servicePath;

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Servicios' },
  ];

  constructor() {
    const route = inject(ActivatedRoute);
    const router = inject(Router);
    afterNextRender(() => {
      const service = SERVICES.find((candidate) => candidate.id === route.snapshot.fragment);
      if (service) {
        void router.navigate([servicePath(service.id)], { replaceUrl: true });
      }
    });

    inject(SeoService).set({
      title: 'Servicios para pymes: Nexum, Praxis y Norma | Datalent',
      description:
        'Tres servicios para pymes que contratas por separado: Nexum para seleccionar, Praxis para formar y Norma para ordenar datos y cumplimiento. Cuéntanos tu caso.',
      keywords:
        'selección de personal para pymes, formación en IA para RRHH, registro retributivo pymes, cumplimiento RRHH pymes',
      path: '/servicios',
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Servicios | Datalent Solutions',
        about: { '@id': 'https://datalentsolutions.com/#organization' },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: `${service.name}: ${service.subtitle}`,
              description: service.summary,
              url: pageUrl(servicePath(service.id)),
              provider: { '@id': 'https://datalentsolutions.com/#organization' },
              areaServed: { '@type': 'Country', name: 'España' },
            },
          })),
        },
      },
    });
  }
}
