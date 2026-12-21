/**
 * Post-build prerender step.
 *
 * Why this exists: the production build emits a single index.html whose
 * <body> is just `<app-root></app-root>` plus script tags. Google's second
 * indexing wave does execute JS, but LinkedIn, Slack, WhatsApp and Bing do
 * not — so every OpenGraph and Twitter Card tag on the site was inert for
 * link previews, and service-page indexing was deferred and unreliable.
 *
 * Why headless Chrome rather than @angular/ssr: when this was written the
 * project was on Angular 20 with the Webpack `browser` builder, and Angular's
 * SSR path needs the `application` builder (see
 * docs/release-notes-v2-sprint-07.md). Since the Angular 22 migration
 * (docs/release-notes-angular-22.md) the project does use that builder, so
 * @angular/ssr is now an option, but it has not been adopted. Rendering in a
 * real browser means the existing isPlatformBrowser-gated JSON-LD / canonical
 * / meta injection in the page components runs exactly as written and gets
 * captured — no SSR-safety refactor of six components needed.
 *
 * This script needs `ng build` to leave its files directly in DIST. The
 * `application` builder writes to `<outputPath>/browser` by default;
 * angular.json sets `outputPath.browser` to "" so they stay here.
 *
 * Known tradeoff: there is no hydration. Angular re-renders on boot and
 * replaces the prerendered DOM. That is invisible to crawlers (which read the
 * served HTML) and costs a negligible repaint for real users.
 */
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import puppeteer from 'puppeteer';
// Node 22.18 o posterior lee el .ts tal cual (también en GitHub Actions, que
// usa la última 22). Son los mismos archivos que pintan /ofertas, las
// páginas de servicio y la guía.
import { OFFERS, isOpen } from './src/app/shared/content/offers.ts';
import { SERVICES, servicePath } from './src/app/shared/content/services.ts';
import { PAY_GUIDE } from './src/app/shared/content/pay-transparency-guide.ts';
import { OFFER_GUIDE } from './src/app/shared/content/job-offer-guide.ts';
import { READY_LEGAL_PAGES } from './src/app/shared/content/legal.ts';

const DIST = 'dist/datalent-web-page';
const PORT = 4321;

// Must stay in sync with src/app/app-routing.module.ts.
//
// '/home' ya no es una página: el router la redirige a '/'. Se sigue
// prerenderizando para que los enlaces antiguos a /home encuentren un HTML
// (con canónico a '/') en vez del 404 de GitHub Pages.
const ROUTES = [
  '/',
  '/home',
  '/faq',
  '/servicios',
  // Una página por servicio (/nexum, /praxis, /norma).
  ...SERVICES.map((service) => servicePath(service.id)),
  // Guías prácticas y su página de descargas.
  '/guias',
  PAY_GUIDE.path,
  OFFER_GUIDE.path,
  '/sobre-gema',
  '/confianza',
  '/contacto',
  '/ofertas',
  // Aviso legal, privacidad y cookies: solo las que no tienen datos pendientes.
  ...READY_LEGAL_PAGES.map((page) => page.path),
  // Una página por oferta, salga o no en el sitemap (ver más abajo).
  ...OFFERS.map((offer) => `/ofertas/${offer.id}`),
  // Páginas retiradas en dic. 2026: el router las redirige al servicio más
  // cercano o a /servicios. Se prerenderizan por lo mismo que /home.
  '/servicios/gobernanza-ia',
  '/servicios/agentic-ai-rrhh',
  '/servicios/compensacion-total-rewards',
  '/servicios/workforce-intelligence',
  '/servicios/people-analytics',
  // Direcciones anteriores al 21 dic. 2026.
  ...SERVICES.map((service) => `/servicios/${service.id}`),
  '/por-que-datalent',
  '/privacidad',
];

// Rutas que el router redirige: sirven el HTML de otra página, con su
// canónico, y por eso no van en el sitemap.
const REDIRIGIDAS = new Map([
  ['/home', '/'],
  ['/servicios/gobernanza-ia', '/norma'],
  ['/servicios/agentic-ai-rrhh', '/servicios'],
  ['/servicios/compensacion-total-rewards', '/norma'],
  ['/servicios/workforce-intelligence', '/servicios'],
  ['/servicios/people-analytics', '/praxis'],
  ...SERVICES.map((service) => [`/servicios/${service.id}`, servicePath(service.id)]),
  ['/por-que-datalent', '/sobre-gema'],
  ['/privacidad', '/politica-de-privacidad'],
]);

// Página de error. Se renderiza pidiendo una ruta que no existe, para que el
// router caiga en la ruta comodín, y se escribe en dist/404.html, que es el
// archivo que GitHub Pages sirve (con estado 404) ante cualquier URL
// desconocida. No va en ROUTES porque no es una carpeta ni entra en el sitemap.
const NOT_FOUND = { route: '/pagina-que-no-existe', out: '404.html' };

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};

// The pristine shell is read ONCE, up front, and every SPA fallback is served
// from this in-memory copy. Reading it from disk per request would be wrong:
// this script overwrites dist/index.html with the prerendered '/' output, so
// later routes in the same run would be served an already-rendered document,
// boot Angular on top of it, and accumulate a second copy of every injected
// <style>. That compounded on each run (observed: 15 -> 28 -> 41 style blocks
// for byte-identical content) until this was fixed.
const SHELL = await readFile(join(DIST, 'index.html'), 'utf8');

// Guard the other half of the same hazard: running this script twice without
// an intervening `ng build` would pick up a polluted shell as its baseline.
// Negative lookahead matters: a pristine shell is `<app-root></app-root>`, so
// a naive `>\s*\S` check matches the '<' of the closing tag and rejects it.
if (!/<app-root[^>]*>\s*<\/app-root>/.test(SHELL)) {
  console.error(
    'dist/index.html already contains prerendered markup.\n' +
      'Run `ng build --configuration production` first, then prerender.',
  );
  process.exit(1);
}

/** Static server with SPA fallback, so client-side routes resolve. */
function serve() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const url = decodeURIComponent(req.url.split('?')[0]);
      const filePath = join(DIST, url);
      const ext = extname(filePath);

      if (ext && existsSync(filePath)) {
        res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' });
        res.end(await readFile(filePath));
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      res.end(SHELL);
    });
    server.listen(PORT, () => resolve(server));
  });
}

const server = await serve();
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
let failures = 0;

for (const route of [...ROUTES, NOT_FOUND.route]) {
  const page = await browser.newPage();
  try {
    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });

    // Angular has rendered when app-root has children and a real <h1> exists.
    await page.waitForFunction(
      () => document.querySelector('app-root')?.children.length > 0 && !!document.querySelector('h1'),
      { timeout: 30000 },
    );

    // An <h1> is necessary but not sufficient: Angular injects each
    // component's encapsulated styles as <style> elements progressively, so
    // capturing as soon as the heading appears truncates them (observed: 15
    // style blocks on '/' vs 28 on '/home' for byte-identical content). A
    // fixed settle is deterministic where polling for a stable count was not,
    // and a couple of seconds per route is free in a build step.
    await new Promise((r) => setTimeout(r, 2500));

    // El aviso de cookies no se guarda en el HTML estático. El prerender
    // corre sin ninguna decisión almacenada, así que Angular lo pinta, y antes
    // quedaba horneado en las 12 páginas: quien ya había aceptado o rechazado
    // lo veía aparecer en cada carga y desaparecer un segundo después, cuando
    // Angular arrancaba y leía su decisión. Ahora el HTML sale sin aviso y
    // Angular lo añade solo a quien aún no ha decidido. Se limpia también la
    // variable de altura que AppComponent deja en <html>.
    await page.evaluate(async () => {
      document.querySelector('.cookie-banner')?.remove();
      // Dos fotogramas: el ResizeObserver de AppComponent se dispara en el
      // siguiente al quitar el elemento, y hay que limpiar después de él.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const root = document.documentElement;
      root.style.removeProperty('--cookie-banner-height');
      if (!root.getAttribute('style')) root.removeAttribute('style');
    });
    if (/class="cookie-banner"|--cookie-banner-height/.test(await page.content())) {
      throw new Error('el aviso de cookies se ha colado en el HTML estático');
    }

    const html = await page.content();
    const h1 = await page.$eval('h1', (el) => el.textContent.trim()).catch(() => '');
    const hasJsonLd = html.includes('application/ld+json');

    // Fail loudly rather than silently shipping an empty shell.
    if (!h1) throw new Error('rendered without an <h1>');

    // Ningún dato pendiente llega a la web publicada. Para revisarlos en un
    // build local: ALLOW_PENDING=1 npm run build:prod.
    if (html.includes('[PENDIENTE') && process.env.ALLOW_PENDING !== '1') {
      throw new Error('quedan datos [PENDIENTE DE CONFIRMAR POR LA FUNDADORA] en la página');
    }

    const outPath =
      route === NOT_FOUND.route
        ? join(DIST, NOT_FOUND.out)
        : route === '/'
          ? join(DIST, 'index.html')
          : join(DIST, route, 'index.html');

    // La página de error tiene que llevar noindex: si no, cada URL rota que
    // alguien enlace sería una página indexable más.
    if (route === NOT_FOUND.route && !/<meta name="robots" content="noindex/.test(html)) {
      throw new Error('la página 404 se ha renderizado sin noindex');
    }
    // Una ruta retirada tiene que declarar como canónica la página a la que
    // redirige. Si no, el buscador indexaría copias de otras páginas.
    const canonico = html.match(/<link rel="canonical" href="https:\/\/datalentsolutions\.com([^"]*)"/)?.[1] || '/';
    // Con barra final, como el sitemap: GitHub Pages redirige /faq a /faq/.
    const conBarra = (r) => (r.endsWith('/') ? r : `${r}/`);
    const esperado = conBarra(REDIRIGIDAS.get(route) ?? (route === NOT_FOUND.route ? '/404' : route));
    if (canonico !== esperado) {
      throw new Error(`canónico ${canonico}, se esperaba ${esperado}`);
    }
    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(outPath, html, 'utf8');

    const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
    console.log(`  ✔ ${route.padEnd(42)} ${kb.padStart(4)} kB  ld+json:${hasJsonLd ? 'yes' : 'NO'}  h1:"${h1.slice(0, 40)}"`);
  } catch (err) {
    failures++;
    console.error(`  ✘ ${route.padEnd(42)} ${err.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
server.close();

if (failures) {
  console.error(`\nPrerender failed for ${failures} route(s).`);
  process.exit(1);
}
console.log(`\nPrerendered ${ROUTES.length} routes + ${NOT_FOUND.out} into ${DIST}/`);

/**
 * El sitemap se genera aquí, a partir del mismo ROUTES que se acaba de
 * prerenderizar, y no como fichero estático. Escrito a mano, los dos listados
 * divergen en cuanto se añade una página: el sitemap acabaría anunciando
 * rutas que no existen, u omitiendo las nuevas.
 *
 * Las rutas redirigidas quedan fuera a propósito: sirven el contenido de otra
 * página y su canónico apunta a ella. Anunciar en el sitemap una URL que canonicaliza a
 * otra es pedirle al buscador que ignore lo que le acabas de dar.
 */
const ORIGIN = 'https://datalentsolutions.com';
const hoy = new Date().toISOString().slice(0, 10);
// Una oferta cerrada conserva su página, para quien llegue desde un enlace
// antiguo, pero deja de anunciarse.
const cerradas = new Set(OFFERS.filter((offer) => !isOpen(offer, hoy)).map((offer) => `/ofertas/${offer.id}`));
const enSitemap = ROUTES.filter((r) => !REDIRIGIDAS.has(r) && !cerradas.has(r));

const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  enSitemap
    .map((r) => `  <url>\n    <loc>${ORIGIN}${r === '/' ? '/' : `${r}/`}</loc>\n    <lastmod>${hoy}</lastmod>\n  </url>`)
    .join('\n') +
  '\n</urlset>\n';

await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8');
console.log(
  `Sitemap con ${enSitemap.length} URLs (${REDIRIGIDAS.size} redirigidas y ${cerradas.size} ofertas cerradas excluidas) en ${DIST}/sitemap.xml`,
);
