import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SERVICES, servicePath } from './shared/content/services';
import { PAY_GUIDE } from './shared/content/pay-transparency-guide';
import { OFFER_GUIDE } from './shared/content/job-offer-guide';
import { LEGAL_PAGES, PRIVACY_POLICY, isLegalPageReady } from './shared/content/legal';
import { environment } from '../environments/environment';

const routes: Routes = [
  // La portada vive en "/", no en "/home". Antes la raíz redirigía a /home:
  // la URL que veía y compartía el visitante era /home mientras el canónico
  // decía "/", y el enlace "Inicio" de la cabecera nunca se marcaba como
  // activo porque compara con "/". /home se conserva como redirección para
  // no romper los enlaces que ya circulan.
  { path: '', pathMatch: 'full', component: HomeComponent },
  { path: 'home', pathMatch: 'full', redirectTo: '' },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq.component').then((m) => m.FaqComponent),
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'servicios',
    loadComponent: () =>
      import('./pages/services/services-hub/services-hub.component').then(
        (m) => m.ServicesHubComponent,
      ),
  },
  // Una página por servicio: /nexum, /praxis y /norma (21 dic. 2026).
  // prerender.mjs las saca de la misma lista.
  ...SERVICES.map((service) => ({
    path: servicePath(service.id).slice(1),
    loadComponent: () =>
      import('./pages/services/service-detail/service-detail.component').then(
        (m) => m.ServiceDetailComponent,
      ),
    data: { service: service.id },
  })),
  // Direcciones anteriores al 21 dic. 2026. Siguen funcionando.
  ...SERVICES.map((service) => ({
    path: `servicios/${service.id}`,
    pathMatch: 'full' as const,
    redirectTo: servicePath(service.id),
  })),
  { path: 'por-que-datalent', pathMatch: 'full', redirectTo: '/sobre-gema' },
  { path: 'privacidad', pathMatch: 'full', redirectTo: PRIVACY_POLICY.path },
  // Las cinco páginas de práctica se retiraron en dic. 2026 con el cambio a
  // Nexum, Praxis y Norma. Sus direcciones llevan al servicio más cercano para
  // no romper los enlaces que ya circulan ni los resultados del buscador.
  // prerender.mjs genera un HTML para cada una, con canónico a su destino.
  { path: 'servicios/gobernanza-ia', pathMatch: 'full', redirectTo: '/norma' },
  { path: 'servicios/compensacion-total-rewards', pathMatch: 'full', redirectTo: '/norma' },
  { path: 'servicios/people-analytics', pathMatch: 'full', redirectTo: '/praxis' },
  { path: 'servicios/agentic-ai-rrhh', pathMatch: 'full', redirectTo: '/servicios' },
  { path: 'servicios/workforce-intelligence', pathMatch: 'full', redirectTo: '/servicios' },
  // Guías descargables: resumen de cada guía y sus listas en PDF (dic. 2026).
  {
    path: 'guias',
    pathMatch: 'full',
    loadComponent: () =>
      import('./pages/guides/guides-index/guides-index.component').then(
        (m) => m.GuidesIndexComponent,
      ),
  },
  // Guía práctica de transparencia retributiva (dic. 2026).
  {
    path: PAY_GUIDE.path.slice(1),
    loadComponent: () =>
      import('./pages/guides/pay-transparency/pay-transparency-guide.component').then(
        (m) => m.PayTransparencyGuideComponent,
      ),
  },
  // Guía práctica: qué debe llevar una oferta de empleo (dic. 2026).
  {
    path: OFFER_GUIDE.path.slice(1),
    loadComponent: () =>
      import('./pages/guides/job-offer/job-offer-guide.component').then(
        (m) => m.JobOfferGuideComponent,
      ),
  },
  {
    path: 'ofertas',
    loadComponent: () =>
      import('./pages/offers/offers-list/offers-list.component').then((m) => m.OffersListComponent),
  },
  {
    path: 'ofertas/:id',
    loadComponent: () =>
      import('./pages/offers/offer-detail/offer-detail.component').then((m) => m.OfferDetailComponent),
  },
  {
    path: 'sobre-gema',
    loadComponent: () =>
      import('./pages/about-gema/about-gema.component').then((m) => m.AboutGemaComponent),
  },
  // Confianza se retiró el 22 dic. 2026 (decisión de Gema). Las dudas sobre
  // datos e IA las responde la página de preguntas.
  { path: 'confianza', pathMatch: 'full', redirectTo: '/faq' },
  // Aviso legal, privacidad y cookies (dic. 2026): una página cada uno, con
  // el texto en shared/content/legal.ts. En producción solo existen las que
  // no tienen datos pendientes; en la vista previa se ven todas.
  ...LEGAL_PAGES.filter((page) => environment.showPending || isLegalPageReady(page)).map((page) => ({
    path: page.path.slice(1),
    data: { page },
    loadComponent: () =>
      import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent),
  })),
  // Una URL que no existe muestra una página de error con salidas, no la
  // portada. Redirigir todo a "/" hacía que un enlace roto pareciera
  // funcionar: el visitante aterrizaba en Home sin saber que lo que buscaba
  // no estaba, y para un buscador cada URL inventada era una copia de la
  // portada (un "soft 404").
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];

@NgModule({
  imports: [
    // Sin scrollPositionRestoration, Angular conserva el scroll entre rutas:
    // pulsar una tarjeta al final de Home abría la página de destino a media
    // altura. 'enabled' sube arriba en cada navegación y restaura la posición
    // al volver atrás. anchorScrolling hace que un enlace con ancla baje a
    // ella (p. ej. los antiguos /servicios#norma, que llevan a su tarjeta).
    //
    // initialNavigation 'enabledBlocking': Angular no pinta nada hasta haber
    // resuelto la primera ruta, incluida la descarga de su chunk. Sin esto,
    // en cualquier página que no fuera Home pasaba lo siguiente: el HTML
    // prerenderizado se veía bien, Angular arrancaba y lo sustituía por
    // cabecera + <main> vacío + pie (el pie subía hasta arriba), y cuando
    // llegaba el chunk de la página el pie volvía a bajar. Medido con
    // Lighthouse en móvil: CLS de 0,93 (el umbral de "bueno" es 0,1) y LCP
    // de 5,4 s en Contacto y las páginas de servicio, frente a
    // CLS 0 en Home, que no carga chunk. Ahora el HTML prerenderizado sigue
    // en pantalla hasta que la página completa está lista para sustituirlo.
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
      initialNavigation: 'enabledBlocking',
    }),
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

