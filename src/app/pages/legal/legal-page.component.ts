import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { FOOTER_LEGAL_LINKS, LegalPage, PENDING } from '../../shared/content/legal';
import { SeoService } from '../../shared/seo.service';

/**
 * Aviso legal, privacidad y cookies. Los tres textos viven en
 * shared/content/legal.ts; la ruta pasa cuál toca en `data.page`.
 */
@Component({
  selector: 'app-legal-page',
  standalone: true,
  imports: [RouterLink, HeroComponent, SectionComponent],
  templateUrl: './legal-page.component.html',
  styleUrl: './legal-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPageComponent {
  protected readonly page: LegalPage = inject(ActivatedRoute).snapshot.data['page'];
  protected readonly legalLinks = FOOTER_LEGAL_LINKS;
  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: this.page.title },
  ];

  constructor() {
    inject(SeoService).set({
      title: this.page.seoTitle,
      description: this.page.seoDescription,
      path: this.page.path,
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: this.page.seoTitle,
        description: this.page.seoDescription,
        about: { '@id': 'https://datalentsolutions.com/#organization' },
      },
    });
  }

  /** Resalta lo que falta para que se vea en la vista previa. */
  protected isPending(text: string): boolean {
    return text.includes(PENDING);
  }
}
