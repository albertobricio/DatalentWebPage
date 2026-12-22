import { Injectable, signal } from '@angular/core';

/** Abre y cierra Aura desde sus botones: el flotante, el de la cabecera y el de la barra del móvil. */
@Injectable({ providedIn: 'root' })
export class AuraStateService {
  readonly open = signal(false);
}
