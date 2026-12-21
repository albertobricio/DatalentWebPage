import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { NAV_ITEMS } from '../nav-items';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { MobileMenuComponent } from '../mobile-menu/mobile-menu.component';

/**
 * Sticky site header. Desktop: wordmark, flat nav and the CTA. Mobile: wordmark + hamburger trigger only, CTAs live inside
 * the mobile menu panel to keep the bar compact.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    CtaComponent,
    MobileMenuComponent,
    LogoComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly navItems = NAV_ITEMS;
  protected readonly mobileMenuOpen = signal(false);
  /** Filo bajo la cabecera en cuanto el contenido pasa por debajo. */
  protected readonly scrolled = signal(false);

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  /** Al cerrar el menú el foco vuelve al botón que lo abrió. */
  protected onMenuClosed(): void {
    this.closeMobileMenu();
    this.trigger().nativeElement.focus({ preventScroll: true });
  }
}
