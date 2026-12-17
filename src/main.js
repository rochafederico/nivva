// src/main.js
import './styles/main.scss';
import './styles/mobile-pwa.css';
import { initDB } from './shared/database/initDB.js';
import routes, { redirectFor } from './routes.js';
import AppHeader from './layout/AppHeader.js';
import ResumenHeader from './layout/ResumenHeader.js';
import { cargarMonedas } from './features/monedas/monedasRepository.js';
import { iniciarAvisos } from './layout/avisosInicio.js';
import { createRouteRenderer } from './shared/routeRenderer.js';

function shouldRegisterServiceWorker() {
    const { protocol, hostname } = window.location;
    const isLocalhost = hostname === 'localhost' || hostname === '[::1]' || /^127\./.test(hostname);
    return protocol === 'https:' && !isLocalhost;
}

if ('serviceWorker' in navigator && shouldRegisterServiceWorker()) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
            // SW no disponible — la app funciona sin capacidad offline
        });
    }, { once: true });
}

// Wrapper para el contenido principal
document.body.appendChild(AppHeader());
document.body.classList.add('bg-body-tertiary');

// Vista única: sin barra inferior ni lateral, el contenido ocupa todo el ancho
const layoutContainer = document.createElement('div');
layoutContainer.id = 'app-layout';
layoutContainer.className = 'min-vh-100';

const mainArea = document.createElement('main');

const wrapper = document.createElement('div');
wrapper.id = 'app-wrapper';
wrapper.className = 'container-xl my-4 p-4 rounded-4 bg-body shadow-sm';

// Global title row: page title + month selector + subtitle
const pageHeader = ResumenHeader();
wrapper.appendChild(pageHeader);

// Contenedor para rutas dinámicas
const app = document.createElement('div');
app.id = 'app';
app.className = 'mt-3';
wrapper.appendChild(app);

const mountRoute = createRouteRenderer(app);

mainArea.appendChild(wrapper);
layoutContainer.appendChild(mainArea);

document.body.appendChild(layoutContainer);

// Initialize the IndexedDB and only after DB is ready render the initial route
initDB().then(async (db) => {
    window.db = db;
    // Spec 007: las monedas se leen antes de dibujar, para que cada cifra salga con su signo.
    await cargarMonedas().catch((err) => console.warn('No se pudieron cargar las monedas:', err));
    renderRoute(window.location.pathname);
    iniciarAvisos();
});


// Ruta montada: los cambios de query string (?vista=) los maneja la propia página.
let currentPath = null;

function renderRoute(path) {
  // Rutas anteriores (/ingresos, /gastos, /gastos/deudas) → pestaña de la vista única
  const redirect = redirectFor(path);
  if (redirect) {
    window.history.replaceState({}, '', redirect);
    path = window.location.pathname;
  }

  currentPath = path;
  const route = routes.find(r => r.path === path)
    || routes.find(r => r.path === '/')
    || routes[0];

  if (pageHeader.update) {
    pageHeader.update({ title: route.title, subtitle: route.subtitle });
  }
  const Component = route.component;
  const node = typeof Component === 'function' ? Component() : Component;
  mountRoute(node);
}

window.addEventListener('popstate', () => {
  if (window.location.pathname !== currentPath) {
    renderRoute(window.location.pathname);
  }
});

// Note: initial renderRoute is triggered after DB init above
