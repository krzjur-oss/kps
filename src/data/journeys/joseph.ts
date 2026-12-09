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
      "fullDesc": "### Młodość w Kanaanie i sny prorocze\n\nHistoria Józefa rozpoczyna się w ziemi Kanaan, gdzie jego ojciec Jakub osiedlił się po powrocie od Labana. Józef, jako syn „starości” Jakuba, cieszył się szczególnymi względami, co stało się zarzewiem konfliktu z braćmi.\n\n*   **Wydarzenie:** Józef otrzymuje od ojca ozdobną szatę i dzieli się snami o snopach oraz ciałach niebieskich kłaniających się mu, co potęguje nienawiść braci.\n\n**Cytat (Rdz 37, 3-4):**\n> „Izrael miłował Józefa bardziej niż wszystkich [innych] swych synów, jako urodzonego w podeszłych jego latach. Sprawił mu też długą szatę z rękawami. Bracia Józefa, widząc, że ojciec kocha go bardziej niż ich wszystkich, tak go znienawidzili, że nie mogli zdobyć się na to, aby przyjaźnie z nim rozmawiać.”",
      "biblicalText": "**3** Izrael miłował Józefa bardziej niż wszystkich [innych] swych synów, jako urodzonego w podeszłych jego latach. Sprawił mu też długą szatę z rękawami. **4** Bracia Józefa, widząc, że ojciec kocha go bardziej niż ich wszystkich, tak go znienawidzili, że nie mogli zdobyć się na to, aby przyjaźnie z nim rozmawiać.",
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
      "fullDesc": "### Zdrada braci i sprzedaż do Egiptu\n\nKonflikt rodzinny osiąga punkt kulminacyjny, gdy Józef zostaje wysłany przez ojca z Hebronu przez Sychem, by sprawdzić, jak radzą sobie bracia pasący trzody.\n\n*   **Wydarzenie:** Bracia na widok Józefa knują spisek. Wrzucają go do pustej studni (cysterny), a następnie sprzedają go kupcom izmaelickim (madianickim) zmierzającym z Gileadu do Egiptu.\n*   **Kontekst historyczny:** Karawany handlowe przewożące żywicę, balsam i mirrę z Gileadu do Egiptu przez nizinę Jizreel były stałym elementem krajobrazu handlowego starożytnego Bliskiego Wschodu epoki brązu.\n\n**Cytat (Rdz 37, 28):**\n> „I gdy kupcy madianiccy mijali ich, [bracia], wyciągnąwszy śpiesznie Józefa ze studni, sprzedali go Izmaelitom za dwadzieścia [sztuk] srebra, a ci zabrali go z sobą do Egiptu.”",
      "biblicalText": "**28** I gdy kupcy madianiccy mijali ich, [bracia], wyciągnąwszy śpiesznie Józefa ze studni, sprzedali go Izmaelitom za dwadzieścia [sztuk] srebra, a ci zabrali go z sobą do Egiptu.",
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
      "fullDesc": "### Służba u Potifara i uwięzienie\n\nJózef trafia do Egiptu, gdzie jego losy splatają się z dworem faraona. Mimo sukcesów i nieskazitelności, zostaje niesprawiedliwie oskarżony przez żonę swego pana.\n\n*   **Wydarzenie:** Józef zostaje kupiony przez Potifara, urzędnika faraona i dowódcę straży przybocznej. Dzięki Bożej pomocy odnosi wielkie sukcesy i zarządza całym domem Egipcjanina, ale po kłamliwym oskarżeniu przez żonę Potifara trafia do lochu.\n*   **Kontekst historyczny:** Egipt w tym okresie (prawdopodobnie Średnie Państwo lub czasy Hyksosów) posiadał niezwykle scentralizowaną administrację i uregulowany system więziennictwa państwowego.\n\n**Cytat (Rdz 39, 2. 20):**\n> „Pan był z Józefem i dlatego wiodło mu się dobrze, i był w domu swego pana, Egipcjanina. [...] Pan polecił Józefa schwytać i oddać go do więzienia, gdzie znajdowali się więźniowie króla.”",
      "biblicalText": "**2** Pan był z Józefem i dlatego wiodło mu się dobrze, i był w domu swego pana, Egipcjanina. **20** Pan polecił Józefa schwytać i oddać go do więzienia, gdzie znajdowali się więźniowie króla. Tak pozostał Józef w więzieniu.",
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
      "fullDesc": "### Wyjaśnianie snów w więzieniu\n\nNawet w więzieniu Józef wykazuje się niezwykłym darem Bożej mądrości, który po latach stanie się bezpośrednim kluczem do jego całkowitej wolności.\n\n*   **Wydarzenie:** Józef interpretuje sny współwięźniów: przełożonego podczaszych i przełożonego piekarzy, którzy uchybili władcy. Obie przepowiednie sprawdzają się dokładnie po trzech dniach.\n\n**Cytat (Rdz 40, 8):**\n> „Rzekł do nich Józef: «Wszak wyjaśnianie należy do Boga. Opowiedzcie mi więc».”",
      "biblicalText": "**8** Odpowiedzieli mu: Mieliśmy sen i nie ma nikogo, kto mógłby nam go wyjaśnić. Rzekł do nich Józef: Wszak wyjaśnianie należy do Boga. Opowiedzcie mi więc.",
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
      "fullDesc": "### Wywyższenie Józefa i rządy nad Egiptem\n\nPo dwóch latach zapomnienia, po poleceniu uwolnionego podczaszego, Józef zostaje sprowadzony przed oblicze faraona, by wyjaśnić dręczące władcę sny.\n\n*   **Wydarzenie:** Józef wyjaśnia sny o siedmiu krowach tłustych i chudych oraz siedmiu kłosach pełnych i pustych jako zapowiedź lat obfitości i głodu. Proponuje plan gromadzenia zapasów, czym zachwyca władcę. Faraon mianuje go rządcą całego Egiptu (drugi po faraonie).\n*   **Kontekst historyczny:** Józef otrzymuje insygnia władzy (sygnet, łańcuch, bisior), egipskie imię *Safnat Paneach* („Bóg przemawia i żyje”) oraz żonę Asenat, córkę kapłana z On (dzisiejsze Heliopolis, ośrodek kultu solarnego).\n\n**Cytat (Rdz 41, 39-40):**\n> „A potem faraon rzekł do Józefa: «Skoro Bóg dał ci poznać to wszystko, nie ma nikogo, kto by ci dorównał rozsądkiem i mądrością! Ty zatem będziesz nad moim dworem i twoim rozkazom będzie posłuszny cały mój naród. Jedynie godnością królewską będę cię przewyższał».”",
      "biblicalText": "**39** A potem faraon rzekł do Józefa: Skoro Bóg dał ci poznać to wszystko, nie ma nikogo, kto by ci dorównał rozsądkiem i mądrością! **40** Ty zatem będziesz nad moim dworem i twoim rozkazom będzie posłuszny cały mój naród. Jedynie godnością królewską będę cię przewyższał.",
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
      "fullDesc": "### Spotkanie z braćmi i próba charakteru\n\nGłód ogarnia całą Ziemię Obiecaną i sąsiednie krainy, zmuszając synów Jakuba do szukania ratunku żywnościowego w Egipcie, co prowadzi do ich dramatycznego spotkania po latach.\n\n*   **Wydarzenie:** Bracia przybywają kupić zboże. Józef rozpoznaje ich od razu, lecz oni go nie widzą pod egipskim makijażem i wspaniałymi szatami. Józef poddaje ich surowym testom: oskarża o szpiegostwo, zatrzymuje Symeona i żąda sprowadzenia najmłodszego brata – Beniamina.\n\n**Cytat (Rdz 42, 7):**\n> „Gdy Józef ujrzał swoich braci, poznał ich; jednak udał, że jest im obcy, i przemówił do nich surowo tymi słowami: «Skąd przyszliście?» Odpowiedzieli: «Z Kanaanu, aby kupić żywności».”",
      "biblicalText": "**7** Gdy Józef ujrzał swoich braci, poznał ich; jednak udał, że jest im obcy, i przemówił do nich surowo tymi słowami: Skąd przyszliście? Odpowiedzieli: Z Kanaanu, aby kupić żywności.",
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
      "fullDesc": "### Pojednanie i osiedlenie rodziny w Goszen\n\nOstateczna próba – podłożenie srebrnego kielicha do worka Beniamina – wykazuje całkowitą przemianę braci, zwłaszcza Judy, który ofiarowuje się jako niewolnik w zamian za Beniamina, by nie ranić sędziwego ojca. Józef jest poruszony, płacze i ujawnia się braciom.\n\n*   **Wydarzenie:** Józef ze łzami wyznaje, kim jest, pociesza braci i zaprasza ich z całym domem ojca Jakuba do Egiptu. Faraon zgadza się na ich osiedlenie w krainie Goszen.\n*   **Kontekst archeologiczny:** Ziemia Goszen jest identyfikowana z obszarem wschodniej Delty Nilu wokół Qantir / Tell el-Daba. Badania potwierdzają tam obecność dużego osadnictwa ludów semickich pasterskich w okresie Średniego Państwa.\n\n**Cytat (Rdz 45, 3. 10):**\n> „...rzekł Józef do swych braci: «Ja jestem Józef! Czy ojciec mój jeszcze żyje?» Ale bracia nie byli w stanie mu odpowiedzieć, gdyż na jego widok ogarnął ich strach. [...] Osiądziesz w ziemi Goszen i będziesz blisko mnie...”",
      "biblicalText": "**Rdz 45, 3. 10**\n**3** rzekł Józef do swych braci: Ja jestem Józef! Czy ojciec mój jeszcze żyje? Ale bracia nie byli w stanie mu odpowiedzieć, gdyż na jego widok ogarnął ich strach. **10** Osiądziesz w ziemi Goszen i będziesz blisko mnie, ty sam wraz z twymi synami, wnukami, z twoim drobnym i większym bydłem – oraz z całym twym dobytkiem.\n\n**Rdz 46, 28**\n**28** Wysłał on przed sobą do Józefa Judę, aby ten mógł go wyprzedzić do Goszen przed ich przybyciem. A gdy przybyli do ziemi Goszen,",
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
      "fullDesc": "### Śmierć Jakuba i Józefa\n\nHistoria zamyka księgę Genesis wspaniałym teologicznym podsumowaniem całej sagi, ukazując perspektywę Przymierza jako motyw powrotu do Ziemi Obiecanej.\n\n*   **Wydarzenie:** Po śmierci Jakuba, jego ciało zostaje zmumifikowane w Egipcie, a następnie wspaniały konwój pogrzebowy transportuje go do jaskini Makpela w Hebronie, gdzie spoczywają Abraham z Sarą oraz Izaak z Rebeką. Po powrocie Józef ponownie uspokaja zlęknionych braci, oferując im przebaczenie i miłość. Przed śmiercią Józef prosi braci o przysięgę, że zabiorą jego trumnę, gdy Bóg nawiedzi swój lud.\n\n**Cytat (Rdz 50, 20):**\n> „Wy niegdyś knuliście zło przeciwko mnie, Bóg jednak zamierzył to jako dobro, żeby sprawić to, co jest dzisiaj, że przeżył wielki naród.”",
      "biblicalText": "**20** Wy niegdyś knuliście zło przeciwko mnie, Bóg jednak zamierzył to jako dobro, żeby sprawić to, co jest dzisiaj, że przeżył wielki naród.",
      "iconName": "MapPin",
      "chronologyOrder": 8
    }
  ]
};

export default josephJourney;
