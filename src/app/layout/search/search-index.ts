/** Lo que encuentra el buscador: páginas, servicios, guías y preguntas. */
import { DOWNLOADABLE_GUIDES } from '../../shared/content/guides';
import { SITE_FAQ_ITEMS } from '../../shared/content/faq-items';
import { READY_LEGAL_PAGES } from '../../shared/content/legal';
import { SERVICES, servicePath } from '../../shared/content/services';

export interface SearchEntry {
  readonly type: string;
  readonly title: string;
  readonly path: string;
  readonly text: string;
}

const RAW: readonly { type: string; title: string; path: string; words: string }[] = [
  ...SERVICES.map((s) => ({
    type: 'Servicio',
    title: `${s.name}: ${s.subtitle}`,
    path: servicePath(s.id),
    words: `${s.summary} ${s.situation} ${s.need}`,
  })),
  ...DOWNLOADABLE_GUIDES.map((g) => ({
    type: 'Guía',
    title: g.title,
    path: g.path,
    words: `${g.summary} ${g.topic} ${g.practices.map((p) => p.text).join(' ')}`,
  })),
  { type: 'Página', title: 'Guías descargables', path: '/guias', words: 'listas PDF buenas prácticas' },
  { type: 'Página', title: 'La fundadora', path: '/sobre-gema', words: 'Gema Morales quién psicología' },
  { type: 'Página', title: 'Confianza', path: '/confianza', words: 'datos IA riesgo revisión humana' },
  { type: 'Página', title: 'Ofertas de empleo', path: '/ofertas', words: 'trabajo vacantes candidatura' },
  { type: 'Página', title: 'Contacto', path: '/contacto', words: 'correo email revisión llamada precio' },
  ...READY_LEGAL_PAGES.map((p) => ({ type: 'Legal', title: p.title, path: p.path, words: p.intro })),
  ...SITE_FAQ_ITEMS.map((f) => ({ type: 'Pregunta', title: f.question, path: '/faq', words: '' })),
];

/** Sin tildes ni mayúsculas: «guia» encuentra «Guía». */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

const INDEX: readonly SearchEntry[] = RAW.map(({ words, ...entry }) => ({
  ...entry,
  text: normalize(`${entry.type} ${entry.title} ${words}`),
}));

/** Entradas que contienen todas las palabras; primero las que las llevan en el título. */
export function search(query: string, max = 7): readonly SearchEntry[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const inTitle = (entry: SearchEntry) => words.every((w) => normalize(entry.title).includes(w));
  return INDEX.filter((entry) => words.every((w) => entry.text.includes(w)))
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)))
    .slice(0, max);
}
