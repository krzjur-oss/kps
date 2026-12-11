# Krainy Pisma Świętego

Interaktywny atlas geograficzno-historyczny szlaków Pisma Świętego (aplikacja webowa SPA + PWA), zaprojektowany jako bezpłatna pomoc edukacyjna i katechetyczna.

- **Wersja:** `1.26.0`
- **Autor:** mgr Krzysztof Jureczek (`kjureczek@proton.me`)
- **Zakres merytoryczny:** 23 interaktywne trasy (Stary i Nowy Testament, 216 stacji), odniesienia biblijne (`bibleRef`), autorskie streszczenia i konteksty historyczno-archeologiczne, miniquizy z tasowaniem odpowiedzi oraz polski lektor Web Speech API.

---

## Wymagania i uruchomienie lokalne

- **Node.js:** `22.x` (zalecane; zgodne z konfiguracją CI)
- **npm:** `10.x`

```bash
# 1. Instalacja zależności (identycznie jak w CI)
npm ci

# 2. Uruchomienie serwera deweloperskiego (http://localhost:3000)
npm run dev

# 3. Kontrola typów TypeScript (strict) oraz testy jednostkowe i integracyjne
npm run lint
npm test

# 4. Budowanie wersji produkcyjnej oraz kontrola czystości paczki dist/
npm run build
npm run verify:dist

# 5. Lokalne sprawdzenie zbudowanej wersji PWA
npm run preview
```

Dodatkowe polecenia kontrolne:
- `npm run audit:prod` — sprawdzenie podatności w zależnościach produkcyjnych (`--omit=dev --audit-level=high`),
- `npm run sbom` — wygenerowanie pliku `sbom.cdx.json` (CycloneDX 1.5).

---

## Model treści biblijnych (odniesienia + wymienny moduł)

Aplikacja działa w bezpiecznym modelu **samych odniesień biblijnych (`bibleRef`) oraz autorskich streszczeń napisanych własnymi słowami**, bez wklejonego tekstu Biblii Tysiąclecia (wyd. V, Wydawnictwo Pallottinum).

Jeżeli w przyszłości właściciel projektu uzyska pisemną licencję wydawcy na publikację pełnego tekstu biblijnego (lub zastosuje przekład o potwierdzonej otwartej licencji), treść można podłączyć **bez edytowania 23 plików tras w `src/data/journeys/`**:

1. Otwórz wymienny plik `src/data/optionalBiblicalTexts.ts` i uzupełnij (lub podmień) słownik `LICENSED_SCRIPTURE_TEXTS` wpisami indeksowanymi kluczem `"<journeyId>:<eventId>"` (np. `"intro:1"`, `"gospel:1"`).
2. W pliku `src/lib/contentCompliance.ts` ustaw `BT_FULL_TEXT_ENABLED = true` oraz zaktualizuj `BT_LICENSE_STATUS`.
3. Zaktualizuj rejestr w `docs/rejestr-praw-do-tresci.md` i zweryfikuj całość przez `npm run lint && npm test && npm run build && npm run verify:dist`.

---

## Dostawcy map i włączanie warstwy satelitarnej Esri

Domyślnie i na stałe aktywna jest wyłącznie otwarta warstwa kartograficzna **OpenStreetMap** (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`, licencja ODbL, ograniczony cache offline Workbox do 120 ostatnio wyświetlonych kafli / 14 dni).

Opcjonalna warstwa satelitarna **Esri World Imagery** jest wyłączona domyślnie (`VITE_ENABLE_ESRI_SATELLITE=false` w `.env.example`) oraz **ukryta w interfejsie użytkownika**, a w bundlu i Service Workerze nie występują żadne reguły jej pobierania ani cache'owania.

### Jak włączyć warstwę satelitarną po zakupie licencji ArcGIS

1. Uzyskaj ważną licencję ArcGIS Location Platform / Esri World Imagery dla publicznego wdrożenia (i w razie potrzeby klucz API).
2. Ustaw zmienną środowiskową podczas budowania:
   - lokalnie w `.env.local` (na bazie `.env.example`): `VITE_ENABLE_ESRI_SATELLITE=true`,
   - w GitHub Actions: **Settings → Secrets and variables → Actions → Variables → `VITE_ENABLE_ESRI_SATELLITE = true`**.
3. Jeśli Twoja umowa wymaga autoryzacji kluczem API, przekaż token do URL warstwy w `src/components/MapContainer.tsx` (bez dodawania cache offline w Workbox).
4. Zaktualizuj dyrektywy `img-src` / `connect-src` w `index.html` zgodnie z wariantem opisanym w `docs/naglowki-hostingu.md` oraz zweryfikuj budowanie:
   ```bash
   VITE_ENABLE_ESRI_SATELLITE=true npm run build
   VITE_ENABLE_ESRI_SATELLITE=true npm run verify:dist
   ```

---

## Publikacja na GitHub Pages

Aplikacja jest publikowana jako statyczna witryna **GitHub Pages** za pomocą workflow `.github/workflows/deploy.yml` (szczegóły w `docs/publikacja-github-pages.md`).

- GitHub Pages nie obsługuje własnych nagłówków odpowiedzi HTTP, dlatego polityka `Content-Security-Policy` oraz `Referrer-Policy: strict-origin-when-cross-origin` są osadzone jako tagi `<meta>` w `index.html`.
- Dokument `docs/naglowki-hostingu.md` pozostaje wyłącznie notatką referencyjną na wypadek ewentualnego przejścia na własny serwer HTTP lub proxy w przyszłości.

---

## Prawa autorskie i dokumentacja

- **Kod własny aplikacji (`src/`, `index.html`, konfiguracja) oraz treści autorskie (`src/data/`):** © 2026 mgr Krzysztof Jureczek (`kjureczek@proton.me`). Wszelkie prawa do treści autorskich zastrzeżone; bezpłatne używanie do celów edukacyjnych, katechetycznych i osobistych.
- **Zależności open source, fonty i mapy:** wykaz wszystkich 616 pakietów npm i ich licencji SPDX znajduje się w `THIRD_PARTY_NOTICES.md`.

Dodatkowe dokumenty projektowe:
- `docs/publikacja-github-pages.md` — instrukcja wdrożenia na GitHub Pages,
- `docs/dostawcy-map-i-offline.md` — warunki OSM/Esri, zakres pamięci offline PWA i procedura ręcznego testu offline,
- `docs/architektura-magazynowania-danych.md` — podział `localStorage` (3 klucze ustawień) i `Cache Storage`,
- `docs/polityka-prywatnosci.md` — informacja o braku backendu, cookies i śledzenia,
- `docs/rejestr-praw-do-tresci.md` — rejestr źródeł i licencji wszystkich zasobów,
- `docs/naglowki-hostingu.md` — notatka na przyszłość dotycząca nagłówków HTTP poza GitHub Pages,
- `RAPORT_AUDYTU_I_NAPRAWY.md` — raport końcowy audytu bezpieczeństwa, licencji i jakości.
