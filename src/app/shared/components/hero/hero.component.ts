import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent, BreadcrumbItem } from '../breadcrumb/breadcrumb.component';
import { CtaComponent, CTA_LABELS, CtaVariant } from '../cta/cta.component';
import { ButtonComponent } from '../button/button.component';
import { TeamIllustrationComponent } from '../team-illustration/team-illustration.component';
import { HeroCompassComponent } from '../hero-compass/hero-compass.component';

/**
 * PageHeroComponent — see component-library.md. Content is constrained to a
 * readable max-width and left-aligned, never centered, at every breakpoint:
 * centered hero text at long headline lengths reads as "landing page
 * template," not "consulting firm" (a deliberate, stated choice carried
 * over from home-wireframe.md / page-wireframes.md).
 *
 * `secondaryCtaVariant` exists for pages whose wireframe calls for a
 * dual-CTA hero (primary + ghost).
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    RouterLink,
    BreadcrumbComponent,
    CtaComponent,
    ButtonComponent,
    TeamIllustrationComponent,
    HeroCompassComponent,
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly ctaVariant = input<CtaVariant>('diagnostico');
  /** Texto y motivo propios del botón, en las páginas de servicio. */
  readonly ctaText = input<string | undefined>(undefined);
  readonly ctaMotivo = input<string | undefined>(undefined);
  /**
   * El botón principal se dirige a empresas. En /ofertas quien lee busca
   * empleo, y ese botón lo mandaría a un formulario que no es para él.
   */
  readonly withCta = input(true);
  readonly secondaryCtaVariant = input<CtaVariant | undefined>(undefined);
  readonly breadcrumbItems = input<BreadcrumbItem[] | undefined>(undefined);
  /** Dibujo a la derecha: 'compass' en Inicio. */
  readonly visual = input<'team' | 'compass' | undefined>(undefined);

  /** Texto pequeño bajo el botón: qué cuesta y a qué compromete pulsarlo. */
  readonly note = input<string | undefined>(undefined);
  /** Enlace de menor peso junto al botón principal. */
  readonly secondaryLink = input<{ label: string; path: string } | undefined>(undefined);

  protected readonly secondaryCtaLabel = computed(() => {
    const variant = this.secondaryCtaVariant();
    return variant ? CTA_LABELS[variant] : '';
  });
  protected readonly secondaryCtaQueryParams = computed<Record<string, string> | undefined>(() => {
    const variant = this.secondaryCtaVariant();
    return variant ? { motivo: variant } : undefined;
  });
}
