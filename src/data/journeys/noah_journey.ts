import type { Journey } from './types';

export const noahJourneyJourney: Journey = {
  "id": "noah_journey",
  "title": "Księga Rodzaju: Historia Noego (Arka i Przymierze)",
  "subtitle": "Potop, ocalenie żyjących i przymierze z ludzkością",
  "description": "Przedstawienie historii Noego na mapie w kontekście biblijno-historycznym i teologicznym od Mezopotamii po Góry Ararat.",
  "era": "Epoka Przedpatriarchalna (Rdz 6-9)",
  "mapCenter": [
    35.5,
    42
  ],
  "mapZoom": 5.5,
  "periods": {
    "budowa": {
      "id": "budowa",
      "label": "I: Grzech Świata i Budowa Arki",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Przymierze przed potopem, budowa arki ratunkowej w Mezopotamii."
    },
    "potop": {
      "id": "potop",
      "label": "II: Kataklizm i Faza Zalania",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Wezbranie i opadanie wód potopu."
    },
    "ocalenie": {
      "id": "ocalenie",
      "label": "III: Spoczynek, Ocalenie i Przymierze",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Osiadnięcie arki na górach Ararat, przymierze z Noem i całą ziemią."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Budowa Arki i Początek Potopu",
      "locationName": "Mezopotamia (Nizina Dwurzecza)",
      "lat": 32.5,
      "lng": 45,
      "period": "budowa",
      "periodLabel": "I: Grzech Świata i Budowa Arki",
      "bibleRef": "Rdz 6, 9-22; Rdz 7, 1-10",
      "desc": "Przymierze przed potopem, budowa arki ratującej życie. Wymiary: 300 x 50 x 30 łokci (ok. 135 x 22,5 x 13,5 m).",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nChoć Biblia nie podaje dokładnej lokalizacji domu Noego, tradycyjnie przyjmuje się region Mezopotamii (dzisiejszy Irak), ze względu na liczne pozabiblijne mity o potopie występujące w tej kulturze. Na mapie punkt ten oznacza miejsce budowy arki o wymiarach 300 x 50 x 30 łokci (ok. 135 x 22,5 x 13,5 m).\n\nNoe jako „człowiek prawy i nieskazitelny na tle współczesnych” (Rdz 6, 9) otrzymuje od Boga nakaz wybudowania arki z drewna żywicznego w celu ocalenia rodziny i stworzeń przed zbliżającym się oczyszczającym kataklizmem.\n\n*   **Wymiary i logistyka:** Rozmiar arki (135 m długości) czynił ją jedną z największych struktur pływających starożytnego świata, optymalnie zaprojektowaną pod kątem stabilności na wzburzonych falach, co potwierdzają współczesne analizy hydromechaniczne.\n\n**Czytanie (Rdz 6, 14.19):** „«Uczyń sobie arkę z drzewa żywicznego, uczyń w arce przegrody i powlecz ją smołą wewnątrz i zewnątrz. [...] Spośród wszystkich istot żyjących wprowadź do arki po parze, samca i samicę, aby ocalały wraz z tobą».”",
      "iconName": "Hammer",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Faza Zalania (Kataklizm)",
      "locationName": "Ziemia (hebr. erets) - Dolina Mezopotamska",
      "lat": 31.8,
      "lng": 46,
      "period": "potop",
      "periodLabel": "II: Kataklizm i Faza Zalania",
      "bibleRef": "Rdz 7, 11-24",
      "desc": "Wezbranie i panowanie wód potopu na zamieszkanym terytorium. Otwarcie upustów nieba i źródeł wielkiej otchłani.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nMapa historii Noego koncentruje się na obszarze starożytnego Bliskiego Wschodu. Gdy Noe ma sześćset lat, następuje gwałtowne otwarcie wszystkich „źródeł wielkiej otchłani i okien nieba” (Rdz 7,11). Choć są to pojęcia kosmologiczne, na mapie symbolizują one punkty, z których woda zaczęła zalewać zamieszkane tereny.\n\n*   **Zasięg terytorialny a terminologia:** Słowo „Ziemia” (hebr. *erets*) w pierwotnym znaczeniu biblijnym i semickim często odnosi się do konkretnego „kraju” lub zamieszkanego regionu, a nieniezwykle do całej kuli ziemskiej. Podobnie zwrot „wszystkie wysokie góry pod całym niebem” (Rdz 7,19) mógł w interpretacji teologicznej dotyczyć wzniesień widocznych z perspektywy świadków lub horyzontu mieszkańców.\n\n*   **Fakty naukowe i lokalne potopy:** Geologia nie potwierdza istnienia jednolitej warstwy osadowej zbieżnej logicznie z jednoczesnym, globalnym potopem. Sugeruje jednak liczne, dewastujące powodzie u ujścia Tygrysu i Eufratu oraz w basenie Morza Czarnego (np. zalanie doliny mezopotamskiej), co dało asumpt do uwiecznienia w 63 do 88 niezależnych podaniach wielu odległych kultur.\n\n**Czytanie (Rdz 7, 11-12):** „«W roku sześćsetnym życia Noego, w drugim miesiącu roku, siedemnastego dnia tego miesiąca, w tym właśnie dniu trysnęły wszystkie źródła wielkiej otchłani i otworzyły się upusty nieba; i padał deszcz na ziemię przez czterdzieści dni i czterdzieści nocy».”",
      "iconName": "Waves",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Spoczynek Arki na Górach Ararat",
      "locationName": "Góry Ararat (Tradycyjne Ağrı w Turcji)",
      "lat": 39.7019,
      "lng": 44.2986,
      "period": "ocalenie",
      "periodLabel": "III: Spoczynek, Ocalenie i Przymierze",
      "bibleRef": "Rdz 8, 1-14",
      "desc": "Oparcie arki na szczytach Ararat (Urartu). Ptaki zwiadowcze (kruk i gołębica z gałązką oliwną) i opadanie wód deszczowych.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nPo 150 dniach panowania wody i zesłaniu przez Boga wiatru osuszającego, arka ostatecznie osiada na górach Ararat. Tradycja chrześcijańska utożsamia je z regionem starożytnego państwa Urartu, lokalizując je najczęściej na wybitnym, wulkanicznym szczycie Ağrı we współczesnej Turcji. Wczesny pisarz chrześcijański Hipolit Rzymski wskazywał również na położenie tych gór w kierunku kraju Adiabeny.\n\n*   **Gołębica i gałązka oliwna:** Noe wypuszcza kruka, a potem trzykrotnie gołębice. Drugi lot przynosi przełom – gołębica powraca niosąc w dziobie świeży listek z drzewa oliwnego (Rdz 8, 11). Świadczy to o odrodzeniu się flory na niższych poziomach dolin, poza surowym górskim szczytem, otwierając etap odnowy przyrody.\n\n*   **Szeroka chronologia:** Według obliczeń Hipolita Rzymskiego, od Noego do Hebera minęło 5 pokoleń (łącznie 495 lat), co osadza te wydarzenia w odległej, przedabrahamowej chronologii bliskowschodniej.\n\n**Czytanie (Rdz 8, 4.11):** „«Miesiąca siódmego, siedemnastego dnia tego miesiąca osiadła arka na górach Ararat. [...] I wróciła do niego gołębica pod wieczór, niosąc w dziobie świeży listek z drzewa oliwnego. Poznał dzięki temu Noe, że woda na ziemi opadła».”",
      "iconName": "Compass",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Wieczne Przymierze i Znak Tęczy",
      "locationName": "Region Ararat / Dolina Araksu",
      "lat": 39.85,
      "lng": 44.6,
      "period": "ocalenie",
      "periodLabel": "III: Spoczynek, Ocalenie i Przymierze",
      "bibleRef": "Rdz 8, 15 - 9, 17",
      "desc": "Wyjście z arki, złożenie ofiar dziękczynnych i ustanowienie przez Boga uniwersalnego przymierza z ludźmi i przyrodą.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nNoe wychodzi z arki wraz z rodziną i zwierzętami, budując ołtarz dziękczynny. Bóg zawiera pierwsze formalne przymierze, dając obietnicę nietykalności życia na Ziemi: potop już nigdy nie zniszczy wszelkiego ciała (Rdz 9, 11). Znakiem tego paktu staje się barwna tęcza na obłokach.\n\n*   **Teologiczny wymiar przymierza:** Ojcowie Kościoła głęboko interpretowali symbolikę nowotestamentową w tym opisie:\n    *   **Arka jako Typ Kościoła:** Święty Hieronim w *Dialogu przeciw Lucyferianom* oraz św. Augustyn widzą w arce prefigurację chrześcijańskiego Kościoła. Tak jak arka ratuje garstkę pasażerów w czasie burzy na falach, tak chrzest w Kościele chroni przed wieczną zgubą w świecie.\n    *   **Różnorodne zwierzęta:** Reprezentują powołanie wszystkich narodów pogańskich i królestw ziemi do zbawienia bez różnic etnicznych.\n    *   **Tęcza jako Pojednanie:** Łącznik nieba i ziemi, zwiastujący ostateczne pojednanie w Jezusie Chrystusie.\n\n*   **Znaczenie archeologiczne:** Pisma nowożytne i tradycje, takie jak te podkreślane przez papieża Leona XIV w pismach o znaczeniu chrześcijańskiej archeologii, przypominają o harmonijnym łączeniu tradycji wiary z badaniami historycznymi ziem biblijnych.\n\n**Czytanie (Rdz 9, 13):** „«Łuk mój kładę na obłoki, aby był znakiem przymierza między Mną a ziemią. Gdy rozciągnę obłoki nad ziemią i gdy ukaże się ten łuk na obłokach, wspomnę na przymierze moje...»”",
      "iconName": "Sparkles",
      "chronologyOrder": 4
    }
  ]
};

export default noahJourneyJourney;
