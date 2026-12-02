import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOUNDER_VIDEO } from '../../content/founder-video';

/**
 * La fundadora presenta Datalent en vídeo. Sin inputs a propósito: la portada
 * y /por-que-datalent muestran lo mismo.
 *
 * El vídeo se sirve desde la propia web (sin YouTube ni cookies) y no se
 * descarga hasta que alguien le da a reproducir. Lleva los subtítulos
 * grabados en la imagen, y el texto completo va debajo, desplegable.
 */
@Component({
  selector: 'app-founder-video',
  standalone: true,
  templateUrl: './founder-video.component.html',
  styleUrl: './founder-video.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FounderVideoComponent {
  protected readonly video = FOUNDER_VIDEO;
}
