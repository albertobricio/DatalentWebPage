/**
 * Geometría de los símbolos de Nexum, Praxis y Norma.
 *
 * Es la única fuente: de aquí los dibuja <app-service-symbol> y de aquí saca
 * `npm run marca` los SVG sueltos de src/assets/servicios. Sin imports, para
 * que el script pueda leer este archivo tal cual.
 *
 * Los tres se construyen con las piezas del logotipo (arco abierto de trazo
 * grueso, eje fino, anillo terminal y punto) y con su proporción entre trazos,
 * 2:1. Cambia lo que hacen esas piezas:
 *
 *   · Nexum, «vínculo»: los dos arcos que en el logotipo se miran, aquí se
 *     enganchan. El punto es el sitio donde coinciden persona y puesto.
 *   · Praxis, «práctica»: el punto es lo que se sabe; el eje sale del círculo
 *     por la abertura y termina fuera, en lo que se hace.
 *   · Norma, «escuadra» en latín: dos ejes a escuadra, el origen y el arco que
 *     mide entre ellos.
 *
 * viewBox 200×200, con cada figura centrada a ojo en la caja.
 */
export const SYMBOL_VIEWBOX = '0 0 200 200';
export const SYMBOL_STROKE = { arc: 18, axis: 9 } as const;

/** Las mismas cuatro paradas del logotipo, para fondo claro y para fondo oscuro. */
export const SYMBOL_STOPS = {
  light: ['#2ec9c4', '#2b96b4', '#22608e', '#1b3f6b'],
  dark: ['#7fd6d2', '#7ab6cd', '#7d9dba', '#8fa9de'],
} as const;
export const SYMBOL_OFFSETS = [0, 0.34, 0.66, 1] as const;

export interface SymbolShape {
  readonly arcs: readonly string[];
  /** [x1, y1, x2, y2] */
  readonly axes: readonly (readonly [number, number, number, number])[];
  /** [cx, cy, r], a línea */
  readonly rings: readonly (readonly [number, number, number])[];
  /** [cx, cy, r], rellenos */
  readonly dots: readonly (readonly [number, number, number])[];
}

export const SYMBOLS: Readonly<Record<'nexum' | 'praxis' | 'norma', SymbolShape>> = {
  nexum: {
    arcs: [
      'M 69.7 151.6 A 52 52 0 1 1 121.9 75.6',
      'M 130.3 48.4 A 52 52 0 1 1 78.1 124.4',
    ],
    axes: [],
    rings: [],
    dots: [[100, 100, 11]],
  },
  praxis: {
    arcs: ['M 147.7 98.5 A 60 60 0 1 1 101.5 52.3'],
    axes: [[89, 111, 152.5, 47.5]],
    rings: [[162, 38, 13.5]],
    dots: [[89, 111, 11]],
  },
  norma: {
    arcs: ['M 61.8 73.1 A 92 92 0 0 1 126.9 138.2'],
    axes: [
      [38, 162, 38, 51],
      [38, 162, 149, 162],
    ],
    rings: [
      [38, 37.5, 13.5],
      [162.5, 162, 13.5],
    ],
    dots: [[38, 162, 13]],
  },
};
