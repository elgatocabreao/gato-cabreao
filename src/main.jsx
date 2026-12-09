import './polyfills.js';
import React from 'react'
import ReactDOM from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register';
import App from './App'
import AvisoActualizacion from './AvisoActualizacion.jsx';
import './index.css'

// ---------- Actualización de la app (PWA) ----------
// - Busca versión nueva al abrir, al volver a la app y cada 30 min.
// - Si la versión nueva llega en los primeros segundos desde que abres la app, se aplica sola.
// - Si ya llevabas rato usándola, sale un aviso con botón "Actualizar" (no se pierde lo que escribes).
const VENTANA_AUTO_MS = 15000;
const REVISION_MS = 30 * 60 * 1000;
const ENTRE_REVISIONES_MS = 60 * 1000;

let visibleDesde = Date.now();
let ultimaRevision = 0;

const actualizarApp = registerSW({
  immediate: true,
  onNeedRefresh() {
    if (!document.hidden && Date.now() - visibleDesde < VENTANA_AUTO_MS) {
      actualizarApp(true);
      return;
    }
    window.__pwaPendiente = true;
    window.dispatchEvent(new Event('pwa-actualizacion'));
  },
  onRegisteredSW(_url, registro) {
    if (!registro) return;
    const buscar = () => {
      if (document.hidden || !navigator.onLine) return;
      if (Date.now() - ultimaRevision < ENTRE_REVISIONES_MS) return;
      ultimaRevision = Date.now();
      registro.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', buscar);
    setInterval(buscar, REVISION_MS);
  },
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  visibleDesde = Date.now();
  // Si la versión nueva ya estaba esperando mientras la app estaba en segundo plano, se aplica al volver
  if (window.__pwaPendiente) actualizarApp(true);
});

// Limpia la caché del service worker antiguo hecho a mano (ya no existe)
try { if ('caches' in window) caches.delete('cgt-bus-v2'); } catch { /* sin caché */ }

// ---------- Trozo de código que ya no existe tras un despliegue ----------
// Si la página vieja intenta cargar una pantalla (import dinámico) que ya no está en el servidor,
// se recarga una sola vez para coger la versión nueva en vez de enseñar un error.
const CLAVE_RECARGA = 'recarga_por_chunk';
window.addEventListener('vite:preloadError', (evento) => {
  evento.preventDefault();
  try {
    if (sessionStorage.getItem(CLAVE_RECARGA) === '1') return;
    sessionStorage.setItem(CLAVE_RECARGA, '1');
  } catch { /* sin almacenamiento: se recarga igualmente una vez */ }
  window.location.reload();
});
window.addEventListener('load', () => {
  setTimeout(() => { try { sessionStorage.removeItem(CLAVE_RECARGA); } catch { /* nada */ } }, 10000);
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <AvisoActualizacion onActualizar={() => actualizarApp(true)} />
  </React.StrictMode>,
)
