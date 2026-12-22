import { Injectable, signal } from '@angular/core';

/** Abre y cierra Aura desde sus dos botones: el flotante y el de la cabecera. */
@Injectable({ providedIn: 'root' })
export class AuraStateService {
  readonly open = signal(false);
}
