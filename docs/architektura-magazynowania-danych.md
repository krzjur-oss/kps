# Architektura magazynowania danych

Data aktualizacji: **2026-12-10**.

Aplikacja **„Krainy Pisma Świętego”** jest statyczną aplikacją SPA + PWA bez backendu i bez zewnętrznej bazy danych. Warstwy przechowywania danych są wyraźnie rozdzielone pod kątem celu, rozmiaru i cyklu życia.

## 1. Macierz warstw przechowywania danych

| Warstwa | Co przechowuje | Czego NIE przechowuje | Limit / Retencja | Mechanizm w kodzie | Usuwanie / Kontrola użytkownika |
|---|---|---|---|---|---|
| **`localStorage`** | Wyłącznie 3 krótkie klucze preferencji: `gospel_map_tutorial_seen`, `gospel_map_about_seen`, `gospel_map_voice_uri` (maks. 256 znaków). | Brak tras, quizów, tekstów biblijnych, obiektów JSON, obrazów, notatek, tokenów ani cache. | Trwałe w ramach domeny przeglądarki; walidacja długości i znaków kontrolnych. | `src/lib/safeStorage.ts` (obsługa `SecurityError`, `QuotaExceededError`, brak `localStorage.clear()`). | Przycisk „Resetuj lokalne ustawienia (3 klucze)” w *O programie → Dane i licencje* (`clearAppStorage()`). |
| **`IndexedDB`** | **Nie używana (brak potrzeby).** | Nie duplikuje statycznych tras, quizów ani drobnych ustawień z `localStorage`. | Brak | Brak (celowo nie dodano żadnej biblioteki ani bazy IndexedDB). | Nie dotyczy |
| **`Cache Storage` (Workbox / PWA)** | 1) Precache zasobów statycznych aplikacji (`workbox-precache-*`: HTML, JS, CSS, fonty `@fontsource`, ikony).<br>2) Do 120 przeglądanych kafli OSM (`osm-tiles`). | Brak pełnych tekstów BT wyd. V, brak kafli Esri World Imagery, brak materiałów roboczych z `assets/aistudio`. | Precache: `cleanupOutdatedCaches: true`. Kafle OSM: maks. 120 wpisów, 14 dni, status `200`. | `vite.config.ts` (`VitePWA` / Workbox) oraz `src/lib/offlineCache.ts`. | Przycisk „Wyczyść pamięć offline” w *O programie → Dane i licencje* z podglądem listy cache i potwierdzeniem (zachowuje ustawienia `localStorage`). |
| **Moduły statyczne TypeScript (`src/data/`)** | 23 trasy biblijne (dynamicznie importowane przez `loadJourney(id)`), opcje tras i miniquizy (`quizData.ts`). | Brak tekstów BT wyd. V przy wyłączonej fladze `BT_FULL_TEXT_ENABLED`. | Wersjonowane razem z wydaniem w `dist/assets/*.js`. | `src/data/journeys/index.ts`, `src/data/journeys/validator.ts`. | Aktualizacja wydania aplikacji. |

## 2. Diagnostyka zajętości pamięci (`navigator.storage.estimate()`)

Moduł `src/lib/offlineCache.ts` wywołuje `navigator.storage.estimate()` wyłącznie jako opcjonalną diagnostykę w trybie `try/catch` po otwarciu zakładki **Dane i licencje**. Jeśli przeglądarka lub środowisko testowe nie wspiera Storage API, aplikacja działa dalej bez błędów, wyświetlając wyłącznie listę zasobów z `Cache Storage`.

## 3. Zasady na wypadek przyszłego rozszerzenia o IndexedDB

Jeśli w przyszłych wersjach aplikacji zostaną dodane funkcje generujące większe dane użytkownika (np. własne notatki, zakładki stacji, historia postępów lub import/eksport zbiorów):

1. Dopiero wtedy należy wprowadzić `IndexedDB` przy użyciu jednego spójnego mechanizmu (lekkiego wrappera `idb` **albo** natywnego API, nigdy obu naraz).
2. Konieczne jest zdefiniowanie jawnego schematu, nazw magazynów obiektów, kluczy, indeksów i procedur migracji wersji.
3. Każda operacja zapisu/odczytu musi obsługiwać `QuotaExceededError`, przerwanie transakcji (`abort`) oraz brak wsparcia `IndexedDB` w przeglądarce.
4. Użytkownik musi otrzymać możliwość eksportu, importu i całkowitego usunięcia swoich danych.
5. Statyczne trasy i quizy z `src/data/` nie mogą być kopiowane do `IndexedDB`.
