import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, ServiceId, servicePath } from '../../content/services';
import { SAVED_COMPASS, readSaved, writeSaved } from '../../saved-state';

/**
 * Cabecera de Inicio (idea elegida por Gema el 18 dic. 2026): una brújula
 * que orienta. Arriba marca «criterio»; al elegir una preocupación, la aguja
 * gira hacia el servicio que toca y debajo aparece su frase y el enlace.
 *
 * Botones de verdad (teclado y lector de pantalla). Con
 * prefers-reduced-motion la aguja cambia sin girar.
 *
 * Los botones van fuera de la esfera, así que no tapan ningún texto a ningún
 * ancho. La elección se guarda en el navegador (shared/saved-state.ts).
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

  protected readonly points = SERVICES.map((s) => ({
    id: s.id,
    name: s.name,
    label: this.labels[s.id],
  }));

  protected readonly selected = signal<ServiceId | null>(this.restore());
  /** Giro acumulado: la aguja va siempre por el camino más corto. */
  protected readonly angle = signal(this.targetAngle());
  protected readonly service = computed(() => SERVICES.find((s) => s.id === this.selected()));
  protected readonly servicePath = servicePath;

  protected choose(id: ServiceId): void {
    this.selected.set(id);
    writeSaved(SAVED_COMPASS, [id]);
    this.angle.update((now) => now + ((((this.targetAngle() - now) % 360) + 540) % 360) - 180);
  }

  private targetAngle(): number {
    const id = this.selected();
    return id ? this.angles[id] : 0;
  }

  private restore(): ServiceId | null {
    const [saved] = readSaved(
      SAVED_COMPASS,
      SERVICES.map((s) => s.id),
    );
    return (saved as ServiceId | undefined) ?? null;
  }
}
