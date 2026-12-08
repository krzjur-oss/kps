import { describe, it, expect, afterEach } from 'vitest';
import { safeStorage } from './safeStorage';

describe('safeStorage', () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    if (originalWindow === undefined) {
      // @ts-expect-error czyszczenie testowego window
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
  });

  it('działa z pamięcią podręczną, gdy window.localStorage rzuca SecurityError', () => {
    const fakeWin = {};
    Object.defineProperty(fakeWin, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
      configurable: true,
    });
    // @ts-expect-error mock window dla testu
    globalThis.window = fakeWin;

    expect(() => safeStorage.get('test_key')).not.toThrow();
    expect(safeStorage.get('test_key')).toBeNull();
    expect(() => safeStorage.set('test_key', 'true')).not.toThrow();
    expect(safeStorage.get('test_key')).toBe('true');
  });
});
