import type { Journey } from './types';

export const holyFamilyJourney: Journey = {
  "id": "holy_family",
  "title": "Droga Świętej Rodziny",
  "subtitle": "Podróż Posłuszeństwa i Wiary",
  "description": "Geograficzny i duchowy szlak Świętej Rodziny od cichego Nazaretu, przez Betlejem, dramatyczną ucieczkę do Egiptu, po codzienne życie i narodziny Kościoła w Jerozolimie.",
  "era": "I wiek przed Chr. – I wiek po Chr.",
  "mapCenter": [
    31.5,
    33.5
  ],
  "mapZoom": 6.2,
  "periods": {
    "poczatek_nazaret": {
      "id": "poczatek_nazaret",
      "label": "Zwiastowanie i Nazaret",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Życie ukryte i Zwiastowanie w Galilei."
    },
    "narodzenie": {
      "id": "narodzenie",
      "label": "Droga do Betlejem i Narodzenie",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Podróż spisowa i narodziny Mesjasza w Judei."
    },
    "egipt_schronienie": {
      "id": "egipt_schronienie",
      "label": "Ucieczka do Egiptu",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Trudna wędrówka i schronienie przed okrucieństwem Heroda."
    },
    "powrot_nazaret": {
      "id": "powrot_nazaret",
      "label": "Powrót i życie w ukryciu",
      "colorClass": "bg-[#fffbfa] text-[#a64d32] border-[#ebd4cd]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-100",
      "textColor": "text-[#a64d32]",
      "description": "Bezpieczne wzrastanie w małym Nazarecie."
    },
    "zycie_religijne": {
      "id": "zycie_religijne",
      "label": "Pielgrzymowanie",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Pielgrzymki i znalezienie młodego Jezusa w świątyni."
    },
    "ostatnie_wzmianki": {
      "id": "ostatnie_wzmianki",
      "label": "Ostatnie wzmianki i Kościół",
      "colorClass": "bg-[#f5f2e9] text-[#2a2a1e] border-[#dcdcc5]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-stone-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Maryja pod Krzyżem oraz modląca się w Wieczerniku."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Zwiastowanie i początek w Nazarecie",
      "locationName": "Nazaret (Galileja)",
      "lat": 32.7019,
      "lng": 35.3035,
      "period": "poczatek_nazaret",
      "periodLabel": "Zwiastowanie i Nazaret",
      "bibleRef": "Łk 1, 26-38",
      "desc": "Zwiastowanie Maryi i kultywowanie życia ukrytego w niepozornej Galilei.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Historia zaczyna się w **Nazarecie**, który w starożytności był małą, niepozorną wioską żydowską w Galilei, położoną na płaskowyżu ok. 360 metrów (1200 stóp) nad poziomem morza. To tutaj anioł Gabriel zwiastował Maryi narodziny Syna Bożego. Nazaret symbolizuje w tradycji katolickiej pokorę i „ukryte życie”, będąc miejscem, gdzie „każdy kamień został uświęcony przez trzydzieści lat odkupieńczej miłości Boga”.\n\n**Czytanie (Łk 1, 26-28.38):** „W szóstym miesiącu posłał Bóg anioła Gabriela do miasta w Galilei, zwanego Nazaret, do Dziewicy poślubionej mężowi imieniem Józef, z rodu Dawida; a Dziewicy było na imię Maryja. Wszedłszy do Niej, [anioł] rzekł: «Bądź pozdrowiona, łaski pełna, Pan z Tobą, błogosławiona jesteś między niewiastami» [...] Na to rzekła Maryja: «Oto ja służebnica Pańska, niech mi się stanie według słowa twego».”",
      "biblicalText": "**26** W szóstym miesiącu posłał Bóg anioła Gabriela do miasta w Galilei, zwanego Nazaret, **27** do Dziewicy poślubionej mężowi imieniem Józef, z rodu Dawida; a Dziewicy było na imię Maryja. **28** Wszedłszy do Niej, [anioł] rzekł: Bądź pozdrowiona, łaski pełna, Pan z Tobą, błogosławiona jesteś między niewiastami. **29** Ona zmieszała się na te słowa i rozważała, co by miało znaczyć to pozdrowienie. **30** Lecz anioł rzekł do Niej: Nie bój się, Maryjo, znalazłaś bowiem łaskę u Boga. **31** Oto poczniesz i porodzisz Syna, któremu nadasz imię Jezus. **32** Będzie On wielki i zostanie nazwany Synem Najwyższego, a Pan Bóg da Mu tron Jego praojca, Dawida. **33** Będzie panował nad domem Jakuba na wieki, a Jego panowaniu nie będzie końca. **34** Na to Maryja rzekła do anioła: Jakże się to stanie, skoro nie znam męża? **35** Anioł Jej odpowiedział: Duch Święty zstąpi na Ciebie i moc Najwyższego okryje Cię cieniem. Dlatego też Święte, które się narodzi, będzie nazwane Synem Bożym. **36** A oto również krewna Twoja, Elżbieta, poczęła w swej starości syna i jest już w szóstym miesiącu ta, którą miano za niepłodną. **37** Dla Boga bowiem nie ma nic niemożliwego. **38** Na to rzekła Maryja: Oto ja służebnica Pańska, niech mi się stanie według słowa twego. Wtedy odszedł od Niej anioł.",
      "iconName": "Home",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Droga do Betlejem i Narodzenie",
      "locationName": "Betlejem (Judeja)",
      "lat": 31.7057,
      "lng": 35.2026,
      "period": "narodzenie",
      "periodLabel": "Droga do Betlejem i Narodzenie",
      "bibleRef": "Łk 2, 4-7",
      "desc": "Trudna podróż do miasta Dawidowego i przyjście na świat Mesjasza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Z powodu spisu ludności zarządzonego przez Cezara Augusta, Józef i brzemienna Maryja musieli udać się do **Betlejem** w Judei.\n\n* **Kontekst:** Betlejem (hebr. *Bêth Lehem* – „Dom Chleba”) leżało ok. 8 km (5 mil) na południe od Jerozolimy. Wybór tego miejsca był wypełnieniem proroctwa Micheasza o narodzinach Mesjasza w mieście Dawida.\n* **Wydarzenie:** Jezus narodził się w Betlejem, ponieważ w gospodzie nie było dla nich miejsca.\n\n**Czytanie (Łk 2, 4-7):** „Udał się także Józef z Galilei, z miasta Nazaret, do Judei, do miasta Dawidowego zwanego Betlejem, ponieważ pochodził z domu i rodu Dawida, żeby się dać zapisać z poślubioną sobie Maryją, która była brzemienna. Kiedy tam przebywali, nadszedł dla Maryi czas rozwiązania. Powiła swego pierworodnego Syna, owinęła Go w pieluszki i położyła w żłobie, gdyż nie było dla nich miejsca w gospodzie.”",
      "biblicalText": "**4** Udał się także Józef z Galilei, z miasta Nazaret, do Judei, do miasta Dawidowego zwanego Betlejem, ponieważ pochodził z domu i rodu Dawida, **5** żeby się dać zapisać z poślubioną sobie Maryją, która była brzemienna. **6** Kiedy tam przebywali, nadszedł dla Maryi czas rozwiązania. **7** Powiła swego pierworodnego Syna, owinęła Go w pieluszki i położyła w żłobie, gdyż nie było dla nich miejsca w gospodzie.",
      "iconName": "Award",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Ucieczka do Egiptu",
      "locationName": "Egipt (Schronienie)",
      "lat": 30.015,
      "lng": 31.22,
      "period": "egipt_schronienie",
      "periodLabel": "Ucieczka do Egiptu",
      "bibleRef": "Mt 2, 13-15",
      "desc": "Trzydziestodniowy marsz przez pustynię w ukryciu przed okrucieństwem Heroda.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po wizycie Mędrców ze Wschodu, Józef otrzymał we śnie nakaz ucieczki, aby chronić Dziecko przed Herodem.\n\n* **Trasa i warunki:** Według św. Alfonsa Liguoriego, droga z Judei do Egiptu liczyła około **400 mil (ok. 640 km)**, co zajmowało około **30 dni marszu**. Podróż odbywała się w trudnych, zimowych warunkach (deszcz, śnieg), przez zarośnięte i mało uczęszczane szlaki, bez służby czy towarzyszy.\n* **Symbolika:** Egipt w Biblii często symbolizuje świat doczesny, ale w tym przypadku stał się miejscem schronienia, co wypełniło słowa proroka: „Z Egiptu wezwałem Syna mego”.\n\n**Czytanie (Mt 2, 13-15):** „Gdy oni się oddalili, oto anioł Pański ukazał się Józefowi we śnie i rzekł: «Wstań, weź Dziecię i Jego Matkę i uchodź do Egiptu; pozostań tam, aż ci powiem; bo Herod będzie szukał Dziecięcia, aby Je zgładzić». On wstał, wziął w nocy Dziecię i Jego Matkę i udał się do Egiptu; tam pozostał aż do śmierci Heroda.”",
      "biblicalText": "**13** Gdy oni się oddalili, oto anioł Pański ukazał się Józefowi we śnie i rzekł: Wstań, weź Dziecię i Jego Matkę i uchodź do Egiptu; pozostań tam, aż ci powiem; bo Herod będzie szukał Dziecięcia, aby Je zgładzić. **14** On wstał, wziął w nocy Dziecię i Jego Matkę i udał się do Egiptu; **15** tam pozostał aż do śmierci Heroda. Tak miało się spełnić słowo, które Pan powiedział przez Proroka: Z Egiptu wezwałem Syna mego.",
      "iconName": "Shield",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Powrót i ponowne osiedlenie w Nazarecie",
      "locationName": "Nazaret (Powrót)",
      "lat": 32.7025,
      "lng": 35.304,
      "period": "powrot_nazaret",
      "periodLabel": "Powrót i życie w ukryciu",
      "bibleRef": "Mt 2, 19-23",
      "desc": "Powrót z Egiptu pod natchnieniem Bożym i lata ukrycia przed Archelaosem.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po śmierci Heroda anioł nakazał Józefowi powrót do ziemi Izraela. Słysząc jednak, że w Judei panuje Archelaos, Józef – ostrzeżony we śnie – udał się do Galilei i ponownie osiadł w **Nazarecie**. To osiedlenie się w „małej i niepozornej wiosce” pozwoliło Jezusowi na życie w ukryciu, z dala od centrów władzy w Jerozolimie i bezpieczne wzrastanie.\n\n**Czytanie (Mt 2, 19-23):** „A gdy Herod umarł, oto Józefowi w Egipcie ukazał się anioł Pański we śnie i rzekł: «Wstań, weź Dziecię i Jego Matkę i idź do ziemi Izraela...» On więc wstał, wziął Dziecię i Jego Matkę i wrócił do ziemi Izraela. [...] Przybył do miasta zwanego Nazaret i tam osiadł.”",
      "biblicalText": "**19** A gdy Herod umarł, oto Józefowi w Egipcie ukazał się anioł Pański we śnie **20** i rzekł: Wstań, weź Dziecię i Jego Matkę i idź do ziemi Izraela, bo już umarli ci, którzy czyhali na życie Dziecięcia. **21** On więc wstał, wziął Dziecię i Jego Matkę i wrócił do ziemi Izraela. **22** Lecz gdy posłyszał, że w Judei panuje Archelaos w miejsce ojca swego, Heroda, bał się tam iść. Otrzymawszy zaś we śnie nakaz, udał się w okolice Galilei. **23** Przybył do miasta zwanego Nazaret i tam osiadł. Tak miało się spełnić słowo Proroków: Nazwany będzie Nazarejczykiem.",
      "iconName": "Home",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Znalezienie 12-letniego Jezusa",
      "locationName": "Jerozolima (Świątynia)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "zycie_religijne",
      "periodLabel": "Pielgrzymowanie",
      "bibleRef": "Łk 2, 41-52",
      "desc": "Doroczne pielgrzymowanie na Paschę i mądrość 12-letniego Jezusa wobec uczonych.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Święta Rodzina regularnie pielgrzymowała do Jerozolimy na święto Paschy. Kluczowym momentem opisanym w Biblii jest **znalezienie 12-letniego Jezusa w świątyni**. Po tym wydarzeniu Jezus wrócił z rodzicami do Nazaretu i był im poddany, wzrastając w mądrości, w latach i w łasce u Boga i u ludzi.\n\n**Czytanie (Łk 2, 41-47):** „Rodzice Jego chodzili co roku do Jeruzalem na Święto Paschy. Gdy miał lat dwanaście, udali się tam zwyczajem świątecznym. Kiedy wracali po skończonych uroczystościach, został młody Jezus w Jerozolimie, a tego nie zauważyli Jego Rodzice. [...] Dopiero po trzech dniach odnaleźli Go w świątyni, gdzie siedział między nauczycielami, przysłuchiwał się im i zadawał pytania. Wszyscy zaś, którzy Go słuchali, byli zdumieni bystrością Jego umysłu i odpowiedziami.”",
      "biblicalText": "**41** Rodzice Jego chodzili co roku do Jeruzalem na Święto Paschy. **42** Gdy miał lat dwanaście, udali się tam zwyczajem świątecznym. **43** Kiedy wracali po skończonych uroczystościach, został młody Jezus w Jerozolimie, a tego nie zauważyli Jego Rodzice. **44** Przypuszczając, że jest wśród pątników, uszli dzień drogi i szukali Go między krewnymi i znajomymi. **45** Gdy Go nie znaleźli, wrócili do Jeruzalem, szukając Go. **46** Dopiero po trzech dniach odnaleźli Go w świątyni, gdzie siedział między nauczycielami, przysłuchiwał się im i zadawał pytania. **47** Wszyscy zaś, którzy Go słuchali, byli zdumieni bystrością Jego umysłu i odpowiedziami. **48** Na ten widok zdziwili się bardzo, a Jego Matka rzekła do Niego: Synu, czemuś nam to uczynił? Oto ojciec Twój i ja z bólem serca szukaliśmy Ciebie. **49** Lecz On im odpowiedział: Czemuście Mnie szukali? Czy nie wiedzieliście, że powinienem być w tym, co należy do mego Ojca? **50** Oni jednak nie zrozumieli tego, co im powiedział. **51** Potem poszedł z nimi i wrócił do Nazaretu; i był im poddany. A Matka Jego chowała wiernie wszystkie te sprawy w swym sercu. **52** Jezus zaś czynił postępy w mądrości, w latach i w łasce u Boga i u ludzi.",
      "iconName": "Compass",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Maryja pod Krzyżem",
      "locationName": "Golgota (Jerozolima)",
      "lat": 31.7785,
      "lng": 35.2298,
      "period": "ostatnie_wzmianki",
      "periodLabel": "Ostatnie wzmianki i Kościół",
      "bibleRef": "J 19, 25-27",
      "desc": "Duchowy wymiar pod krzyżem i oddanie Matki pod opiekę umiłowanego ucznia.",
      "fullDesc": "**Kontekst biblijno-historyczny:** W miarę postępu narracji ewangelicznej, uwaga przesuwa się z „rodziny” jako jednostki społecznej na misję publiczną Jezusa. Maryja pod Krzyżem: Jest to ostatnia bezpośrednia scena z udziałem członka Świętej Rodziny w Ewangeliach. Maryja stoi pod krzyżem wraz z Marią Magdaleną i Marią Kleofasową. Jezus powierza swoją Matkę umiłowanemu uczniowi (Janowi), co św. Tomasz z Akwinu interpretuje jako wyraz najwyższej troski i ustanowienie nowej, duchowej rodziny wierzących.\n\n**Czytanie (J 19, 25-27):** „A obok krzyża Jezusowego stały: Matka Jego i siostra Matki Jego, Maria, żona Kleofasa, i Maria Magdalena. Kiedy więc Jezus ujrzał Matkę i stojącego obok Niej ucznia, którego miłował, rzekł do Matki: «Niewiasto, oto syn Twój». Następnie rzekł do ucznia: «Oto Matka twoja». I od tej godziny uczeń wziął Ją do siebie.”",
      "biblicalText": "**25** A obok krzyża Jezusowego stały: Matka Jego i siostra Matki Jego, Maria, żona Kleofasa, i Maria Magdalena. **26** Kiedy więc Jezus ujrzał Matkę i stojącego obok Niej ucznia, którego miłował, rzekł do Matki: Niewiasto, oto syn Twój. **27** Następnie rzekł do ucznia: Oto Matka twoja. I od tej godziny uczeń wziął Ją do siebie.",
      "iconName": "Heart",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Jednomyślna modlitwa w Wieczerniku",
      "locationName": "Wieczernik (Jerozolima)",
      "lat": 31.7722,
      "lng": 35.2293,
      "period": "ostatnie_wzmianki",
      "periodLabel": "Ostatnie wzmianki i Kościół",
      "bibleRef": "Dz 1, 14",
      "desc": "Obecność Maryi we wspólnocie modlącej się z Apostołami u narodzin Kościoła.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ostatnia wzmianka o Maryi w całym kanonie biblijnym znajduje się w Dziejach Apostolskich. Jest ona wymieniona wśród apostołów i innych kobiet trwających jednomyślnie na modlitwie po Wniebowstąpieniu Jezusa, co zamyka ziemską podróż Świętej Rodziny w łonie rodzącego się Kościoła.\n\n**Czytanie (Dz 1, 14):** „Wszyscy oni trwali jednomyślnie na modlitwie razem z niewiastami, z Maryją, Matką Jezusa, i z braćmi Jego.”",
      "biblicalText": "**14** Wszyscy oni trwali jednomyślnie na modlitwie razem z niewiastami, z Maryją, Matką Jezusa, i z braćmi Jego.",
      "iconName": "Flame",
      "chronologyOrder": 7
    }
  ]
};

export default holyFamilyJourney;
