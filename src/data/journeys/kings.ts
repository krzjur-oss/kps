import type { Journey } from './types';

export const kingsJourney: Journey = {
  "id": "kings",
  "title": "Królowie Izraela i Judy",
  "subtitle": "Dzieje Królestw, Schizmy i Upadku",
  "description": "Złożone i dramatyczne procesy polityczne i religijne od zjednoczonej monarchii Saula, Dawida i Salomona, przez bolesną schizmę, po upadek Samarii i ostateczne zburzenie Jerozolimy (Księgi Królewskie i Kronik).",
  "era": "ok. 1015 – 587 przed Chr.",
  "mapCenter": [
    31.8,
    35.1
  ],
  "mapZoom": 7.5,
  "periods": {
    "zjednoczona": {
      "id": "zjednoczona",
      "label": "I: Zjednoczona Monarchia (ok. 1015-931 przed Chr.)",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Okres jedności i budowy Pierwszej Świątyni przez królów Dawida i Salomona."
    },
    "podzial_królestwa": {
      "id": "podzial_królestwa",
      "label": "II: Podział Królestwa i Kryzys Baala (ok. 931-841 przed Chr.)",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Secesja północnych pokoleń, dwie odrębne monarchie i konfrontacja z pogaństwem."
    },
    "wojny_prorocy": {
      "id": "wojny_prorocy",
      "label": "III: Okres Wojny i Proroków (ok. 841-722 przed Chr.)",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Rywalizacja o wpływy, reformy w Świątyni i potęga gospodarcza Izraela."
    },
    "upadek_niewola": {
      "id": "upadek_niewola",
      "label": "IV: Upadek i Katastrofy Królestw (722-587 przed Chr.)",
      "colorClass": "bg-[#f5f2e9] text-[#2a2a1e] border-[#dcdcc5]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-stone-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Zdobycie Samarii przez Asyryjczyków oraz zniszczenie Jerozolimy przez rządy babilońskie."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Zjednoczone Królestwo pod rządami Dawida",
      "locationName": "Jerozolima (Stolica)",
      "lat": 31.7761,
      "lng": 35.2355,
      "period": "zjednoczona",
      "periodLabel": "I: Zjednoczona Monarchia (ok. 1015-931 przed Chr.)",
      "bibleRef": "2 Sm 5, 1-5; 1 Król 2, 1-4",
      "desc": "Król Dawid znosi podziały plemienne, zdobywa twierdzę jebuzycką i ustanawia Jerozolimę stolicą jednoczącą cały Izrael i Judę.",
      "fullDesc": "### Zjednoczone Królestwo pod rządami Dawida\n\nPrzed nadejściem tragicznego i trwałego podziału, Izrael funkcjonował jako silna i jednolita monarchia skupiona wokół odważnego wyznania wiary w Jedynego Boga.\n\n*   **Rządy Dawida (ok. 1015–975 przed Chr.):** Drugi król Izraela, który ostatecznie zjednoczył rozproszone plemiona i przeniósł Arkę Przymierza do nowej stolicy – Jerozolimy. Jego waleczne panowanie trwało 40 lat i wyznaczyło złote standardy militarne i religijne królestwa.\n*   **Kontekst historyczny:** Wybór Jerozolimy (wzgórza Syjon i Ofel) był genialnym posunięciem dyplomatycznym, jako że leżała ona na granicy plemion Judy i Beniamina, nie należąc pierwotnie do żadnego z nich.\n\n**Odniesienie biblijne (2 Sm 5, 3-4):**\n> „Wszystkie plemiona Izraela przyszły do Dawida do Hebronu... Namaścili Dawida na króla nad Izraelem. Dawid miał lat trzydzieści, gdy zaczął panować, a panował lat czterdzieści.”",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Rządy Salomona i budowa Pierwszej Świątyni",
      "locationName": "Świątynia w Jerozolimie (Wzgórze Moria)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "zjednoczona",
      "periodLabel": "I: Zjednoczona Monarchia (ok. 1015-931 przed Chr.)",
      "bibleRef": "1 Król 6, 1-14; 1 Król 11, 11",
      "desc": "Salomon buduje monumentalną Pierwszą Świątynię na wzgórzu Moria. Choć jego rządy to czas świetności gospodarczej, bałwochwalstwo pod koniec panowania staje się przyczyną rozpadu państwa.",
      "fullDesc": "### Rządy Salomona i budowa Pierwszej Świątyni\n\n*   **Salomon (ok. 975–935 przed Chr.):** Syn Dawida, zasłynął na całym starożytnym Bliskim Wschodzie z niebywałego rozsądku, bogactwa i wzniesienia pierwszej, kamiennej Świątyni Pańskiej na wzgórzu Moria w Jerozolimie.\n*   **Kryzys moralny i kara:** Sny o wielkich bogactwach i rozległy handel doprowadziły władcę do upadku duchowego – pod wpływem licznych cudzoziemskich żon Salomon dopuścił się bałwochwalstwa (budowy sanktuariów dla Kemosza i Molocha). Stało się to bezpośrednią zapowiedzią podziału narodu.\n\n**Cytat (1 Krl 11, 11):**\n> „Pan rzekł do Salomona: «Ponieważ tak się stało u ciebie i nie zachowałeś mojego przymierza oraz moich nakazów, które ci dałem, niechybnie wyrwę ci królestwo i dam je twojemu słudze».”",
      "iconName": "Home",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Bunt Jeroboama I i schizma religijna",
      "locationName": "Betel i Dan",
      "lat": 31.936,
      "lng": 35.2215,
      "period": "podzial_królestwa",
      "periodLabel": "II: Podział Królestwa i Kryzys Baala (ok. 931-841 przed Chr.)",
      "bibleRef": "1 Król 12, 1-33",
      "desc": "Pod wodzą Secesjonisty Jeroboama północne pokolenia buntują się przeciwko Roboamowi, synowi Salomona. Powstają dwa oddzielne królestwa, a w Betel i Dan stają złote cielce.",
      "fullDesc": "### Bunt Jeroboama I i schizma religijna\n\nŚmierć Salomona przyniosła krwawy i głęboki kryzys wojenny i polityczny. Nowy król Roboam (Juda, ok. 931–914 przed Chr.) odrzucił błagania ludu o złagodzenie podatków.\n\n*   **Schizma polityczna (931 przed Chr.):** Dziesięć pokoleń północnych ogłosiło secesję i mianowało swoim przywódcą Jeroboama I, tworząc **Królestwo Izraela (Północne)**. Południe pod wodzą Roboama pozostało wierne domowi Dawida jako **Królestwo Judy (Jerozolima)**.\n*   **Grzech Jeroboama I (Schizma religijna):** Aby powstrzymać poddanych przed corocznym pielgrzymowaniem do świątyni v Jerozolimie, król Jeroboam sporządził dwa złote cielce i ustawił je w granicznych sanktuariach w **Betel** i **Dan**, mówiąc narodowi: „Oto bogowie twoi, Izraelu!”\n\n**Odniesienie biblijne (1 Krl 12, 28):**\n> „Po powzięciu rady król sporządził dwa złote cielce i rzekł do ludu: «Zbytnio trudzicie się pielgrzymowaniem do Jerozolimy. Oto bogowie twoi, Izraelu, którzy cię wyprowadzili z ziemi egipskiej!»”",
      "iconName": "Swords",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Założenie Samarii i kult Baala za Achaba",
      "locationName": "Samaria (Stolica północy)",
      "lat": 32.277,
      "lng": 35.1894,
      "period": "podzial_królestwa",
      "periodLabel": "II: Podział Królestwa i Kryzys Baala (ok. 931-841 przed Chr.)",
      "bibleRef": "1 Król 16, 23-33",
      "desc": "Król Omri zakłada nową twierdzę w Samarii, czyniąc ją trwałą stolicą północnego Izraela. Jego syn Achab wprowadza krwawy kult Baala, co wywołuje potężny sprzeciw Eliasza.",
      "fullDesc": "### Budowa Samarii i rządy Achaba\n\n*   **Wzniesienie Samarii:** Wielki strateg wojskowy, król **Omri** (ok. 882–871 przed Chr.), kupił wzgórze Szemera za dwa talenty srebra i zbudował ufortyfikowane miasto **Samaria**, które od tej pory stało się potężną, trzecią stolicą Królestwa Izraela (po Sychem i Tirsie).\n*   **Kryzys pogaństwa pod panowaniem Achaba:** Syn Omriego, król **Achab** (ok. 871–852 przed Chr.), poślubił fenicką księżniczkę Izebel. Pod jej wpływem wybudował świątynię i ołtarz Baala w Samarii, rozpoczynając krwawe prześladowania proroków Jahwe, co wywołało gniew Boży i heroiczną konfrontację z prorokiem Eliaszem.\n\n**Odniesienie biblijne (1 Krl 16, 32-33):**\n> „Następnie wzniósł ołtarz Baalowi w świątyni Baala, którą zbudował w Samarii. Achab sporządził też aszerę. Ponadto Achab czynił więcej, by drażnić Pana, Boga Izraela, niż wszyscy królowie izraelscy.”",
      "iconName": "ShieldAlert",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Dziecięcy tron Joasza i reforma Asa",
      "locationName": "Jerozolima (Świątynia Judy)",
      "lat": 31.7765,
      "lng": 35.235,
      "period": "wojny_prorocy",
      "periodLabel": "III: Okres Wojny i Proroków (ok. 841-722 przed Chr.)",
      "bibleRef": "2 Król 12, 1-16; 1 Król 15, 9-15",
      "desc": "Podczas gdy na północy Jehu krwawo obala kult Baala, na południu król Asa, a później młody Joasz, oczyszczają świątynię i Jerozolimę z obcych rzeźb.",
      "fullDesc": "### Odnowa kultu w Judzie: Asa i dziecięcy tron Joasza\n\nPodczas gdy północny król Jehu (ok. 841–814 przed Chr.) dokonał krwawego przewrotu i wymordował czcicieli Baala w Samarii, w królestwie południowym zachowano dynastię Dawidową i dążono do usunięcia pogańskich ołtarzy.\n\n*   **Reformy Asa (ok. 911–870 przed Chr.):** Pierwszy król Judy, który odważnie usunął nierządnice świątynne, zniszczył bożki swojej babki Maaki i zdeponował srebro i złoto w Świątyni.\n*   **Odnowienie u młodego Joasza (ok. 835–796 przed Chr.):** Jako 7-letnie dziecko ocalone z rzezi, został potajemnie namaszczony w Świątyni przez arcykapłana Jojadę. Dopóki Jojada żył, Joasz wiernie odnawiał zrujnowaną Świątynię i zbierał fundusze na naprawę pęknięć murów sakralnych.\n\n**Cytat (2 Krl 12, 3-5):**\n> „Joasz czynił to, co jest słuszne w oczach Pańskich, przez wszystkie dni, w których go pouczał kapłan Jojada. [...] Powiedział Joasz do kapłanów: «Wszelkie pieniądze ze składów świętych... niech kapłani biorą... na naprawę domu Bożego».”",
      "iconName": "Users",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Złoty wiek Jeroboama II i Asyryjski najazd Hosei",
      "locationName": "Samaria (Oblężenie)",
      "lat": 32.2765,
      "lng": 35.1885,
      "period": "wojny_prorocy",
      "periodLabel": "III: Okres Wojny i Proroków (ok. 841-722 przed Chr.)",
      "bibleRef": "2 Król 14, 23-28; 2 Król 17, 1-6",
      "desc": "Za Jeroboama II północ osiąga szczyt bogactwa przy moralnym zepsuciu. Wkrótce potem ostatni król Ozeasz (Hosea) buntuje się, a król asyryjski zdobywa Samarię i przesiedla Izrael.",
      "fullDesc": "### Złoty wiek i Asyryjska klęska Izraela\n\n*   **Świetność i gnicie za Jeroboama II (ok. 782–741 przed Chr.):** Pod rządami tego władcy Północne Królestwo odzyskało granice od Chamat po Morze Martwe. Był to czas ogromnego bogactwa kupców i elit, połączonego jednak z bezwzględnym uciskiem ubogich – co ostro potępiali prorocy **Amos** i **Ozeasz**.\n*   **Upadek Samarii (722 przed Chr.):** Ostatni król Izraela, Hosea (Ozeasz, ok. 730–722 przed Chr.), sprzymierzył się potajemnie z Egiptem, odmawiając płacenia daniny potężnemu imperium Asyrii. Król asyryjski Salmanasar V zdobył i zburzył stolicę Samarię po trzyletnim, heroicznym oblężeniu. Dziesięć plemion zostało bezpowrotnie przesiedlonych w głąb Asyrii i Medii, co zakończyło istnienie państwa północnego.\n\n**Odniesienie biblijne (2 Krl 17, 6):**\n> „W dziewiątym roku panowania Ozeasza król asyryjski zdobył Samarię i przesiedlił Izraelitów do Asyrii, i osiedlił ich w Chalach, nad Chaborom – rzeką Gozanu, i w miastach Medów.”",
      "iconName": "ShieldAlert",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Reforma religijna Ezechiasza i Jozjasza",
      "locationName": "Jerozolima (Sanktuarium Judy)",
      "lat": 31.777,
      "lng": 35.2345,
      "period": "upadek_niewola",
      "periodLabel": "IV: Upadek i Katastrofy Królestw (722-587 przed Chr.)",
      "bibleRef": "2 Król 18, 1-8; 2 Król 22, 1-20; 2 Król 23, 1-4",
      "desc": "Król Ezechiasz ratuje Jerozolimę przed Asyrią dzięki wierze, a Jozjasz dokonuje bezprecedensowej reformy całego kraju po znalezieniu Księgi Prawa w Świątyni.",
      "fullDesc": "### Wielkie reformy monarchów Judy: Ezechiasz i Jozjasz\n\nPo zagładzie północnego sąsiada Juda pozostała jako samotny strażnik tożsamości przymierza Mojżeszowego, doświadczając wielkich zrywów odnowy.\n\n*   **Sprawiedliwy Ezechiasz (ok. 716–687 przed Chr.):** Jeden z najwybitniejszych królów, zniszczył wyżyny pogańskie, połamał stele i rozbił miedzianego węża Mojżesza (Nechusztana), który stał się obiekiem bałwochwalstwa. Gdy Sennacheryb obległ Jerozolimę, zaufanie króla Bogu przyniosło nagłe ocalenie miasta.\n*   **Młody reformator Jozjasz (ok. 640–609 przed Chr.):** Podczas prac konserwatorskich w Świątyni kapłan Hilkjasz odnalazł zaginiony zwój Prawa (prawdopodobnie Księgę Powtórzonego Prawa). Po wysłuchaniu jej słów, wstrząśnięty Jozjasz rozdarł szaty i zwołał całe zgromadzenie narodowe. Nakazał radykalne oczyszczenie kraju ze wszystkich obcych bóstw, burząc pogańskie ołtarze w Jerozolimie oraz dawnym, północnym sanktuarium w Betel.\n\n**Odniesienie biblijne (2 Krl 23, 3):**\n> „Król stanął przy kolumnie i zawarł przymierze przed obliczem Pańskim, że pójdą za Panem, że będą przestrzegać Jego przykazań, Jego świadectw i Jego praw całym sercem i całą duszą... I cały lud przystąpił do przymierza.”",
      "iconName": "Sparkles",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Tragiczne zburzenie Jerozolimy i Świątyni",
      "locationName": "Jerozolima (Ruiny)",
      "lat": 31.7766,
      "lng": 35.236,
      "period": "upadek_niewola",
      "periodLabel": "IV: Upadek i Katastrofy Królestw (722-587 przed Chr.)",
      "bibleRef": "2 Król 25, 1-12",
      "desc": "Ostatni król Judy Sedecjasz buntuje się przeciwko Babilonowi. Wojska Nabuchodonozora burzą mury obronne Jerozolimy, palą Pierwszą Świątynię Salomona i uprowadzają lud do niewoli.",
      "fullDesc": "### Tragiczne zburzenie Jerozolimy i niewola babilońska\n\nNiewierność następców Jozjasza doprowadziła do ostatecznej politycznej i narodowej katastrofy królestwa południowego.\n\n*   **Ostatni upadek Sedecjasza (ok. 597–587 przed Chr.):** Osadzony przez króla Babilonu, Sedecjasz sprzymierzył się potajemnie z Egiptem i zbuntował przeciwko panowaniu Nabuchodonozora II, lekceważąc dramatyczne ostrzeżenia i płacz proroka Jeremiasza.\n*   **Zniszczenie Państwa i Świątyni (587 przed Chr.):** Wojska babilońskie oblegały Jerozolimę przez 18 miesięcy, doprowadzając do potwornego głodu. Latem 587 r. przed Chr. przełamano mury. Arcybiskup i elity zostali ścięci, a słynna Pierwsza Świątynia Salomona oraz pałace zostały doszczętnie spalone. Bogate wyposażenie ze złota i brązu zrabowano, a ludność przesiedlono do Babilonu, rozpoczynając dramatyczny okres niewoli babilońskiej.\n\n**Odniesienie biblijne (2 Krl 25, 8-9):**\n> „Sługa króla babilońskiego, wkroczył do Jerozolimy. Spalił świątynię Pańską, pałac królewski i wszystkie domy w Jerozolimie – wszystkie domy znaczniejsze spalił ogniem. Wszystkie zaś wojska babilońskie... zburzyły mury dokoła Jerozolimy.”",
      "iconName": "Flame",
      "chronologyOrder": 8
    }
  ]
};

export default kingsJourney;
