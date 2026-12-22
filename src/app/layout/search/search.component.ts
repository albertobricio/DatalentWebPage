import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SearchEntry, search } from './search-index';

/**
 * Buscador de la cabecera (22 dic. 2026): una barra superior con sugerencias.
 * Busca en el navegador; lo que se escribe no se envía ni se guarda. El
 * <dialog> nativo retiene el foco y lo devuelve a la lupa al cerrar.
 */
@Component({
  selector: 'app-search',
  standalone: true,
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent {
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly query = signal('');
  protected readonly active = signal(-1);
  protected readonly results = computed(() => search(this.query()));

  protected open(): void {
    this.query.set('');
    this.active.set(-1);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(-1);
  }

  protected onKey(event: KeyboardEvent): void {
    const total = this.results().length;
    if (!total) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      this.active.update((now) => (now < 0 ? (down ? 0 : total - 1) : (now + (down ? 1 : total - 1)) % total));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.go(this.results()[Math.max(this.active(), 0)]);
    }
  }

  protected go(entry: SearchEntry): void {
    this.close();
    void this.router.navigateByUrl(entry.path);
  }

  /** Un clic en el velo cierra. */
  protected onBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
