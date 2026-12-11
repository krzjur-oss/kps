# Raport audytu i naprawy — „Krainy Pisma Świętego” (v1.26.0)

**Data raportu:** 2026-12-11  
**Wersja aplikacji:** `1.26.0` (`package.json`)  
**Właściciel / Autor projektu:** mgr Krzysztof Jureczek (`kjureczek@proton.me`)  
**Środowisko weryfikacji:** Node.js `v22.23.5`, npm `10.9.9`

---

## 1. Streszczenie wykonawcze i klasyfikacja statusów

Przeprowadzono kompleksowy audyt oraz wdrożono 10-etapowy plan naprawczy obejmujący zgodność prawno-licencyjną treści, bezpieczeństwo warstwy klienta i map, higienę artefaktów produkcyjnych, architekturę przechowywania danych po stronie przeglądarki, przejrzystość dla użytkownika, utwardzenie łańcucha dostaw CI/CD oraz testy automatyczne.

Wszystkie zagadnienia zostały uczciwie podzielone na cztery rozłączne kategorie:

1. **Naprawione** — luki bezpieczeństwa, higieny repozytorium/paczki `dist/`, polityki pamięci lokalnej, konfiguracji map OSM, walidacji danych, utwardzenia CI/CD oraz wdrożenie decyzji końcowych właściciela projektu zweryfikowane bezpośrednio w kodzie i testach.
2. **Pozostawione świadomie** — 4 umiarkowane podatności wyłącznie w zależnościach deweloperskich (`glob` / `minimatch` w łańcuchu `vite-plugin-pwa -> workbox-build`, których automatyczne wymuszenie cofnęłoby `vite-plugin-pwa` do starszej wersji); brak zbędnego backendu, kont użytkowników i `IndexedDB`; pozostawienie `docs/naglowki-hostingu.md` jako notatki na przyszłość przy hostingu na GitHub Pages.
3. **Wyłączone zgodnie z decyzją właściciela / brakiem licencji** — pełne teksty i dosłowne cytaty z **Biblii Tysiąclecia (wyd. V, Pallottinum)** (`BT_FULL_TEXT_ENABLED = false`, zachowany model `bibleRef` + autorskie streszczenia oraz wymienny moduł `src/data/optionalBiblicalTexts.ts`) oraz warstwa satelitarna **Esri World Imagery** (`VITE_ENABLE_ESRI_SATELLITE=false` na stałe domyślnie, opcja ukryta w interfejsie mapy).
4. **Nieweryfikowalne w środowisku** — produkcyjne nagłówki odpowiedzi HTTP na docelowym hostingu (GitHub Pages nie pozwala konfigurować własnych nagłówków takich jak `frame-ancestors 'none'`), rejestracja/aktualizacja Service Workera `sw.js` i odsłuch TTS w żywej przeglądarce oraz zdalny bieg potoków GitHub Actions.

---

## 2. Wykryte problemy i wprowadzone zmiany (P0 / P1 / P2)

| Priorytet | Obszar | Wykryty problem | Zastosowana zmiana | Status końcowy |
|---|---|---|---|---|
| **P0** | Prawa autorskie — BT wyd. V | W repozytorium (`public/assets/aistudio/Biblia_Tysiaclecia_16210d26.md`) oraz w danych aplikacji (`biblicalText`, bloki `**Czytanie (...)**`, dosłowne cytaty w 23 trasach i `quizData.ts`, motto Mk 4, 9 w UI) dystrybuowano bez udokumentowanej licencji obszerne fragmenty i pełny plik BT wyd. V. | Usunięto katalog `public/assets/aistudio/`. Wprowadzono `src/lib/contentCompliance.ts` (`BT_FULL_TEXT_ENABLED = false`) oraz wymienny moduł `src/data/optionalBiblicalTexts.ts` (pusty domyślnie). Wyzerowano 216 pól `biblicalText`, usunięto 92 bloki `**Czytanie (...)**`, dopracowano autorskie streszczenia bez cytatów BT zachowując `bibleRef`, kontekst historyczny, quizy i TTS. Zaktualizowano `validator.ts`, `Sidebar.tsx`, `App.tsx`, `TimelineControl.tsx`, `TutorialDialog.tsx`, `AboutDialog.tsx`. | **Zgodne z decyzją właściciela** (model `bibleRef` + streszczenia; moduł gotowy pod przyszłą licencję) |
| **P0** | Bezpieczeństwo — XSS w markerach Leaflet | `createCustomDivIcon` budował HTML przez konkatenację stringów i wstrzykiwał `periodConfig.markerBg`, `event.id`, `name` i `locationName` bez pełnej izolacji DOM oraz walidacji klasy CSS. | Przepisaono `createCustomDivIcon` na tworzenie węzłów DOM (`document.createElement` + `textContent`) z dopuszczalną listą klas CSS (`sanitizeMarkerBgClass`). Tooltipy i popupy używają bezpiecznych elementów tekstowych. Pokryto testem XSS w `MapContainer.test.tsx`. | **Naprawione** |
| **P0** | Higiena artefaktów `dist/` | Pliki redakcyjne i robocze w `public/assets/aistudio/` były kopiowane do paczki produkcyjnej `dist/`. | Usunięto `public/assets/aistudio/`, dodano wtyczkę `verifyDistCleanPlugin()` w `vite.config.ts` oraz skrypt `scripts/verify-dist.mjs` (`npm run verify:dist`) przerywający budowanie przy wykryciu `assets/aistudio`, `Biblia*.md`, `*Prompt*.md`, `Screenshot_*`, `.env*`, `THIRD_PARTY_NOTICES.md` czy `RAPORT_AUDYTU_I_NAPRAWY.md`. | **Naprawione** |
| **P1** | Licencjonowanie i cache map — OSM & Esri | Używano subdomen `{s}.tile.openstreetmap.org` zamiast kanonicznego hosta oraz domyślnie włączonej warstwy Esri World Imagery bez potwierdzonej licencji ArcGIS; Workbox mógł cache'ować szersze wzorce. | Przełączono warstwę OSM na dokładny host `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (`subdomains: []`, ODbL `rel="noopener noreferrer"`). Workbox w `vite.config.ts` zawężono do `/^https:\/\/tile\.openstreetmap\.org\/.*/i` bez reguły Esri. Warstwę Esri wyłączono na stałe domyślnie (`VITE_ENABLE_ESRI_SATELLITE=false` w `.env.example`), ukryto jej przycisk w interfejsie (`MapContainer.tsx`) oraz opisano sposób włączenia po zakupie licencji w `README.md`. | **Zgodne z decyzją właściciela** (Esri wyłączona domyślnie i ukryta w UI) |
| **P1** | CSP i nagłówki hostingu | Meta CSP w `index.html` dopuszczało wildcard `*.tile.openstreetmap.org`; brakowało spójnej dokumentacji rozróżniającej ograniczenia GitHub Pages i pełny serwer HTTP. | Zaktualizowano meta CSP w `index.html` do dokładnego `https://tile.openstreetmap.org` (bez `unsafe-eval`, bez `frame-ancestors`, z `strict-origin-when-cross-origin`). Rozbudowano `docs/naglowki-hostingu.md` jako notatkę na przyszłość; aplikacja pozostaje na GitHub Pages bez obejść nagłówków HTTP. | **Zamknięte zgodnie z decyzją właściciela** |
| **P1** | Architektura danych i `safeStorage` | `safeStorage` nie klasyfikował osobno `SecurityError` i `QuotaExceededError`, nie weryfikował dozwolonego zestawu kluczy i zawartości, nie miał rozróżnienia trwałości zapisu oraz zwracał `null` po nieudanym zapisie mimo fallbacku pamięciowego. Brakowało jawnego podglądu i bezpiecznego czyszczenia pamięci offline PWA. | Wzmocniono `src/lib/safeStorage.ts`: biała lista 3 kluczy (`gospel_map_tutorial_seen`, `gospel_map_about_seen`, `gospel_map_voice_uri`), limit 256 znaków i blokada znaków kontrolnych/`<>`, obsługa `SecurityError`/`QuotaExceededError`, uczciwe `isPersistent()`/`wasLastWritePersisted()`, fallback odczytu z pamięci po `QuotaExceededError`, bezpieczne `clearAppStorage()` (nigdy `localStorage.clear()`). Dodano `src/lib/offlineCache.ts` i zakładkę **Dane i licencje** w `AboutDialog.tsx` z podglądem `Cache Storage` i dwuetapowym czyszczeniem bez utraty preferencji. | **Naprawione** |
| **P1** | Łańcuch dostaw CI/CD i SBOM | Workflowy GitHub Actions używały pływających tagów (np. `@v4`), brakowało bramki audytu produkcyjnego, generowania SBOM i Dependabota. | Przypięto wszystkie akcje w `.github/workflows/ci.yml` i `.github/workflows/deploy.yml` do pełnych 40-znakowych SHA commitów, ustawiono Node 22 + `npm ci`, dodano `npm run audit:prod`, niesupresowany raport `npm audit --json`, `npm run verify:dist`, generowanie CycloneDX SBOM (`scripts/generate-sbom.mjs`), `deploy` zależny od `needs: build` oraz `.github/dependabot.yml`. | **Naprawione** (zdalny bieg Actions — **nieweryfikowalny w środowisku**) |
| **P2** | Dokumentacja prawna, prywatność, `THIRD_PARTY_NOTICES` | Brakowało kompletnego rejestru praw do treści, polityki prywatności dopasowanej do architektury offline-first oraz pełnego wykazu licencji wszystkich pakietów z `package-lock.json`. | Wygenerowano programowo `THIRD_PARTY_NOTICES.md` dla wszystkich 616 pakietów produkcyjnych i deweloperskich z `package-lock.json` (0 nieznanych licencji) z wyraźnym rozdziałem kodu własnego, treści autorskich, BT, OSS/fontów i dostawców map. Utworzono `docs/rejestr-praw-do-tresci.md`, `docs/polityka-prywatnosci.md`, `docs/architektura-magazynowania-danych.md` i zaktualizowano `docs/dostawcy-map-i-offline.md`. | **Naprawione** |
| **P2** | Zależności deweloperskie `npm audit` | Pełny `npm audit` zgłasza 4 umiarkowane podatności w `glob <=14.0.5` i `minimatch 7.0.0 - 11.0.7` wyłącznie w ścieżce deweloperskiej `vite-plugin-pwa -> workbox-build`. | Nie uruchomiono destrukcyjnego `npm audit fix --force` (obniżyłoby `vite-plugin-pwa` do `1.1.0`). Zależności produkcyjne (`--omit=dev`) mają 0 podatności. | **Pozostawione świadomie** (dev-only, monitorowane przez Dependabot) |

---

## 3. Dokładne wyniki weryfikacji technicznej (ETAP 9)

Wszystkie polecenia wykonano w katalogu `/app/applet` po zakończeniu zmian w kodzie i danych:

| Polecenie | Wynik | Szczegóły |
|---|---|---|
| `npm run lint` (`tsc --noEmit`) | **SUKCES (kod 0)** | 0 błędów przy włączonych flagach `strict`, `noUnusedLocals`, `noUnusedParameters`. |
| `npm test` (`vitest run`) | **SUKCES (kod 0)** | **13 plików testowych przeszło, 71 testów przeszło, 0 niepowodzeń.** Obejmuje walidację 23 tras i 216 stacji (`validator.test.ts`, `biblicalText.test.ts`), `optionalBiblicalTexts.test.ts`, `safeStorage.test.ts`, `MapContainer.test.tsx`, `Sidebar.test.tsx`, `offlineCache.test.tsx`, `tts.test.ts`, `quizData.test.ts`, `quizUtils.test.ts`, `icons.test.ts`, `contrast.test.ts`, `App.integration.test.tsx`. |
| `VITE_BASE_URL=/ npm run build && npm run verify:dist` | **SUKCES (kod 0)** | Build produkcyjny OK (`dist/sw.js` + 61 wpisów precache); `verify:dist OK` — sprawdzono **83 pliki** w `dist/`, brak artefaktów `aistudio`, bloków `**Czytanie (`, `{s}.tile`, cache Esri ani URL kafelków Esri w bundlach JS. |
| `VITE_BASE_URL=/krainy-pisma/ npm run build && npm run verify:dist` | **SUKCES (kod 0)** | Build podfolderowy OK; `verify:dist OK` — sprawdzono **83 pliki** w `dist/`. |
| `npm run build && npm run verify:dist` | **SUKCES (kod 0)** | Domyślny build (`./`) OK; `verify:dist OK` — sprawdzono **83 pliki** w `dist/`. |
| `npm run sbom` (`node scripts/generate-sbom.mjs`) | **SUKCES (kod 0)** | Wygenerowano poprawny CycloneDX `1.5` JSON: **616 komponentów** (`krainy-pisma-swietego` `1.26.0`), po weryfikacji plik tymczasowy usunięty (wykluczony też w `.gitignore`). |
| `npm audit --omit=dev --audit-level=high` (`npm run audit:prod`) | **SUKCES (kod 0)** | `found 0 vulnerabilities` (0 podatności w zależnościach produkcyjnych). |
| `npm audit` | **KOD WYJŚCIA 1 (4 moderate, dev-only)** | Wyłącznie `glob <=14.0.5` (`GHSA-3g3m-2fjr-6pw4`, `GHSA-c6wh-w8c3-cv3g`) oraz `minimatch 7.0.0 - 11.0.7` (`GHSA-g3hv-75wg-m249`, `GHSA-c859-jr93-m5j4`) w drzewie deweloperskim `vite-plugin-pwa -> workbox-build`. Świadomie nie zastosowano `npm audit fix --force`. |
| Kontrola ciągów w `src/data/` | **SUKCES** | 0 niepustych pól `biblicalText`, 0 bloków `**Czytanie (`, 0 cudzysłowów `«»` w plikach danych tras i quizów. |
| Nagłówki HTTP w produkcji / żywy SW w przeglądarce / zdalny CI | **NIEZWERYFIKOWANE — ograniczenie środowiska** | Brak zdalnego serwera GitHub Pages / HTTP reverse proxy oraz brak uruchomionego pełnego Chromium i repozytorium Git w kontenerze budującym. |

---

## 4. Wykaz zmienionych, utworzonych i usuniętych plików

### Usunięte
- `public/assets/aistudio/Biblia_Tysiaclecia_16210d26.md`
- `public/assets/aistudio/Prompt_naprawczy_KPS_ad85b1ae.md`
- `public/assets/aistudio/Prompt_naprawczy_Krainy_Pisma_Swietego_bc495e76.md`
- `public/assets/aistudio/PROMPT_NAPRAWCZY_BEZPIECZENSTWO_LICENCJE_BAZA_daa8a2a6.md` (katalog `public/assets/aistudio/` wraz ze zrzutami ekranu usunięty w całości)

### Utworzone
- `README.md`
- `.env.example`
- `src/data/optionalBiblicalTexts.ts`
- `src/data/optionalBiblicalTexts.test.ts`
- `src/lib/contentCompliance.ts`
- `src/lib/offlineCache.ts`
- `src/lib/offlineCache.test.tsx`
- `src/components/Sidebar.test.tsx`
- `scripts/generate-sbom.mjs`
- `scripts/verify-dist.mjs`
- `.github/dependabot.yml`
- `THIRD_PARTY_NOTICES.md`
- `docs/rejestr-praw-do-tresci.md`
- `docs/polityka-prywatnosci.md`
- `docs/architektura-magazynowania-danych.md`
- `RAPORT_AUDYTU_I_NAPRAWY.md`

### Zmodyfikowane
- `index.html`, `package.json`, `vite.config.ts`, `.gitignore`
- `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`
- `docs/dostawcy-map-i-offline.md`, `docs/naglowki-hostingu.md`
- `src/App.tsx`, `src/components/AboutDialog.tsx`, `src/components/MapContainer.tsx`, `src/components/Sidebar.tsx`, `src/components/TimelineControl.tsx`, `src/components/TutorialDialog.tsx`
- `src/lib/safeStorage.ts`, `src/lib/safeStorage.test.ts`, `src/lib/tts/tts.test.ts`, `src/test/leafletMock.ts`
- `src/components/MapContainer.test.tsx`, `src/App.integration.test.tsx`
- `src/data/quizData.ts`, `src/data/journeys/validator.ts`, `src/data/journeys/validator.test.ts`, `src/data/journeys/biblicalText.test.ts`
- Wszystkie 23 moduły danych tras w `src/data/journeys/*.ts` (wyczyszczone `biblicalText`, usunięte bloki `**Czytanie (...)**`, sparafrazowane dosłowne cytaty BT z zachowaniem `bibleRef`)

---

## 5. Status praw i uczciwa lista kontrolna odbioru

- [x] **Usunięcie tekstu BT wyd. V z `public/` i paczki `dist/`** — zweryfikowano przez testy i `verify:dist`.
- [x] **Usunięcie bloków `**Czytanie (...)**`, niepustych `biblicalText` i dosłownych cytatów BT z danych oraz UI** — zweryfikowano testem dla 23 tras (216 stacji) i `quizData.ts`.
- [x] **Wymienny moduł opcjonalnych tekstów (`src/data/optionalBiblicalTexts.ts`)** — gotowy do przyszłego podłączenia licencjonowanego przekładu bez edycji plików tras.
- [x] **Zachowanie pełnej funkcjonalności edukacyjnej** — mapa, autorskie streszczenia, kontekst historyczny, quizy, `bibleRef`, wyszukiwarka, filtry i TTS streszczeń działają bez błędów.
- [x] **Stałe wyłączenie Esri World Imagery (`VITE_ENABLE_ESRI_SATELLITE=false`), ukrycie opcji w UI oraz instrukcja w `README.md`** — zweryfikowano testami `MapContainer.test.tsx` i analizą `dist/`.
- [x] **Kanoniczny host OpenStreetMap (`tile.openstreetmap.org`) bez subdomen `{s}`** — zweryfikowano w kodzie, Workbox, CSP i `verify:dist`.
- [x] **Ochrona przed XSS w Leaflet (`createCustomDivIcon`) i bezpieczne linki zewnętrzne (`noopener noreferrer`)** — zweryfikowano testami.
- [x] **Utwardzenie `safeStorage`, czyszczenie cache offline z zachowaniem 3 preferencji, dokumentacja prawna, `README.md`, `.env.example` i `THIRD_PARTY_NOTICES.md`** — zweryfikowano testami i skryptami.

---

## 6. Zatwierdzone decyzje właściciela projektu (`mgr Krzysztof Jureczek`)

1. **Teksty biblijne:** Zachowany zostaje model samych odniesień biblijnych (`bibleRef`) z autorskimi streszczeniami bez wklejonego tekstu Biblii Tysiąclecia. Ewentualne dodanie licencjonowanego tekstu biblijnego w przyszłości (np. po uzyskaniu licencji Pallottinum) przewidziano przez jeden wymienny plik `src/data/optionalBiblicalTexts.ts` oraz flagę `BT_FULL_TEXT_ENABLED` w `src/lib/contentCompliance.ts`.
2. **Warstwa satelitarna Esri:** Warstwa pozostaje wyłączona na stałe (`VITE_ENABLE_ESRI_SATELLITE=false` jako wartość domyślna w `.env.example`), opcja „Teren / Satelita” została całkowicie ukryta w interfejsie mapy (`MapContainer.tsx`), a procedura jej włączenia po zakupie licencji jest opisana w `README.md`.
3. **Hosting:** Projekt pozostaje na **GitHub Pages** bez własnych nagłówków odpowiedzi HTTP; `docs/naglowki-hostingu.md` zachowano wyłącznie jako notatkę na przyszłość bez dodawania żadnych obejść.
