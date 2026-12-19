/**
 * Lo que la persona marca se guarda en su navegador para que siga ahí al
 * recargar (19 dic. 2026). Misma regla en toda la web: solo se guarda cuando
 * alguien pulsa, no sale del navegador y se borra al desmarcarlo todo.
 *
 * Si añades una clave, añádela también a la tabla de /cookies
 * (shared/content/legal.ts).
 */
export const SAVED_OFFER_CHECK = 'datalentRevisionOferta';
export const SAVED_COMPASS = 'datalentBrujula';

/** Devuelve los valores guardados que sigan siendo válidos. */
export function readSaved(key: string, valid: readonly string[]): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? valid.filter((id) => value.includes(id)) : [];
  } catch {
    return []; // Almacenamiento bloqueado o dato dañado: se empieza de cero.
  }
}

export function writeSaved(key: string, ids: readonly string[]): void {
  try {
    if (ids.length) localStorage.setItem(key, JSON.stringify(ids));
    else localStorage.removeItem(key);
  } catch {
    // Almacenamiento bloqueado: la página funciona igual, sin recordar.
  }
}
