import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SubscribeComponent } from '../../shared/components/subscribe/subscribe.component';
import { FOOTER_LEGAL_LINKS, LEGAL_NOTICE, LegalLink, isLegalPageReady } from '../../shared/content/legal';
import { CookiePreferencesService } from '../../shared/cookie-preferences.service';
import { CONTACT_LINK, NAV_GROUPS } from '../nav-items';

/** En la vista previa se recuerda que el aviso legal sigue sin publicar. */
const LEGAL_LINKS: readonly LegalLink[] =
  environment.showPending && !isLegalPageReady(LEGAL_NOTICE)
    ? [{ label: 'Aviso legal [PENDIENTE]', path: LEGAL_NOTICE.path }, ...FOOTER_LEGAL_LINKS]
    : FOOTER_LEGAL_LINKS;

/** Pie marino con las mismas columnas que el menú (22 dic. 2026). */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent, SubscribeComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly cookies = inject(CookiePreferencesService);

  protected readonly groups = NAV_GROUPS;
  protected readonly contact = CONTACT_LINK;
  protected readonly legalLinks = LEGAL_LINKS;
  /** Grupo desplegado en el móvil; en pantallas mayores se ven todos. */
  protected readonly openGroup = signal<string | null>(null);
  /** El año en curso: lo pone el navegador de quien visita la web. */
  protected readonly currentYear = new Date().getFullYear();

  protected toggleGroup(id: string): void {
    this.openGroup.update((open) => (open === id ? null : id));
  }

  protected openCookies(): void {
    this.cookies.openRequests.update((n) => n + 1);
  }
}
