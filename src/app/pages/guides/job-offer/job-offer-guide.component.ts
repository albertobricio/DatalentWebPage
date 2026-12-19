import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../../shared/components/hero/hero.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import {
  OFFER_AI,
  OFFER_CONSEQUENCES,
  OFFER_GUIDE,
  OFFER_MUST_AVOID,
  OFFER_MUST_INCLUDE,
  OFFER_SOURCES,
  OFFER_TEMPLATE,
  OfferPoint,
} from '../../../shared/content/job-offer-guide';
import { PAY_GUIDE } from '../../../shared/content/pay-transparency-guide';
import { servicePath } from '../../../shared/content/services';
import { GUIDES_CRUMB } from '../../../shared/content/guides';
import { SAVED_OFFER_CHECK, readSaved, writeSaved } from '../../../shared/saved-state';
import { SeoService } from '../../../shared/seo.service';

const ORIGIN = 'https://datalentsolutions.com';

/**
 * Guía práctica: qué debe llevar una oferta de empleo (dic. 2026). Todo el
 * texto, con sus artículos y la fecha de lectura en el BOE, está en
 * shared/content/job-offer-guide.ts.
 *
 * El comprobador solo marca lo que la guía ya explica más abajo, así que el
 * HTML prerenderizado tiene la guía completa para quien no use JavaScript y
 * para los buscadores.
 */
@Component({
  selector: 'app-job-offer-guide',
  standalone: true,
  imports: [RouterLink, HeroComponent, ButtonComponent, SectionComponent],
  templateUrl: './job-offer-guide.component.html',
  // Mismos estilos que la otra guía, más los propios de esta.
  styleUrls: [
    '../pay-transparency/pay-transparency-guide.component.scss',
    './job-offer-guide.component.scss',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JobOfferGuideComponent {
  protected readonly guidePath = OFFER_GUIDE.path;
  protected readonly toc = [
    { id: 'revisa', label: 'Revisa tu oferta' },
    { id: 'debe-llevar', label: 'Lo que tiene que llevar' },
    { id: 'no-puede', label: 'Lo que no se puede pedir' },
    { id: 'ia', label: 'Si usas IA o filtros automáticos' },
    { id: 'modelo', label: 'Un modelo para empezar' },
    { id: 'sanciones', label: 'Qué pasa si no se cumple' },
    { id: 'contigo', label: 'Si quieres que lo hagamos contigo' },
    { id: 'fuentes', label: 'Fuentes' },
  ] as const;

  protected readonly guide = OFFER_GUIDE;
  /** Lista de una página para imprimir (npm run lista). */
  protected readonly checklistPdf = '/assets/guias/lista-oferta-de-empleo.pdf';
  protected readonly mustInclude = OFFER_MUST_INCLUDE;
  protected readonly mustAvoid = OFFER_MUST_AVOID;
  protected readonly ai = OFFER_AI;
  protected readonly consequences = OFFER_CONSEQUENCES;
  protected readonly template = OFFER_TEMPLATE;
  protected readonly sources = OFFER_SOURCES;
  protected readonly payGuidePath = PAY_GUIDE.path;
  protected readonly nexumPath = servicePath('nexum');

  private readonly allPoints: readonly OfferPoint[] = [...OFFER_MUST_INCLUDE, ...OFFER_MUST_AVOID];
  /** Puntos que la persona ha marcado como cumplidos en su oferta. */
  protected readonly checked = signal<ReadonlySet<string>>(
    new Set(
      readSaved(
        SAVED_OFFER_CHECK,
        this.allPoints.map((point) => point.id),
      ),
    ),
  );
  protected readonly touched = signal(this.checked().size > 0);
  protected readonly missing = computed(() =>
    this.allPoints.filter((point) => !this.checked().has(point.id)),
  );
  protected readonly total = this.allPoints.length;

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    GUIDES_CRUMB,
    { label: 'Guía para ofertas de empleo' },
  ];

  constructor() {
    inject(SeoService).set({
      title: OFFER_GUIDE.seo.title,
      description: OFFER_GUIDE.seo.description,
      keywords: OFFER_GUIDE.seo.keywords,
      path: OFFER_GUIDE.path,
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: OFFER_GUIDE.title,
        description: OFFER_GUIDE.seo.description,
        image: `${ORIGIN}/assets/og-image.png`,
        datePublished: OFFER_GUIDE.published,
        dateModified: OFFER_GUIDE.reviewed,
        inLanguage: 'es-ES',
        author: { '@id': `${ORIGIN}/#organization` },
        publisher: { '@id': `${ORIGIN}/#organization` },
        about: {
          '@type': 'Legislation',
          name: 'Ley 3/2023, de 28 de febrero, de Empleo (art. 5.g)',
          legislationIdentifier: 'BOE-A-2023-5365',
          url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365',
        },
        // La lista de una página, para que buscadores e IA la encuentren.
        associatedMedia: {
          '@type': 'MediaObject',
          name: 'Oferta de empleo: lista para tu pyme (PDF, una página)',
          contentUrl: `${ORIGIN}${this.checklistPdf}`,
          encodingFormat: 'application/pdf',
          inLanguage: 'es-ES',
        },
      },
    });
  }

  protected toggle(id: string, on: boolean): void {
    const next = new Set(this.checked());
    if (on) next.add(id);
    else next.delete(id);
    this.checked.set(next);
    writeSaved(SAVED_OFFER_CHECK, [...next]);
    this.touched.set(true);
  }
}
