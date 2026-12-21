import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { DOWNLOADABLE_GUIDES, GUIDES_AUTHOR, GUIDES_PAGE } from '../../../shared/content/guides';
import { SeoService } from '../../../shared/seo.service';

const ORIGIN = 'https://datalentsolutions.com';

/**
 * Guías descargables (/guias): resumen de buenas prácticas de cada guía y
 * descarga de las dos listas en PDF. El texto está en shared/content/guides.ts.
 */
@Component({
  selector: 'app-guides-index',
  standalone: true,
  imports: [RouterLink, HeroComponent, ButtonComponent, SectionComponent],
  templateUrl: './guides-index.component.html',
  styleUrl: './guides-index.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuidesIndexComponent {
  protected readonly page = GUIDES_PAGE;
  protected readonly guides = DOWNLOADABLE_GUIDES;
  protected readonly author = GUIDES_AUTHOR;

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: GUIDES_PAGE.eyebrow },
  ];

  constructor() {
    inject(SeoService).set({
      title: GUIDES_PAGE.seo.title,
      description: GUIDES_PAGE.seo.description,
      keywords: GUIDES_PAGE.seo.keywords,
      path: GUIDES_PAGE.path,
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: GUIDES_PAGE.eyebrow,
        description: GUIDES_PAGE.seo.description,
        inLanguage: 'es-ES',
        publisher: { '@id': `${ORIGIN}/#organization` },
        hasPart: DOWNLOADABLE_GUIDES.flatMap((guide) => [
          { '@type': 'Article', name: guide.title, url: `${ORIGIN}${guide.path}/`, author: GUIDES_AUTHOR.jsonLd },
          {
            '@type': 'MediaObject',
            name: `${guide.pdfName} (PDF, una página)`,
            contentUrl: `${ORIGIN}${guide.pdf}`,
            encodingFormat: 'application/pdf',
            inLanguage: 'es-ES',
          },
        ]),
      },
    });
  }
}
