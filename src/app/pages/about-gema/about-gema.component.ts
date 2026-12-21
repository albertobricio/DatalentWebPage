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
 * Sobre Gema (/sobre-gema, 21 dic. 2026). Antes era «Nuestro enfoque», en
 * /sobre-gema, que sigue llevando aquí.
 */
@Component({
  selector: 'app-about-gema',
  standalone: true,
  imports: [
    HeroComponent,
    ApproachBlockComponent,
    CardComponent,
    SectionComponent,
  ],
  templateUrl: './about-gema.component.html',
  styleUrl: './about-gema.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutGemaComponent {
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
    { label: 'Sobre Gema' },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Gema Morales, especialista en personas y datos | Datalent',
      description:
        'Gema Morales es la fundadora de Datalent: grado en Psicología y másteres en Gestión de RR. HH. y People Analytics. Conoce cómo trabaja con pymes.',
      keywords: 'Gema Morales, consultoría RRHH pymes, people analytics pymes, selección con criterio psicológico',
      path: '/sobre-gema',
      breadcrumbs: this.breadcrumbItems,
      // La fundadora marcada como persona, para que buscadores y asistentes de
      // IA sepan quién firma el trabajo. Solo datos ya visibles en la página.
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        url: `${ORIGIN}/sobre-gema/`,
        about: { '@id': `${ORIGIN}/#organization` },
        mainEntity: {
          '@type': 'Person',
          '@id': `${ORIGIN}/sobre-gema/#gema-morales`,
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
            'Gobierno y gestión de datos',
          ],
          sameAs: [FOUNDER_PROFILE.linkedin],
        },
      },
    });
  }
}
