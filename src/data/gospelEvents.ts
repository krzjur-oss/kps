export interface GospelEvent {
  id: number;
  name: string;
  locationName: string;
  lat: number;
  lng: number;
  period: 'poczatki' | 'galilea' | 'podroz';
  periodLabel: string;
  bibleRef: string;
  desc: string;
  fullDesc: string;
  iconName: string; // Used to pick corresponding Lucide Icon
  chronologyOrder: number;
}

export const GOSPEL_PERIODS = {
  poczatki: {
    id: 'poczatki',
    label: 'Początki i Przygotowanie',
    colorClass: 'bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]',
    markerBg: 'bg-[#8a8a70]',
    markerRing: 'ring-[#dcdcd0]',
    textColor: 'text-[#8a8a70]',
    description: 'Wczesne lata Jezusa w Galilei, chrzest nad Jordanem i przygotowanie na pustyni.'
  },
  galilea: {
    id: 'galilea',
    label: 'Działalność w Galilei',
    colorClass: 'bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]',
    markerBg: 'bg-[#a64d32]',
    markerRing: 'ring-red-200',
    textColor: 'text-[#a64d32]',
    description: 'Czas intensywnego nauczania, powołania uczniów i cudów wokół Jeziora Galilejskiego.'
  },
  podroz: {
    id: 'podroz',
    label: 'Droga do Jerozolimy i Męka',
    colorClass: 'bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]',
    markerBg: 'bg-[#5a5a40]',
    markerRing: 'ring-emerald-100',
    textColor: 'text-[#5a5a40]',
    description: 'Trasa na południe przez pogranicze Samarii ku Judei, uwieńczona wydarzeniami Paschalnymi.'
  }
} as const;

export const gospelEvents: GospelEvent[] = [
  {
    id: 1,
    name: "Dzieciństwo w Nazarecie",
    locationName: "Nazaret (Galileja)",
    lat: 32.7019,
    lng: 35.3035,
    period: "poczatki",
    periodLabel: "Początki i Przygotowanie",
    bibleRef: "Łk 2,39-40; Mt 2,23",
    desc: "Miejsce dorastania i ukrytego życia Jezusa przed rozpoczęciem publicznej misji.",
    fullDesc: "Choć Jezus urodził się v Betlejem w czasach króla Heroda, to właśnie Nazaret było miejscem Jego dorastania i tzw. „życia ukrytego”. W tamtejszej synagodze Jezus uczył się czytać i pisać, a jako młody człowiek prawdopodobnie pracował jako rzemieślnik, wyrabiając pługi i jarzma. Spędził tu około trzydziestu lat swojego życia w posłuszeństwie Maryi i Józefowi, wzrastając w mądrości.",
    iconName: "Home",
    chronologyOrder: 1
  },
  {
    id: 2,
    name: "Chrzest w Jordanie",
    locationName: "Betania za Jordanem (Perea)",
    lat: 31.8375,
    lng: 35.5458,
    period: "poczatki",
    periodLabel: "Początki i Przygotowanie",
    bibleRef: "J 1,28; Mt 3,13-17",
    desc: "Inauguracja publicznej działalności Jezusa poprzez chrzest z rąk Jana Chrzciciela.",
    fullDesc: "Jezus przybył tu z Galilei, mając około 30 lat, aby przyjąć chrzest od Jana Chrzciciela. Wydarzenie to miało wymiar symboliczny – Jezus, choć bezgrzeszny, poddał się obrzędowi, aby „wypełnić wszystko, co sprawiedliwe” i uświęcić wody chrztu dla przyszłych pokoleń. W tym momencie otwarły się niebiosa, Duch Święty zstąpił na Niego w postaci gołębicy, a z nieba rozległ się głos Ojca: „Ten jest mój Syn umiłowany”.",
    iconName: "Droplet",
    chronologyOrder: 2
  },
  {
    id: 3,
    name: "Kuszenie na Pustyni",
    locationName: "Pustynia Judzka",
    lat: 31.7950,
    lng: 35.3850,
    period: "poczatki",
    periodLabel: "Początki i Przygotowanie",
    bibleRef: "Mt 4,1-11; Mk 1,12-13",
    desc: "Czterdzieści dni postu na pustkowiu i zwycięstwo nad pokusami szatana.",
    fullDesc: "Zaraz po chrzcie Duch Święty wyprowadził Jezusa na pustynię, co nawiązywało do czterdziestoletniej wędrówki Izraelitów po wyjściu z Egiptu. Post i kuszenie przez szatana były przygotowaniem do publicznej misji; Jezus zwyciężył tam, gdzie pierwsi ludzie i naród wybrany ulegli słabości. Przez czterdzieści dni Jezus pościł, modlił się i odpierał kolejne pokusy kusiciela słowami Pisma Świętego.",
    iconName: "Footprints",
    chronologyOrder: 3
  },
  {
    id: 4,
    name: "Pierwszy Cud w Kanie",
    locationName: "Kana Galilejska",
    lat: 32.7472,
    lng: 35.3389,
    period: "poczatki",
    periodLabel: "Początki i Przygotowanie",
    bibleRef: "J 2,1-11",
    desc: "Przemiana wody w wino podczas wesela – początek znaków mesjańskich.",
    fullDesc: "Pierwszy cud Jezusa (przemiana wody w wino) miał miejsce prawdopodobnie rok po Jego chrzcie. Wydarzenie to objawiło Jego chwałę uczniom i zapoczątkowało publiczne znaki potwierdzające Jego boską moc nad naturą. Na prośbę swojej Matki, Jezus przemienił na weselu wodę z kamiennych stągwi w wyborne, obfite wino, budząc wiarę w sercach pierwszych uczniów.",
    iconName: "Wine",
    chronologyOrder: 4
  },
  {
    id: 5,
    name: "Powołanie Uczniów i Uzdrowienia",
    locationName: "Kafarnaum",
    lat: 32.8808,
    lng: 35.5750,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Mt 4,13; Mk 1,21-31",
    desc: "Kafarnaum staje się bazą Jezusa. Powołanie rybaków i liczne uzdrowienia.",
    fullDesc: "Miasto to stało się centrum działalności Jezusa po opuszczeniu Nazaretu. Wybór tego miejsca był strategiczny – leżało ono na ważnych szlakach handlowych, co pozwalało na szybkie rozprzestrzenianie się Jego nauki. Tutaj powołał pierwszych rybaków (Piotra, Andrzeja, Jakuba i Jana), uzdrawiał chorych, wypędzał złe duchy i głosił słowo w synagodze.",
    iconName: "Anchor",
    chronologyOrder: 5
  },
  {
    id: 6,
    name: "Kazanie na Górze",
    locationName: "Góra Błogosławieństw",
    lat: 32.8833,
    lng: 35.5562,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Mt 5,1 - 7,29",
    desc: "Ogłoszenie nowego prawa królestwa Bożego – Ośmiu Błogosławieństw.",
    fullDesc: "Wybór dwunastu apostołów na górzę miał znaczenie symboliczne, nawiązujące do dwunastu pokoleń Izraela. Kazanie na Górze stanowiło ogłoszenie nowego prawa królestwa Bożego, które nie znosiło Prawa Mojżeszowego, ale je wypełniało. Jezus przedstawił w nim osiem błogosławieństw, wzywając do głębszej sprawiedliwości opartej na czystej miłości.",
    iconName: "FlameKindling", // Will map to Flame or Mountain in custom renderer
    chronologyOrder: 6
  },
  {
    id: 7,
    name: "Wskrzeszenie Syna Wdowy",
    locationName: "Naim",
    lat: 32.6288,
    lng: 35.3586,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Łk 7,11-17",
    desc: "Wielki cud wskrzeszenia zmarłego młodzieńca i współczucie dla matki.",
    fullDesc: "Jezus zbliżał się do bram małego miasta Naim, towarzyszył Mu tłum ludzi. Naprzeciw wyszedł kondukt pogrzebowy – niesiono jedynego syna ubogiej wdowy. Jezus, widząc jej ogromny ból, poczuł głębokie współczucie i rzekł: 'Nie płacz!'. Następnie podszedł, dotknął mar i rozkazał zmarłemu: 'Młodzieńcze, tobie mówię, wstań!'. Zmarły usiadł i zaczął mówić.",
    iconName: "Heart",
    chronologyOrder: 7
  },
  {
    id: 8,
    name: "Uciszenie Burzy i Chodzenie po Wodzie",
    locationName: "Jezioro Galilejskie",
    lat: 32.8200,
    lng: 35.5900,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Mt 8,23-27; Mt 14,22-33",
    desc: "Objawienie boskiej władzy nad siłami natury i wiatrem.",
    fullDesc: "Ten malowniczy akwen był świadkiem wielu cudów, które miały umocnić wiarę uczniów. Uciszenie burzy czy kroczenie po wodzie pokazywało, że Jezus jest Panem stworzenia, co dla Żydów było atrybutem zarezerwowanym wyłącznie dla Boga. Cuda te rzucały światło na Jego prawdziwe Bóstwo i budziły bojaźń u tych, którzy z Nim podróżowali.",
    iconName: "Waves",
    chronologyOrder: 8
  },
  {
    id: 9,
    name: "Uzdrowienie Gerazeńczyka",
    locationName: "Kraj Gerazeńczyków",
    lat: 32.8105,
    lng: 35.6415,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Mk 5,1-20; Łk 8,26-39",
    desc: "Uwolnienie opętanego i wejście złych duchów w stado świń w Kursi.",
    fullDesc: "Po przeprawie na wschodni, pogański brzeg jeziora, do Jezusa podbiegł dziki człowiek opętany przez legion demonów, który mieszkał w grobowcach i nikt nie mógł go okiełznać. Na słowo Jezusa demony opuściły człowieka i weszły w stado około dwóch tysięcy świń pasących się na urwisku. Stado rzuciło się z urwiska do jeziora i utonęło, a uzdrowiony człowiek odzyskał zmysły i zaczął głosić w Dekapolu wielkie dzieła Boże.",
    iconName: "ShieldAlert",
    chronologyOrder: 9
  },
  {
    id: 10,
    name: "Odrzucenie w Rodzinnym Mieście",
    locationName: "Nazaret (Odrzucenie)",
    lat: 32.7030,
    lng: 35.2970,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Łk 4,16-30; Mt 13,54-58",
    desc: "Odrzucenie proroka przez swoich rodaków w lokalnej synagodze.",
    fullDesc: "Jezus przyszedł do Nazaretu i w szabat wszedł do synagogi. Przeczytał proroctwo Izajasza o nadejściu Mesjasza i ogłosił: 'Dziś spełniły się te słowa'. Choć na początku dziwili się Jego pełnym wdzięku słowom, wkrótce zrodziła się w nich zawiść ('Czyż to nie jest syn Józefa, cieśli?'). Rozgniewani mieszkańcy wyciągnęli Go z miasta, chcąc strącić ze stromej skały, lecz On przeszedł pośród nich i oddalił się.",
    iconName: "UserX",
    chronologyOrder: 10
  },
  {
    id: 11,
    name: "Rozmnożenie Chleba dla 5000",
    locationName: "Betsaida (okolice)",
    lat: 32.8950,
    lng: 35.6180,
    period: "galilea",
    periodLabel: "Działalność w Galilei",
    bibleRef: "Łk 9,10-17; Mk 6,30-44",
    desc: "Nasycenie wielkich tłumów pięcioma chlebami i dwiema rybami.",
    fullDesc: "Cudowne rozmnożenie chleba dla pięciu tysięcy ludzi było znakiem mesjańskim, zapowiadającym ustanowienie Eucharystii. Wydarzenie to miało miejsce w czasie bliskim Paschy, co dodatkowo podkreślało jego sakralny charakter. Jezus z pięciu chlebów i dwóch ryb nasycił tysiące słuchających Go ludzi, po czym uczniowie zebrali jeszcze dwanaście pełnych koszów ułomków.",
    iconName: "Cookie",
    chronologyOrder: 11
  },
  {
    id: 12,
    name: "Uzdrowienie Dziesięciu Trędowatych",
    locationName: "Samaria i Perea",
    lat: 32.4500,
    lng: 35.3000,
    period: "podroz",
    periodLabel: "Droga do Jerozolimy i Męka",
    bibleRef: "Łk 17,11-19",
    desc: "Uzdrowienie na pograniczu Samarii. Wdzięczność jednego Samarytanina.",
    fullDesc: "Jezus podjął ostateczną podróż w kierunku Judei i Jerozolimy. Idąc pograniczem Galilei i Samarii, u wejścia do pewnej wsi spotkał dziesięciu trędowatych, którzy zatrzymali się z daleka i głośno wołali: 'Jezusie, Mistrzu, ulituj się nad nami!'. Jezus nakazał im pokazać się kapłanom, a w drodze zostali oczyszczeni. Tyko jeden z nich, Samarytanin (cudzoziemiec), wrócił chwaląc Boga i dziękując Mu na kolanach. Jezus rzekł: 'Wstań, idź, twoja wiara cię uzdrowiła'.",
    iconName: "Sparkles",
    chronologyOrder: 12
  },
  {
    id: 13,
    name: "Uzdrowienie Bartymeusza i Zacheusz",
    locationName: "Jerycho",
    lat: 31.8617,
    lng: 35.4517,
    period: "podroz",
    periodLabel: "Droga do Jerozolimy i Męka",
    bibleRef: "Łk 18,35-43; Łk 19,1-10",
    desc: "Spotkanie z celnikiem Zacheuszem oraz przejrzenie niewidomego Bartymeusza.",
    fullDesc: "Jerycho było ostatnim przystankiem przed stromym podejściem do Jerozolimy. Uzdrowienie niewidomego Bartymeusza i spotkanie z bogatym celnikiem Zacheuszem pokazywały, że misja Jezusa obejmuje zarówno wykluczonych fizycznie, jak i moralnie. Oba spotkania doprowadziły do głębokiej przemiany życia tych ludzi i ujawniły dar zbawienia.",
    iconName: "Eye",
    chronologyOrder: 13
  },
  {
    id: 14,
    name: "Namaszczenie w Betanii",
    locationName: "Betania (koło Jerozolimy)",
    lat: 31.7711,
    lng: 35.2600,
    period: "podroz",
    periodLabel: "Droga do Jerozolimy i Męka",
    bibleRef: "J 11,1-44; J 12,1-8",
    desc: "Wizyta u przyjaciół Marthy i Marii. Namaszczenie stóp olejkiem nardowym.",
    fullDesc: "Dom przyjaciół Jezusa (Marty, Marii i Łazarza) w Betanii był dla Niego bezpieczną przystanią przed męką. Namaszczenie stóp Jezusa drogocennym olejkiem nardowym przez Marię zostało zinterpretowane przez samego Zbawiciela jako prorocze przygotowanie Jego świętego ciała do pogrzebu.",
    iconName: "GlassWater", // representing flask / jar of ointment
    chronologyOrder: 14
  },
  {
    id: 15,
    name: "Przygotowanie do Wjazdu",
    locationName: "Betfage i Góra Oliwna",
    lat: 31.7760,
    lng: 35.2500,
    period: "podroz",
    periodLabel: "Droga do Jerozolimy i Męka",
    bibleRef: "Mt 21,1-11; Łk 19,28-40",
    desc: "Sprowadzenie oślęcia i początek uroczystego wjazdu pod okrzyki tłumów.",
    fullDesc: "Zbliżając się do Jerozolimy, koło Betfage i Betanii na Górze Oliwnej, Jezus posłał dwóch uczniów, mówiąc: 'Idźcie do wsi, tam znajdziecie uwiązaną oślicę i źrebię'. Na tym źrebięciu Jezus zaczął zjeżdżać ze zbocza Góry Oliwnej, skąd roztaczał się wspaniały widok na świątynię i miasto, nad którym zapłakał z miłości i przewidując jego przyszłą zagładę. Tłum słał swe szaty i gałązki palmowe na drodze, witając Króla.",
    iconName: "Navigation",
    chronologyOrder: 15
  },
  {
    id: 16,
    name: "Wjazd do Jerozolimy i Pascha",
    locationName: "Jerozolima",
    lat: 31.7780,
    lng: 35.2354,
    period: "podroz",
    periodLabel: "Droga do Jerozolimy i Męka",
    bibleRef: "Mt 21,12-17; Łk 22-24",
    desc: "Uroczy wjazd, oczyszczenie świątyni, Ostatnia Wieczerza, śmierć i Zmartwychwstanie.",
    fullDesc: "Jerozolima była celem całej ziemskiej wędrówki Jezusa. To tutaj, zgodnie z chronologią paschalną, dokonało się Jego chwalebne przejście ze śmierci do życia. Wydarzenia te (wjazd świąteczny, oczyszczenie Świątyni, Ostatnia Wieczerza w Wieczerniku, męka na Golgocie oraz Zmartwychwstanie) stanowią fundament i serce wiary chrześcijańskiej.",
    iconName: "Crown",
    chronologyOrder: 16
  }
];
