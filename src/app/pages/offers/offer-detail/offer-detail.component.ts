import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { BreadcrumbComponent, BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { SectionComponent } from '../../../shared/components/section/section.component';
import { isOpen, OFFERS } from '../../../shared/content/offers';
import { SeoService } from '../../../shared/seo.service';
import {
  contractLabel,
  dateLabel,
  jobPostingJsonLd,
  placeLabel,
  salaryLabel,
  scheduleLabel,
  workplaceLabel,
} from '../offers-view';

/**
 * Ficha de una oferta: /ofertas/<id>.
 *
 * Una dirección que no corresponde a ninguna oferta enseña un aviso con
 * enlace a /ofertas y lleva noindex. GitHub Pages la sirve con estado 404,
 * porque prerender.mjs solo genera HTML para las ofertas que existen.
 *
 * Cerrada la inscripción, la ficha sigue en su dirección, sin botón, para que
 * quien llegue desde un enlace antiguo sepa qué ha pasado.
 */
@Component({
  selector: 'app-offer-detail',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent, ButtonComponent, SectionComponent],
  templateUrl: './offer-detail.component.html',
  styleUrl: './offer-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OfferDetailComponent {
  private readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('id') ?? '')), {
    initialValue: '',
  });

  protected readonly offer = computed(() => OFFERS.find((o) => o.id === this.id()));
  protected readonly open = computed(() => {
    const offer = this.offer();
    return !!offer && isOpen(offer);
  });

  protected readonly breadcrumbItems = computed<BreadcrumbItem[]>(() => [
    { label: 'Inicio', url: '/' },
    { label: 'Ofertas de empleo', url: '/ofertas' },
    { label: this.offer()?.title ?? 'Oferta no encontrada' },
  ]);

  protected readonly place = placeLabel;
  protected readonly salary = salaryLabel;
  protected readonly date = dateLabel;
  protected readonly schedule = scheduleLabel;
  protected readonly workplace = workplaceLabel;
  protected readonly contract = contractLabel;

  constructor() {
    const seo = inject(SeoService);
    // Un effect y no el constructor: al pasar de una oferta a otra, Angular
    // reutiliza el componente y solo cambia el parámetro.
    effect(() => {
      const offer = this.offer();
      const path = `/ofertas/${this.id()}`;
      if (!offer) {
        seo.set({
          title: 'Oferta no encontrada | Datalent Solutions',
          description: 'Esta oferta no existe o ya no está publicada.',
          path,
          noindex: true,
        });
        return;
      }
      seo.set({
        title: `${offer.title} en ${offer.location.city} | Ofertas de Datalent`,
        description: `${offer.summary} ${salaryLabel(offer.salary)}.`,
        path,
        breadcrumbs: this.breadcrumbItems(),
        jsonLd: jobPostingJsonLd(offer),
      });
    });
  }
}
