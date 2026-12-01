import { ChangeDetectionStrategy, Component } from '@angular/core';
import { APPROACH } from '../../content/approach';

/**
 * Las cuatro bases del enfoque, con su uso concreto. Sin inputs a propósito:
 * la portada y /por-que-datalent tienen que decir lo mismo.
 */
@Component({
  selector: 'app-approach-block',
  standalone: true,
  template: `
    <dl class="approach">
      @for (base of approach.bases; track base.name) {
        <div class="approach__item">
          <dt>{{ base.name }}</dt>
          <dd>{{ base.use }}</dd>
        </div>
      }
    </dl>
  `,
  styleUrl: './approach-block.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApproachBlockComponent {
  protected readonly approach = APPROACH;
}
