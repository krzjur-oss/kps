import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync, readFileSync } from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const pkg = JSON.parse(
  readFileSync(path.resolve(__dirname, 'package.json'), 'utf8')
) as { version: string };

function normalizeBase(raw?: string): string {
  const value = raw?.trim();
  if (!value || value === './') {
    return './';
  }
  const withLeadingSlash = value.startsWith('/') ? value : `/${value}`;
  return `${withLeadingSlash.replace(/\/+$/, '')}/`;
}

// Dla hostingu w podścieżce ustaw VITE_BASE_URL (np. '/krainy-pisma/'); domyślnie './' (GitHub Actions przekazuje base_path automatycznie).
const APP_BASE = normalizeBase(process.env.VITE_BASE_URL);

function collectRelativePaths(rootDir: string, currentDir = rootDir): string[] {
  if (!existsSync(currentDir)) return [];
  const entries = readdirSync(currentDir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    results.push(relPath);
    if (entry.isDirectory()) {
      results.push(...collectRelativePaths(rootDir, fullPath));
    }
  }
  return results;
}

function verifyDistCleanPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'verify-dist-clean',
    enforce: 'post',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const files = collectRelativePaths(outDir);
      const forbiddenPatterns = [
        /^assets\/aistudio(\/|$)/i,
        /(^|\/)Biblia[^/]*\.md$/i,
        /(^|\/)[^/]*Prompt[^/]*\.md$/i,
        /(^|\/)Screenshot_[^/]+$/i,
      ];
      const violations = files.filter((rel) =>
        forbiddenPatterns.some((pattern) => pattern.test(rel))
      );
      if (violations.length > 0) {
        throw new Error(
          `Build przerwany: katalog dist/ zawiera niedozwolone zasoby redakcyjne/robocze: ${violations.join(', ')}`
        );
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: APP_BASE,
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: APP_BASE,
          name: 'Krainy Pisma Świętego — Interaktywny Atlas Biblijny',
          short_name: 'Krainy Pisma Świętego',
          description: 'Interaktywny atlas biblijny przedstawiający trasy i wydarzenia Starego i Nowego Testamentu.',
          lang: 'pl',
          theme_color: '#5a5a40',
          background_color: '#fdfbf7',
          display: 'standalone',
          start_url: APP_BASE,
          scope: APP_BASE,
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: 'icon.svg',
              sizes: '48x48 72x72 96x96 128x128 192x192 256x256 384x384 512x512',
              type: 'image/svg+xml',
              purpose: 'any',
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          runtimeCaching: [
            {
              // Zgodnie z OSM Tile Usage Policy przechowujemy jedynie ograniczoną liczbę odwiedzonych kafli (brak masowego pobierania).
              // Warstwa Esri World Imagery nie jest cache'owana offline i jest domyślnie wyłączona do czasu potwierdzenia licencji.
              urlPattern: /^https:\/\/tile\.openstreetmap\.org\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'osm-tiles',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 60 * 60 * 24 * 14, // 14 dni
                },
                cacheableResponse: {
                  statuses: [200],
                },
              },
            },
          ],
        },
      }),
      verifyDistCleanPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
