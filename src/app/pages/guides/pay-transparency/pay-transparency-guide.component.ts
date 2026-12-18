import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import {
  GUIDE_ALL_COMPANIES,
  GUIDE_BY_SIZE,
  GUIDE_CONSEQUENCES,
  GUIDE_FIRST_STEPS,
  GUIDE_SIZE_BANDS,
  GUIDE_SOURCES,
  GUIDE_UNDER_50,
  PAY_GUIDE,
  SizeBand,
  obligationsFor,
  sizeLabel,
} from '../../../shared/content/pay-transparency-guide';
import { servicePath } from '../../../shared/content/services';
import { GUIDES_CRUMB } from '../../../shared/content/guides';
import { SeoService } from '../../../shared/seo.service';

const ORIGIN = 'https://datalentsolutions.com';

/**
 * Guía práctica de transparencia retributiva para pymes (dic. 2026). Todo el
 * texto, con sus artículos y la fecha de lectura en el BOE, está en
 * shared/content/pay-transparency-guide.ts.
 *
 * El comprobador de tamaño solo filtra lo que la guía ya dice más abajo: no
 * hay nada que se vea únicamente al elegir un tramo, así que el HTML
 * prerenderizado tiene la guía completa para quien no use JavaScript y para
 * los buscadores.
 */
@Component({
  selector: 'app-pay-transparency-guide',
  standalone: true,
  imports: [RouterLink, HeroComponent, ButtonComponent, SectionComponent],
  templateUrl: './pay-transparency-guide.component.html',
  styleUrl: './pay-transparency-guide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayTransparencyGuideComponent {
  /** Índice de la guía: cada entrada baja a su título (anchorScrolling). */
  protected readonly guidePath = '/guias/transparencia-retributiva';
  protected readonly toc = [
    { id: 'tamano', label: 'Qué te toca según tu tamaño' },
    { id: 'obligaciones', label: 'Lo que te toca seas del tamaño que seas' },
    { id: 'segun-plantilla', label: 'Lo que depende del número de personas' },
    { id: 'sanciones', label: 'Qué pasa si no se cumple' },
    { id: 'por-donde-empezar', label: 'Por dónde empezar' },
    { id: 'contigo', label: 'Si quieres que lo hagamos contigo' },
    { id: 'fuentes', label: 'Fuentes' },
  ] as const;

  protected readonly guide = PAY_GUIDE;
  /** Lista de una página para imprimir (npm run lista). */
  protected readonly checklistPdf = '/assets/guias/lista-transparencia-retributiva.pdf';
  protected readonly allCompanies = GUIDE_ALL_COMPANIES;
  protected readonly bySize = GUIDE_BY_SIZE;
  protected readonly consequences = GUIDE_CONSEQUENCES;
  protected readonly firstSteps = GUIDE_FIRST_STEPS;
  protected readonly bands = GUIDE_SIZE_BANDS;
  protected readonly sources = GUIDE_SOURCES;
  protected readonly under50 = GUIDE_UNDER_50;
  protected readonly sizeLabel = sizeLabel;
  protected readonly normaPath = servicePath('norma');
  protected readonly nexumPath = servicePath('nexum');

  protected readonly band = signal<SizeBand | undefined>(undefined);
  protected readonly sized = computed(() => {
    const band = this.band();
    return band ? obligationsFor(band.sample) : [];
  });

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    GUIDES_CRUMB,
    { label: 'Guía de transparencia retributiva' },
  ];

  constructor() {
    inject(SeoService).set({
      title: PAY_GUIDE.seo.title,
      description: PAY_GUIDE.seo.description,
      keywords: PAY_GUIDE.seo.keywords,
      path: PAY_GUIDE.path,
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: PAY_GUIDE.title,
        description: PAY_GUIDE.seo.description,
        image: `${ORIGIN}/assets/og-image.png`,
        datePublished: PAY_GUIDE.published,
        dateModified: PAY_GUIDE.reviewed,
        inLanguage: 'es-ES',
        author: { '@id': `${ORIGIN}/#organization` },
        publisher: { '@id': `${ORIGIN}/#organization` },
        about: {
          '@type': 'Legislation',
          name: 'Real Decreto-ley 39/2026, de 17 de noviembre',
          legislationIdentifier: 'BOE-A-2026-24121',
          url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24121',
        },
        // La lista de una página, para que buscadores e IA la encuentren.
        associatedMedia: {
          '@type': 'MediaObject',
          name: 'Transparencia retributiva: lista para tu pyme (PDF, una página)',
          contentUrl: `${ORIGIN}${this.checklistPdf}`,
          encodingFormat: 'application/pdf',
          inLanguage: 'es-ES',
        },
      },
    });
  }
}
