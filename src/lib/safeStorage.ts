const memoryFallback = new Map<string, string>();

export const safeStorage = {
  get(key: string): string | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
      // Fallback do pamięci w przypadku zablokowanego localStorage (np. tryb prywatny / SecurityError)
    }
    return memoryFallback.get(key) ?? null;
  },

  set(key: string, value: string): void {
    memoryFallback.set(key, value);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // Ignoruj błąd zapisu do localStorage; wartość pozostaje w fallbacku pamięciowym
    }
  },
};
