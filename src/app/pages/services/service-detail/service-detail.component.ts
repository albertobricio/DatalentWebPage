import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { CtaComponent } from '../../../shared/components/cta/cta.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { ServiceSymbolComponent } from '../../../shared/components/service-symbol/service-symbol.component';
import { FaqAccordionComponent, FaqItem } from '../../../shared/components/faq-accordion/faq-accordion.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { CONTACT_CLOSING } from '../../../shared/content/approach';
import { SITE_FAQ_ITEMS } from '../../../shared/content/faq-items';
import { SERVICES, SERVICES_TOGETHER, Service, ServiceId, servicePath } from '../../../shared/content/services';
import { SeoService } from '../../../shared/seo.service';
import { PendingCase, PendingPrice, SERVICE_CASES, SERVICE_PRICES } from '../../../shared/content/pending';
import { environment } from '../../../../environments/environment';

const ORIGIN = 'https://datalentsolutions.com';

/**
 * Página de un servicio: /servicios/nexum, /servicios/praxis y
 * /servicios/norma (dic. 2026). Antes cada servicio era una ficha con ancla
 * dentro de /servicios; con una página propia tiene su título, su
 * descripción y sus preguntas frecuentes, y el buscador puede mostrar cada
 * uno por separado.
 *
 * La ruta indica el servicio en `data.service` (app-routing.module.ts). Todo
 * el texto sale de shared/content/services.ts y de faq-items.ts: esta página
 * no dice nada que no diga ya el resto de la web.
 *
 * Las preguntas se muestran, pero sin datos estructurados FAQPage: ya los
 * lleva /faq, y Google pide marcar cada pregunta en una sola página del
 * sitio.
 */
@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, HeroComponent, CtaComponent, SectionComponent, ServiceSymbolComponent, FaqAccordionComponent],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetailComponent {
  protected readonly service: Service;
  protected readonly faq: readonly FaqItem[];
  protected readonly others: readonly Service[];
  protected readonly breadcrumbItems: BreadcrumbItem[];
  protected readonly together = SERVICES_TOGETHER;
  protected readonly closing = CONTACT_CLOSING;
  protected readonly servicePath = servicePath;
  protected readonly showPending = environment.showPending;
  protected readonly serviceCase: PendingCase;
  protected readonly servicePrice: PendingPrice;

  constructor() {
    const id = inject(ActivatedRoute).snapshot.data['service'] as ServiceId;
    const service = SERVICES.find((candidate) => candidate.id === id);
    if (!service) {
      throw new Error(`No hay ningún servicio con el id «${id}»`);
    }
    this.service = service;
    this.serviceCase = SERVICE_CASES[service.id];
    this.servicePrice = SERVICE_PRICES[service.id];
    this.faq = service.faq.map((index) => SITE_FAQ_ITEMS[index]).filter((item): item is FaqItem => !!item);
    this.others = SERVICES.filter((other) => other.id !== service.id);
    this.breadcrumbItems = [
      { label: 'Inicio', url: '/' },
      { label: 'Servicios', url: '/servicios' },
      { label: service.name },
    ];

    inject(SeoService).set({
      title: service.seo.title,
      description: service.seo.description,
      keywords: service.seo.keywords,
      path: servicePath(service.id),
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `${service.name}: ${service.subtitle}`,
        serviceType: service.subtitle,
        description: service.summary,
        provider: { '@id': `${ORIGIN}/#organization` },
        areaServed: { '@type': 'Country', name: 'España' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Pymes' },
      },
    });
  }
}
