import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
// Importamos la versión del package.json
import { version } from './package.json' with { type: 'json' };

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // 'prompt': la actualización la gestiona src/main.jsx (se aplica sola al abrir la app,
      // o con un aviso si el usuario ya estaba usándola). Evita recargas a mitad de una tarea.
      registerType: 'prompt',
      devOptions: {
        enabled: false
      },
      manifest: {
        name: 'CGT Bus Salamanca',
        short_name: 'CGT Bus',
        description: 'Sección Sindical - Salamanca de Transportes',
        theme_color: '#0a0204',
        background_color: '#0a0204',
        display: 'standalone',
        icons: [
          {
            src: '/cgt-loading.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/cgt-loading.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/cgt-loading.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,gif,webp,woff,woff2,ttf,eot}'],
        // El service worker nuevo toma el control en cuanto se activa y limpia las versiones antiguas
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/nominacgt\.netlify\.app\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'nomina-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 días
              }
            }
          }
        ]
      }
    })
  ],
  // ★ CAMBIO IMPORTANTE: Usamos import.meta.env en lugar de __APP_VERSION__
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(version)
  }
});