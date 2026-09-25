import type { Journey } from './types';

export const ruthJourneyJourney: Journey = {
  "id": "ruth_journey",
  "title": "Księga Rut: Opowieść o Wierności",
  "subtitle": "Wędrówka od głodu ku odkupieniu",
  "description": "Opowieść o Rut i Boozie, choć często postrzegana jako sielanka, jest głęboko osadzona w realiach geograficznych i społecznych epoki sędziów (ok. XII–XI w. p.n.e.). Przedstawienie tej historii na mapie pozwala zrozumieć nie tylko dystans fizyczny, jaki pokonały bohaterki, ale także „geografię przetrwania” – od ucieczki przed głodem po odzyskanie statusu dzięki prawu lewiratu.",
  "era": "Epoka Sędziów (ok. XII – XI w. p.n.e.)",
  "mapCenter": [
    31.65,
    35.45
  ],
  "mapZoom": 10,
  "periods": {
    "ruth_exile": {
      "id": "ruth_exile",
      "label": "Ucieczka i Życie w Moabie",
      "colorClass": "bg-[#fcfbf7] text-[#8a7250] border-[#e5e5d1]",
      "markerBg": "bg-[#8a7250]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#8a7250]",
      "description": "Opuszczenie Betlejem z powodu głodu i osiedlenie się w pogańskim kraju Moabu."
    },
    "ruth_journey": {
      "id": "ruth_journey",
      "label": "Powrót do Betlejem (Wędrówka Nadziei)",
      "colorClass": "bg-[#fbf9f4] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Trudna droga Noemi i Rut z wyżyn Moabu, przez rzekę Jordan i Gibeon ku wyżynom Judy."
    },
    "ruth_redemption": {
      "id": "ruth_redemption",
      "label": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "colorClass": "bg-[#fdf9ea] text-[#b48a07] border-[#dcdcc5]",
      "markerBg": "bg-[#b48a07]",
      "markerRing": "ring-yellow-200",
      "textColor": "text-[#b48a07]",
      "description": "Okres żniw jęczmienia, zbieranie kłosów, noc na klepisku oraz zrzeczenie się praw u bramy miasta."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wyjście do Moabu (Głód)",
      "locationName": "Góry Moabu (dzisiejsza Jordania)",
      "lat": 31.5,
      "lng": 35.8,
      "period": "ruth_exile",
      "periodLabel": "Ucieczka i Życie w Moabie",
      "bibleRef": "Rt 1, 1-5",
      "desc": "Elimelek wraz z żoną Noemi i synami opuszcza ogarnięte głodem Betlejem, by zamieszkać w pogańskim kraju Moabu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Kryzys ekologiczny i głód zmuszają izraelską rodzinę do opuszczenia Betlejem w Judzie i migracji do kraju Moabu, żyznej górzystej krainy na wschód od Morza Martwego. W Moabie umiera mąż Noemi, Elimelek. Jej dwaj synowie żenią się z Moabitkami – Orpą i Rut. Niestety, po około dziesięciu latach obaj synowie również umierają, pozostawiając trzy wdowy bez środków do życia v głębokim kryzysie społecznym i ekonomicznym.\n\n* **Geografia i gospodarka:** Kraj Moabu leżał na wysokim płaskowyżu (ok. 900–1000 m n.p.m.), który dzięki obfitym opadom na stokach i żyznym glebom często oferował bezpieczeństwo żywnościowe w czasie susz nękających terytoria po zachodniej stronie Jordanu.\n\n**Czytanie (Rt 1, 1.3):** „Za czasów sędziów nastał głód w kraju. Z Betlejem judzkiego wyszedł pewien człowiek z żoną i dwoma synami, aby osiedlić się v kraju Moabu. [...] I umarł Elimelek, mąż Noemi, a pozostała ona z dwoma synami.”",
      "iconName": "Footprints",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Dolina Arnon (Początek Powrotu)",
      "locationName": "Dolina Arnon (Wadi al-Mujib)",
      "lat": 31.4673,
      "lng": 35.7876,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 6-18",
      "desc": "Noemi i Rut rozpoczynają powrót do Judy. Wyjątkowa deklaracja lojalności Rut: 'Gdzie ty pójdziesz, tam ja pójdę'.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Słysząc, że głód w Judzie minął, Noemi decyduje się powrócić do ojczyzny. Żegna swoje synowe, nakazując im powrót do domów ich matek. Podczas gdy Orpa z płaczem zawraca, Rut podejmuje heroiczną decyzję lojalności wypowiadając słynne teologiczne wyznanie wiary i oddania, które na zawsze połączy ją z narodem wybranym.\n\n* **Geologia i szlaki:** Zstępując z wyżyn, Moabitka i Izraelitka musiały zacząć od pokonania potężnego, ponad 1000-metrowego kanionu Arnon (dzisiejszy Wadi al-Mujib, nazywany wielkim kanionem Bliskiego Wschodu). Była to naturalna bariera geograficzna oddzielająca terytorium Moabu od dawnych ziem rubenowych.\n\n**Czytanie (Rt 1, 16):** „Lecz Rut odpowiedziała: «Nie nalegaj na mnie, abym opuściła ciebie i abym odeszła od ciebie, gdyż: gdzie ty pójdziesz, tam ja pójdę, gdzie ty zamieszkasz, tam ja zamieszkam, twój lud będzie moim ludem, a twój Bóg będzie moim Bogiem».”",
      "iconName": "Heart",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Przejście Jordanu",
      "locationName": "Równina Jordanu (brody koło Jerycha)",
      "lat": 31.85,
      "lng": 35.53,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 19",
      "desc": "Przejście przez graniczny Jordan – tradycyjny punkt tranzytowy do Judei dla wędrowców ze wschodu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Droga powrotna wiodła na północny zachód, omijając Morze Martwe trudnymi ścieżkami pustynnymi, aż do brodów rzeki Jordan niedaleko Jerycha. Przekroczenie tej trasy oznaczało wejście do Ziemi Obiecanej.\n\n* **Historyczny punkt tranzytowy:** Brody rzeki Jordan były tradycyjnym miejscem, przez które przechodzili wszyscy wędrowcy idący do krainy wzgórz judejskich z Transjordanii. To samo miejsce w tradycji biblijnej oznaczało wejście Izraelitów pod wodzą Jozuego oraz działalność proroków Eliasza i Elizeusza.\n\n**Czytanie (Rt 1, 19a):** „I szły obie, aż przyszły do Betlejem.”",
      "iconName": "Droplet",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Węzeł w Gibeonie",
      "locationName": "Gibeon (Al-Jib)",
      "lat": 31.848,
      "lng": 35.1912,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 19b",
      "desc": "Ważny węzeł komunikacyjny, omijający jebusycką Jerozolimę w drodze na południe ku wzgórzom judzkim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po wejściu w głąb lądu od strony doliny rzeki Jordan, pod górę ku płaskowyżowi judejskiemu, wędrowcy musieli skorzystać z systemu dróg przecinających bezpieczne terytoria plemienia Benjamina. Omijając Jerozolimę, która w tamtych czasach była silnie ufortyfikowaną, wrogą twierdzą pogańskich Jebusytów (Jebus), trasa skręcała na południe przez Gibeon w stronę wzgórz judzkich.\n\n* **Strategia i drogi:** Gibeon stanowił kluczową, płaską wyżynę u stóp północnej drogi grzbietowej (tzw. Drogi Patriarchów), łączącej główne ośrodki Kanaanu w jednolity szlak handlowy i wędrówkowy.\n\n**Czytanie (Rt 1, 19b):** „A gdy weszły do Betlejem, poruszyło się całe miasto z ich powodu. Kobiety pytały: «Więc to jest Noemi?»”",
      "iconName": "Compass",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Przybycie do Betlejem (Efrata)",
      "locationName": "Starożytne Betlejem",
      "lat": 31.7042,
      "lng": 35.2078,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 1, 22",
      "desc": "Cel podróży: przybycie do Betlejem (Efrata) na samym początku wczesnowiosennych żniw jęczmienia.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Dwie ubogie wdowy przybywają do Betlejem (Efrata) na samym początku żniw jęczmienia, czyli wczesną wiosną (marzec/kwiecień). Miasto położone na wysokości ok. 715–775 m n.p.m. wyróżniało się urodzajnością i było tradycyjnie zwane „Domem Chleba” (Bet Lechem).\n\n* **Geografia lokalna:** Betlejem otaczały żyzne uprawy, rzędowe sady oliwne i rozległe pola u stóp wzgórz. Przyjście kobiet właśnie w tym czasie wyznaczyło ramy dla ich przetrwania dzięki społecznym regułom ochronnym Izraela.\n\n**Czytanie (Rt 1, 22):** „Wróciła więc Noemi, a z nią Rut Moabitka, jej synowa, która powróciła z ziemi Moabu. Przyszły zaś do Betlejem na początku żniw jęczmienia.”",
      "iconName": "Home",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Pole Booza (Zbiór Kłosów)",
      "locationName": "Pola Booza pod Betlejem",
      "lat": 31.701,
      "lng": 35.215,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 2, 1-17",
      "desc": "Zbieranie kłosów przez Rut – prawo pokłosia chroniące wdowy, ubogich i cudzoziemców. Szlachetność Booza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rut decyduje się pójść zbierać kłosy, aby utrzymać siebie i teściową. Los sprzyja jej i trafia na pole Booza – bogatego, prawego krewnego Elimeleka. Booz okazuje jej niezwykłą gościnność i opiekę, nakazując swoim sługom, by celowo pozostawiali dla niej kłosy i zapewniali jej całkowite bezpieczeństwo przed zakusami innych.\n\n* **Prawo pokłosia:** W starożytnym Izraelu obowiązywało prawo lewickie (Kpł 19, 9-10; Pwt 24, 19), nakazujące właścicielom pól pozostawianie krawędzi i spadłych kłosów dla ubogich, wdów, sierot i osadników. Rut realizuje to prawo chroniące marginalizowaną ludność.\n\n**Czytanie (Rt 2, 2.8):** „«Chciałabym pójść na pole zbierać kłosy za tym, który będzie darzył mnie życzliwością» – odpowiedziała Rut. [...] Rzekł Booz do Rut: «Słuchaj dobrze, moja córko! Nie chodź zbierać kłosów na innym polu, nie odchodź stąd, ale przyłącz się do moich dziewcząt».”",
      "iconName": "Award",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Klepisko Booza (Spotkanie)",
      "locationName": "Klepisko Betlejemskie",
      "lat": 31.7055,
      "lng": 35.2205,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 3, 1-15",
      "desc": "Nocne spotkanie na klepisku. Rut prosi Booza o rozpostarcie płaszcza – symbolu wykupienia według prawa.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Noemi przygotowuje plan, zmierzający do zapewnienia przyszłości Rut według prawa lewiratu. Rut przychodzi nocą na klepisku, gdzie Booz odwiewa jęczmień i zasypia. Kładzie się u jego stóp. Gdy Booz budzi się w środku nocy, Rut prosi go o rozpostarcie skrzydła jego płaszcza nad nią, co w ówczesnej kulturze oznaczało prośbę o małżeństwo i zobowiązanie do opieki jako goel (wykupiciel).\n\n* **Rytm rolniczy:** Klepiska budowano zazwyczaj na odsłoniętych wzgórzach poza murami miejskimi, aby wykorzystać wieczorne wiatry do odwiewania plew od ziarna. Booz obiecuje podjąć starania o wykup i poślubienie Rut, jeśli bliższy krewny zrzeknie się tego prawa.\n\n**Czytanie (Rt 3, 9):** „«Kto ty jesteś?» – zapytał. Odpowiedziała: «Jestem Rut, służebnica twoja. Rozpostrzyj skrzydło swego płaszcza nad swoją służebnicą, bo jesteś wykupicielem».”",
      "iconName": "Sparkles",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Brama Betlejem (Prawo Wykupu)",
      "locationName": "Brama starożytnego Betlejem",
      "lat": 31.7061,
      "lng": 35.2065,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 4, 1-12",
      "desc": "Zgromadzenie przy bramie miasta. Zrzeczenie się praw przez bliższego krewnego przez symbol sandała. Booz wykupuje Rut.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Booz udaje się rano do bramy Betlejem, zwołuje dziesięciu starszych miasta i przedstawia sprawę wykupu ziemi Elimeleka oraz poślubienia Rut bliższemu krewnemu, który ma pierwszeństwo. Ów krewny odmawia, obawiając się naruszenia własnego dziedzictwa. Następuje symboliczny gest zrzeczenia się praw poprzez przekazanie sandała.\n\n* **Archeologia i prawo:** Starożytne bramy miejskie w Kanaanie i Izraelu (co potwierdzają wykopaliska m.in. w Tel Dan czy Megiddo) były nie tylko strukturami obronnymi, ale obszernymi placami publicznymi. To tam obradowali „starsi”, zawierano transakcje handlowe i wydawano wyroki sądowe. Booz oficjalnie bierze Rut za żonę pośród błogosławieństw ludu.\n\n**Czytanie (Rt 4, 7-8):** „Dawniej istniał w Izraelu taki zwyczaj co do wykupu i co do zamiany dla uprawomocnienia całej sprawy: jeden zdejmował swój sandał i dawał go drugiemu. [...] Rzekł więc wykupiciel do Booza: «Kup sobie ty!» i zdjął swój sandał.”",
      "iconName": "Key",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Narodzenie Obeda (Linia Dawida)",
      "locationName": "Betlejem (Dom Booza)",
      "lat": 31.7032,
      "lng": 35.2072,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 4, 13-22",
      "desc": "Narodzenie Obeda, dziadka króla Dawida, i ugruntowanie królewskiej i mesjańskiej linii rodowej.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rut rodzi Boozowi syna Obeda. Kobiety w Betlejem pocieszają Noemi, mówiąc, że jej miłość do Rut była dla niej warta więcej niż siedmiu synów. Obed zostaje ojcem Jessego, a ten ojcem Dawida. W ten sposób poganka z Moabu, Rut, dostępuje zaszczytu stania się prababką króla Dawida, a her postać zostaje wymieniona na kartach Nowego Testamentu w uroczyście zapisanym rodowodzie Jezusa Chrystusa.\n\n* **Teologia zbawienia:** Księga Rut przełamuje opozycję między Izraelem a narodami pogańskimi, pokazując, że wiara i prawość przewyższają pochodzenie etniczne, stanowiąc integralną część planu Opatrzności.\n\n**Czytanie (Rt 4, 17):** „Sąsiadki nadały mu imię, mówiąc: «Urodził się syn dla Noemi!» I nazwały go: Obed. Jest on ojcem Jessego, ojca Dawida.”",
      "iconName": "Compass",
      "chronologyOrder": 9
    }
  ]
};

export default ruthJourneyJourney;
