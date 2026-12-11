// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { getOfflineCachePreview, clearOfflineCaches } from './offlineCache';
import AboutDialog from '../components/AboutDialog';

function installMockCaches(initial: Record<string, string[]>) {
  const store = new Map<string, string[]>(Object.entries(initial));
  const cachesMock = {
    keys: vi.fn(async () => Array.from(store.keys())),
    open: vi.fn(async (name: string) => {
      const items = store.get(name) || [];
      return {
        keys: vi.fn(async () => items.map((url) => ({ url } as Request))),
      } as unknown as Cache;
    }),
    delete: vi.fn(async (name: string) => store.delete(name)),
    has: vi.fn(async (name: string) => store.has(name)),
    match: vi.fn(async () => undefined),
  };

  Object.defineProperty(window, 'caches', {
    configurable: true,
    writable: true,
    value: cachesMock,
  });

  return store;
}

describe('offlineCache i czyszczenie pamięci offline w AboutDialog', () => {
  const originalCachesDescriptor = Object.getOwnPropertyDescriptor(window, 'caches');
  const originalStorageDescriptor = Object.getOwnPropertyDescriptor(navigator, 'storage');

  beforeEach(() => {
    cleanup();
    localStorage.clear();
    if (!Element.prototype.scrollIntoView) {
      Element.prototype.scrollIntoView = vi.fn();
    }
  });

  afterEach(() => {
    if (originalCachesDescriptor) {
      Object.defineProperty(window, 'caches', originalCachesDescriptor);
    } else {
      // @ts-expect-error usunięcie mocka caches
      delete window.caches;
    }
    if (originalStorageDescriptor) {
      Object.defineProperty(navigator, 'storage', originalStorageDescriptor);
    }
  });

  it('podgląda i usuwa wyłącznie zasoby aplikacji/OSM z Cache Storage, zachowując ustawienia localStorage i obsługując brak storage.estimate', async () => {
    localStorage.setItem('gospel_map_tutorial_seen', 'true');
    localStorage.setItem('gospel_map_voice_uri', 'Zosia');

    const store = installMockCaches({
      'workbox-precache-v2-https://example.com/': ['/index.html', '/assets/app.js'],
      'osm-tiles': ['https://tile.openstreetmap.org/8/150/100.png'],
      'obcy-cache-uzytkownika': ['/inne'],
    });

    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: undefined,
    });

    const preview = await getOfflineCachePreview();
    expect(preview.supported).toBe(true);
    expect(preview.caches.map((c) => c.name)).toEqual([
      'workbox-precache-v2-https://example.com/',
      'osm-tiles',
    ]);
    expect(preview.totalEntries).toBe(3);
    expect(preview.estimate.supported).toBe(false);

    const result = await clearOfflineCaches();
    expect(result).toEqual({
      supported: true,
      deletedCacheNames: ['workbox-precache-v2-https://example.com/', 'osm-tiles'],
      deletedEntries: 3,
      settingsPreserved: true,
    });

    expect(store.has('obcy-cache-uzytkownika')).toBe(true);
    expect(localStorage.getItem('gospel_map_tutorial_seen')).toBe('true');
    expect(localStorage.getItem('gospel_map_voice_uri')).toBe('Zosia');
  });

  it('pokazuje podgląd i potwierdzenie przed wyczyszczeniem cache w zakładce Dane i licencje', async () => {
    localStorage.setItem('gospel_map_voice_uri', 'Paulina');
    installMockCaches({
      'workbox-precache-v2': ['/index.html'],
      'osm-tiles': ['https://tile.openstreetmap.org/8/152/104.png'],
    });

    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: {
        estimate: vi.fn(async () => ({ usage: 204800, quota: 10485760 })),
      },
    });

    render(<AboutDialog onClose={vi.fn()} />);

    fireEvent.click(document.getElementById('about-tab-privacy')!);

    await waitFor(() => {
      expect(screen.getByText(/Zasoby wykryte w Cache Storage \(2 wpisów\)/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/200\.0 KB \/ 10\.00 MB/i)).toBeInTheDocument();

    fireEvent.click(document.getElementById('about-clear-offline-cache-btn')!);
    expect(document.getElementById('about-offline-cache-confirm-box')).toBeInTheDocument();
    expect(screen.getByText(/Zapamiętane ustawienia w/i)).toBeInTheDocument();

    fireEvent.click(document.getElementById('about-confirm-clear-cache-btn')!);

    await waitFor(() => {
      expect(document.getElementById('about-offline-cache-cleared-msg')).toBeInTheDocument();
    });

    expect(localStorage.getItem('gospel_map_voice_uri')).toBe('Paulina');
  });
});
