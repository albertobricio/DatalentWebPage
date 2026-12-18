import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, ServiceId, servicePath } from '../../content/services';

/**
 * Cabecera de Inicio (idea elegida por Gema el 18 dic. 2026): una brújula
 * que orienta. Arriba marca «criterio»; al elegir una preocupación, la aguja
 * gira hacia el servicio que toca y debajo aparece su frase y el enlace.
 *
 * Botones de verdad (teclado y lector de pantalla). Con
 * prefers-reduced-motion la aguja cambia sin girar.
 */
@Component({
  selector: 'app-hero-compass',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero-compass.component.html',
  styleUrl: './hero-compass.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCompassComponent {
  /** Rumbo de cada servicio, en grados desde el norte y en sentido horario. */
  private readonly angles: Record<ServiceId, number> = { nexum: -50, praxis: 50, norma: 180 };
  private readonly labels: Record<ServiceId, string> = {
    nexum: 'Contratar',
    praxis: 'Formar',
    norma: 'Cumplir la ley',
  };

  protected readonly points = SERVICES.map((s) => {
    const a = (this.angles[s.id] * Math.PI) / 180;
    return {
      id: s.id,
      name: s.name,
      label: this.labels[s.id],
      x: 50 + 44 * Math.sin(a),
      y: 50 - 44 * Math.cos(a),
    };
  });

  protected readonly selected = signal<ServiceId | null>(null);
  protected readonly angle = computed(() => {
    const id = this.selected();
    return id ? this.angles[id] : 0;
  });
  protected readonly service = computed(() => SERVICES.find((s) => s.id === this.selected()));
  protected readonly servicePath = servicePath;

  protected choose(id: ServiceId): void {
    this.selected.set(id);
  }
}
