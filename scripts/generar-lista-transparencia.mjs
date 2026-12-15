/**
 * Genera la lista descargable de transparencia retributiva (PDF, una página A4)
 * a partir de scripts/lista-transparencia.html, con el símbolo de
 * src/assets/logo-simbolo.svg y las fuentes de la propia web.
 *
 *   npm run lista
 *
 * Salida: src/assets/guias/lista-transparencia-retributiva.pdf
 * Si el PDF sale con más de una página, el script falla: hay que acortar texto.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = join(RAIZ, 'scripts/lista-transparencia.html');
const SALIDA = join(RAIZ, 'src/assets/guias/lista-transparencia-retributiva.pdf');

const simbolo = (await readFile(join(RAIZ, 'src/assets/logo-simbolo.svg'), 'utf8'))
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\s(role|aria-label)="[^"]*"/g, '')
  .replace('<svg', '<svg aria-hidden="true"');
const plantilla = (await readFile(HTML, 'utf8')).replace('<!--LOGO-->', simbolo);

// Se escribe junto a la plantilla para que las rutas de las fuentes funcionen.
const temporal = join(RAIZ, 'scripts/.lista-transparencia.tmp.html');
await writeFile(temporal, plantilla);

const navegador = await puppeteer.launch({ headless: true });
try {
  const pagina = await navegador.newPage();
  await pagina.goto(pathToFileURL(temporal).href, { waitUntil: 'networkidle0' });
  await pagina.evaluateHandle('document.fonts.ready');
  const pdf = await pagina.pdf({
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
  });
  const paginas = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (paginas !== 1) throw new Error(`La lista ocupa ${paginas} páginas: tiene que caber en una.`);
  await mkdir(dirname(SALIDA), { recursive: true });
  await writeFile(SALIDA, pdf);
  console.log(`Lista generada: ${SALIDA} (${Math.round(pdf.length / 1024)} kB, 1 página)`);
} finally {
  await navegador.close();
  await import('node:fs/promises').then(({ rm }) => rm(temporal, { force: true }));
}
