import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ApproachBlockComponent } from '../../shared/components/approach-block/approach-block.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { APPROACH, CONTACT_CLOSING } from '../../shared/content/approach';
import { SeoService } from '../../shared/seo.service';
import { FOUNDER_PROFILE } from '../../shared/content/pending';
import { environment } from '../../../environments/environment';

/**
 * «Nuestro enfoque». Conserva la dirección /por-que-datalent para no romper
 * los enlaces que ya circulan. Los cuatro pilares y «Lo que no somos» de la
 * versión anterior describían otra oferta (agentes de IA, cuatro soluciones).
 */
@Component({
  selector: 'app-why-datalent',
  standalone: true,
  imports: [
    HeroComponent,
    ApproachBlockComponent,
    CardComponent,
    CtaComponent,
    SectionComponent,
  ],
  templateUrl: './why-datalent.component.html',
  styleUrl: './why-datalent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyDatalentComponent {
  protected readonly approach = APPROACH;
  protected readonly closing = CONTACT_CLOSING;
  protected readonly showPending = environment.showPending;
  protected readonly founder = FOUNDER_PROFILE;

  protected readonly limits: readonly { readonly title: string; readonly text: string }[] = [
    {
      title: 'Vender programas o sistemas de IA',
      text: 'Trabajamos con las herramientas que ya tienes.',
    },
    {
      title: 'Asesoría jurídica o laboral',
      text: 'Norma ordena la información y señala lo que falta. La interpretación legal es de tu asesoría y, si lo tienes, de tu delegado de protección de datos.',
    },
    {
      title: 'Selección por volumen',
      text: 'Nexum está pensado para puestos en los que importa acertar con la persona.',
    },
    {
      title: 'Decidir por ti',
      text: 'Te damos candidaturas valoradas, criterios y un orden de prioridades. La decisión es tuya.',
    },
  ];

  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Nuestro enfoque' },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Nuestro enfoque: psicología, RR. HH., IA y datos | Datalent',
      description:
        'Selección, formación y orden de datos desde la Psicología, los RR. HH., el People Analytics y el enfoque DAMA. Quien habla contigo hace el trabajo. Conócenos.',
      keywords: 'consultoría RRHH pymes, selección con criterio psicológico, people analytics pymes',
      path: '/por-que-datalent',
      breadcrumbs: this.breadcrumbItems,
    });
  }
}
