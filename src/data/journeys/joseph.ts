import type { Journey } from './types';

export const josephJourney: Journey = {
  "id": "joseph",
  "title": "Historia Józefa Egipskiego",
  "subtitle": "Opatrzność, Wygnanie i Wywyższenie",
  "description": "Jedna z najbardziej poruszających i szczegółowych narracji biblijnych, ukazująca Bożą Opatrzność prowadzącą człowieka przez cierpienie do wywyższenia w Egipcie (Księga Rodzaju 37-50).",
  "era": "Epoka Patriarchów (ok. XVII w. p.n.e.)",
  "mapCenter": [
    30.6,
    33.2
  ],
  "mapZoom": 6.8,
  "periods": {
    "mlodosc_kanan": {
      "id": "mlodosc_kanan",
      "label": "I: Młodość i Zdrada w Kanaanie",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Wydarzenia w Kanaanie – od snów Józefa do zdrady braci i jego sprzedaży kupcom."
    },
    "egipt_sluzba": {
      "id": "egipt_sluzba",
      "label": "II: Niewola, Służba i Wywyższenie w Egipcie",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Życie Józefa w Egipcie – od domu Potifara, przez uwięzienie, interpretację snów faraona aż do rządów nad krajem."
    },
    "pojednanie": {
      "id": "pojednanie",
      "label": "III: Pojednanie i Osiedlenie w Goszen",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Głód w Ziemi Obiecanej, podróż braci po zboże, objawienie tożsamości przez Józefa i powrót całej rodziny do ziemi Goszen."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Młodość w Kanaanie i sny prorocze",
      "locationName": "Dolina Hebronu",
      "lat": 31.5298,
      "lng": 35.0998,
      "period": "mlodosc_kanan",
      "periodLabel": "I: Młodość i Zdrada w Kanaanie",
      "bibleRef": "Rdz 37, 3-4",
      "desc": "Józef otrzymuje od ojca Jakuba ozdobną szatę i dzieli się proroczymi snami, co wzbudza nienawiść braci.",
      "fullDesc": "### Młodość w Kanaanie i sny prorocze\n\nHistoria Józefa rozpoczyna się w ziemi Kanaan, gdzie jego ojciec Jakub osiedlił się po powrocie od Labana. Józef, jako syn starości Jakuba, cieszył się szczególnymi względami, co stało się zarzewiem konfliktu z braćmi.\n\n*   **Wydarzenie:** Ojciec okazuje Józefowi wyjątkową miłość i podarowuje mu bogato zdobioną szatę, a chłopak opowiada sny o snopach i gwiazdach składających mu pokłon. Zazdrość i niechęć braci narastają tak bardzo, że nie potrafią rozmawiać z nim spokojnie (Rdz 37, 3-4).",
      "biblicalText": "",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Zdrada braci i sprzedaż do Egiptu",
      "locationName": "Dotain (Nablus)",
      "lat": 32.4131,
      "lng": 35.2443,
      "period": "mlodosc_kanan",
      "periodLabel": "I: Młodość i Zdrada w Kanaanie",
      "bibleRef": "Rdz 37, 28",
      "desc": "Bracia wrzucają Józefa do pustej cysterny w Dotain, a następnie sprzedają go za 20 sztuk srebra.",
      "fullDesc": "### Zdrada braci i sprzedaż do Egiptu\n\nKonflikt rodzinny osiąga punkt kulminacyjny, gdy Józef zostaje wysłany przez ojca z Hebronu przez Sychem, by sprawdzić, jak radzą sobie bracia pasący trzody.\n\n*   **Wydarzenie:** Na widok nadchodzącego brata synowie Jakuba wrzucają go do wyschniętej cysterny, a gdy nadciąga karawana kupców madianickich i izmaelickich, wyciągają go i sprzedają za dwadzieścia srebrników do Egiptu (Rdz 37, 28).\n*   **Kontekst historyczny:** Karawany handlowe przewożące żywicę, balsam i mirrę z Gileadu do Egiptu przez nizinę Jizreel były stałym elementem krajobrazu handlowego starożytnego Bliskiego Wschodu epoki brązu.",
      "biblicalText": "",
      "iconName": "Swords",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Służba u Potifara i uwięzienie",
      "locationName": "Egipt (Memfis)",
      "lat": 29.8498,
      "lng": 31.253,
      "period": "egipt_sluzba",
      "periodLabel": "II: Niewola, Służba i Wywyższenie w Egipcie",
      "bibleRef": "Rdz 39, 2. 20",
      "desc": "Józef trafia do Egiptu. Kupiony przez Potifara, odnosi sukcesy dzięki Bożej pomocy, ale po niesprawiedliwym oskarżeniu zostaje uwięziony.",
      "fullDesc": "### Służba u Potifara i uwięzienie\n\nJózef trafia do Egiptu, gdzie jego losy splatają się z dworem faraona. Mimo sukcesów i nieskazitelności zostaje niesprawiedliwie oskarżony przez żonę swego pana.\n\n*   **Wydarzenie:** Kupiony przez Potifara — dowódcę straży przybocznej faraona — dzięki Bożemu błogosławieństwu sprawnie zarządza całym jego majątkiem, jednak po fałszywym oskarżeniu zostaje wtrącony do królewskiego więzienia (Rdz 39, 2. 20).\n*   **Kontekst historyczny:** Egipt w tym okresie (prawdopodobnie Średnie Państwo lub czasy Hyksosów) posiadał niezwykle scentralizowaną administrację i uregulowany system więziennictwa państwowego.",
      "biblicalText": "",
      "iconName": "ShieldAlert",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Wyjaśnianie snów w więzieniu",
      "locationName": "Więzienie królewskie w Egipcie",
      "lat": 29.851,
      "lng": 31.25,
      "period": "egipt_sluzba",
      "periodLabel": "II: Niewola, Służba i Wywyższenie w Egipcie",
      "bibleRef": "Rdz 40, 8",
      "desc": "W więzieniu Józef wykazuje się Bożym darem, interpretując sny nadwornych sług faraona: podczaszego i piekarza.",
      "fullDesc": "### Wyjaśnianie snów w więzieniu\n\nNawet w więzieniu Józef wykazuje się niezwykłym darem Bożej mądrości, który po latach stanie się bezpośrednim kluczem do jego całkowitej wolności.\n\n*   **Wydarzenie:** Zapytany przez przygnębionych współwięźniów — przełożonego podczaszych oraz przełożonego piekarzy — Józef przypomina, że tłumaczenie snów należy do Boga, po czym trafnie zapowiada ich los na trzeci dzień (Rdz 40, 8).",
      "biblicalText": "",
      "iconName": "BookOpen",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Wywyższenie Józefa i rządy nad Egiptem",
      "locationName": "Heliopolis (On)",
      "lat": 30.1292,
      "lng": 31.309,
      "period": "egipt_sluzba",
      "periodLabel": "II: Niewola, Służba i Wywyższenie w Egipcie",
      "bibleRef": "Rdz 41, 39-40",
      "desc": "Józef wyjaśnia sny faraona o krowach i kłosach. Zostaje mianowany wicekrólem Egiptu i żeni się z Asenat z On.",
      "fullDesc": "### Wywyższenie Józefa i rządy nad Egiptem\n\nPo dwóch latach zapomnienia, dzięki wspomnieniu uwolnionego podczaszego, Józef zostaje sprowadzony przed oblicze faraona, by wyjaśnić dręczące władcę sny.\n\n*   **Wydarzenie:** Józef tłumaczy sny o siedmiu krowach i siedmiu kłosach jako zapowiedź siedmiu lat urodzaju i siedmiu lat głodu oraz przedstawia plan gromadzenia rezerw. Faraon uznaje wyjątkową mądrość płynącą od Boga i powierza mu zarząd nad całym królestwem, zachowując dla siebie jedynie tron (Rdz 41, 39-40).\n*   **Kontekst historyczny:** Józef otrzymuje insygnia władzy (sygnet, łańcuch, bisior), egipskie imię *Safnat Paneach* oraz żonę Asenat, córkę kapłana z On (dzisiejsze Heliopolis, ośrodek kultu solarnego).",
      "biblicalText": "",
      "iconName": "Award",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Spotkanie z braćmi i próba charakteru",
      "locationName": "Składy Zbożowe Egiptu",
      "lat": 29.855,
      "lng": 31.258,
      "period": "pojednanie",
      "periodLabel": "III: Pojednanie i Osiedlenie w Goszen",
      "bibleRef": "Rdz 42, 7",
      "desc": "Wielki głód zmusza braci do przybycia po zboże do Egiptu. Józef poddaje ich próbom charakteru, by sprawdzić ich skruchę.",
      "fullDesc": "### Spotkanie z braćmi i próba charakteru\n\nGłód ogarnia całą Ziemię Obiecaną i sąsiednie krainy, zmuszając synów Jakuba do szukania ratunku żywnościowego w Egipcie, co prowadzi do ich dramatycznego spotkania po latach.\n\n*   **Wydarzenie:** Gdy przybywają przybysze z Kanaanu w poszukiwaniu zboża, Józef natychmiast poznaje braci, lecz zachowuje pozory obcości i surowo wypytuje ich o pochodzenie (Rdz 42, 7). Oskarża ich o szpiegostwo, zatrzymuje Symeona i żąda sprowadzenia najmłodszego Beniamina.",
      "biblicalText": "",
      "iconName": "Users",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Pojednanie i osiedlenie rodziny w Goszen",
      "locationName": "Ziemia Goszen",
      "lat": 30.85,
      "lng": 31.82,
      "period": "pojednanie",
      "periodLabel": "III: Pojednanie i Osiedlenie w Goszen",
      "bibleRef": "Rdz 45, 3. 10; por. Rdz 46, 28",
      "desc": "Józef wyjawia braciom prawdę, wybacza im i sprowadza ojca Jakuba oraz całą rodzinę do żyznej krainy Goszen w Delcie Nilu.",
      "fullDesc": "### Pojednanie i osiedlenie rodziny w Goszen\n\nOstateczna próba — podłożenie srebrnego kielicha do worka Beniamina — wykazuje całkowitą przemianę braci, zwłaszcza Judy, który ofiarowuje się jako niewolnik w zamian za Beniamina, by nie ranić sędziwego ojca. Józef jest poruszony, płacze i ujawnia się braciom.\n\n*   **Wydarzenie:** Józef wyjawia braciom swoją tożsamość, pyta o zdrowie ojca i uspokaja przerażonych krewnych, obiecując im bezpieczne zamieszkanie w pobliżu — w krainie Goszen, na co przychylnie zgadza się faraon (Rdz 45, 3. 10).\n*   **Kontekst archeologiczny:** Ziemia Goszen jest identyfikowana z obszarem wschodniej Delty Nilu wokół Qantir / Tell el-Daba. Badania potwierdzają tam obecność dużego osadnictwa ludów semickich pasterskich w okresie Średniego Państwa.",
      "biblicalText": "",
      "iconName": "Flame",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Śmierć Jakuba i Józefa",
      "locationName": "Jaskinia Makpela (Hebron)",
      "lat": 31.5247,
      "lng": 35.1107,
      "period": "pojednanie",
      "periodLabel": "III: Pojednanie i Osiedlenie w Goszen",
      "bibleRef": "Rdz 50, 20",
      "desc": "Jakub zostaje pochowany w jaskini Makpela w Hebronie. Przed śmiercią Józef zapewnia o Bożym planie i nakazuje zabrać swe kości do Kanaanu.",
      "fullDesc": "### Śmierć Jakuba i Józefa\n\nHistoria zamyka księgę Genesis wspaniałym teologicznym podsumowaniem całej sagi, ukazując perspektywę Przymierza jako motyw powrotu do Ziemi Obiecanej.\n\n*   **Wydarzenie:** Po śmierci Jakuba jego ciało zostaje zabalsamowane w Egipcie, a uroczysty orszak przewozi go do pieczary Makpela w Hebronie. Po powrocie Józef zapewnia lękających się braci o przebaczeniu, wskazując, że choć zamierzali zło, Boża Opatrzność obróciła je w ocalenie licznego ludu (Rdz 50, 20). Przed śmiercią prosi o przysięgę, że jego kości zostaną zabrane do Kanaanu.",
      "biblicalText": "",
      "iconName": "MapPin",
      "chronologyOrder": 8
    }
  ]
};

export default josephJourney;
