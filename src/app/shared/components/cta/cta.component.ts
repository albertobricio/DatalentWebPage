import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

// Una sola acción principal en todo el sitio (ronda pymes, nov. 2026). El
// briefing ejecutivo se retiró: duraba lo mismo que el diagnóstico, llevaba al
// mismo formulario y "Reservar" prometía una cita de calendario que no existe.
// /contacto sigue aceptando ?motivo=briefing para no romper enlaces antiguos.
export type CtaVariant = 'diagnostico';

/** Botón de las páginas de servicio (Gema, 21 dic. 2026). */
export const CTA_CONVERSATION = 'Reserva tu primera conversación (30 minutos)';

export const CTA_LABELS: Record<CtaVariant, string> = {
  diagnostico: 'Cuéntanos tu caso',
};

/**
 * The site's only two call-to-action buttons. No third variant exists — a
 * page needing a different action uses the ghost Button variant instead,
 * per component-library.md's CtaButtonComponent spec and page-specs.md's
 * Cross-Page Consistency Note.
 */
@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <app-button [variant]="emphasis()" routerLink="/contacto" [queryParams]="queryParams()">
      {{ label() }}
    </app-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaComponent {
  readonly variant = input.required<CtaVariant>();

  /**
   * Peso visual del botón. Todos los banners de cierre del sitio ponían dos
   * CTA seguidos y ambos salían en primario, con el mismo relleno y el mismo
   * color: dos botones de peso idéntico que obligan a elegir sin orientar.
   * La acción recomendada de cada página se queda en 'primary' y la
   * alternativa pasa a 'secondary'.
   */
  readonly emphasis = input<'primary' | 'secondary'>('primary');

  /** Texto y motivo propios, para el botón de cada servicio. */
  readonly text = input<string | undefined>(undefined);
  readonly motivo = input<string | undefined>(undefined);

  protected readonly label = computed(() => this.text() ?? CTA_LABELS[this.variant()]);
  protected readonly queryParams = computed(() => ({ motivo: this.motivo() ?? this.variant() }));
}
