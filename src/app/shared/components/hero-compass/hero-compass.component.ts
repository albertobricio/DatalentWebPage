import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, ServiceId, servicePath } from '../../content/services';
import { ServiceSymbolComponent } from '../service-symbol/service-symbol.component';
import { SAVED_COMPASS, readSaved, writeSaved } from '../../saved-state';

/**
 * «Cómo ayudamos» en Inicio: un poste con tres señales y los tres servicios en
 * un solo panel. Gema eligió el poste el 22 dic. 2026; antes fue una brújula, y
 * de ahí los nombres del componente y del dato guardado, que no se cambia para
 * no perder lo que cada visita ya eligió. Al elegir una señal se marca la
 * tarjeta de su servicio y debajo aparece el enlace.
 *
 * Botones de verdad (teclado y lector de pantalla). La elección se guarda en
 * el navegador (shared/saved-state.ts).
 */
@Component({
  selector: 'app-hero-compass',
  standalone: true,
  imports: [RouterLink, ServiceSymbolComponent],
  templateUrl: './hero-compass.component.html',
  styleUrl: './hero-compass.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCompassComponent {
  private readonly labels: Record<ServiceId, string> = {
    nexum: 'Contratar',
    praxis: 'Formar',
    norma: 'Cumplir la ley',
  };

  private readonly areas: Record<ServiceId, string> = {
    nexum: 'Selección',
    praxis: 'Formación',
    norma: 'Datos y ley',
  };

  protected readonly points = SERVICES.map((s) => ({
    id: s.id,
    name: s.name,
    summary: s.summary,
    area: this.areas[s.id],
    label: this.labels[s.id],
  }));

  protected readonly selected = signal<ServiceId | null>(this.restore());
  protected readonly service = computed(() => SERVICES.find((s) => s.id === this.selected()));
  protected readonly servicePath = servicePath;

  protected choose(id: ServiceId): void {
    this.selected.set(id);
    writeSaved(SAVED_COMPASS, [id]);
  }

  private restore(): ServiceId | null {
    const [saved] = readSaved(
      SAVED_COMPASS,
      SERVICES.map((s) => s.id),
    );
    return (saved as ServiceId | undefined) ?? null;
  }
}
