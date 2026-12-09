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
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nChoć Biblia nie podaje dokładnej lokalizacji domu Noego, tradycyjnie przyjmuje się region Mezopotamii (dzisiejszy Irak), ze względu na liczne pozabiblijne mity o potopie występujące w tej kulturze. Na mapie punkt ten oznacza miejsce budowy arki o wymiarach 300 x 50 x 30 łokci (ok. 135 x 22,5 x 13,5 m).\n\nNoe jako „człowiek prawy” wyróżniający się „nieskazitelnością wśród współczesnych sobie ludzi” (Rdz 6, 9) otrzymuje od Boga nakaz wybudowania arki z drewna żywicznego w celu ocalenia rodziny i stworzeń przed zbliżającym się oczyszczającym kataklizmem.\n\n*   **Wymiary i logistyka:** Rozmiar arki (135 m długości) czynił ją jedną z największych struktur pływających starożytnego świata, optymalnie zaprojektowaną pod kątem stabilności na wzburzonych falach, co potwierdzają współczesne analizy hydromechaniczne.\n\n**Czytanie (Rdz 6, 14.19):** „«Ty zaś zbuduj sobie arkę z drzewa żywicznego, uczyń w arce przegrody i powlecz ją smołą wewnątrz i zewnątrz. [...] Spośród wszystkich istot żyjących wprowadź do arki po parze, samca i samicę, aby ocalały wraz z tobą od zagłady».”",
      "biblicalText": "**Rdz 6, 9-22**\n**9** Oto dzieje Noego. Noe, człowiek prawy, wyróżniał się nieskazitelnością wśród współczesnych sobie ludzi; w przyjaźni z Bogiem żył Noe. **10** A Noe był ojcem trzech synów: Sema, Chama i Jafeta. **11** Ziemia uległa skażeniu wobec Boga i napełniła się gwałtem. **12** Gdy Bóg widział, iż ziemia jest skażona, że wszyscy ludzie postępują na ziemi niegodziwie, **13** rzekł do Noego: Postanowiłem położyć kres istnieniu wszystkich ludzi, bo ziemia przez nich jest pełna gwałtu; zatem zniszczę ich wraz z ziemią. **14** Ty zaś zbuduj sobie arkę z drzewa żywicznego, uczyń w arce przegrody i powlecz ją smołą wewnątrz i zewnątrz. **15** A oto, jak masz ją wykonać: długość arki – trzysta łokci, pięćdziesiąt łokci jej szerokość i wysokość jej – trzydzieści łokci. **16** Nakrycie arki, przepuszczające światło, sporządzisz na łokieć wysokie i zrobisz wejście do arki w jej bocznej ścianie; uczyń przegrody: dolną, drugą i trzecią. **17** Ja zaś sprowadzę na ziemię potop, aby zniszczyć wszelką istotę pod niebem, w której jest tchnienie życia; wszystko, co istnieje na ziemi, wyginie, **18** ale z tobą zawrę przymierze. Wejdź przeto do arki z synami twymi, z żoną i z żonami twych synów. **19** Spośród wszystkich istot żyjących wprowadź do arki po parze, samca i samicę, aby ocalały wraz z tobą od zagłady. **20** Z każdego gatunku ptactwa, bydła i zwierząt pełzających po ziemi – po parze; niechaj przyjdą do ciebie, aby ocaliły życie. **21** A ty nabierz sobie wszelkiej żywności – wszystkiego, co nadaje się do jedzenia – i zgromadź u siebie, aby była na pokarm dla ciebie i na paszę dla zwierząt. **22** I Noe wykonał wszystko tak, jak Bóg polecił mu uczynić.\n\n**Rdz 7, 1-10**\n**1** A potem Pan rzekł do Noego: Wejdź wraz z całą twą rodziną do arki, bo przekonałem się, że tylko ty jesteś wobec mnie prawy wśród tego pokolenia. **2** Z wszelkich zwierząt czystych weź z sobą siedem samców i siedem samic, ze zwierząt zaś nieczystych po jednej parze: samca i samicę; **3** również i z ptactwa po siedem samców i po siedem samic, aby w ten sposób zachować ich potomstwo dla całej ziemi. **4** Bo za siedem dni spuszczę na ziemię deszcz, który będzie padał czterdzieści dni i czterdzieści nocy, aby wyniszczyć wszystko, co istnieje na powierzchni ziemi – cokolwiek stworzyłem. **5** I wypełnił Noe wszystko tak, jak mu Pan polecił. **6** Noe miał sześćset lat, gdy nastał potop na ziemi. **7** Noe wszedł z synami, z żoną i z żonami swych synów do arki, aby schronić się przed wodami potopu. **8** Ze zwierząt czystych i nieczystych, z ptactwa i ze wszystkiego, co pełza po ziemi, **9** po dwie sztuki, samiec i samica, przyszły do Noego, do arki, tak jak mu Bóg nakazał. **10** A gdy upłynęło siedem dni, wody potopu spadły na ziemię.",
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
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nMapa historii Noego koncentruje się na obszarze starożytnego Bliskiego Wschodu. Gdy Noe ma sześćset lat, następuje gwałtowne otwarcie: trysnęły „wszystkie źródła Wielkiej Otchłani i otworzyły się upusty nieba” (Rdz 7, 11). Choć są to pojęcia kosmologiczne, na mapie symbolizują one punkty, z których woda zaczęła zalewać zamieszkane tereny.\n\n*   **Zasięg terytorialny a terminologia:** Słowo „Ziemia” (hebr. *erets*) w pierwotnym znaczeniu biblijnym i semickim często odnosi się do konkretnego „kraju” lub zamieszkanego regionu, a niekoniecznie do całej kuli ziemskiej. Podobnie zwrot „wszystkie góry wysokie, które były pod niebem” (Rdz 7, 19) mógł w interpretacji teologicznej dotyczyć wzniesień widocznych z perspektywy świadków lub horyzontu mieszkańców.\n\n*   **Fakty naukowe i lokalne potopy:** Geologia nie potwierdza istnienia jednolitej warstwy osadowej zbieżnej logicznie z jednoczesnym, globalnym potopem. Sugeruje jednak liczne, dewastujące powodzie u ujścia Tygrysu i Eufratu oraz w basenie Morza Czarnego (np. zalanie doliny mezopotamskiej), co dało asumpt do uwiecznienia w 63 do 88 niezależnych podaniach wielu odległych kultur.\n\n**Czytanie (Rdz 7, 11-12):** „«W roku sześćsetnym życia Noego, w drugim miesiącu roku, siedemnastego dnia miesiąca, w tym właśnie dniu trysnęły z hukiem wszystkie źródła Wielkiej Otchłani i otworzyły się upusty nieba; przez czterdzieści dni i przez czterdzieści nocy padał deszcz na ziemię».”",
      "biblicalText": "**11** W roku sześćsetnym życia Noego, w drugim miesiącu roku, siedemnastego dnia miesiąca, w tym właśnie dniu trysnęły z hukiem wszystkie źródła Wielkiej Otchłani i otworzyły się upusty nieba; **12** przez czterdzieści dni i przez czterdzieści nocy padał deszcz na ziemię. **13** I właśnie owego dnia Noe oraz jego synowie, Sem, Cham i Jafet, żona Noego i trzy żony jego synów weszli do arki, **14** a wraz z nimi wszelkie gatunki zwierząt, bydła, zwierząt pełzających po ziemi, wszelkiego ptactwa i istot skrzydlatych. **15** Wszelkie istoty, w których było tchnienie życia, przyszły po parze do Noego, do arki. **16** Gdy już weszły do arki samiec i samica każdej istoty żywej, jak Bóg rozkazał Noemu, Pan zamknął za nim [drzwi]. **17** A potop trwał na ziemi czterdzieści dni i wody wezbrały, i podniosły arkę ponad ziemię. **18** Kiedy przybywało coraz więcej wody i poziom jej podniósł się wysoko ponad ziemią, arka płynęła po powierzchni wód. **19** Wody bowiem podnosiły się coraz bardziej nad ziemię, tak że zakryły wszystkie góry wysokie, które były pod niebem. **20** Wody się więc podniosły na piętnaście łokci ponad góry i zakryły je. **21** Wszystkie istoty poruszające się na ziemi spośród ptactwa, bydła i innych zwierząt oraz z wszelkich istnień, których było wielkie mnóstwo na ziemi, wyginęły wraz ze wszystkimi ludźmi. **22** Wszystkie istoty, w których nozdrzach było ożywiające tchnienie życia, wszystkie, które żyły na lądzie, zginęły. **23** Tak zostało wygubione wszystko, co istniało na ziemi: od człowieka do bydła, zwierząt pełzających i ptactwa podniebnego: wszystko zostało doszczętnie wygubione z ziemi. Pozostał tylko Noe i to, co z nim było w arce. **24** A wody się podnosiły na ziemi przez sto pięćdziesiąt dni.",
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
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nPo 150 dniach panowania wody i zesłaniu przez Boga wiatru osuszającego, arka ostatecznie osiada na górach Ararat. Tradycja chrześcijańska utożsamia je z regionem starożytnego państwa Urartu, lokalizując je najczęściej na wybitnym, wulkanicznym szczycie Ağrı we współczesnej Turcji. Wczesny pisarz chrześcijański Hipolit Rzymski wskazywał również na położenie tych gór w kierunku kraju Adiabeny.\n\n*   **Gołębica i gałązka oliwna:** Noe wypuszcza kruka, a potem trzykrotnie gołębicę. Drugi lot przynosi przełom – gołębica powraca „niosąc w dziobie świeży listek z drzewa oliwnego” (Rdz 8, 11). Świadczy to o odrodzeniu się flory na niższych poziomach dolin, poza surowym górskim szczytem, otwierając etap odnowy przyrody.\n\n*   **Szeroka chronologia:** Według obliczeń Hipolita Rzymskiego, od Noego do Hebera minęło 5 pokoleń (łącznie 495 lat), co osadza te wydarzenia w odległej, przedabrahamowej chronologii bliskowschodniej.\n\n**Czytanie (Rdz 8, 4.11):** „«Miesiąca siódmego, siedemnastego dnia miesiąca arka osiadła na górach Ararat. [...] i ta wróciła do niego pod wieczór, niosąc w dziobie świeży listek z drzewa oliwnego. Poznał więc Noe, że woda na ziemi opadła».”",
      "biblicalText": "**1** Ale Bóg, pamiętając o Noem, o wszystkich istotach żywych i o wszystkich zwierzętach, które z nim były w arce, sprawił, że powiał wiatr nad całą ziemią i wody zaczęły opadać. **2** Zamknęły się bowiem źródła Wielkiej Otchłani, tak że deszcz przestał padać z nieba. **3** Wody ustępowały z ziemi powoli, lecz nieustannie, i obniżyły się po upływie stu pięćdziesięciu dni. **4** Miesiąca siódmego, siedemnastego dnia miesiąca arka osiadła na górach Ararat. **5** Woda wciąż opadała aż do miesiąca dziesiątego. W pierwszym dniu miesiąca dziesiątego ukazały się szczyty gór. **6** A po czterdziestu dniach Noe, otworzywszy okno arki, które przedtem uczynił, **7** wypuścił kruka; ale ten wylatywał i zaraz wracał, dopóki nie wyschła woda na ziemi. **8** Potem wypuścił z arki gołębicę, aby się przekonać, czy ustąpiły wody z powierzchni ziemi. **9** Gołębica, nie znalazłszy miejsca, gdzie by mogła usiąść, wróciła do arki, bo jeszcze była woda na całej powierzchni ziemi; Noe, wyciągnąwszy rękę, schwytał ją i zabrał do arki. **10** Przeczekawszy zaś jeszcze siedem dni, znów wypuścił z arki gołębicę **11** i ta wróciła do niego pod wieczór, niosąc w dziobie świeży listek z drzewa oliwnego. Poznał więc Noe, że woda na ziemi opadła. **12** I czekał jeszcze siedem dni, po czym wypuścił znów gołębicę, ale ona już nie powróciła do niego. **13** W sześćset pierwszym roku, w miesiącu pierwszym, w pierwszym dniu miesiąca wody wyschły na ziemi, i Noe, zdjąwszy dach arki, zobaczył, że powierzchnia ziemi jest już prawie sucha. **14** A kiedy w miesiącu drugim, w dniu dwudziestym siódmym ziemia wyschła,",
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
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nNoe wychodzi z arki wraz z rodziną i zwierzętami, budując ołtarz dziękczynny. Bóg zawiera pierwsze formalne przymierze, dając obietnicę nietykalności życia na Ziemi: potop już nigdy nie zniszczy wszelkiego ciała (Rdz 9, 11). Znakiem tego paktu staje się barwna tęcza na obłokach.\n\n*   **Teologiczny wymiar przymierza:** Ojcowie Kościoła głęboko interpretowali symbolikę nowotestamentową w tym opisie:\n    *   **Arka jako Typ Kościoła:** Święty Hieronim w *Dialogu przeciw Lucyferianom* oraz św. Augustyn widzą w arce prefigurację chrześcijańskiego Kościoła. Tak jak arka ratuje garstkę pasażerów w czasie burzy na falach, tak chrzest w Kościele chroni przed wieczną zgubą w świecie.\n    *   **Różnorodne zwierzęta:** Reprezentują powołanie wszystkich narodów pogańskich i królestw ziemi do zbawienia bez różnic etnicznych.\n    *   **Tęcza jako Pojednanie:** Łącznik nieba i ziemi, zwiastujący ostateczne pojednanie w Jezusie Chrystusie.\n\n*   **Znaczenie archeologiczne:** Pisma nowożytne i tradycje, takie jak te podkreślane przez papieża Leona XIV w pismach o znaczeniu chrześcijańskiej archeologii, przypominają o harmonijnym łączeniu tradycji wiary z badaniami historycznymi ziem biblijnych.\n\n**Czytanie (Rdz 9, 13-15):** „«Łuk mój kładę na obłoki, aby był znakiem przymierza między Mną a ziemią. A gdy rozciągnę obłoki nad ziemią i gdy ukaże się ten łuk na obłokach, wtedy wspomnę na moje przymierze, które zawarłem z wami...»”",
      "biblicalText": "**Rdz 8, 15-22**\n**15** Bóg przemówił do Noego tymi słowami: **16** Wyjdź z arki wraz z żoną, synami i z żonami twych synów. **17** Wyprowadź też z sobą wszystkie istoty żywe: spośród ptactwa, bydła i zwierząt pełzających po ziemi; niechaj rozejdą się po ziemi, niech będą płodne i niech się rozmnażają. **18** Noe wyszedł więc z arki wraz z synami, żoną i z żonami swych synów. **19** Wyszły też z arki wszelkie zwierzęta: różne gatunki zwierząt pełzających po ziemi i ptactwa, wszystko, co się porusza na ziemi. **20** Noe zbudował ołtarz dla Pana i wziąwszy ze wszystkich zwierząt czystych i z ptaków czystych, złożył je w ofierze całopalnej na tym ołtarzu. **21** Gdy Pan poczuł miłą woń, rzekł do siebie: Nie będę już więcej złorzeczył ziemi ze względu na ludzi, bo usposobienie człowieka jest złe już od młodości. Przeto już nigdy nie zgładzę wszystkiego, co żyje, jak to uczyniłem. **22** Będą zatem istniały, jak długo trwać będzie ziemia: siew i żniwo, mróz i upał, lato i zima, dzień i noc.\n\n**Rdz 9, 1-17**\n**1** Po czym Bóg pobłogosławił Noego i jego synów, mówiąc do nich: Bądźcie płodni i mnóżcie się, abyście zaludnili ziemię. **2** Wszelkie zaś zwierzę na ziemi i wszelkie ptactwo podniebne niechaj się was boi i lęka. Wszystko, co się porusza na ziemi i wszystkie ryby morskie zostały oddane wam we władanie. **3** Wszystko, co się porusza i żyje, jest przeznaczone dla was na pokarm, tak jak rośliny zielone, daję wam wszystko. **4** Nie wolno wam tylko jeść mięsa z krwią życia. **5** Upomnę się o waszą krew przez wzgląd na wasze życie – upomnę się o nią u każdego zwierzęcia. Upomnę się też u człowieka o życie człowieka i u każdego – o życie brata. **6** [Jeśli] kto przeleje krew ludzką, przez ludzi ma być przelana krew jego, bo człowiek został stworzony na obraz Boga. **7** Wy zaś bądźcie płodni i mnóżcie się; zaludniajcie ziemię i miejcie nad nią władzę. **8** Potem Bóg tak rzekł do Noego i do jego synów: **9** Oto Ja zawieram przymierze z wami i z waszym potomstwem, które po was będzie; **10** z wszelką istotą żywą, która jest z wami: z ptactwem, ze zwierzętami domowymi i polnymi, jakie są przy was, ze wszystkimi, które wyszły z arki, z wszelkim zwierzęciem na ziemi. **11** Zawieram z wami przymierze, tak iż nigdy już nie zostanie zgładzona wodami potopu żadna istota żywa i już nigdy nie będzie potopu niszczącego ziemię. **12** Po czym Bóg dodał: A to jest znak przymierza, które Ja zawieram z wami i każdą istotą żywą, jaka jest z wami, na wieczne czasy: **13** Łuk mój kładę na obłoki, aby był znakiem przymierza między Mną a ziemią. **14** A gdy rozciągnę obłoki nad ziemią i gdy ukaże się ten łuk na obłokach, **15** wtedy wspomnę na moje przymierze, które zawarłem z wami i z wszelką istotą żywą, z każdym człowiekiem; i nie będzie już nigdy wód potopu na zniszczenie żadnego istnienia. **16** Gdy zatem będzie ten łuk na obłokach, spojrzę na niego i wspomnę na przymierze wieczne między Mną a wszelkim ciałem, które jest na ziemi. **17** Rzekł Bóg do Noego: To jest znak przymierza, które zawarłem między Mną a wszystkimi istotami, jakie są na ziemi.",
      "iconName": "Sparkles",
      "chronologyOrder": 4
    }
  ]
};

export default noahJourneyJourney;
