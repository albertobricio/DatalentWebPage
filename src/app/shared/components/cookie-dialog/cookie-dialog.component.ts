import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { COOKIE_CATEGORIES, CookiePreferencesService } from '../../cookie-preferences.service';

/** En estas páginas no se abre sola: hay que poder leerlas antes de elegir. */
const READABLE = ['/cookies', '/politica-de-privacidad', '/aviso-legal', '/accesibilidad'];

/**
 * Ventana de cookies (encargo de Gema, 22 dic. 2026). La web no usa cookies y
 * el texto lo dice así. <dialog> nativo: queda por encima de todo, también de
 * Aura, y retiene el foco. prerender.mjs guarda antes una respuesta para que
 * la ventana no quede dentro del HTML publicado.
 */
@Component({
  selector: 'app-cookie-dialog',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cookie-dialog.component.html',
  styleUrl: './cookie-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookieDialogComponent {
  private readonly preferences = inject(CookiePreferencesService);
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly categories = COOKIE_CATEGORIES;
  protected readonly view = signal<'aviso' | 'centro'>('aviso');
  protected readonly chosen = signal<readonly string[]>([]);

  constructor() {
    afterNextRender(() => {
      this.openIfNeeded();
      this.router.events
        .pipe(filter((event) => event instanceof NavigationEnd))
        .subscribe(() => this.openIfNeeded());
    });
    effect(() => {
      if (this.preferences.openRequests() > 0) this.show('centro');
    });
  }

  protected acceptAll(): void {
    this.finish(COOKIE_CATEGORIES.map((c) => c.id));
  }

  protected rejectAll(): void {
    this.finish([]);
  }

  protected saveChoice(): void {
    this.finish(this.chosen());
  }

  protected toggle(id: string): void {
    this.chosen.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  protected showCentre(): void {
    this.show('centro');
  }

  /** La X no decide nada: vuelve al aviso si aún no se ha elegido. */
  protected closeCentre(): void {
    if (this.preferences.decided()) this.dialog().nativeElement.close();
    else this.show('aviso');
  }

  /** Escape en el aviso no lo cierra: antes hay que elegir. */
  protected onCancel(event: Event): void {
    event.preventDefault();
    if (this.view() === 'centro') this.closeCentre();
  }

  protected readPolicy(): void {
    this.dialog().nativeElement.close();
  }

  private openIfNeeded(): void {
    // La dirección del navegador y no router.url, que en la primera carga aún
    // vale «/». GitHub Pages añade la barra final.
    const path = location.pathname.replace(/\/$/, '');
    if (!this.preferences.decided() && !READABLE.includes(path)) this.show('aviso');
  }

  private show(view: 'aviso' | 'centro'): void {
    this.view.set(view);
    if (view === 'centro') this.chosen.set(this.preferences.allowed());
    const element = this.dialog().nativeElement;
    if (!element.open) element.showModal();
    setTimeout(() => element.querySelector<HTMLElement>('h2')?.focus());
  }

  private finish(ids: readonly string[]): void {
    this.preferences.save(ids);
    this.dialog().nativeElement.close();
  }
}
