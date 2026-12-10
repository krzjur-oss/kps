# Raport Naprawy — Krainy Pisma Świętego (v1.25.0)

Data wykonania: 2026-12-10  
Środowisko: Node.js `v22.23.5`, npm `10.9.9` (zgodne z `.github/workflows/ci.yml` — Node 22).

---

## 1. Stan wyjściowy i uwagi do materiału wejściowego

- W przestrzeni roboczej nie znajdowało się repozytorium `.git` (brak możliwości wykonania commita wyjściowego w środowisku kontenera) ani plik `Raport_audytu_Krainy_Pisma_Swietego.md`.
- Wszystkie decyzje i naprawy oparto bezpośrednio na audycie kodu źródłowego wersji `1.25.0` oraz wymaganiach z pliku `Prompt_naprawczy_Krainy_Pisma_Swietego_bc495e76.md`.
- Nie wyłączono flag `strict`, `noUnusedLocals` ani `noUnusedParameters` w `tsconfig.json`.

---

## 2. Lista zmian z nazwami plików

### Zmienione pliki
- `package.json`, `package-lock.json` — dodano wyłącznie lekkie devDependencies testowe (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`); brak zmian w zależnościach produkcyjnych.
- `src/components/MapContainer.tsx` — usunięto wszystkie odwołania do prywatnego pola `_mapPane` oraz rzutowania `as any`; wprowadzono jawne zarządzanie cyklem życia mapy przez publiczne API Leaflet (`getContainer()`, `whenReady()`, ref `isMapReadyRef`), `ResizeObserver`, bezpieczne sprzątanie warstw/markerów/listenerów i obsługę błędów pobierania kafli (`tileerror` / `tileload` z banerem i przyciskiem *Ponów*); dodano `aria-label` na elementach markerów oraz zaktualizowano atrybucję Esri.
- `vite.config.ts` — dodano `manifest.id: APP_BASE`, ustawiono `workbox.cleanupOutdatedCaches: true`, zastąpiono `TODO` komentarzem dokumentującym konfigurację `VITE_BASE_URL` oraz usunięto trwałe cache'owanie kafli Esri w `runtimeCaching` (pozostawiając limit 120 kafli `osm-tiles` na 14 dni zgodnie z polityką OSM).
- `src/data/journeys/index.ts` — podłączono wywołanie walidacji tras w trybie deweloperskim (`import.meta.env.DEV`) bez modyfikacji danych źródłowych.
- `src/components/Sidebar.tsx` — przeniesiono tasowanie pytań quizowych z `useMemo` do jawnej funkcji `startOrRestartQuiz` zapisującej wynik w stanie (`currentQuizQuestions`), z opcjonalnym `quizRng` do powtarzalnych testów; dodano `role="tablist"` / `role="tab"` / `aria-selected`, `aria-pressed` na filtrach okresu i opcjach quizu oraz poprawiono kontrast nieaktywnych filtrów okresu (`#5a5a40`).
- `src/App.tsx` — naprawiono utratę komunikatu `journeyError` przy cofaniu do poprzedniej trasy po błędzie dynamicznego importu (`revertingFromErrorRef`).
- `src/lib/useModalAccessibility.ts` — ustabilizowano efekt za pomocą `onCloseRef` (zapobiega kradzieży fokusu przy re-renderach rodzica), dodano filtrowanie widocznych elementów przy początkowym ustawieniu fokusu i bezpieczne przywracanie fokusu po zamknięciu.
- `src/components/AboutDialog.tsx` — dodano pełne role ARIA (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`).
- `src/components/TimelineControl.tsx` — dodano przywracanie fokusu na przycisk `#timeline-settings-toggle` po zamknięciu menu klawiszem `Escape` oraz zabezpieczono obsługę przycisków nawigacyjnych przed pustą tablicą `events`.
- `src/lib/tts/voices.ts`, `src/lib/tts/index.ts`, `src/lib/tts/tts.test.ts` — usunięto nieużywaną funkcję `subscribePolishVoice` oraz nieużywane eksporty i testy usuniętego modułu `narrationSource.ts`.
- `src/lib/contrast.test.ts` — rozszerzono asercje kontrastu WCAG AA (>= 4.5:1) o stany przycisków `#a64d32` i `#5a5a40`.

### Nowe pliki
- `docs/dostawcy-map-i-offline.md` — dokumentacja zweryfikowanych warunków OSM / Esri, uzasadnienie decyzji architektonicznej, rekomendowane alternatywy, opis rzeczywistego zakresu cache PWA oraz instrukcja ręcznego testu offline.
- `src/data/journeys/validator.ts` — walidator tras (`validateJourney`, `assertValidJourney`, `formatValidationIssue`).
- `src/data/journeys/validator.test.ts` — testy walidatora dla wszystkich 23 tras oraz przypadków brzegowych/błędnych.
- `src/lib/quizUtils.ts` — czysta funkcja tasująca opcje quizu (`shuffleQuizOptions`, `shuffleQuizQuestions`, `createSeededRng`).
- `src/lib/quizUtils.test.ts` — testy jednostkowe zachowania `correctAnswerIndex` i powtarzalności po ziarnie.
- `src/test/leafletMock.ts` — lekki mock Leaflet dla testów w `jsdom` (bez wywołań sieciowych do serwerów kafli).
- `src/components/MapContainer.test.tsx` — testy integracyjne cyklu życia `MapContainer` (React StrictMode, pojedyncza inicjalizacja, sprzątanie przy odmontowaniu, kliknięcie markera, zoom/flyTo, obsługa `tileerror`).
- `src/App.integration.test.tsx` — testy integracyjne aplikacji obejmujące wszystkie przepływy z Etapu 7.
- `RAPORT_NAPRAWY.md` — niniejszy raport końcowy.

### Usunięte pliki
- `src/lib/tts/narrationSource.ts` — nieużywany zalążek modułu nagrań MP3 (brak plików `.mp3` i integracji w UI).

---

## 3. Wykryte i naprawione błędy

1. **Prywatne API Leaflet `_mapPane` i rzutowania `as any` (`MapContainer.tsx`)**: zastąpione publicznym API Leaflet (`map.getContainer().isConnected`, `map.whenReady`) i referencją `isMapReadyRef`; usunięto wszystkie `as any`.
2. **Brak sygnalizacji błędu pobierania kafelków mapy (`MapContainer.tsx`)**: dodano nasłuch `tileerror` i `tileload` z czyszczeniem przy odmontowaniu oraz czytelny baner ostrzegawczy z akcjami *Ponów* / *Przełącz na Kartę*.
3. **Niejawne losowanie quizu wewnątrz `useMemo` (`Sidebar.tsx`)**: `Math.random()` wywoływane w `useMemo` przeniesione do jawnej funkcji uruchamianej na start/restart quizu; zestaw przechowywany w stanie i resetowany przy zmianie trasy.
4. **Natychmiastowe czyszczenie alertu błędu ładowania trasy (`App.tsx`)**: gdy `loadJourney(activeJourneyId)` kończyło się błędem i `App` wracał do poprzedniego `activeJourneyId`, kolejny efekt `.then()` nadpisywał `journeyError` wartością `null`. Naprawiono przez `revertingFromErrorRef`, dzięki czemu komunikat `role="alert"` pozostaje widoczny dla użytkownika.
5. **Kradzież fokusu w modalach (`useModalAccessibility.ts`)**: zależność `[containerRef, onClose]` powodowała ponowne uruchomienie efektu (i powrót fokusu na przycisk zamykający `X`) przy re-renderach rodzica przekazujących nową funkcję strzałkową. Naprawiono przez `onCloseRef`.
6. **Niewystarczający kontrast nieaktywnego filtra okresu (`Sidebar.tsx`)**: `text-[#6b6b52]` na tle `bg-[#6b6b52]/10` nad `#f2f0e9` osiągał `4.24:1` (< `4.5:1`). Zmieniono kolor tekstu na `#5a5a40` (`5.50:1`, potwierdzone w `contrast.test.ts`).
7. **Martwy kod TTS i MP3 (`narrationSource.ts`, `subscribePolishVoice`)**: zawierał niepodłączone ścieżki `/audio/...` bez uwzględnienia `BASE_URL` i bez plików audio — usunięto po potwierdzeniu braku zależności.

---

## 4. Decyzje: Esri / OSM oraz MP3

### Dostawcy map (Esri / OSM)
- **OpenStreetMap (`tile.openstreetmap.org`)**: pozostaje domyślną warstwą „Karta” z wymaganym nagłówkiem `Referer` (`strict-origin-when-cross-origin`), jawną atrybucją ODbL oraz ograniczonym cache PWA (max 120 ostatnio wyświetlonych kafli na 14 dni, bez masowego pobierania).
- **Esri World Imagery (`server.arcgisonline.com`)**: pozostaje opcjonalną warstwą „Teren / Satelita” wyłącznie do trybu online z pełną atrybucją Esri i bez trwałego cache'owania surowych kafli przez Service Worker (ze względu na warunki licencyjne Esri). Alternatywy dla wdrożeń o wyższych wymaganiach produkcyjnych opisano w `docs/dostawcy-map-i-offline.md`.

### Moduł nagrań MP3 (`narrationSource.ts`)
- Ustalono, że odtwarzanie plików MP3 **nie jest częścią obecnego wydania** (brak jakichkolwiek plików w `public/audio/`, brak odwołań w UI, aplikacja korzysta z ulepszonego lektora przeglądarki Web Speech API z wyborem polskiego głosu i pauzami kontemplacyjnymi). Zgodnie z Etapem 6 usunięto wyłącznie martwy kod i jego testy.

---

## 5. Wyniki weryfikacji automatycznej

Wszystkie poniższe polecenia zostały wykonane bezpośrednio po wprowadzeniu zmian:

| Polecenie | Wynik | Kod zakończenia |
| --- | --- | --- |
| `npm ci` | `added 477 packages, audited 478 packages` | `0` |
| `npm run lint` (`tsc --noEmit`) | Brak błędów TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`) | `0` |
| `npm test` (`vitest run`) | **10 plików testowych / 54 testy — wszystkie zaliczone** | `0` |
| `VITE_BASE_URL=/ npm run build` | Build produkcyjny + PWA (61 wpisów precache) | `0` |
| `VITE_BASE_URL=/krainy-pisma/ npm run build` | Build podścieżkowy + PWA (61 wpisów precache) | `0` |
| `npm run build` (domyślne `./`) | Build produkcyjny + PWA (61 wpisów precache) | `0` |
| `npm audit --omit=dev --audit-level=high` | `found 0 vulnerabilities` | `0` |

*Uwaga dot. audytu deweloperskiego:* pełne `npm ci` raportuje 4 podatności `moderate` wyłącznie w zależnościach deweloperskich (`--omit=dev --audit-level=high` zwraca 0 podatności).

---

## 6. Weryfikacja wdrożenia Root (`/`) oraz Podścieżki (`/krainy-pisma/`) i PWA

- **`VITE_BASE_URL=/`**:
  - `dist/manifest.webmanifest`: `start_url: "/"`, `scope: "/"`, `id: "/"`, ikony `pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, `icon.svg`.
  - `dist/index.html`: skrypty i manifest pod `/assets/...`, `/manifest.webmanifest`, `/registerSW.js`.
  - `dist/sw.js`: zawiera `cleanupOutdatedCaches`, `skipWaiting` oraz `osm-tiles`; nie zawiera `esri-satellite-tiles`.
- **`VITE_BASE_URL=/krainy-pisma/`**:
  - `dist/manifest.webmanifest`: `start_url: "/krainy-pisma/"`, `scope: "/krainy-pisma/"`, `id: "/krainy-pisma/"`.
  - `dist/index.html`: zasoby pod `/krainy-pisma/assets/...`, `/krainy-pisma/manifest.webmanifest`, `/krainy-pisma/registerSW.js`.
  - `dist/registerSW.js`: rejestruje `/krainy-pisma/sw.js` z zakresem `{ scope: '/krainy-pisma/' }`.
  - W katalogu `dist/` obecne są zarówno `.nojekyll`, jak i rozdzielone chunki tras (`dist/assets/gospel-*.js`, `dist/assets/abraham-*.js`, itd.).

---

## 7. Świadomie pozostawione ryzyka

1. **Zależność od zewnętrznych serwerów kafelków mapowych (OSM / Esri)**: w przypadku awarii zewnętrznego dostawcy, blokad HTTP 429/403 lub wdrożenia o dużym ruchu produkcyjnym konieczne będzie przejście na własny serwer/dostawcę komercyjnego lub podanie klucza API ArcGIS.
2. **Ograniczona mapa offline**: cache PWA przechowuje maksymalnie 120 wcześniej pobranych kafelków OpenStreetMap; użytkownik bez połączenia nie zobaczy nieodwiedzonych wcześniej obszarów ani warstwy satelitarnej.
3. **Rozmiar głównego pakietu JS (`index-*.js` ~1011 kB / ~284 kB gzip)**: ostrzeżenie Rollup `> 500 kB` pozostawiono bez rozbijania ręcznego `manualChunks`, aby nie modyfikować bez potrzeby działającej konfiguracji ładowania.
4. **Treści redakcyjne w `quizData.ts`**: zachowano istniejący komentarz `TODO(właściciel)` oznaczający konieczność merytorycznego zatwierdzenia pytań przez autora — zgodnie z zasadą niezmieniania treści biblijnych bez uzasadnienia.

---

## 8. Testy ręczne i ograniczenia weryfikacji

- **Brak przeglądarki Chromium/Playwright w środowisku kontenera (`which chromium ... -> NO_BROWSER_BINARY`)**: nie wykonano ręcznych ani przeglądarkowych testów E2E w uruchomionej instancji Chromium na ekranach desktop/mobile, rzeczywistego testu sieciowego offline Service Workera ani odsłuchu z natywnego syntezatora mowy systemu operacyjnego.
- Wszystkie przepływy interakcji UI, cyklu życia Leaflet (w tym kliknięć markerów i błędów kafli), walidacji wszystkich 23 tras, tasowania quizu, obsługi klawiatury/fokusu oraz TTS zweryfikowano automatycznie w środowisku `jsdom` + Testing Library (`npm test`: 54/54 zaliczone).
- Ręczną procedurę weryfikacji trybu offline w przeglądarce opisano krok po kroku w `docs/dostawcy-map-i-offline.md`.
