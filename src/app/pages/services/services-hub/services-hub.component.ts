import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { ServiceSheetComponent } from '../../../shared/components/service-sheet/service-sheet.component';
import { CtaComponent } from '../../../shared/components/cta/cta.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { TimelineComponent, TimelineStep } from '../../../shared/components/timeline/timeline.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { CONTACT_CLOSING } from '../../../shared/content/approach';
import { SERVICES, SERVICES_TOGETHER } from '../../../shared/content/services';
import { SeoService } from '../../../shared/seo.service';

/**
 * Las fichas de Nexum, Praxis y Norma, cada una con su ancla. Sustituye al
 * catálogo de cuatro soluciones y a las cinco páginas de práctica, cuyas
 * direcciones redirigen aquí (app-routing.module.ts).
 */
@Component({
  selector: 'app-services-hub',
  standalone: true,
  imports: [HeroComponent, ServiceSheetComponent, CtaComponent, SectionComponent, TimelineComponent],
  templateUrl: './services-hub.component.html',
  styleUrl: './services-hub.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesHubComponent {
  protected readonly services = SERVICES;
  protected readonly together = SERVICES_TOGETHER;
  protected readonly closing = CONTACT_CLOSING;
  protected readonly steps: TimelineStep[] = SERVICES_TOGETHER.steps.map((step) => ({ ...step }));

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Servicios' },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Servicios para pymes: Nexum, Praxis y Norma | Datalent',
      description:
        'Nexum, selección de personal con criterio. Praxis, formación en personas, datos e IA. Norma, orden de datos y cumplimiento en RR. HH. Para pymes.',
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
              url: `https://datalentsolutions.com/servicios#${service.id}`,
              provider: { '@id': 'https://datalentsolutions.com/#organization' },
              areaServed: { '@type': 'Country', name: 'España' },
            },
          })),
        },
      },
    });
  }
}
