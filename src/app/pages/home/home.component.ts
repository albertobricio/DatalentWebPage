import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { ServicePillarsComponent } from '../../shared/components/service-pillars/service-pillars.component';
import { ServiceSymbolComponent } from '../../shared/components/service-symbol/service-symbol.component';
import { ApproachBlockComponent } from '../../shared/components/approach-block/approach-block.component';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { TimelineComponent, TimelineStep } from '../../shared/components/timeline/timeline.component';
import { FounderVideoComponent } from '../../shared/components/founder-video/founder-video.component';
import { APPROACH, CONTACT_CLOSING } from '../../shared/content/approach';
import { founderVideoJsonLd } from '../../shared/content/founder-video';
import { SERVICES, SERVICES_TOGETHER, servicePath } from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';

/**
 * Portada (dic. 2026). Orden: qué hacemos → la fundadora se presenta en vídeo
 * → por dónde empezar, contado como lo contaría una pyme → los tres servicios
 * → cómo se complementan → nuestro enfoque → contacto.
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
    ServicePillarsComponent,
    ServiceSymbolComponent,
    ApproachBlockComponent,
    CtaComponent,
    TimelineComponent,
    FounderVideoComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly services = SERVICES;
  protected readonly servicePath = servicePath;
  protected readonly together = SERVICES_TOGETHER;
  protected readonly approach = APPROACH;
  protected readonly closing = CONTACT_CLOSING;
  protected readonly steps: TimelineStep[] = SERVICES_TOGETHER.steps.map((step) => ({ ...step }));

  constructor() {
    // Debe coincidir con el <title> y la descripción estáticos de src/index.html.
    inject(SeoService).set({
      title: 'Selección, formación y datos de RR. HH. en pymes | Datalent',
      description:
        'Selección de personal con criterio, formación práctica y datos de RR. HH. en orden para pymes. Videollamada inicial de 30 minutos con quien hará el trabajo.',
      keywords:
        'selección de personal pymes, formación RRHH pymes, transparencia retributiva pymes, registro retributivo, IA en recursos humanos pymes',
      path: '/',
      jsonLd: founderVideoJsonLd(),
    });
  }
}
