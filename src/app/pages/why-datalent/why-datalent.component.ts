import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ApproachBlockComponent } from '../../shared/components/approach-block/approach-block.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { APPROACH } from '../../shared/content/approach';
import { SeoService } from '../../shared/seo.service';
import { FOUNDER_PROFILE } from '../../shared/content/pending';

const ORIGIN = 'https://datalentsolutions.com';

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
    SectionComponent,
  ],
  templateUrl: './why-datalent.component.html',
  styleUrl: './why-datalent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyDatalentComponent {
  protected readonly approach = APPROACH;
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
        'Quién está detrás de Datalent: Gema Morales, con formación en Psicología y RR. HH., People Analytics y fundamentos de datos (DAMA). Conoce cómo trabaja.',
      keywords: 'consultoría RRHH pymes, selección con criterio psicológico, people analytics pymes',
      path: '/por-que-datalent',
      breadcrumbs: this.breadcrumbItems,
      // La fundadora marcada como persona, para que buscadores y asistentes de
      // IA sepan quién firma el trabajo. Solo datos ya visibles en la página.
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        url: `${ORIGIN}/por-que-datalent/`,
        about: { '@id': `${ORIGIN}/#organization` },
        mainEntity: {
          '@type': 'Person',
          '@id': `${ORIGIN}/por-que-datalent/#gema-morales`,
          name: FOUNDER_PROFILE.name,
          jobTitle: 'Fundadora',
          worksFor: { '@id': `${ORIGIN}/#organization` },
          image: `${ORIGIN}/${FOUNDER_PROFILE.photo}`,
          description: `${FOUNDER_PROFILE.background} ${FOUNDER_PROFILE.experience}`,
          knowsAbout: [
            'Psicología',
            'Recursos Humanos',
            'Selección de personal',
            'People Analytics',
            'Gestión del Talento Digital',
            'Gobierno y gestión de datos',
          ],
          sameAs: [FOUNDER_PROFILE.linkedin],
        },
      },
    });
  }
}
