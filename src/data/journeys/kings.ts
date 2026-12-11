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
      "bibleRef": "2 Sm 5, 1-5; 1 Krl 2, 1-4",
      "desc": "Król Dawid znosi podziały plemienne, zdobywa twierdzę jebuzycką i ustanawia Jerozolimę stolicą jednoczącą cały Izrael i Judę.",
      "fullDesc": "### Zjednoczone Królestwo pod rządami Dawida\n\nPrzed nadejściem tragicznego i trwałego podziału Izrael funkcjonował jako silna i jednolita monarchia skupiona wokół odważnego wyznania wiary w Jedynego Boga.\n\n*   **Rządy Dawida (ok. 1015–975 przed Chr.):** Drugi król Izraela, który po siedmiu latach panowania w Hebronie zjednoczył wszystkie plemiona i przeniósł Arkę Przymierza do Jerozolimy (2 Sm 5, 3-4). Objął władzę w wieku trzydziestu lat i panował przez czterdzieści lat, wyznaczając militarny i religijny wzorzec monarchii.\n*   **Kontekst historyczny:** Wybór Jerozolimy (wzgórza Syjon i Ofel) był genialnym posunięciem dyplomatycznym, jako że leżała ona na granicy plemion Judy i Beniamina, nie należąc pierwotnie do żadnego z nich.",
      "biblicalText": "",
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
      "bibleRef": "1 Krl 6, 1-14; 1 Krl 11, 11",
      "desc": "Salomon buduje monumentalną Pierwszą Świątynię na wzgórzu Moria. Choć jego rządy to czas świetności gospodarczej, bałwochwalstwo pod koniec panowania staje się przyczyną rozpadu państwa.",
      "fullDesc": "### Rządy Salomona i budowa Pierwszej Świątyni\n\n*   **Salomon (ok. 975–935 przed Chr.):** Syn Dawida, zasłynął na całym starożytnym Bliskim Wschodzie z niebywałego rozsądku, bogactwa i wzniesienia pierwszej kamiennej Świątyni Pańskiej na wzgórzu Moria w Jerozolimie.\n*   **Kryzys moralny i kara:** Pod wpływem licznych cudzoziemskich żon Salomon dopuścił się bałwochwalstwa (budowy sanktuariów dla Kemosza i Molocha). W odpowiedzi Bóg zapowiedział mu odebranie królestwa za złamanie przymierza i oddanie większości pokoleń jego słudze po śmierci władcy (1 Krl 11, 11).",
      "biblicalText": "",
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
      "bibleRef": "1 Krl 12, 1-33",
      "desc": "Pod wodzą Secesjonisty Jeroboama północne pokolenia buntują się przeciwko Roboamowi, synowi Salomona. Powstają dwa oddzielne królestwa, a w Betel i Dan stają złote cielce.",
      "fullDesc": "### Bunt Jeroboama I i schizma religijna\n\nŚmierć Salomona przyniosła głęboki kryzys polityczny i społeczny. Nowy król Roboam (Juda, ok. 931–914 przed Chr.) odrzucił prośby ludu o złagodzenie obciążeń.\n\n*   **Schizma polityczna (931 przed Chr.):** Dziesięć pokoleń północnych ogłosiło secesję i mianowało swoim przywódcą Jeroboama I, tworząc **Królestwo Izraela (Północne)**. Południe pod wodzą Roboama pozostało wierne domowi Dawida jako **Królestwo Judy (Jerozolima)**.\n*   **Grzech Jeroboama I (Schizma religijna):** Aby powstrzymać poddanych przed corocznym pielgrzymowaniem do świątyni w Jerozolimie, Jeroboam kazał odlać dwa złote cielce i ustawić je w sanktuariach granicznych w **Betel** i **Dan**, przekonując mieszkańców, że właśnie tam mają oddawać cześć Bogu, który wyprowadził ich z Egiptu (1 Krl 12, 28).",
      "biblicalText": "",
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
      "bibleRef": "1 Krl 16, 23-33",
      "desc": "Król Omri zakłada nową twierdzę w Samarii, czyniąc ją trwałą stolicą północnego Izraela. Jego syn Achab wprowadza krwawy kult Baala, co wywołuje potężny sprzeciw Eliasza.",
      "fullDesc": "### Budowa Samarii i rządy Achaba\n\n*   **Wzniesienie Samarii:** Wielki strateg wojskowy, król **Omri** (ok. 882–871 przed Chr.), kupił wzgórze Szemera za dwa talenty srebra i zbudował ufortyfikowane miasto **Samaria**, które od tej pory stało się potężną, trzecią stolicą Królestwa Izraela (po Sychem i Tirsie).\n*   **Kryzys pogaństwa pod panowaniem Achaba:** Syn Omriego, król **Achab** (ok. 871–852 przed Chr.), poślubił fenicką księżniczkę Izebel. Pod jej wpływem wzniósł w Samarii świątynię i ołtarz dla Baala oraz ustawił święty słup aszery, przewyższając nieprawością poprzednich władców (1 Krl 16, 32-33), co wywołało heroiczną konfrontację z prorokiem Eliaszem.",
      "biblicalText": "",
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
      "bibleRef": "2 Krl 12, 1-16; 1 Krl 15, 9-15",
      "desc": "Podczas gdy na północy Jehu krwawo obala kult Baala, na południu król Asa, a później młody Joasz, oczyszczają świątynię i Jerozolimę z obcych rzeźb.",
      "fullDesc": "### Odnowa kultu w Judzie: Asa i dziecięcy tron Joasza\n\nPodczas gdy północny król Jehu (ok. 841–814 przed Chr.) dokonał krwawego przewrotu i obalił kult Baala w Samarii, w królestwie południowym zachowano dynastię Dawidową i dążono do usunięcia pogańskich ołtarzy.\n\n*   **Reformy Asa (ok. 911–870 przed Chr.):** Pierwszy król Judy, który odważnie usunął nadużycia kultowe, zniszczył pogańskie wizerunki i zdeponował srebro oraz złoto w Świątyni.\n*   **Odnowienie u młodego Joasza (ok. 835–796 przed Chr.):** Jako siedmioletnie dziecko ocalone z rzezi został potajemnie namaszczony w Świątyni przez arcykapłana Jojadę. Pod jego kierownictwem Joasz wiernie służył Panu i zorganizował zbiórkę ofiar na gruntowną naprawę murów świątynnych (2 Krl 12, 2. 4-5).",
      "biblicalText": "",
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
      "bibleRef": "2 Krl 14, 23-28; 2 Krl 17, 1-6",
      "desc": "Za Jeroboama II północ osiąga szczyt bogactwa przy moralnym zepsuciu. Wkrótce potem ostatni król Ozeasz (Hosea) buntuje się, a król asyryjski zdobywa Samarię i przesiedla Izrael.",
      "fullDesc": "### Złoty wiek i Asyryjska klęska Izraela\n\n*   **Świetność i kryzys moralny za Jeroboama II (ok. 782–741 przed Chr.):** Pod rządami tego władcy Północne Królestwo odzyskało granice od Chamat po Morze Martwe. Był to czas ogromnego bogactwa kupców i elit, połączonego jednak z uciskiem ubogich — co ostro potępiali prorocy **Amos** i **Ozeasz**.\n*   **Upadek Samarii (722 przed Chr.):** Ostatni król Izraela, Ozeasz (Hosea, ok. 730–722 przed Chr.), odmówił płacenia daniny Asyrii, szukając oparcia w Egipcie. W dziewiątym roku jego panowania wojska asyryjskie zdobyły Samarię po trzyletnim oblężeniu i uprowadziły mieszkańców na wygnanie do Asyrii i miast Medii (2 Krl 17, 6), co zakończyło istnienie państwa północnego.",
      "biblicalText": "",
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
      "bibleRef": "2 Krl 18, 1-8; 2 Krl 22, 1-20; 2 Krl 23, 1-4",
      "desc": "Król Ezechiasz ratuje Jerozolimę przed Asyrią dzięki wierze, a Jozjasz dokonuje bezprecedensowej reformy całego kraju po znalezieniu Księgi Prawa w Świątyni.",
      "fullDesc": "### Wielkie reformy monarchów Judy: Ezechiasz i Jozjasz\n\nPo zagładzie północnego sąsiada Juda pozostała jako samotny strażnik tożsamości przymierza Mojżeszowego, doświadczając wielkich zrywów odnowy.\n\n*   **Sprawiedliwy Ezechiasz (ok. 716–687 przed Chr.):** Jeden z najwybitniejszych królów, zniszczył wyżyny pogańskie, połamał stele i rozbił miedzianego węża Mojżesza (Nechusztana), który stał się obiektem bałwochwalstwa. Gdy Sennacheryb obległ Jerozolimę, zaufanie króla Bogu przyniosło nagłe ocalenie miasta.\n*   **Młody reformator Jozjasz (ok. 640–609 przed Chr.):** Podczas prac konserwatorskich w Świątyni kapłan Chilkiasz odnalazł zaginiony zwój Prawa. Wstrząśnięty Jozjasz zwołał zgromadzenie narodowe, odnowił przy kolumnie uroczyste przymierze wierności Bożym przykazaniom w imieniu całego ludu (2 Krl 23, 3) i nakazał zburzenie pogańskich ołtarzy w Jerozolimie oraz Betel.",
      "biblicalText": "",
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
      "bibleRef": "2 Krl 25, 1-12",
      "desc": "Ostatni król Judy Sedecjasz buntuje się przeciwko Babilonowi. Wojska Nabuchodonozora burzą mury obronne Jerozolimy, palą Pierwszą Świątynię Salomona i uprowadzają lud do niewoli.",
      "fullDesc": "### Tragiczne zburzenie Jerozolimy i niewola babilońska\n\nNiewierność następców Jozjasza doprowadziła do ostatecznej politycznej i narodowej katastrofy królestwa południowego.\n\n*   **Ostatni upadek Sedecjasza (ok. 597–587 przed Chr.):** Osadzony przez króla Babilonu, Sedecjasz sprzymierzył się potajemnie z Egiptem i zbuntował przeciwko panowaniu Nabuchodonozora II, lekceważąc dramatyczne ostrzeżenia i płacz proroka Jeremiasza.\n*   **Zniszczenie Państwa i Świątyni (587 przed Chr.):** Wojska babilońskie oblegały Jerozolimę przez 18 miesięcy, doprowadzając do potwornego głodu. Latem 587 r. przed Chr. oddziały pod dowództwem Nebuzaradana przełamały obronę, spaliły Pierwszą Świątynię, pałac królewski i zabudowania miasta oraz zburzyły mury obronne (2 Krl 25, 8-10). Zrabowano skarbiec świątynny, a ludność uprowadzono do Babilonii.",
      "biblicalText": "",
      "iconName": "Flame",
      "chronologyOrder": 8
    }
  ]
};

export default kingsJourney;
