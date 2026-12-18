import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { APPROACH } from '../../shared/content/approach';
import { FOUNDER_PROFILE } from '../../shared/content/pending';
import {
  AUDIENCES,
  SERVICES,
  SERVICES_TOGETHER,
  ServiceId,
  servicePath,
} from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';

/**
 * Portada. Rediseño aprobado por Gema el 18 dic. 2026 (prototipo en
 * docs/prototipos/inicio): cabecera con dos entregables de ejemplo, selector
 * por perfil, tres tarjetas de servicio, recorrido de tres pasos, la
 * fundadora en primera persona y un cierre en azul marino. Sin Aura.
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
  protected readonly together = SERVICES_TOGETHER;
  protected readonly approach = APPROACH;
  protected readonly founder = FOUNDER_PROFILE;

  protected readonly areas: Record<ServiceId, string> = {
    nexum: 'Selección',
    praxis: 'Formación',
    norma: 'Datos y ley',
  };
  protected readonly serviceName: Record<string, string> = Object.fromEntries(
    SERVICES.map((s) => [s.id, s.name]),
  );
  protected readonly baseIcons = ['psicologia', 'rrhh', 'analytics', 'dama'] as const;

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
        'Selección, formación y datos de RR. HH. en orden para pymes, con o sin departamento de personas. Pide una videollamada inicial gratuita de 30 minutos.',
      keywords:
        'selección de personal pymes, formación RRHH pymes, transparencia retributiva pymes, registro retributivo, IA en recursos humanos pymes',
      path: '/',
    });
  }
}
