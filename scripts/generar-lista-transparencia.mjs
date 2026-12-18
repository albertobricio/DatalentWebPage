/**
 * Genera las listas descargables de las guías (PDF, una página A4 cada una)
 * a partir de sus plantillas en scripts/ (ver LISTAS), con el símbolo de
 * src/assets/logo-simbolo.svg y las fuentes de la propia web.
 *
 *   npm run lista
 *
 * Salida: src/assets/guias/*.pdf
 * Si el PDF sale con más de una página, el script falla: hay que acortar texto.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
// Cada lista: plantilla HTML y PDF de salida.
const LISTAS = [
  { html: 'scripts/lista-transparencia.html', salida: 'src/assets/guias/lista-transparencia-retributiva.pdf' },
  { html: 'scripts/lista-oferta-de-empleo.html', salida: 'src/assets/guias/lista-oferta-de-empleo.pdf' },
];

const simbolo = (await readFile(join(RAIZ, 'src/assets/logo-simbolo.svg'), 'utf8'))
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\s(role|aria-label)="[^"]*"/g, '')
  .replace('<svg', '<svg aria-hidden="true"');

const navegador = await puppeteer.launch({ headless: true });
try {
  for (const lista of LISTAS) {
    const plantilla = (await readFile(join(RAIZ, lista.html), 'utf8')).replace('<!--LOGO-->', simbolo);
    // Se escribe junto a la plantilla para que las rutas de las fuentes funcionen.
    const temporal = join(RAIZ, 'scripts/.lista.tmp.html');
    await writeFile(temporal, plantilla);
    const pagina = await navegador.newPage();
    await pagina.goto(pathToFileURL(temporal).href, { waitUntil: 'networkidle0' });
    await pagina.evaluateHandle('document.fonts.ready');
    const pdf = await pagina.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
    });
    await pagina.close();
    await rm(temporal, { force: true });
    const paginas = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (paginas !== 1) throw new Error(`${lista.html} ocupa ${paginas} páginas: tiene que caber en una.`);
    const salida = join(RAIZ, lista.salida);
    await mkdir(dirname(salida), { recursive: true });
    await writeFile(salida, pdf);
    console.log(`Lista generada: ${lista.salida} (${Math.round(pdf.length / 1024)} kB, 1 página)`);
  }
} finally {
  await navegador.close();
}
