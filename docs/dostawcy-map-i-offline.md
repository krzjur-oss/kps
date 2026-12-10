# Dostawcy map i tryb offline (PWA)

## 1. Warunki użycia i atrybucja dostawców kafli

### A. OpenStreetMap Standard (`tile.openstreetmap.org` — warstwa „Karta”)
- **Zasady użycia (OSMF Tile Usage Policy):**
  - Wymagany jest protokół HTTPS (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`) oraz poprawny nagłówek `Referer` — w projekcie skonfigurowano `<meta name="referrer" content="strict-origin-when-cross-origin" />` (nie wolno ustawiać `no-referrer`).
  - Zabronione jest masowe pobieranie (scraping/pre-fetching) całych obszarów z góry.
  - Zezwala się (a wręcz zaleca) na lokalne cache'owanie przeglądanych kafli przez co najmniej 7 dni w celu odciążenia serwerów OSM.
- **Wymagana atrybucja:** Widoczna informacja o prawach autorskich i licencji **ODbL**:
  `© OpenStreetMap contributors (ODbL)`.
- **Status w projekcie:** Aktywna warstwa domyślna do zastosowań edukacyjnych i małego/średniego ruchu.

### B. Esri World Imagery (`server.arcgisonline.com` — warstwa „Teren / Satelita”)
- **Zasady użycia (Esri Master License Agreement / ArcGIS Developer Terms):**
  - Wyświetlanie podkładów w projektach produkcyjnych i publicznych w modelu ArcGIS Location Platform docelowo wymaga uwierzytelniania kluczem API (`token`) lub konta deweloperskiego ArcGIS oraz niekomercyjnego lub odpowiedniego licencyjnie zakresu użycia.
  - Warunki Esri zabraniają masowego pobierania oraz trwałego cache'owania surowych kafli poza oficjalnymi mechanizmami offline Esri.
- **Wymagana atrybucja:**
  `Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community`.
- **Podjęta decyzja architektoniczna:**
  - Zachowano opcjonalną warstwę „Teren / Satelita” wyłącznie do **pracy online** w wersji edukacyjnej, z pełną atrybucją Esri.
  - **Usunięto trwałe cache'owanie kafli Esri z Service Workera (`vite.config.ts`)**, aby nie naruszać zakazu offline'owego zapisu surowych kafli z endpointu REST.
  - Przy braku połączenia lub błędzie serwera kafli (`tileerror`) aplikacja wyświetla czytelny baner ostrzegawczy z przyciskiem **Ponów** i możliwością przełączenia z powrotem na warstwę **Karta**.
  - **Rekomendowane alternatywy produkcyjne (gdy potrzebna jest warstwa bez klucza lub komercyjna skalowalność):**
    1. **EOX Sentinel-2 Cloudless** (`tiles.maps.eox.at`, CC-BY 4.0) jako otwarty podkład satelitarny z jawną atrybucją ESA/EOX.
    2. **OpenTopoMap** (`tile.opentopomap.org`, CC-BY-SA) jako topograficzna mapa terenowa spójna z warunkami OpenStreetMap.
    3. Rejestracja klucza w **ArcGIS Location Platform** (przekazywanego przez zmienną środowiskową po akceptacji warunków Esri przez właściciela).

---

## 2. Rzeczywisty zakres pamięci offline (PWA)

Aplikacja po wczytaniu zapisuje w pamięci podręcznej przeglądarki (Workbox):
1. **Pełny interfejs i dane atlasu (precache):** pliki HTML, JS (w tym wszystkie chunki 23 tras i quizów), CSS, czcionki `@fontsource` oraz ikony PWA (`cleanupOutdatedCaches: true` usuwa przestarzałe wersje po aktualizacji wydania).
2. **Wyłącznie ograniczona pamięć kafli OpenStreetMap (`osm-tiles`):** maksymalnie **120 ostatnio wyświetlonych kafli** ważnych przez **14 dni** (`CacheFirst`).
3. **Brak pełnej mapy offline:** Cały obszar Bliskiego Wschodu i Basenu Morza Śródziemnego na wszystkich przybliżeniach nie jest pobierany z góry. Warstwa satelitarna wymaga aktywnego internetu. W trybie offline użytkownik może przeglądać wszystkie opisy, teksty biblijne, quizy, oś czasu oraz fragmenty mapy OpenStreetMap wcześniej odwiedzone w danej sesji.

---

## 3. Instrukcja ręcznego testu trybu offline

1. **Pierwsze uruchomienie online:**
   - Otwórz zbudowaną aplikację przez HTTP(S) (`npm run preview` lub GitHub Pages).
   - Sprawdź w DevTools (`Application → Service Workers`), że Service Worker jest aktywny, a następnie przejrzyj kilka stacji na warstwie **Karta** (OSM), aby zapisały się wybrane kafle.
2. **Ponowne uruchomienie offline:**
   - W DevTools w zakładce `Network` włącz tryb **Offline** i odśwież stronę (`F5`).
   - Zweryfikuj, że nagłówek wyświetla status **„Brak połączenia — dostępne tylko wcześniej wczytane fragmenty mapy”**, a interfejs, teksty stacji, Tekst biblijny i Miniquiz działają bez błędów.
3. **Zmiana trasy offline:**
   - Zmień trasę na inną z listy (np. *Wyjście z Egiptu*). Jeśli wszystkie zasoby zostały wcześniej wczytane przez precache Workboxa, trasa powinna załadować się normalnie; jeśli chunk nie został zapisany przed rozłączeniem, pojawi się nieblokujący alert: *„Nie udało się wczytać trasy — sprawdź połączenie”*.
4. **Brak kafli i warstwa satelitarna offline:**
   - Przesuń mapę na nieodwiedzony obszar lub przełącz warstwę na **Teren / Satelita**.
   - Zweryfikuj pojawienie się komunikatu **„Nie udało się pobrać części kafelków mapy”** z przyciskiem **Ponów** / **Przełącz na Kartę**.
5. **Powrót połączenia:**
   - Wyłącz tryb **Offline** w DevTools.
   - Zniknie wskaźnik braku połączenia w nagłówku, a kliknięcie **Ponów** (lub przesunięcie mapy) załaduje brakujące kafle i automatycznie ukryje komunikat błędu kafli.
