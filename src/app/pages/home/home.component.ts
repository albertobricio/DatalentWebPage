import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { REVIEW_LABEL } from '../../layout/nav-items';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { HeroCompassComponent } from '../../shared/components/hero-compass/hero-compass.component';
import { SectionComponent } from '../../shared/components/section/section.component';
import { ServiceSymbolComponent } from '../../shared/components/service-symbol/service-symbol.component';
import { SubscribeComponent } from '../../shared/components/subscribe/subscribe.component';
import { DOWNLOADABLE_GUIDES } from '../../shared/content/guides';
import { HOME_TILES } from '../../shared/content/home';
import { FOUNDER_PROFILE, PROOF } from '../../shared/content/pending';
import { SERVICES, ServiceId, servicePath } from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';
import { environment } from '../../../environments/environment';

/**
 * Portada (encargo de Gema del 22 dic. 2026): cabecera marino con la frase de
 * la fundadora y un mosaico, suscripción, los tres servicios con la brújula,
 * guías y la fundadora. Sin Aura. El selector «con o sin departamento» y el
 * recorrido en tres pasos están en /servicios.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    ButtonComponent,
    HeroCompassComponent,
    SectionComponent,
    ServiceSymbolComponent,
    SubscribeComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly tiles = HOME_TILES;
  protected readonly services = SERVICES;
  protected readonly servicePath = servicePath;
  protected readonly guides = DOWNLOADABLE_GUIDES;
  protected readonly founder = FOUNDER_PROFILE;
  protected readonly reviewLabel = REVIEW_LABEL;
  protected readonly proof = PROOF;
  protected readonly showPending = environment.showPending;

  protected readonly areas: Record<ServiceId, string> = {
    nexum: 'Selección',
    praxis: 'Formación',
    norma: 'Datos y ley',
  };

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
