import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';

// Configuration PWA améliorée : précache et règles runtime pour hors-ligne
const pwaOpt: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  injectRegister: 'auto',
  includeAssets: [
    'favicon.ico',
    'robots.txt',
    'apple-touch-icon.png',
    'logo-192.png',
    'logo-512.png',
    'maskable-logo.png',
  ],
  workbox: {
    cleanupOutdatedCaches: true,
    skipWaiting: true,
    clientsClaim: true,
    globPatterns: ['**/*.{js,css,html,png,jpg,svg,ico,json}'],
    // Pré-cache explicite d'une feuille Google Fonts pour éviter l'erreur no-response
    additionalManifestEntries: [
      {
        url: 'https://fonts.googleapis.com/css2?family=Anek+Malayalam:wght@400;500;600;700;800&display=swap',
        revision: 'v1',
      },
    ],
    runtimeCaching: [
      {
        // Google Fonts stylesheets (CSS)
        urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*$/i,
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'google-fonts-stylesheets',
          expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
      {
        // Google Fonts font files
        urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*$/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'google-fonts-webfonts',
          expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // Images and icons
        urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/i,
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'image-cache',
          expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
      {
        // API requests: prefer network, fallback to cache
        urlPattern: /\/api\/.*/i,
        handler: 'NetworkFirst',
        options: {
          cacheName: 'api-cache',
          networkTimeoutSeconds: 10,
          expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
        },
      },
    ],
  },
  devOptions: {
    enabled: false,
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA(pwaOpt)],
  server: {
    port: 5002,
  },
});
