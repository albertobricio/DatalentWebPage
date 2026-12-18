import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Cabecera de Inicio (rediseño aprobado por Gema el 18 dic. 2026): una
 * oficina luminosa dibujada y dos tarjetas que enseñan entregables de
 * ejemplo de Nexum y Norma. Las dos llevan «Ejemplo»: no son datos de
 * ninguna candidatura ni de ningún cliente.
 *
 * La oficina es un dibujo provisional hasta tener una foto real con
 * derechos de uso. En móvil las tarjetas pasan debajo del dibujo.
 */
@Component({
  selector: 'app-hero-deliverables',
  standalone: true,
  templateUrl: './hero-deliverables.component.html',
  styleUrl: './hero-deliverables.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroDeliverablesComponent {
  protected readonly criteria = [
    { name: 'Encaje con el puesto', score: 4 },
    { name: 'Experiencia relevante', score: 3 },
    { name: 'Entrevista estructurada', score: 5 },
  ];
  protected readonly checks = [
    'Registro retributivo del año',
    'Criterios salariales por escrito',
    'Plazo para guardar candidaturas',
  ];
}
