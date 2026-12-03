import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, servicePath } from '../../content/services';
import { ServiceSymbolComponent } from '../service-symbol/service-symbol.component';

/**
 * Los tres servicios en resumen, para la portada. El detalle de cada uno está
 * en su página (/servicios/<id>). Los textos salen de shared/content/services.ts.
 */
@Component({
  selector: 'app-service-pillars',
  standalone: true,
  imports: [RouterLink, ServiceSymbolComponent],
  templateUrl: './service-pillars.component.html',
  styleUrl: './service-pillars.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicePillarsComponent {
  readonly heading = input('Tres servicios para gestionar mejor a las personas de tu empresa');

  protected readonly services = SERVICES;
  protected readonly servicePath = servicePath;
}
