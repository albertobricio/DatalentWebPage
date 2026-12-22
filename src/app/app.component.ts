import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  inject,
  viewChild,
} from '@angular/core';
import { ViewportScroller, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { AuraComponent } from './shared/aura/aura.component';
import { CookieDialogComponent } from './shared/components/cookie-dialog/cookie-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, AuraComponent, CookieDialogComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly main = viewChild<ElementRef<HTMLElement>>('main');
  private readonly router = inject(Router);

  /**
   * Aura sale en todas las páginas menos en Contacto, que ya es el
   * formulario, y en Inicio, que desde el rediseño del 18 dic. 2026 cierra
   * con el contacto directo con Gema.
   */
  protected readonly showAura = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => {
        const path = event.urlAfterRedirects.split(/[?#]/)[0];
        return path !== '/' && path !== '' && !path.startsWith('/contacto');
      }),
    ),
    { initialValue: true },
  );

  constructor() {
    // El scroll a anclas del router (/servicios#radar) ignora scroll-margin-top
    // y dejaba el destino debajo de la cabecera fija. 96px = cabecera + aire.
    inject(ViewportScroller).setOffset([0, 96]);

    // En una SPA, cambiar de ruta no recarga el documento: el foco se queda
    // en el enlace pulsado (a menudo ya fuera de pantalla, en el pie) y un
    // lector de pantalla no anuncia nada. Tras cada navegación el foco pasa
    // al <main>, que es donde empieza la página nueva. La primera carga se
    // salta para no robar el foco al llegar, y las navegaciones a un ancla
    // también, porque de esas se ocupa anchorScrolling.
    const router = inject(Router);
    let firstNavigation = true;
    router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (firstNavigation) {
          firstNavigation = false;
          return;
        }
        if (router.parseUrl(event.urlAfterRedirects).fragment) {
          return;
        }
        this.main()?.nativeElement.focus({ preventScroll: true });
      });

    // Hasta el 15 dic. 2026 la web guardaba la respuesta al aviso de cookies.
    // en estas claves, que ya no se usan. La ventana actual tiene la suya.
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      // Sin ningún oyente táctil, Safari en iPhone no aplica :active al tocar.
      document.addEventListener('touchstart', () => undefined, { passive: true });
      try {
        localStorage.removeItem('cookiesDatalentConsent');
        localStorage.removeItem('cookiesDatalentAccepted');
      } catch {
        // Almacenamiento bloqueado: no hay nada que borrar.
      }
    }
  }
}
