# Dostawcy map i tryb offline (PWA)

## 1. Warunki użycia i atrybucja dostawców kafli

### A. OpenStreetMap Standard (`tile.openstreetmap.org` — warstwa „Karta”)
- **Endpoint w aplikacji:** `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (bez subdomen `a`, `b`, `c`; w konfiguracji Leaflet ustawiono `subdomains: []`).
- **Zasady użycia (OSMF Tile Usage Policy):** <https://operations.osmfoundation.org/policies/tiles/>
  - Wymagany jest protokół HTTPS oraz poprawny nagłówek `Referer` — w projekcie ustawiono `Referrer-Policy: strict-origin-when-cross-origin` (nie wolno ustawiać `no-referrer`).
  - Zabronione jest masowe pobieranie (scraping/pre-fetching) całych obszarów z góry; aplikacja nie wykonuje prefetchu kafli.
  - Cache'owanie przeglądanych kafli jest ograniczone rozmiarem (**maks. 120 kafli**) i czasem (**14 dni**), z poszanowaniem nagłówków HTTP i ETag/Last-Modified (bez wymuszania `no-cache`).
- **Wymagana atrybucja:** Widoczna informacja o prawach autorskich i licencji **ODbL**:
  `© OpenStreetMap contributors (ODbL)` wraz z klikalnym linkiem `https://www.openstreetmap.org/copyright`.
- **Status w projekcie:** Aktywna warstwa domyślna do zastosowań edukacyjnych i małego ruchu.

### B. Esri World Imagery (`server.arcgisonline.com` — warstwa „Teren / Satelita”)
- **Warunki użycia (Esri Master License Agreement / ArcGIS Location Platform Terms):**
  - Publiczny endpoint REST nie oznacza nieograniczonej, bezpłatnej licencji do masowej lub produkcyjnej dystrybucji publicznej bez ważnej umowy / konta deweloperskiego ArcGIS i klucza API (`token`).
  - Warunki Esri zakazują masowego pobierania, obchodzenia limitów oraz trwałego cache'owania surowych kafli offline poza oficjalnymi mechanizmami Esri.
- **Podjęta decyzja architektoniczna (tryb zgodności):**
  - **Warstwa satelitarna Esri zostaje wyłączona na stałe w domyślnej konfiguracji** (`VITE_ENABLE_ESRI_SATELLITE=false`), dopóki właściciel projektu nie zdecyduje się na zakup licencji ArcGIS.
  - **Opcja „Teren / Satelita” jest całkowicie ukryta w interfejsie mapy**, gdy flaga ma wartość `false`, a aplikacja nie wysyła żadnych żądań do `server.arcgisonline.com`. Instrukcję włączenia po zakupie licencji opisano w `README.md`.
  - **Brak cache offline dla Esri:** W `vite.config.ts` (Workbox), `CacheStorage`, `IndexedDB` ani `localStorage` nie istnieje żadna reguła zapisu kafli Esri.
  - **Dynamiczna atrybucja przy włączonej fladze:** Gdy właściciel świadomie włączy flagę `VITE_ENABLE_ESRI_SATELLITE=true`, aplikacja pobiera aktualne pole `copyrightText` bezpośrednio z metadanych usługi (`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer?f=json`) z awaryjnym podpisem `Tiles © Esri`, zamiast utrzymywać ręcznie wpisany, przestarzały zestaw dostawców.
  - **Rekomendowane alternatywy po weryfikacji licencji:**
    1. **ArcGIS Location Platform** z kluczem API i potwierdzoną licencją wdrożeniową.
    2. **EOX Sentinel-2 Cloudless** (`tiles.maps.eox.at`, CC-BY 4.0) z wymaganą atrybucją ESA/EOX.
    3. **OpenTopoMap** (`tile.opentopomap.org`, CC-BY-SA) dla podkładu topograficznego.

---

## 2. Rzeczywisty zakres pamięci offline (PWA)

Aplikacja po wczytaniu zapisuje w pamięci podręcznej przeglądarki (Workbox / Cache Storage):
1. **Pełny interfejs i dane atlasu (precache):** pliki HTML, JS (w tym wszystkie dynamiczne chunki 23 tras i quizów), CSS, czcionki `@fontsource` oraz ikony PWA (`cleanupOutdatedCaches: true` usuwa przestarzałe wersje po aktualizacji wydania).
2. **Wyłącznie ograniczona pamięć kafli OpenStreetMap (`osm-tiles`):** maksymalnie **120 ostatnio wyświetlonych kafli** z `https://tile.openstreetmap.org/` ważnych przez **14 dni** (`CacheFirst`, status `200`).
3. **Brak pełnej mapy offline:** Cały obszar Bliskiego Wschodu i Basenu Morza Śródziemnego na wszystkich przybliżeniach nie jest pobierany z góry. W trybie offline użytkownik może przeglądać wszystkie opisy stacji, odniesienia biblijne, miniquizy, oś czasu oraz fragmenty mapy OpenStreetMap wcześniej odwiedzone i zapisane w cache.

---

## 3. Instrukcja ręcznego testu trybu offline

1. **Pierwsze uruchomienie online:**
   - Otwórz zbudowaną aplikację przez HTTP(S) (`npm run preview` lub GitHub Pages).
   - Sprawdź w DevTools (`Application → Service Workers`), że Service Worker jest aktywny, a następnie przejrzyj kilka stacji na warstwie **Karta** (OSM), aby zapisały się wybrane kafle.
2. **Ponowne uruchomienie offline:**
   - W DevTools w zakładce `Network` włącz tryb **Offline** i odśwież stronę (`F5`).
   - Zweryfikuj, że nagłówek wyświetla status **„Brak połączenia — dostępne tylko wcześniej wczytane fragmenty mapy”**, a interfejs, opisy stacji, komunikaty licencyjne i Miniquiz działają bez błędów.
3. **Czyszczenie pamięci offline bez utraty ustawień:**
   - W oknie **O programie → Dane i licencje** użyj funkcji czyszczenia pamięci offline i sprawdź, że cache Service Workera oraz kafle mapy zostały usunięte, podczas gdy zapisany wybór głosu lektora i flagi samouczka w `localStorage` pozostały nienaruszone.
4. **Brak kafli po wyczyszczeniu cache lub na nieodwiedzonym obszarze:**
   - Przesuń mapę na nieodwiedzony obszar — zweryfikuj baner **„Nie udało się pobrać części kafelków mapy”** z przyciskiem **Ponów**.
5. **Powrót połączenia:**
   - Wyłącz tryb **Offline** w DevTools. Zniknie wskaźnik braku połączenia w nagłówku, a kliknięcie **Ponów** załaduje brakujące kafle i ukryje baner błędu.
