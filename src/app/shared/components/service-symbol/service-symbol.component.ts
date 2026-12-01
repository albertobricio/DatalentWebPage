import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ServiceId } from '../../content/services';
import {
  SYMBOL_OFFSETS,
  SYMBOL_STOPS,
  SYMBOL_STROKE,
  SYMBOL_VIEWBOX,
  SYMBOLS,
} from './service-symbol.geometry';

let instancia = 0;

/**
 * El símbolo de un servicio. Decorativo: siempre acompaña al nombre escrito,
 * que es quien aporta el texto accesible.
 */
@Component({
  selector: 'app-service-symbol',
  standalone: true,
  templateUrl: './service-symbol.component.html',
  styleUrl: './service-symbol.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceSymbolComponent {
  readonly service = input.required<ServiceId>();
  readonly tone = input<'light' | 'dark'>('light');

  /** Los ids de SVG son globales al documento: uno por instancia (ver LogoComponent). */
  protected readonly gradId = `datalent-servicio-${++instancia}`;
  protected readonly paint = `url(#${this.gradId})`;

  protected readonly viewBox = SYMBOL_VIEWBOX;
  protected readonly stroke = SYMBOL_STROKE;
  protected readonly shape = computed(() => SYMBOLS[this.service()]);
  protected readonly stops = computed(() =>
    SYMBOL_STOPS[this.tone()].map((color, i) => ({ color, offset: SYMBOL_OFFSETS[i] })),
  );
}
