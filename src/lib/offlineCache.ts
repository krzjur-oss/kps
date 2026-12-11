export interface OfflineCacheEntrySummary {
  name: string;
  entryCount: number;
  category: 'app' | 'osm-tiles' | 'other';
}

export interface StorageEstimateInfo {
  supported: boolean;
  usageBytes: number | null;
  quotaBytes: number | null;
}

export interface OfflineCachePreview {
  supported: boolean;
  caches: OfflineCacheEntrySummary[];
  totalEntries: number;
  estimate: StorageEstimateInfo;
}

export interface OfflineCacheClearResult {
  supported: boolean;
  deletedCacheNames: string[];
  deletedEntries: number;
  settingsPreserved: true;
}

function classifyCacheName(name: string): OfflineCacheEntrySummary['category'] {
  if (name === 'osm-tiles' || name.startsWith('osm-tiles')) {
    return 'osm-tiles';
  }
  if (
    name.startsWith('workbox-') ||
    name.startsWith('vite-pwa') ||
    name.includes('precache')
  ) {
    return 'app';
  }
  return 'other';
}

function isManagedAppCache(name: string): boolean {
  const category = classifyCacheName(name);
  return category === 'app' || category === 'osm-tiles';
}

export async function getStorageEstimate(): Promise<StorageEstimateInfo> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.storage &&
      typeof navigator.storage.estimate === 'function'
    ) {
      const est = await navigator.storage.estimate();
      return {
        supported: true,
        usageBytes: typeof est.usage === 'number' && Number.isFinite(est.usage) ? est.usage : null,
        quotaBytes: typeof est.quota === 'number' && Number.isFinite(est.quota) ? est.quota : null,
      };
    }
  } catch {
    // Opcjonalna diagnostyka — brak wsparcia lub błąd przeglądarki nie przerywa działania
  }
  return {
    supported: false,
    usageBytes: null,
    quotaBytes: null,
  };
}

export async function getOfflineCachePreview(): Promise<OfflineCachePreview> {
  const estimate = await getStorageEstimate();

  if (typeof window === 'undefined' || !('caches' in window) || !window.caches) {
    return {
      supported: false,
      caches: [],
      totalEntries: 0,
      estimate,
    };
  }

  try {
    const allNames = await window.caches.keys();
    const managedNames = allNames.filter(isManagedAppCache);
    const summaries: OfflineCacheEntrySummary[] = [];
    let totalEntries = 0;

    for (const name of managedNames) {
      try {
        const cache = await window.caches.open(name);
        const keys = await cache.keys();
        summaries.push({
          name,
          entryCount: keys.length,
          category: classifyCacheName(name),
        });
        totalEntries += keys.length;
      } catch {
        summaries.push({
          name,
          entryCount: 0,
          category: classifyCacheName(name),
        });
      }
    }

    return {
      supported: true,
      caches: summaries,
      totalEntries,
      estimate,
    };
  } catch {
    return {
      supported: false,
      caches: [],
      totalEntries: 0,
      estimate,
    };
  }
}

export async function clearOfflineCaches(): Promise<OfflineCacheClearResult> {
  if (typeof window === 'undefined' || !('caches' in window) || !window.caches) {
    return {
      supported: false,
      deletedCacheNames: [],
      deletedEntries: 0,
      settingsPreserved: true,
    };
  }

  const deletedCacheNames: string[] = [];
  let deletedEntries = 0;

  try {
    const allNames = await window.caches.keys();
    const managedNames = allNames.filter(isManagedAppCache);

    for (const name of managedNames) {
      let entryCount = 0;
      try {
        const cache = await window.caches.open(name);
        const keys = await cache.keys();
        entryCount = keys.length;
      } catch {
        entryCount = 0;
      }

      const deleted = await window.caches.delete(name);
      if (deleted) {
        deletedCacheNames.push(name);
        deletedEntries += entryCount;
      }
    }
  } catch {
    // Nie przerywaj; nie dotykaj localStorage
  }

  return {
    supported: true,
    deletedCacheNames,
    deletedEntries,
    settingsPreserved: true,
  };
}
