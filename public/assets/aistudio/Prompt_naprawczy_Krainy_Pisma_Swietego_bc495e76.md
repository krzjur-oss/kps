# Prompt naprawczy — Krainy Pisma Świętego

## Rola

Działaj jako starszy inżynier oprogramowania (React, TypeScript, Vite, Leaflet, PWA, testy automatyczne) odpowiedzialny za bezpieczne doprowadzenie projektu **Krainy Pisma Świętego** do stabilnego wydania.

Pracuj bezpośrednio na istniejącym repozytorium. Nie twórz od nowa aplikacji i nie zmieniaj bez uzasadnienia jej wyglądu, układu, treści, nazewnictwa, funkcji ani architektury. Zachowaj obecny charakter atlasu, wszystkie trasy, dane, quizy, samouczek, TTS i obsługę urządzeń mobilnych.

## Materiał wejściowy

Punktem wyjścia jest repozytorium z archiwum `kps-main (1).zip`, wersja `package.json` **1.25.0**. Przed zmianami:
1. Przejrzyj strukturę projektu i aktualny stan gałęzi.
2. Przeczytaj raport audytu `Raport_audytu_Krainy_Pisma_Swietego.md`.
3. Zidentyfikuj rzeczywiste problemy w kodzie. Nie zakładaj, że każdy punkt raportu jest błędem potwierdzonym — część to ryzyka lub kontrole, których nie udało się wykonać z powodu niekompletnej instalacji zależności.
4. Nie usuwaj istniejących funkcji ani danych tylko po to, aby uprościć naprawę.

## Zasady pracy

- Najpierw wykonaj kopię/commit stanu wyjściowego, jeśli środowisko na to pozwala.
- Wprowadzaj małe, logiczne zmiany i testuj je po każdym etapie.
- Nie wyłączaj `strict`, `noUnusedLocals` ani `noUnusedParameters` w TypeScript.
- Nie obchodź błędów przez dodawanie `any`, `@ts-ignore`, wyciszanie testów lub obniżanie jakości kontroli.
- Nie aktualizuj hurtowo zależności bez analizy kompatybilności i testów.
- Nie zmieniaj treści biblijnych, lokalizacji ani chronologii bez wskazania konkretnego błędu i uzasadnienia źródłowego.
- Nie deklaruj, że testy/build/audit przeszły, jeśli nie zostały rzeczywiście wykonane i zakończone kodem 0.
- Jeśli środowisko nie ma dostępu do npm lub sieci, odnotuj to jako blokadę. Nie przedstawiaj błędu instalacji jako błędu aplikacji.
- Zachowaj kompatybilność GitHub Pages, w tym wdrożenie w podścieżce.
- Nie dodawaj kluczy API ani sekretów do kodu, repozytorium lub plików publicznych.

## Etap 1 — odtworzenie i weryfikacja środowiska

1. Sprawdź wersje Node.js i npm oraz zgodność z workflow CI (Node 22).
2. Wykonaj czystą instalację `npm ci`.
3. Uruchom kolejno:
   - `npm run lint`
   - `npm test`
   - `npm run build`
   - `npm audit --omit=dev --audit-level=high`
4. Zapisz pełne wyniki. Jeżeli instalacja nie powiedzie się z powodu sieci/rejestru npm, przerwij wnioskowanie o stanie kodu i opisz blokadę.
5. Napraw rzeczywiste błędy TypeScript, testów i kompilacji, nie maskując ich.

## Etap 2 — stabilizacja Leaflet

W `src/components/MapContainer.tsx`:
1. Znajdź wszystkie odwołania do prywatnego pola Leaflet `_mapPane` oraz rzutowania `as any`.
2. Zastąp je publicznym API Leaflet i jawnym zarządzaniem cyklem życia instancji mapy.
3. Zachowaj poprawne działanie inicjalizacji, usuwania mapy, zmiany rozmiaru, zmiany trasy, warstw kafelków, markerów, tooltipów i polilinii.
4. Zadbaj, aby timery i event listenery były zawsze sprzątane.
5. Nie dopuszczaj do wielokrotnej inicjalizacji mapy w tym samym kontenerze.
6. Dodaj testy lub kontrolowane testy integracyjne dla cyklu życia mapy, o ile architektura testowa na to pozwala.

## Etap 3 — dostawcy map i tryb offline

1. Zweryfikuj aktualne warunki użycia i wymagania atrybucji OpenStreetMap oraz Esri World Imagery. Nie zgaduj warunków licencyjnych.
2. Usuń nierozstrzygnięte TODO dotyczące produkcyjnego użycia Esri dopiero po podjęciu i udokumentowaniu decyzji.
3. Jeżeli warunki Esri są niejasne lub nieodpowiednie, zaproponuj alternatywę, ale nie przełączaj dostawcy bez uzasadnienia i zachowania atrybucji.
4. Utrzymaj czytelny komunikat przy braku sieci lub błędzie pobierania kafelków.
5. Sprawdź rzeczywisty zakres PWA cache. Nie obiecuj pełnej mapy offline, jeżeli cache obejmuje tylko ograniczoną liczbę kafelków.
6. Dodaj test lub instrukcję ręcznego testu offline: pierwsze uruchomienie online, ponowne uruchomienie offline, zmiana trasy, brak kafelków i powrót połączenia.

## Etap 4 — walidacja danych tras

Dodaj walidator danych dla wszystkich tras ładowanych przez `src/data/journeys/index.ts`. Walidator powinien sprawdzać co najmniej:
- unikalność `id` wydarzeń w obrębie trasy;
- obecność wymaganych pól wydarzenia;
- poprawność liczbową i zakres współrzędnych (`lat` od -90 do 90, `lng` od -180 do 180);
- istnienie `event.period` w `journey.periods`;
- zgodność kluczy okresów z ich `id`;
- poprawność `mapCenter` i `mapZoom`;
- niepuste tablice wydarzeń tam, gdzie trasa wymaga punktów;
- poprawność `chronologyOrder` i wykrywanie duplikatów, ale bez automatycznego sortowania i zmiany danych.

Uruchamiaj walidację w testach i — jeśli nie powoduje niepotrzebnego kosztu — w trybie deweloperskim. Komunikaty błędów powinny wskazywać ID trasy, ID wydarzenia i pole.

Nie koryguj automatycznie współrzędnych, nazw, siglów ani kolejności. Zgłaszaj anomalie do ręcznej weryfikacji.

## Etap 5 — quiz

W `src/components/Sidebar.tsx`:
1. Przenieś losowanie odpowiedzi z obliczenia `useMemo` do jawnej funkcji uruchamianej przy rozpoczęciu lub ponownym uruchomieniu quizu.
2. Przechowuj przetasowany zestaw pytań w stanie.
3. Zachowaj przypisanie poprawnej odpowiedzi po tasowaniu.
4. Zapewnij powtarzalność w testach przez możliwość podania generatora losowego/ziarna albo przez testowanie czystej funkcji tasującej.
5. Sprawdź reset wyniku, indeksu pytania, zaznaczenia i statusu odpowiedzi po zmianie trasy oraz restarcie quizu.

## Etap 6 — moduł nagrań MP3

Sprawdź `src/lib/tts/narrationSource.ts`:
1. Ustal, czy odtwarzanie MP3 jest planowaną funkcją wydania.
2. Jeśli tak: zintegruj mechanizm z UI, użyj ścieżek zgodnych z `import.meta.env.BASE_URL`, dodaj manifest nagrań i obsługę błędu/odtwarzania oraz test dla wdrożenia w podścieżce.
3. Jeśli nie: usuń wyłącznie nieużywany kod i testy związane z nieaktywną funkcją, po potwierdzeniu braku zależności.
4. Nie deklaruj istnienia nagrań, jeśli pliki nie są obecne.

## Etap 7 — testy automatyczne

Dodaj testy integracyjne/E2E dla kluczowych przepływów:
- uruchomienie aplikacji;
- wybór każdej grupy tras i poprawne załadowanie danych;
- wybór punktu z mapy i z listy;
- poprzedni/następny punkt;
- filtr okresu i wyszukiwanie;
- uruchomienie, odpowiedź, wynik i restart quizu;
- przełączenie widoku mapa/informacje na urządzeniu mobilnym;
- zamykanie dialogów i podstawowa obsługa klawiaturą;
- TTS: brak polskiego głosu, wybór głosu, start/stop, zmiana trasy podczas odczytu;
- obsługa błędu dynamicznego importu trasy.

Wybierz lekkie narzędzie zgodne z istniejącym projektem. Nie dodawaj dużego stosu testowego bez potrzeby. Testy nie mogą zależeć od dostępności zewnętrznych serwerów mapowych — mockuj kafelki lub odseparuj je od asercji.

## Etap 8 — dostępność i jakość kodu

1. Sprawdź dialogi pod kątem focus trap, przywracania fokusu, Escape i poprawnego `aria`.
2. Sprawdź obsługę klawiaturą kontrolek mapy, quizu i osi czasu.
3. Zweryfikuj kontrast tekstów i stanów interaktywnych.
4. Usuń nieużywane importy, martwy kod i TODO, które zostały rozwiązane.
5. Nie zmieniaj wyglądu bez potrzeby. Zachowaj responsywność i obecny język wizualny.

## Etap 9 — GitHub Pages i PWA

1. Zweryfikuj build dla `VITE_BASE_URL=/`.
2. Zweryfikuj build dla przykładowej podścieżki, np. `/krainy-pisma/`.
3. Sprawdź ścieżki assetów, manifest, `start_url`, `scope`, ikony i service worker.
4. Upewnij się, że dynamiczne importy tras działają po publikacji.
5. Sprawdź aktualizację service workera i zachowanie starego cache po nowym wydaniu.
6. Nie cache'uj bezterminowo plików o zmiennej treści bez strategii wersjonowania.

## Etap 10 — raport końcowy

Po zakończeniu prac utwórz plik `RAPORT_NAPRAWY.md`, który zawiera:
- listę zmian z nazwami plików;
- listę wykrytych i naprawionych błędów;
- listę ryzyk pozostawionych świadomie;
- wyniki `npm ci`, lint, testów, build i npm audit wraz z kodami zakończenia;
- testy ręczne wykonane na desktopie i mobile;
- wynik weryfikacji wdrożenia root/subpath;
- decyzję w sprawie Esri/OSM i MP3;
- ograniczenia, których nie udało się zweryfikować.

Nie wpisuj „zaliczone”, jeśli test nie został wykonany. Każde odstępstwo opisz jawnie.

## Definicja ukończenia

Prace są ukończone dopiero wtedy, gdy:
- wszystkie możliwe kontrole automatyczne są zielone;
- nie ma błędów TypeScript ani build;
- istnieją testy walidujące dane tras i kluczowe zachowania;
- mapa nie opiera się na prywatnym `_mapPane`;
- quiz zachowuje prawidłowy indeks odpowiedzi po tasowaniu;
- ścieżki działają na GitHub Pages w root i podścieżce;
- ryzyka usług zewnętrznych i offline są opisane;
- powstał kompletny `RAPORT_NAPRAWY.md`.

**Najważniejsze:** naprawiaj istniejący program, nie przebudowuj go od zera. Zachowaj jego dane i funkcjonalność. W razie niepewności najpierw zbadaj, a dopiero potem zmieniaj.
