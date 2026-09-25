import type { Journey } from './types';

export const joshuaJourney: Journey = {
  "id": "joshua",
  "title": "Podział Ziemi Obiecanej",
  "subtitle": "Działy pokoleń i georeferencja Księgi Jozuego",
  "description": "Chronologiczny i terytorialny podział Ziemi Obiecanej wg Księgi Jozuego: odlosowanie terytoriów, wytyczenie miast ucieczki oraz miast lewickich.",
  "era": "Epoka Jozuego (ok. XII w. przed Chr.)",
  "mapCenter": [
    32.05,
    35.4
  ],
  "mapZoom": 8.5,
  "periods": {
    "zajordanie": {
      "id": "zajordanie",
      "label": "I: Terytoria Zajordania",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Podział ziem rządzonych przez Amorytów na wschód od Jordanu między 2,5 pokolenia Izraela."
    },
    "kanaan": {
      "id": "kanaan",
      "label": "II: Zachodni Kanaan",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Uroczysty przydział ziem dla potężnych rodów Judy i synów Józefa w zachodniej części kraju."
    },
    "szilo": {
      "id": "szilo",
      "label": "III: Losowanie w Szilo",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Wzniesienie Namiotu Spotkania w Szilo oraz wyznaczenie działów dla pozostałych siedmiu pokoleń."
    },
    "miasta": {
      "id": "miasta",
      "label": "IV: Miasta Ucieczki i Lewitów",
      "colorClass": "bg-[#f9f7f2] text-[#2a2a1e] border-[#e5e5d1]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-slate-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Wydzielenie sześciu miast schronienia i 48 miast dla pełniących służbę kapłańską synów Lewiego."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Nakaz Podziału Ziemi",
      "locationName": "Szilo",
      "lat": 31.8814,
      "lng": 35.5011,
      "period": "zajordanie",
      "periodLabel": "I: Terytoria Zajordania",
      "bibleRef": "Joz 13, 1",
      "desc": "Bóg nakazuje starzejącemu się Jozuemu rozdzielić jeszcze niezdobyte krainy.",
      "fullDesc": "„Jozue zestarzał się i był w podeszłym wieku. Wtedy Pan rzekł do niego: «Zestarzałeś się i jesteś w podeszłym wieku, a pozostaje jeszcze bardzo wielka część kraju do zdobycia»” (Joz 13, 1). Bóg wskazuje Jozuemu obszary jeszcze niezdobyte i nakazuje ich rozdzielenie.",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Dziedzictwo Rubena (Zajordanie)",
      "locationName": "Potok Arnon (Aroer)",
      "lat": 31.4654,
      "lng": 35.5721,
      "period": "zajordanie",
      "periodLabel": "I: Terytoria Zajordania",
      "bibleRef": "Joz 13, 15-16",
      "desc": "Mojżesz przydziela pokoleniu Rubena ziemie od brzegu potoku Arnon po Medebę.",
      "fullDesc": "„Mojżesz dał pokoleniu synów Rubena dział według ich rodów. Obszar ich rozciągał się od Aroeru, położonego na brzegu potoku Arnon, i od miasta leżącego w środku doliny, poprzez całą równinę aż do Medeby” (Joz 13, 15-16).",
      "iconName": "Map",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Dziedzictwo Gada i połowy Manassesa",
      "locationName": "Jazer, Gilead i Baszan",
      "lat": 31.976,
      "lng": 35.726,
      "period": "zajordanie",
      "periodLabel": "I: Terytoria Zajordania",
      "bibleRef": "Joz 13, 24-25",
      "desc": "Przydział ziem na wschodnim brzegu Jordanu z miastami Gileadu.",
      "fullDesc": "„Pokoleniu Gada [...] Mojżesz dał dział według ich rodów. Obszar ich stanowił Jazer i wszystkie miasta Gileadu, i połowa kraju Ammonitów aż do Aroeru, który leży naprzeciw Rabba” (Joz 13, 24-25). Druga połowa pokolenia Manassesa otrzymała terytorium Baszanu aż do Góry Hermon.",
      "iconName": "Shield",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Hebron dla Kaleba za Wierność",
      "locationName": "Hebron (Kiriat-Arba)",
      "lat": 31.5247,
      "lng": 35.1107,
      "period": "kanaan",
      "periodLabel": "II: Zachodni Kanaan",
      "bibleRef": "Joz 14, 13-14",
      "desc": "Dzielny zwiadowca Kaleb otrzymuje w nagrodę za swoją bezgraniczną wierność miasto Hebron.",
      "fullDesc": "„Wtedy Jozue pobłogosławił Kaleba, syna Jefunnego, i dał mu w dziedzictwo Hebron. Dlatego Hebron należy jako dziedzictwo do Kaleba [...] aż do dnia dzisiejszego, ponieważ zachował on pełną wierność Panu, Bogu Izraela” (Joz 14, 13-14). Hebron staje się potężnym bastionem lojalności wobec przymierza.",
      "iconName": "Award",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Wyznaczenie Granic Judy",
      "locationName": "Południowy kraniec Morza Słonego",
      "lat": 31.05,
      "lng": 35.35,
      "period": "kanaan",
      "periodLabel": "II: Zachodni Kanaan",
      "bibleRef": "Joz 15, 1-2",
      "desc": "Zarysowanie wielkiego terytorium Judy stykającego się z granicami Edomu i pustynią Sin.",
      "fullDesc": "„Dział pokolenia synów Judy według ich rodów rozciągał się ku granicy Edomu, ku pustyni Sin na południu, na samym krańcu południowym. Granica ich południowa zaczynała się od krańca Morza Słonego, od zatoki zwróconej ku południowi” (Joz 15, 1-2).",
      "iconName": "Compass",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Dolina Hinnom (Północna Granica Judy)",
      "locationName": "Dolina syna Hinnoma (Jerozolima)",
      "lat": 31.7705,
      "lng": 35.2285,
      "period": "kanaan",
      "periodLabel": "II: Zachodni Kanaan",
      "bibleRef": "Joz 15, 8",
      "desc": "Granica przechodzi przez Dolinę Hinnom tuż obok Jebusytów (późniejszej Jerozolimy).",
      "fullDesc": "„Granica ta wznosiła się ku dolinie syna Hinnoma, po południowej stronie zbocza Jebusytów, to jest Jerozolimy, i wznosiła się aż do szczytu góry, która leży naprzeciw doliny Hinnom po stronie zachodniej, na północnym krańcu doliny Refaim” (Joz 15, 8). Ta dolina później odegra wielką rolę historyczną i symboliczną.",
      "iconName": "Footprints",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Efraim – Centralne Ziemie Józefa",
      "locationName": "Betel (wzgórza centralne)",
      "lat": 31.9272,
      "lng": 35.2422,
      "period": "kanaan",
      "periodLabel": "II: Zachodni Kanaan",
      "bibleRef": "Joz 16, 1",
      "desc": "Potężni potomkowie Józefa pod przywództwem Efraima przejmują terytoria od Jordanu do morza.",
      "fullDesc": "„Dla synów Józefa wypadł los od Jordanu koło Jerycha, na wschód od wód Jerycha, ku pustyni, która od Jerycha ciągnie się przez góry do Betel” (Joz 16, 1). Efraim zajmuje bogaty, centralny korytarz wyżynny Kanaanu.",
      "iconName": "Home",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Zachodni Manasses, Sychem i Megiddo",
      "locationName": "Sychem (od Aseru do En-Tappuach)",
      "lat": 32.2211,
      "lng": 35.2544,
      "period": "kanaan",
      "periodLabel": "II: Zachodni Kanaan",
      "bibleRef": "Joz 17, 7",
      "desc": "Manasses bierze we władanie północny-centralny Kanaan wokół Sychem i żyznych dolin.",
      "fullDesc": "„Obszar Manassesa rozciągał się od Aseru ku Mikmetat, leżącemu naprzeciw Sychem, i granica szła na prawo ku En-Tappuach” (Joz 17, 7). Otrzymali oni również przydziały miast w terytoriach innych pokoleń, w tym strategiczne Megiddo i Bet-Szean.",
      "iconName": "Activity",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Zgromadzenie w Szilo: Nowe Centrum",
      "locationName": "Szilo",
      "lat": 32.1158,
      "lng": 35.2897,
      "period": "szilo",
      "periodLabel": "III: Losowanie w Szilo",
      "bibleRef": "Joz 18, 1",
      "desc": "Lokalizacja Namiotu Spotkania w Szilo. Stąd wysłani wysłannicy dokonują pomiarów reszty ziem.",
      "fullDesc": "„Całe zgromadzenie synów Izraela zebrało się w Szilo i tam ustawili Namiot Spotkania. Kraj był im już poddany” (Joz 18, 1). Tam rzucano losy przed obliczem Pana dla pozostałych siedmiu pokoleń.",
      "iconName": "Flame",
      "chronologyOrder": 9
    },
    {
      "id": 10,
      "name": "Beniamin i Symeon – Ziemie Buforowe",
      "locationName": "Jerycho i Beer-szeba",
      "lat": 31.8617,
      "lng": 35.4517,
      "period": "szilo",
      "periodLabel": "III: Losowanie w Szilo",
      "bibleRef": "Joz 18, 11; Joz 19, 1",
      "desc": "Beniamin otrzymuje ziemie między Judą a Efraimem, a Symeon enklawy wewnątrz Judy.",
      "fullDesc": "„Padł los na pokolenie synów Beniamina według ich rodów, a obszar ich działu wypadł między synami Judy i synami Józefa” (Joz 18, 11). Symeon zaś otrzymał dział, a jego dziedzictwo leżało w środku dziedzictwa synów Judy (Joz 19, 1), ponieważ dział Judy był zbyt wielki dla nich samych.",
      "iconName": "Sparkles",
      "chronologyOrder": 10
    },
    {
      "id": 11,
      "name": "Pokolenia Północne (Galilea)",
      "locationName": "Dąb w Saanannim",
      "lat": 32.6864,
      "lng": 35.39,
      "period": "szilo",
      "periodLabel": "III: Losowanie w Szilo",
      "bibleRef": "Joz 19, 32-33",
      "desc": "Zabulon, Issachar, Aser, Neftali i Dan rozpraszają się w żyznej i pagórkowatej północy.",
      "fullDesc": "„Szósty los padł na synów Neftalego [...] Granica ich szła od Chelef i od dębu w Saanannim do Adami-Nekeb i Jabneel aż do Lakkum i kończyła się nad Jordanem” (Joz 19, 32-33). Choć ziemie te (późniejsza Galilea) były piękne, wymagały cierpliwości, mężnego trudu oraz wiary.",
      "iconName": "Compass",
      "chronologyOrder": 11
    },
    {
      "id": 12,
      "name": "Miasta Ucieczki (Schronienie Prawne)",
      "locationName": "Kedesz w Galilei",
      "lat": 33.1169,
      "lng": 35.5342,
      "period": "miasta",
      "periodLabel": "IV: Miasta Ucieczki i Lewitów",
      "bibleRef": "Joz 20, 7",
      "desc": "Wzniesienie specjalnych sanktuariów chroniących przed prawem zemsty i samosądem.",
      "fullDesc": "„Wyznaczyli więc Kedesz w Galilei, na górze Neftalego, Sychem na górze Efraima i Kiriat-Arba, czyli Hebron, na górze Judy” (Joz 20, 7) oraz trzy kolejne po wschodniej stronie Jordanu (Becer, Ramot, Golan), by chronić każdego, kto popełnił nieumyślne zabójstwo.",
      "iconName": "ShieldAlert",
      "chronologyOrder": 12
    },
    {
      "id": 13,
      "name": "Dziedzictwo Lewitów i Dom Jozuego",
      "locationName": "Timnat-Serach (Góra Efraima)",
      "lat": 32.0622,
      "lng": 35.1583,
      "period": "miasta",
      "periodLabel": "IV: Miasta Ucieczki i Lewitów",
      "bibleRef": "Joz 21, 41",
      "desc": "Wydzielenie 48 miast dla Lewitów i wieczna pamiątka osiedlenia Jozuego na Wzgórzach Efraima.",
      "fullDesc": "„Wszystkich miast lewickich w środku posiadłości synów Izraela było czterdzieści osiem wraz z ich pastwiskami” (Joz 21, 41). Sam Jozue na zakończenie podziału otrzymał od ludu upragnione miasto Timnat-Serach na górze Efraima, w którym osiadł i dokończył błogosławionych dni życia.",
      "iconName": "CheckCircle",
      "chronologyOrder": 13
    }
  ]
};

export default joshuaJourney;
