# Prompt naprawczy: „Krainy Pisma Świętego” (kps-main)

Wklej całość do Claude Code uruchomionego w katalogu projektu. Pochodzi z raportu `Raport_audytu_KPS.md` (identyfikatory S-/D-/C- odsyłają do niego).

---

## Rola i zasady

Jesteś starszym inżynierem frontendu (React 19, TypeScript, Vite 6, Leaflet, PWA). Naprawiasz aplikację „Krainy Pisma Świętego” — polskojęzyczny atlas biblijny używany na katechezie, w parafiach i szkołach, także przez osoby starsze i na projektorach.

Zasady:
- Pracuj na osobnej gałęzi `audyt-napraw`, **jeden commit na fazę**, komunikaty po polsku. Nie wypychaj zmian.
- Po każdej fazie uruchom `npx tsc --noEmit` i `npx vite build`; muszą przechodzić.
- Nie zmieniaj treści merytorycznej opisów stacji (`src/data/journeys/*`), poza wskazanymi wyjątkami. **Nie wymyślaj cytatów biblijnych.**
- Nie zmieniaj tekstu licencji w „O programie” (to decyzja właściciela), tylko wskaż w podsumowaniu.
- Język UI: polski. Zachowaj paletę i styl (parchment/terracotta/sage).
- Gdy coś jest niejednoznaczne albo dotyczy „Decyzji właściciela” na końcu, **nie zgaduj**: zrób wersję bezpieczną, oznacz `TODO(właściciel)` i wypisz w podsumowaniu.

## Faza 0 — baza

1. Utwórz gałąź. Zapisz wyniki bazowe: `tsc`, `vite build`, rozmiar głównego chunku (obecnie ok. 1453 kB).
2. Dodaj `vitest` (devDependency) pod testy czystych funkcji z faz 3 i 4.

## Faza 1 — rzetelność treści (P0) — C-1, D-4, D-5, D-6, D-1

1. **C-1.** W `Sidebar.tsx` (sekcja „Pismo Święte”) i w karcie mobilnej `App.tsx`: pole `desc` to streszczenie.
   - Nagłówek „Pismo Święte (ref)” → **„Streszczenie”**, a odniesienie pokaż osobno jako „Odniesienie biblijne: {bibleRef}”.
   - Usuń cudzysłowy „…” wokół `desc` (zostaw kursywę).
   - Tekst dla lektora: usuń frazę „Słowa Pisma Świętego.”; użyj „{name}. {desc}. Kontekst: {fullDesc}” (docelowo przez moduł z fazy 3).
2. **D-4.** Popraw trzy miejsca: `AboutDialog.tsx` (akapit „Wprowadzenie Naukowe” i punkt „Teksty Pisma Świętego”, oraz wpis wersji 1.13.0 „Złoty Standard V wydania”) i `TutorialDialog.tsx` („autorytatywnym V wydaniu”). Usuń twierdzenie o „oficjalnym tekście liturgicznym”. Proponowane brzmienie: *„Odniesienia biblijne oparte są na Biblii Tysiąclecia (wyd. V). Uwaga: oficjalny tekst liturgiczny podaje Lekcjonarz mszalny i może się nieznacznie różnić od tekstu Biblii Tysiąclecia.”* Zmień też „Wygenerowane i zweryfikowane merytorycznie przez Magisterium AI” na „Opracowane z użyciem narzędzi AI (m.in. Magisterium AI); wymagają weryfikacji redakcyjnej”.
3. **D-5.** Ujednolić nazewnictwo lektora: wszędzie „**Lektor**”; przyciski „Odtwórz” / „Zatrzymaj” (ikony Play/Square lub Pause tam, gdzie to rzeczywiście pauza). Popraw: Samouczek krok 4, treść stacji 1 trasy `intro` (punkt 4), etykiety wstążki („Synchronizuj ze słuchaj” → „Czytaj automatycznie (lektor)”), `title` przycisków. Jeśli przycisk anuluje odczyt, nie nazywaj go „Wstrzymaj”.
4. **D-6.** Popraw Samouczek krok 5 i `intro` (punkt 5): quiz jest dla **trasy** i znajduje się w zakładce „Miniquiz” obok „Miejsca”. Opisz to zgodnie z interfejsem. Dodaj w karcie stacji wyraźny przycisk/link „Miniquiz tej trasy” przewijający do zakładki i ją aktywujący (jeśli trasa ma quiz); dla tras bez quizu nie pokazuj obietnicy quizu.
5. **D-1.** W stacji 1 trasy `intro` dodaj na górze akapit: „**Zanim wybierzesz trasę, przeczytaj Samouczek.**” oraz w komponencie `Sidebar` (tylko dla `activeJourney.id === 'intro'`) przycisk „Otwórz Samouczek” wywołujący otwarcie `TutorialDialog` (przekaż callback `onOpenTutorial` z `App`). Samouczek otwiera się przy pierwszym uruchomieniu — nie oznaczaj „About” jako zobaczonego, jeśli użytkownik go nie zobaczył (poprawka logiki flag w `App.tsx`).
6. **C-6.** Popraw literówki: „Przedsięwźmij” → „Przedsięweź”, „precyzyznymi” → „precyzyjnymi” (×2), „Korneliusza v Cezarei” → „w Cezarei”, dosłowne `**pisemnej zgody**` w `AboutDialog.tsx` → `<strong>`; usuń nieistniejące klasy `-left-[px]` i `bg-purple-5` (popraw na poprawne).

Kryterium: `grep -rn "Złoty Standard\|oficjalny i powszechnie\|Czytaj na głos\|Synchronizuj ze słuchaj" src` zwraca 0 trafień; w UI nie występuje „Słowa Pisma Świętego” przed `desc`.

## Faza 2 — niezawodność (P1) — S-03, S-04

1. **S-03.** Utwórz `src/lib/safeStorage.ts` (`get/set` w `try/catch`, fallback w pamięci). Zamień wszystkie użycia `localStorage` w `App.tsx`. Dodaj `src/components/ErrorBoundary.tsx` (komunikat po polsku + przycisk „Odśwież”) owijający `<App/>` w `main.tsx`.
   Test: z `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('x','SecurityError')}})` aplikacja ma się wyrenderować.
2. **S-04.** `loadJourney`: dodaj `.catch` w `App.tsx`; przy błędzie pokaż nieblokujący komunikat („Nie udało się wczytać trasy — sprawdź połączenie”), zostaw poprzednią trasę i **zsynchronizuj `activeJourneyId` z faktycznie wczytaną trasą** (selektor ma wskazywać aktualną). Nieznane ID: loguj ostrzeżenie zamiast cichego powrotu do `intro`.
3. Popraw zależności efektu autoodtwarzania z lektorem (`App.tsx` ok. l.120–151): dodaj `events`, `activeEvent`, `isPlaying`; po zmianie trasy nie czytaj danych starej trasy.

## Faza 3 — lektor (P1) — D-7

Utwórz `src/lib/tts/` z czystymi, przetestowanymi funkcjami:

1. `pickPolishVoice()`: z `speechSynthesis.getVoices()` (nasłuchuj `voiceschanged`) wybierz głos z `lang` zaczynającym się od `pl`, preferując `localService`. Jeśli brak — `ttsAvailable=false`: przyciski lektora wyłączone z podpisem „Brak polskiego głosu na tym urządzeniu”; autoodtwarzanie z lektorem wyłączone. Ustaw `utterance.voice` i `utterance.lang='pl-PL'`.
2. `stripMarkdown(text)`: usuń nagłówki `#`, znaczniki list (`-`, `*`, `1.`), pogrubienia/kursywy, linki `[t](u)`→`t`, backslashe, `\n`→pauza (kropka lub przecinek).
3. `expandScriptureRefs(text)`: zamień sygnatury na pełną formę mówioną. Przykład: `Rdz 2, 11` → „Księga Rodzaju, rozdział drugi, wiersz jedenasty”; `Rdz 35, 27-29` → „…rozdział trzydziesty piąty, wiersze od dwudziestego siódmego do dwudziestego dziewiątego”; `Rdz 29-31` → „rozdziały od dwudziestego dziewiątego do trzydziestego pierwszego”; `Rdz 35, 27-29; 49, 31` → obsłuż średnik jako kolejne fragmenty tej samej księgi; `1 Krl 12, 28` → „Pierwsza Księga Królewska…”; `J 1,28` (bez spacji) obsłuż identycznie.
   - Zbuduj słownik wszystkich skrótów **Biblii Tysiąclecia** (Rdz, Wj, Kpł, Lb, Pwt, Joz, Sdz, Rt, 1–2 Sm, 1–2 Krl, 1–2 Krn, Ezd, Ne, Tb, Jdt, Est, 1–2 Mch, Hi, Ps, Prz, Koh, Pnp, Mdr, Syr, Iz, Jr, Lm, Ba, Ez, Dn, Oz, Jl, Am, Ab, Jon, Mi, Na, Ha, So, Ag, Za, Ml, Mt, Mk, Łk, J, Dz, Rz, 1–2 Kor, Ga, Ef, Flp, Kol, 1–2 Tes, 1–2 Tm, Tt, Flm, Hbr, Jk, 1–2 P, 1–3 J, Jud, Ap) z pełnymi polskimi nazwami. Dla ewangelii i listów użyj form „Ewangelia według świętego Mateusza”, „List do Rzymian” itd.
   - Zaimplementuj `ordinalPl(n, 'm'|'gen')` (1–176, mianownik/dopełniacz rodzaju męskiego; Ps 119 ma 176 wierszy).
   - Dodatkowo wspieraj warianty zapisu spotykane w danych: `1 Król`, `Genesis 10` (nazwa pełna zostaje bez zmian).
   - Testy jednostkowe: min. 15 przypadków, w tym te powyżej.
4. `splitIntoChunks(text, maxLen≈180)`: dziel po zdaniach; odczytuj kolejno, każdy fragment jako osobna `SpeechSynthesisUtterance` (omija obcinanie długich wypowiedzi w Chromium — do potwierdzenia na urządzeniach).
5. Napraw wyścig: w handlerach `onend/onerror` sprawdzaj, czy `speechUtteranceRef.current === utterance` (i ignoruj `error` typu `interrupted`/`canceled` ze starej wypowiedzi). Przy `onerror` w trybie autoodtwarzania z lektorem: wyłącz `isPlaying`, pokaż komunikat; nie zostawiaj pętli w stanie zawieszonym.
6. Słownik wymowy `ttsPronunciations.ts` (podmiana nazw własnych na zapis fonetyczny, wypełniony **tylko** po odsłuchu na polskim głosie; zacznij od pustego z mechanizmem). Nie zgaduj.
7. Przygotuj interfejs `NarrationSource` (nagranie `public/audio/{journeyId}/{eventId}.mp3` → fallback TTS) bez dodawania plików; sprawdzanie dostępności nagrania przez `HEAD`/mapę manifestu. Nagrania to decyzja właściciela (patrz niżej).

## Faza 4 — układ i proporcje (P2) — D-2, D-3, C-5, C-4

1. **D-2.** Panel boczny: tytuł trasy `text-2xl uppercase` → ok. `text-lg`, bez wersalików, bez nachodzenia na ikonę (usuń lub przesuń `BookOpenCheck`, długi `era` ma się zawijać). Zmniejsz górne marginesy/odstępy, aby karta stacji była widoczna bez przewijania na 1366×768.
   Wstążka dolna: docelowo ≤ 64 px na desktopie i ≤ 25% wysokości na telefonie (obecnie 101 px / 246 px). „Autoodtwarzanie” → ikona ▶ (⏸ gdy gra), `aria-label` i `title` „Odtwórz automatycznie / Zatrzymaj”; ustawienia (pauza, lektor) schowaj do rozwijanego menu ⚙. Oś czasu: dla >12 stacji przewijalna poziomo z auto-centrowaniem aktywnej stacji (dziś 27 kółek wychodzi poza kontener).
2. **D-3.** Usuń cytat „Kto ma uszy do słuchania… (Mk 4, 9)” ze stopki panelu; umieść go jako motto w „O programie” (zakładka „O programie”) i pod tytułem stacji 1 trasy `intro`.
3. **C-5.** Na telefonie dodaj w widoku mapy małe menu wyboru trasy (lub skrót do zmiany trasy), aby nie wymagać przełączania na „Opis i Quiz”.
4. **C-4.** Dostępność: ciemniejszy kolor tekstu drugorzędnego (np. `#6b6b52`, cel ≥ 4,5:1 na tłach `#f9f7f2`/`#f2f0e9`; zweryfikuj skryptem), minimalny rozmiar tekstu 12 px (zastąp `text-[9px]`/`text-[10px]` w treści użytkowej), jeden `<h1>` na stronę (nagłówek aplikacji → `<p>`/`<div>` lub tytuł trasy → `<h2>`), `aria-label` na przyciskach ikonowych i kółkach osi czasu, `htmlFor`/`id` dla selektora tras, dialogi z `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, zamykaniem Escape, pułapką fokusa i zwrotem fokusa po zamknięciu.

## Faza 5 — wydajność i higiena (P2/P3) — C-3, S-01, S-02, S-09, S-10

1. **C-3.** Zastąp `import * as Icons` w `Sidebar.tsx` jawną mapą `iconMap` 42 używanych ikon (lista: Compass, Map, Flame, BookOpen, Home, Droplet, Footprints, Wine, Anchor, Heart, Navigation, ShieldAlert, UserX, Sparkles, Eye, Info, HelpCircle, ArrowUpRight, CheckCircle, Users, MapPin, Swords, Award, Waves, Gift, Sword, BookOpenCheck, UserMinus, Shield, Activity, Hammer, Flag, Castle, Skull, RotateCcw, Globe, Send, Crown, Book, Key, Volume2, PenTool) z awaryjną ikoną `Compass`/`MapPin`. Dodaj test sprawdzający, że każdy `iconName` z danych istnieje w mapie. Oczekiwany efekt: główny chunk ≈ 625 kB (z 1453 kB).
2. **S-02/S-01/S-10.** Wybierz jeden menedżer (npm): usuń `bun.lock`, usuń z lockfile pozostałości szablonu (`express`, `@types/express`, `body-parser`, `@google/genai`, `dotenv`), uruchom `npm install` i zacommituj zgodny `package-lock.json`; `npm ci` ma działać. Zaktualizuj `vite` do najnowszej 6.x z poprawkami (`npm audit fix` bez `--force`; zmiany major tylko za zgodą). Przenieś `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `vite-plugin-pwa` do `devDependencies`, usuń duplikat `vite`, usuń nieużywane `autoprefixer`, `tsx`, `esbuild` (potwierdź brakiem użyć), usuń `.env.example` (nieużywany), skrypt `dev` bez `--host=0.0.0.0` (opcjonalnie osobny `dev:lan`). Ustaw `name`, `version` w `package.json` i pokazuj wersję w „O programie” z jednego źródła (`import.meta.env`/`define`). Dodaj `npm audit --omit=dev --audit-level=high` jako skrypt `audit:prod`.
3. **S-09.** Znajdź przyczynę błędu Leaflet (`_leaflet_pos` na usuniętym elemencie): efekt inicjalizacji mapy z `[]` + StrictMode + trwające `flyTo`. Napraw u źródła (zatrzymuj animacje przed `remove()`, sprawdzaj `mapRef.current` w efektach, wywołuj `map.stop()`), następnie **usuń** skrypt `postinstall`, wtyczkę `patch-leaflet-pos` i monkey-patch. Zachowaj je, jeśli błąd nadal się odtwarza; wtedy zostaw jedno miejsce poprawki i udokumentuj.

## Faza 6 — bezpieczeństwo warstwowe, PWA, zasoby zewnętrzne (P3) — S-05, S-06, S-07, S-11, S-12

1. **S-06.** Zainstaluj `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono` (subset latin + latin-ext dla polskich znaków; tylko używane grubości) i usuń `@import` Google Fonts z `index.css` oraz regułę cache `fonts.googleapis`/`gstatic` z `vite.config.ts`.
2. **S-05.** Dodaj CSP (meta w `index.html` lub nagłówek — **nie** `no-referrer`): `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.tile.openstreetmap.org https://server.arcgisonline.com; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'`. Zweryfikuj w przeglądarce, że mapa, kafle i PWA działają, bez błędów CSP w konsoli. Dodaj plik `docs/naglowki-hostingu.md` z zalecanymi nagłówkami (CSP, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors`).
3. **S-07.** Atrybucja OSM z linkiem: `&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`. Esri: `TODO(właściciel)` — potwierdź warunki użycia (patrz „Decyzje”).
4. **S-11.** `vite.config.ts`: `base`/`start_url`/`scope` z jednej zmiennej (`'./'` lub konfigurowalne); usuń `orientation: 'portrait-primary'` (lub `any`); w `cacheableResponse` ogranicz do `[200]` tam, gdzie serwer wysyła CORS (OSM ma CORS; sprawdź Esri i dodaj `crossOrigin: ''` do warstw kafli), dodaj ikony PNG 192/512 (wygeneruj z `icon.svg`). Zmień komunikat „Tryb Offline” na „Brak połączenia — dostępne tylko wcześniej wczytane fragmenty mapy”.
5. **S-12.** W `react-markdown` ustaw `disallowedElements={['img','iframe','script','a']}` (lub kontrolowany renderer linków `rel="noopener noreferrer" target="_blank"`) i `skipHtml`.
6. **C-2.** Znormalizuj skróty ksiąg w `bibleRef` do skrótów BT (`1 Król` → `1 Krl`, spacja po przecinku: `J 1,28` → `J 1, 28`) skryptem jednorazowym z raportem zmian; **nie** zmieniaj niczego poza polem `bibleRef` i tytułem „Genesis 10” → „Księga Rodzaju 10” w `nations.ts` oraz opisie trasy.

## Faza 7 — quizy (P2) — D-6 (jeśli właściciel zatwierdzi)

Uzupełnij trasy z 0–2 pytaniami (`intro`: 0; `paul1`, `paul3`, `joshua`: 1; `exodus`, `nations`, `israel_conquests`, `apostles_journeys`, `peter_journey`, `paul2`, `holy_family`, `nt_events`: 2) do **min. 5 pytań na trasę**, w tym samym formacie (`QuizQuestion`, 4 opcje, `biblicalContext`, `explanation`). Pytania mają wynikać wyłącznie z treści stacji tej trasy (bez nowych faktów); oznacz wszystkie nowe `// DO REDAKCJI` do weryfikacji merytorycznej. Rozmieść poprawne odpowiedzi równomiernie w źródle (obecnie 44/56 na indeksie 0). Dodaj test: każda trasa z quizem ma ≥5 pytań, 4 unikalne opcje, `correctAnswerIndex` w zakresie.

## Weryfikacja końcowa (obowiązkowa)

- `npx tsc --noEmit`, `npm run build`, `npm test`, `npm ci` (na czysto), `npm run audit:prod` — raportuj wyniki.
- Playwright (Chromium): 1366×768 i 390×844 — brak poziomego przewijania strony, wstążka w limitach, aplikacja renderuje się z zablokowanym `localStorage`, brak błędów w konsoli, brak naruszeń CSP, trasa `nations` (27 stacji) nawigowalna.
- Wypisz: co zrobiono, co pominięto i dlaczego, listę `TODO(właściciel)`, zmianę rozmiaru paczki, wynik `npm audit`.

## Decyzje właściciela (nie rozstrzygaj samodzielnie)

1. **Nagrania lektora** zamiast/oprócz syntezatora (wskazanie lektora, zgoda na wykorzystanie głosu, zakres: wszystkie 216 stacji czy wybrane trasy, hosting plików audio i wpływ na cache PWA).
2. **Zgoda wydawcy BT (Pallottinum)** na cytaty; do czasu decyzji aplikacja pokazuje tylko streszczenia i odniesienia.
3. **Quiz per trasa czy per stacja** oraz zatwierdzenie nowych pytań.
4. **Licencja** w „O programie”: ujednolicenie ze standardem WLDE.
5. **Warunki Esri World_Imagery** w wersji produkcyjnej (klucz/konto lub zmiana dostawcy).
6. **Hosting:** podścieżka vs domena, możliwość ustawienia nagłówków (wpływa na CSP, `base`, `scope`).
