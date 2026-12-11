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
      "fullDesc": "**Kontekst biblijno-historyczny:** Historia zaczyna się w **Nazarecie**, który w starożytności był małą, niepozorną wioską żydowską w Galilei, położoną na płaskowyżu ok. 360 metrów (1200 stóp) nad poziomem morza. To tutaj anioł Gabriel zwiastował Maryi narodziny Syna Bożego. Nazaret symbolizuje w tradycji katolickiej pokorę i „ukryte życie”, będąc miejscem, gdzie „każdy kamień został uświęcony przez trzydzieści lat odkupieńczej miłości Boga”.",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Z powodu spisu ludności zarządzonego przez Cezara Augusta, Józef i brzemienna Maryja musieli udać się do **Betlejem** w Judei.\n\n* **Kontekst:** Betlejem (hebr. *Bêth Lehem* – „Dom Chleba”) leżało ok. 8 km (5 mil) na południe od Jerozolimy. Wybór tego miejsca był wypełnieniem proroctwa Micheasza o narodzinach Mesjasza w mieście Dawida.\n* **Wydarzenie:** Jezus narodził się w Betlejem, ponieważ w gospodzie nie było dla nich miejsca.",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Po wizycie Mędrców ze Wschodu, Józef otrzymał we śnie nakaz ucieczki, aby chronić Dziecko przed Herodem.\n\n* **Trasa i warunki:** Według św. Alfonsa Liguoriego, droga z Judei do Egiptu liczyła około **400 mil (ok. 640 km)**, co zajmowało około **30 dni marszu**. Podróż odbywała się w trudnych, zimowych warunkach (deszcz, śnieg), przez zarośnięte i mało uczęszczane szlaki, bez służby czy towarzyszy.\n* **Symbolika:** Egipt w Biblii często symbolizuje świat doczesny, ale w tym przypadku stał się miejscem schronienia, w którym według Ewangelisty wypełniła się zapowiedź proroka Ozeasza o wezwaniu Syna z ziemi egipskiej (Mt 2, 15).",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Po śmierci Heroda anioł nakazał Józefowi powrót do ziemi Izraela. Słysząc jednak, że w Judei panuje Archelaos, Józef – ostrzeżony we śnie – udał się do Galilei i ponownie osiadł w **Nazarecie**. To osiedlenie się w „małej i niepozornej wiosce” pozwoliło Jezusowi na życie w ukryciu, z dala od centrów władzy w Jerozolimie i bezpieczne wzrastanie.",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Święta Rodzina regularnie pielgrzymowała do Jerozolimy na święto Paschy. Kluczowym momentem opisanym w Biblii jest **znalezienie 12-letniego Jezusa w świątyni**. Po tym wydarzeniu Jezus wrócił z rodzicami do Nazaretu i był im poddany, wzrastając w mądrości, w latach i w łasce u Boga i u ludzi.",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** W miarę postępu narracji ewangelicznej, uwaga przesuwa się z „rodziny” jako jednostki społecznej na misję publiczną Jezusa. Maryja pod Krzyżem: Jest to ostatnia bezpośrednia scena z udziałem członka Świętej Rodziny w Ewangeliach. Maryja stoi pod krzyżem wraz z Marią Magdaleną i Marią Kleofasową. Jezus powierza swoją Matkę umiłowanemu uczniowi (Janowi), co św. Tomasz z Akwinu interpretuje jako wyraz najwyższej troski i ustanowienie nowej, duchowej rodziny wierzących.",
      "biblicalText": "",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Ostatnia wzmianka o Maryi w całym kanonie biblijnym znajduje się w Dziejach Apostolskich. Jest ona wymieniona wśród apostołów i innych kobiet trwających jednomyślnie na modlitwie po Wniebowstąpieniu Jezusa, co zamyka ziemską podróż Świętej Rodziny w łonie rodzącego się Kościoła.",
      "biblicalText": "",
      "iconName": "Flame",
      "chronologyOrder": 7
    }
  ]
};

export default holyFamilyJourney;
