import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { ServiceSymbolComponent } from '../../shared/components/service-symbol/service-symbol.component';
import { ApproachBlockComponent } from '../../shared/components/approach-block/approach-block.component';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { TimelineComponent, TimelineStep } from '../../shared/components/timeline/timeline.component';
import { APPROACH, FOUNDER_QUOTE } from '../../shared/content/approach';
import { AUDIENCES, SERVICES, SERVICES_TOGETHER, servicePath } from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';

/**
 * Portada (dic. 2026). Orden: qué hacemos → con o sin departamento de RR. HH.
 * → por dónde empezar (los tres servicios, contados como los contaría una
 * pyme) → cómo se complementan → nuestro enfoque → la fundadora y contacto.
 * La sección aparte de los tres servicios se quitó el 15 dic. 2026: repetía
 * las tarjetas de «¿Por dónde empezar?».
 *
 * Los textos de servicios y enfoque salen de shared/content: no se escriben
 * aquí. El Organization de JSON-LD vive una vez, en index.html.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroComponent,
    SectionComponent,
    ServiceSymbolComponent,
    ApproachBlockComponent,
    CtaComponent,
    TimelineComponent,
  ],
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
  protected readonly founderQuote = FOUNDER_QUOTE;
  protected readonly steps: TimelineStep[] = SERVICES_TOGETHER.steps.map((step) => ({ ...step }));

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
