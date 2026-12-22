import { Injectable, signal } from '@angular/core';

/** Categorías opcionales. Hoy ninguna está en uso (/cookies). */
export const COOKIE_CATEGORIES = [
  { id: 'rendimiento', label: 'Rendimiento', text: 'Servirían para saber qué páginas se visitan.' },
  { id: 'funcionales', label: 'Funcionales', text: 'Servirían para recordar ajustes que no son imprescindibles.' },
  { id: 'publicidad', label: 'Publicidad dirigida', text: 'Servirían para mostrar anuncios según tu navegación.' },
] as const;

/** Clave de sesión: consta en la tabla de /cookies (content/legal.ts). */
const KEY = 'datalentPreferenciasCookies';

/**
 * Respuesta a la ventana de cookies. Dura lo que la pestaña. Si algún día se
 * añade una cookie opcional, antes de cargarla hay que consultar `allowed()`.
 */
@Injectable({ providedIn: 'root' })
export class CookiePreferencesService {
  /** Sube cada vez que se pide abrir el centro desde el pie. */
  readonly openRequests = signal(0);
  private memory: string | null = null;

  decided(): boolean {
    return this.read() !== null;
  }

  allowed(): readonly string[] {
    return (this.read() ?? '').split(',').filter((id) => COOKIE_CATEGORIES.some((c) => c.id === id));
  }

  save(ids: readonly string[]): void {
    this.memory = ids.length ? ids.join(',') : 'ninguna';
    try {
      sessionStorage.setItem(KEY, this.memory);
    } catch {
      // Almacenamiento bloqueado: vale hasta recargar.
    }
  }

  private read(): string | null {
    try {
      return sessionStorage.getItem(KEY) ?? this.memory;
    } catch {
      return this.memory;
    }
  }
}
