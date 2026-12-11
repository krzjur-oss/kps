import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { safeStorage, type SafeStorageKey } from './safeStorage';

describe('safeStorage', () => {
  const originalWindow = globalThis.window;

  beforeEach(() => {
    safeStorage._resetMemoryFallbackForTests();
  });

  afterEach(() => {
    safeStorage._resetMemoryFallbackForTests();
    if (originalWindow === undefined) {
      // @ts-expect-error czyszczenie testowego window
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
  });

  it('obsługuje brak window/localStorage bez rzucania wyjątków i nie udaje trwałego zapisu', () => {
    // @ts-expect-error symulacja braku API window.localStorage
    globalThis.window = {};

    expect(safeStorage.isPersistent()).toBe(false);
    expect(safeStorage.get('gospel_map_tutorial_seen')).toBeNull();

    const res = safeStorage.set('gospel_map_tutorial_seen', 'true');
    expect(res).toEqual({ persisted: false, reason: 'unavailable' });
    expect(safeStorage.wasLastWritePersisted()).toBe(false);
    expect(safeStorage.get('gospel_map_tutorial_seen')).toBe('true');
  });

  it('działa z fallbackiem pamięciowym, gdy window.localStorage rzuca SecurityError', () => {
    const fakeWin = {};
    Object.defineProperty(fakeWin, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
      configurable: true,
    });
    // @ts-expect-error mock window dla testu
    globalThis.window = fakeWin;

    expect(safeStorage.isPersistent()).toBe(false);
    expect(() => safeStorage.get('gospel_map_tutorial_seen')).not.toThrow();
    expect(safeStorage.get('gospel_map_tutorial_seen')).toBeNull();

    const res = safeStorage.set('gospel_map_tutorial_seen', 'true');
    expect(res).toEqual({ persisted: false, reason: 'security_error' });
    expect(safeStorage.wasLastWritePersisted()).toBe(false);
    expect(safeStorage.get('gospel_map_tutorial_seen')).toBe('true');
  });

  it('obsługuje QuotaExceededError i raportuje brak trwałego zapisu', () => {
    const mockStorage: Storage = {
      length: 0,
      clear() {},
      getItem() {
        return null;
      },
      key() {
        return null;
      },
      removeItem() {},
      setItem() {
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      },
    };
    // @ts-expect-error mock window.localStorage
    globalThis.window = { localStorage: mockStorage };

    const res = safeStorage.set('gospel_map_voice_uri', 'Paulina');
    expect(res).toEqual({ persisted: false, reason: 'quota_exceeded' });
    expect(safeStorage.wasLastWritePersisted()).toBe(false);
    expect(safeStorage.get('gospel_map_voice_uri')).toBe('Paulina');
  });

  it('odrzuca nieprawidłowe klucze, zbyt długie wartości, znaki kontrolne/HTML oraz niepoprawne flagi', () => {
    const mapStore = new Map<string, string>();
    const mockStorage: Storage = {
      get length() {
        return mapStore.size;
      },
      clear() {
        mapStore.clear();
      },
      getItem(k) {
        return mapStore.get(k) ?? null;
      },
      key(idx) {
        return Array.from(mapStore.keys())[idx] ?? null;
      },
      removeItem(k) {
        mapStore.delete(k);
      },
      setItem(k, v) {
        mapStore.set(k, v);
      },
    };
    // @ts-expect-error mock window.localStorage
    globalThis.window = { localStorage: mockStorage };

    expect(safeStorage.isPersistent()).toBe(true);
    expect(safeStorage.set('unknown_key' as SafeStorageKey, 'true')).toEqual({
      persisted: false,
      reason: 'invalid_key',
    });
    expect(safeStorage.set('gospel_map_about_seen', 'false')).toEqual({
      persisted: false,
      reason: 'invalid_value',
    });
    expect(safeStorage.set('gospel_map_voice_uri', '<script>alert(1)</script>')).toEqual({
      persisted: false,
      reason: 'invalid_value',
    });
    expect(safeStorage.set('gospel_map_voice_uri', 'x'.repeat(257))).toEqual({
      persisted: false,
      reason: 'invalid_value',
    });

    expect(safeStorage.set('gospel_map_voice_uri', 'Zosia')).toEqual({ persisted: true });
    expect(safeStorage.wasLastWritePersisted()).toBe(true);
    expect(safeStorage.get('gospel_map_voice_uri')).toBe('Zosia');
  });

  it('clearAppStorage usuwa wyłącznie klucze aplikacji i nigdy nie czyści obcych kluczy localStorage', () => {
    const mapStore = new Map<string, string>([
      ['gospel_map_tutorial_seen', 'true'],
      ['gospel_map_voice_uri', 'Zosia'],
      ['unrelated_external_key', 'keep_me'],
    ]);
    let clearCalled = false;
    const mockStorage: Storage = {
      get length() {
        return mapStore.size;
      },
      clear() {
        clearCalled = true;
        mapStore.clear();
      },
      getItem(k) {
        return mapStore.get(k) ?? null;
      },
      key(idx) {
        return Array.from(mapStore.keys())[idx] ?? null;
      },
      removeItem(k) {
        mapStore.delete(k);
      },
      setItem(k, v) {
        mapStore.set(k, v);
      },
    };
    // @ts-expect-error mock window.localStorage
    globalThis.window = { localStorage: mockStorage };

    const removedCount = safeStorage.clearAppStorage();
    expect(clearCalled).toBe(false);
    expect(removedCount).toBe(2);
    expect(mapStore.get('gospel_map_tutorial_seen')).toBeUndefined();
    expect(mapStore.get('gospel_map_voice_uri')).toBeUndefined();
    expect(mapStore.get('unrelated_external_key')).toBe('keep_me');
  });
});
