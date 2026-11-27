// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

// Replace with the live domain once DNS points at Vercel. Used for canonical URLs.
const SITE = 'https://adekolme.com';

export default defineConfig({
  site: SITE,
  integrations: [
    icon({
      // Only the Phosphor Light icons actually used, so the build does not pull
      // in the full Phosphor set. Names are listed without the "ph:" prefix.
      include: {
        ph: [
          'arrow-left-light',
          'arrow-right-light',
          'arrow-up-right-light',
          'bank-light',
          'battery-empty-light',
          'blueprint-light',
          'buildings-light',
          'cell-tower-light',
          'chalkboard-teacher-light',
          'copy-light',
          'device-mobile-light',
          'download-simple-light',
          'envelope-simple-light',
          'fingerprint-light',
          'flame-light',
          'headset-light',
          'key-light',
          'lightning-light',
          'lock-key-light',
          'lock-light',
          'lock-simple-light',
          'map-pin-light',
          'moon-light',
          'package-light',
          'phone-light',
          'play-light',
          'seal-check-light',
          'storefront-light',
          'sun-light',
          'truck-light',
          'wifi-slash-light',
          'wrench-light',
          'x-light',
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // three.js is loaded lazily after first paint; its chunk is allowed to be large.
      chunkSizeWarningLimit: 900,
    },
    server: {
      watch: {
        ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/.astro/**'],
      },
    },
  },
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false },
});
