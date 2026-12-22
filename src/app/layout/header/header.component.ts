import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuraStateService } from '../../shared/aura/aura-state.service';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SearchComponent } from '../search/search.component';
import { CONTACT_LINK, NAV_GROUPS, REVIEW_LABEL } from '../nav-items';
import { MobileMenuComponent } from '../mobile-menu/mobile-menu.component';

/**
 * Cabecera fija y blanca (22 dic. 2026). A la izquierda, el botón del panel
 * lateral y el logotipo, en todos los anchos; en el centro, el menú con
 * desplegables desde 1280 px; a la derecha, la revisión y el buscador.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MobileMenuComponent, LogoComponent, SearchComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly groups = NAV_GROUPS;
  protected readonly contact = CONTACT_LINK;
  protected readonly reviewLabel = REVIEW_LABEL;
  protected readonly auraOpen = inject(AuraStateService).open;
  protected readonly mobileMenuOpen = signal(false);
  /** Id del desplegable abierto. */
  protected readonly openGroup = signal<string | null>(null);
  /** Filo bajo la cabecera en cuanto el contenido pasa por debajo. */
  protected readonly scrolled = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly url = toSignal(
    inject(Router).events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => {
        this.openGroup.set(null);
        return event.urlAfterRedirects.split(/[?#]/)[0];
      }),
    ),
    { initialValue: '' },
  );
  /** Grupo de la página actual: se subraya en azul. */
  protected readonly activeGroup = computed(
    () => NAV_GROUPS.find((group) => group.items.some((item) => this.url() === item.path || this.url().startsWith(`${item.path}/`)))?.id,
  );

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  /** Un clic fuera del menú cierra el desplegable. */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: Event): void {
    if (!(event.target as Element).closest?.('.header__nav-item')) {
      this.openGroup.set(null);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    const open = this.openGroup();
    if (open) {
      this.openGroup.set(null);
      this.host.nativeElement.querySelector<HTMLElement>(`[aria-controls="menu-${open}"]`)?.focus();
    }
  }

  /** Al salir con el tabulador del último enlace, el desplegable se cierra. */
  protected onFocusOut(event: FocusEvent): void {
    const item = event.currentTarget as HTMLElement;
    if (event.relatedTarget && !item.contains(event.relatedTarget as Node)) {
      this.openGroup.set(null);
    }
  }

  protected toggleGroup(id: string): void {
    this.openGroup.update((open) => (open === id ? null : id));
  }

  protected openMenu(): void {
    this.openGroup.set(null);
    this.mobileMenuOpen.set(true);
  }

  /** Al cerrar el panel el foco vuelve al botón que lo abrió. */
  protected onMenuClosed(): void {
    this.mobileMenuOpen.set(false);
    this.trigger().nativeElement.focus({ preventScroll: true });
  }
}
