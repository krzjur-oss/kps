# Polityka prywatności i przetwarzania danych lokalnych

Data aktualizacji: **2026-12-10**.

## 1. Administrator / Autor projektu

Projekt **„Krainy Pisma Świętego”** jest w pełni statyczną aplikacją edukacyjną działającą po stronie przeglądarki użytkownika. Kontakt z autorem projektu: **mgr Krzysztof Jureczek** (<mailto:kjureczek@proton.me>).

## 2. Brak backendu, kont użytkowników i śledzenia

- Aplikacja **nie posiada serwera backendowego**, bazy danych użytkowników ani systemu logowania.
- Aplikacja **nie zbiera** danych osobowych, nie wysyła telemetrii, nie używa plików cookies śledzących ani zewnętrznych skryptów analitycznych lub reklamowych.

## 3. Dane zapisywane lokalnie w przeglądarce (`localStorage`)

Aplikacja korzysta z `localStorage` wyłącznie za pośrednictwem modułu `src/lib/safeStorage.ts` z zamkniętą listą 3 krótkich kluczy preferencji:

1. `gospel_map_tutorial_seen` (`"true"`) — informacja, czy okno samouczka zostało wyświetlone przy pierwszym uruchomieniu.
2. `gospel_map_about_seen` (`"true"`) — informacja, czy okno *O programie* zostało wyświetlone przy pierwszym uruchomieniu.
3. `gospel_map_voice_uri` (tekst do 256 znaków) — identyfikator wybranego przez użytkownika polskiego głosu lektora w przeglądarce.

W `localStorage` **nie są zapisywane** teksty biblijne, trasy, obiekty JSON, obrazy, notatki ani dane osobowe. W przypadku zablokowania `localStorage` (np. tryb prywatny) aplikacja przechodzi na tymczasowy zapis sesyjny w pamięci RAM, informując uczciwie o braku trwałego zapisu.

## 4. Pamięć podręczna offline PWA (`Cache Storage` / Workbox)

Aby umożliwić działanie interfejsu i podstawowej mapy przy słabym połączeniu lub offline:

- **Precache aplikacji:** Service Worker zapisuje statyczne pliki HTML, JS, CSS, ikony PWA oraz lokalne fonty `@fontsource`.
- **Kafle OpenStreetMap (`osm-tiles`):** Zapisywanych jest maksymalnie **120 ostatnio przeglądanych kafli** przez okres **14 dni**. Aplikacja nie wykonuje masowego pobierania ani prefetchu obszarów z góry.
- **Zarządzanie przez użytkownika:** W oknie **O programie → Dane i licencje** dostępny jest osobny przycisk czyszczenia pamięci offline (z podglądem i potwierdzeniem), który usuwa wyłącznie `Cache Storage` (pliki PWA i kafle mapy) bez usuwania ustawień w `localStorage`.

## 5. Połączenia z zewnętrznymi serwerami mapowymi

- **OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`):** Podczas wyświetlania mapy przeglądarka wysyła żądania HTTP po widoczne kafle mapy bezpośrednio do serwerów OpenStreetMap Foundation. W żądaniu przekazywane są standardowe dane sieciowe (adres IP, `User-Agent` przeglądarki oraz nagłówek `Referer` zgodny z `Referrer-Policy: strict-origin-when-cross-origin`, wymagany przez OSMF Tile Usage Policy).
- **Esri World Imagery (`server.arcgisonline.com`):** Warstwa satelitarna jest **domyślnie wyłączona** i w standardowej konfiguracji przeglądarka **nie nawiązuje żadnych połączeń** z serwerami Esri.
- **Syntezator mowy (Web Speech API):** Opcjonalny lektor korzysta z mechanizmu `window.speechSynthesis` przeglądarki. W zależności od systemu operacyjnego i wybranego głosu (`lokalny` vs `sieciowy` w ustawieniach odtwarzania) przetwarzanie mowy odbywa się lokalnie na urządzeniu albo przez usługę syntezy mowy dostawcy przeglądarki.
