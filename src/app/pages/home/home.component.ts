import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import {
  AUDIENCES,
  SERVICES,
  SERVICES_TOGETHER,
  ServiceId,
  servicePath,
} from '../../shared/content/services';
import { GUIDES_PAGE } from '../../shared/content/guides';
import { PROOF } from '../../shared/content/pending';
import { SeoService } from '../../shared/seo.service';
import { environment } from '../../../environments/environment';

/**
 * Portada. Rediseño aprobado por Gema el 18 dic. 2026 (prototipo en
 * docs/prototipos/inicio): cabecera con dos entregables de ejemplo, selector
 * por perfil, tres tarjetas de servicio, recorrido de tres pasos y un
 * cierre en azul marino. Sin Aura. La presentación de la fundadora se quitó
 * a petición de Gema (18 dic. 2026): está en Sobre Gema.
 *
 * Los textos salen de shared/content: no se escriben aquí, salvo las
 * etiquetas de área de las tarjetas.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, SectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly services = SERVICES;
  protected readonly servicePath = servicePath;
  protected readonly audiences = AUDIENCES;
  protected readonly guides = GUIDES_PAGE;
  protected readonly together = SERVICES_TOGETHER;
  protected readonly proof = PROOF;
  protected readonly showPending = environment.showPending;

  protected readonly areas: Record<ServiceId, string> = {
    nexum: 'Selección',
    praxis: 'Formación',
    norma: 'Datos y ley',
  };
  protected readonly serviceName: Record<string, string> = Object.fromEntries(
    SERVICES.map((s) => [s.id, s.name]),
  );

  protected readonly audience = signal(0);
  protected readonly step = signal(0);

  protected selectAudience(index: number, focus = false): void {
    this.audience.set(index);
    if (focus) {
      document.getElementById(`perfil-tab-${index}`)?.focus();
    }
  }

  protected onTabKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const n = this.audiences.items.length;
    const next = (this.audience() + (event.key === 'ArrowRight' ? 1 : n - 1)) % n;
    this.selectAudience(next, true);
  }

  constructor() {
    // Debe coincidir con el <title> y la descripción estáticos de src/index.html.
    inject(SeoService).set({
      title: 'Selección, formación y datos de RR. HH. en pymes | Datalent',
      description:
        'Selección, formación y datos de RR. HH. en orden para pymes, con o sin departamento de personas. Pide una primera conversación de 30 minutos.',
      keywords:
        'selección de personal pymes, formación RRHH pymes, transparencia retributiva pymes, registro retributivo, IA en recursos humanos pymes',
      path: '/',
    });
  }
}
