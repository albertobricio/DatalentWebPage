import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service } from '../../content/services';
import { ServiceSymbolComponent } from '../service-symbol/service-symbol.component';

/**
 * Ficha completa de un servicio: para quién es, qué incluye, qué se gana y,
 * si procede, la nota de límites. Las tres fichas de /servicios tienen la
 * misma estructura para que se puedan comparar.
 */
@Component({
  selector: 'app-service-sheet',
  standalone: true,
  imports: [RouterLink, ServiceSymbolComponent],
  templateUrl: './service-sheet.component.html',
  styleUrl: './service-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceSheetComponent {
  readonly service = input.required<Service>();
}
