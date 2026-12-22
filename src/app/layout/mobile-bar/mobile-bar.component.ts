import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuraStateService } from '../../shared/aura/aura-state.service';
import { REVIEW_LABEL } from '../nav-items';

/**
 * Barra inferior del móvil (22 dic. 2026): pedir la revisión y Aura, al
 * alcance del pulgar. Solo por debajo de 600 px; desde ahí las dos cosas están
 * en la cabecera. El pie reserva su alto, así que nunca tapa el final de la
 * página, y se quita mientras se escribe para dejar sitio al teclado.
 *
 * En Contacto no lleva el botón de la revisión: el formulario ya está ahí.
 */
@Component({
  selector: 'app-mobile-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './mobile-bar.component.html',
  styleUrl: './mobile-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileBarComponent {
  protected readonly reviewLabel = REVIEW_LABEL;
  protected readonly auraOpen = inject(AuraStateService).open;

  private readonly url = toSignal(
    inject(Router).events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: '' },
  );
  protected readonly showReview = computed(() => !this.url().startsWith('/contacto'));
}
