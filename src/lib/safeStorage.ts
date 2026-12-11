export const APP_STORAGE_KEYS = [
  'gospel_map_tutorial_seen',
  'gospel_map_about_seen',
  'gospel_map_voice_uri',
] as const;

export type SafeStorageKey = (typeof APP_STORAGE_KEYS)[number];

export type StorageFailureReason =
  | 'invalid_key'
  | 'invalid_value'
  | 'unavailable'
  | 'security_error'
  | 'quota_exceeded'
  | 'unknown';

export interface SafeStorageWriteResult {
  persisted: boolean;
  reason?: StorageFailureReason;
}

const ALLOWED_KEY_SET = new Set<string>(APP_STORAGE_KEYS);
const MAX_VOICE_URI_LENGTH = 256;

const memoryFallback = new Map<SafeStorageKey, string>();
let lastWritePersistedState = false;

function isAllowedKey(key: string): key is SafeStorageKey {
  return ALLOWED_KEY_SET.has(key);
}

function sanitizeAndValidateValue(key: SafeStorageKey, value: unknown): string | null {
  if (typeof value !== 'string') return null;

  if (key === 'gospel_map_tutorial_seen' || key === 'gospel_map_about_seen') {
    return value === 'true' ? 'true' : null;
  }

  if (key === 'gospel_map_voice_uri') {
    const trimmed = value.trim();
    if (trimmed.length === 0 || trimmed.length > MAX_VOICE_URI_LENGTH) {
      return null;
    }
    if (/[\x00-\x1f\x7f<>]/.test(trimmed)) {
      return null;
    }
    return trimmed;
  }

  return null;
}

function classifyStorageError(err: unknown): StorageFailureReason {
  if (err && typeof err === 'object' && 'name' in err) {
    const name = String((err as { name?: unknown }).name);
    if (name === 'SecurityError') return 'security_error';
    if (name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED') {
      return 'quota_exceeded';
    }
  }
  return 'unknown';
}

function getLocalStorageSafely(): { storage: Storage | null; reason?: StorageFailureReason } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { storage: null, reason: 'unavailable' };
    }
    return { storage: window.localStorage };
  } catch (err) {
    return { storage: null, reason: classifyStorageError(err) };
  }
}

export const safeStorage = {
  isAllowedKey(key: string): key is SafeStorageKey {
    return isAllowedKey(key);
  },

  isPersistent(): boolean {
    const { storage } = getLocalStorageSafely();
    if (!storage) return false;
    try {
      const probeKey = '__kps_storage_probe__';
      storage.setItem(probeKey, '1');
      storage.removeItem(probeKey);
      return true;
    } catch {
      return false;
    }
  },

  wasLastWritePersisted(): boolean {
    return lastWritePersistedState;
  },

  get(key: SafeStorageKey): string | null {
    if (!isAllowedKey(key)) {
      return null;
    }

    const { storage } = getLocalStorageSafely();
    if (storage) {
      try {
        const raw = storage.getItem(key);
        if (raw !== null) {
          const validated = sanitizeAndValidateValue(key, raw);
          if (validated !== null) {
            return validated;
          }
          storage.removeItem(key);
        }
      } catch {
        // Fallback do pamięci poniżej
      }
    }

    const memVal = memoryFallback.get(key);
    return memVal !== undefined ? sanitizeAndValidateValue(key, memVal) : null;
  },

  set(key: SafeStorageKey, value: string): SafeStorageWriteResult {
    if (!isAllowedKey(key)) {
      lastWritePersistedState = false;
      return { persisted: false, reason: 'invalid_key' };
    }

    const validated = sanitizeAndValidateValue(key, value);
    if (validated === null) {
      lastWritePersistedState = false;
      return { persisted: false, reason: 'invalid_value' };
    }

    memoryFallback.set(key, validated);

    const { storage, reason } = getLocalStorageSafely();
    if (!storage) {
      lastWritePersistedState = false;
      return { persisted: false, reason: reason ?? 'unavailable' };
    }

    try {
      storage.setItem(key, validated);
      lastWritePersistedState = true;
      return { persisted: true };
    } catch (err) {
      lastWritePersistedState = false;
      return { persisted: false, reason: classifyStorageError(err) };
    }
  },

  remove(key: SafeStorageKey): boolean {
    if (!isAllowedKey(key)) return false;
    memoryFallback.delete(key);

    const { storage } = getLocalStorageSafely();
    if (!storage) return false;

    try {
      storage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  clearAppStorage(): number {
    let removedFromLocalStorage = 0;
    for (const key of APP_STORAGE_KEYS) {
      memoryFallback.delete(key);
      const { storage } = getLocalStorageSafely();
      if (!storage) continue;
      try {
        if (storage.getItem(key) !== null) {
          removedFromLocalStorage += 1;
        }
        storage.removeItem(key);
      } catch {
        // Ignoruj błąd pojedynczego klucza; nigdy nie wywołuj localStorage.clear()
      }
    }
    return removedFromLocalStorage;
  },

  listSavedAppKeys(): Array<{ key: SafeStorageKey; value: string; persistent: boolean }> {
    const persistent = this.isPersistent();
    const items: Array<{ key: SafeStorageKey; value: string; persistent: boolean }> = [];
    for (const key of APP_STORAGE_KEYS) {
      const val = this.get(key);
      if (val !== null) {
        items.push({ key, value: val, persistent });
      }
    }
    return items;
  },

  _resetMemoryFallbackForTests(): void {
    memoryFallback.clear();
    lastWritePersistedState = false;
  },
};
