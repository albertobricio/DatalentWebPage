// Fuerza HTTPS en datalentsolutions.com mientras «Enforce HTTPS» siga
// apagado en GitHub Pages (solo puede activarlo quien administra el
// repositorio). No es una redirección 301 del servidor: la hace el navegador
// al cargar la página. Cuando se active la opción en GitHub, este archivo se
// puede borrar junto con su <script> en index.html.
if (location.protocol === 'http:' && /(^|\.)datalentsolutions\.com$/.test(location.hostname)) {
  location.replace('https://' + location.host + location.pathname + location.search + location.hash);
}
