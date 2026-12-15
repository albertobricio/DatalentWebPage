import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ServiceSymbolComponent } from '../../../shared/components/service-symbol/service-symbol.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { isOpen, OFFERS } from '../../../shared/content/offers';
import { SeoService } from '../../../shared/seo.service';
import {
  dateLabel,
  placeLabel,
  salaryLabel,
  scheduleLabel,
  workplaceLabel,
  contractLabel,
} from '../offers-view';

/**
 * Ofertas de empleo abiertas (dic. 2026).
 *
 * Para quién es: quien busca empleo. Por eso el hero va sin el botón de
 * empresas, y a las empresas se les habla al final, en su propio bloque.
 *
 * Sin los bloques «Cómo leemos tu candidatura» y «Tus datos»: se quitaron
 * antes de publicar (2 dic. 2026). La ficha de cada oferta tampoco los lleva.
 */
@Component({
  selector: 'app-offers-list',
  standalone: true,
  imports: [RouterLink, HeroComponent, SectionComponent, ButtonComponent, ServiceSymbolComponent],
  templateUrl: './offers-list.component.html',
  styleUrl: './offers-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OffersListComponent {
  /** Se calcula al cargar la página: una oferta cerrada desaparece de la lista aunque la web no se haya vuelto a publicar. */
  protected readonly offers = OFFERS.filter((offer) => isOpen(offer)).sort((a, b) =>
    b.published.localeCompare(a.published),
  );

  /** Pestaña de empleos de la página de empresa (la misma que enlaza el pie). Solo muestra las ofertas publicadas como empleo en LinkedIn. */
  protected readonly linkedinJobs = 'https://www.linkedin.com/company/datalent-solutions/jobs/';

  /**
   * Página de empresa en InfoJobs (la pasó Gema el 3 dic. 2026). El icono del
   * botón sale del logo que pasó ella, pasado a una sola tinta como el de
   * LinkedIn: simple-icons no tiene el de InfoJobs.
   */
  protected readonly infojobsJobs =
    'https://www.infojobs.net/datalent-solutions/em-i48525450525097711011099025226467807809';

  protected readonly place = placeLabel;
  protected readonly salary = salaryLabel;
  protected readonly date = dateLabel;
  protected readonly schedule = scheduleLabel;
  protected readonly workplace = workplaceLabel;
  protected readonly contract = contractLabel;

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Ofertas de empleo' },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Ofertas de empleo con sueldo y convenio a la vista | Datalent',
      description:
        'Procesos de selección abiertos en pymes clientes de Datalent, cada uno con su sueldo, su convenio y lo que se valora. Míralos aquí, en LinkedIn o en InfoJobs.',
      keywords: 'ofertas de empleo Cuenca, ofertas de empleo con sueldo, trabajo en pymes, selección de personal',
      path: '/ofertas',
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Ofertas de empleo | Datalent Solutions',
        about: { '@id': 'https://datalentsolutions.com/#organization' },
      },
    });
  }
}
