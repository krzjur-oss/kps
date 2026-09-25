import type { Journey } from './types';

export const ntMiraclesJourney: Journey = {
  "id": "nt_miracles",
  "title": "Cuda Nowego Testamentu",
  "subtitle": "Znaki i Nadprzyrodzone Interwencje",
  "description": "Geograficzny i teologiczny przegląd najważniejszych nadprzyrodzonych interwencji Jezusa Chrystusa opisanych w Ewangeliach. Te cuda stanowią integralną część Bożego Objawienia, będąc uderzającymi „zewnętrznymi dowodami” wiary, których autentyczność jaśnieje w świetle badań archeologii chrześcijańskiej i geografii biblijnej.",
  "era": "I wiek po Chr. (ok. 27 r. – ok. 30 r. po Chr.)",
  "mapCenter": [
    32.5,
    35.3
  ],
  "mapZoom": 8.5,
  "periods": {
    "znaki_galilea": {
      "id": "znaki_galilea",
      "label": "Cuda w Galilei",
      "colorClass": "bg-[#f5f9fc] text-[#1e40af] border-[#d1e2f3]",
      "markerBg": "bg-[#1d4ed8]",
      "markerRing": "ring-blue-100",
      "textColor": "text-[#1d4ed8]",
      "description": "Boskie cuda dokonane w krainie Galilei (Kana, Kafarnaum, Nain, Tabgha)."
    },
    "znaki_judea": {
      "id": "znaki_judea",
      "label": "Cuda w Judei i Jerozolimie",
      "colorClass": "bg-[#fff5f5] text-[#991b1b] border-[#fecaca]",
      "markerBg": "bg-[#dc2626]",
      "markerRing": "ring-red-100",
      "textColor": "text-[#dc2626]",
      "description": "Znaki objawione w sercu Judei i samej świętej Jerozolimie."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Przemiana wody w wino",
      "locationName": "Kefr Kenna (Kana Galilejska)",
      "lat": 32.7483,
      "lng": 35.3379,
      "period": "znaki_galilea",
      "periodLabel": "Cuda w Galilei",
      "bibleRef": "J 2, 1-11",
      "desc": "Pierwszy publiczny znak objawiający chwałę Chrystusa na weselu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pierwszy „znak” Jezusa. Wesele było kluczowym wydarzeniem społecznym w starożytnej żydowskiej kulturze; zabraknięcie wina sprowadziłoby na młodą parę wielki wstyd. Wino w interpretacji biblijnej symbolizuje obfitość i radość mesjańską. Badania archeologiczne w Kefr Kenna odkryły pozostałości starożytnych bizantyjskich i rzymskich świątyń oraz rytualne ceramiczne i kamienne stągwie, co świadczy o ciągłości tradycji kultu tego cudu od najgłębszych wieków.\n\n**Czytanie (J 2, 1-11):** „Stało zaś tam sześć stągwi kamiennych przeznaczonych do żydowskich oczyszczeń, z których każda mogła pomieścić dwie lub trzy miary. Rzekł do nich Jezus: «Napełnijcie stągwie wodą!» I napełnili je aż po brzegi. Potem do nich rzekł: «Czerpcie teraz i nieście staroście weselnemu!» Oni zaś zanieśli. A gdy starosta weselny skosztował wody, która stała się winem ... przywołał pana młodego i rzekł do niego: ... «Ty zachowałeś dobre wino aż do tej pory». Taki to początek znaków uczynił Jezus w Kanie Galilejskiej. Objawił swoją chwałę i uwierzyli w Niego Jego uczniowie.”",
      "iconName": "Droplet",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Uzdrowienie paralityka",
      "locationName": "Kafarnaum",
      "lat": 32.8808,
      "lng": 35.575,
      "period": "znaki_galilea",
      "periodLabel": "Cuda w Galilei",
      "bibleRef": "Mk 2, 1-12",
      "desc": "Cud dokonany przez dach domu potwierdzający władzę nad grzechem i chorobą.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Kafarnaum (północny brzeg Jeziora Galilejskiego) było kluczowym centrum całej misji Jezusa. Cud ten, dokonany dzięki determinacji przyjaciół paralityka, którzy rozbili dach domu, potwierdził nie tylko nadprzyrodzoną moc fizycznego uzdrawiania, ale przede wszystkim Boską władzę Syna Człowieczego nad ludzkim grzechem. Prace archeologiczne w Kafarnaum doprowadziły do odkrycia domu św. Piotra (nad którym wzniesiono wczesnochrześcijańską bazylikę na planie ośmioboku), w którym prawdopodobnie dokonało się to wydarzenie.\n\n**Czytanie (Mk 2, 1-12):** „Nie mogąc z powodu tłumu przynieść go do Niego, odkryli dach nad miejscem, gdzie Jezus się znajdował, i przez otwór spuścili łoże, na którym leżał paralityk. Jezus, widząc ich wiarę, rzekł do paralityka: «Synu, odpuszczają ci się twoje grzechy». [...] «Mówię ci: Wstań, weź swoje łoże i idź do domu!» On wstał, zaraz wziął łoże i wyszedł na oczach wszystkich.”",
      "iconName": "Sparkles",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Uzdrowienie w Bethesda",
      "locationName": "Sadzawka Bethesda (Jerozolima)",
      "lat": 31.7814,
      "lng": 35.2364,
      "period": "znaki_judea",
      "periodLabel": "Cuda w Judei i Jerozolimie",
      "bibleRef": "J 5, 1-15",
      "desc": "Uzdrowienie człowieka chorego od 38 lat przy pięciu portykach w szabat.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Bethesda (przy Bramie Owiec w Jerozolimie) była znana w starożytności jako miejsce leczniczych i rytualnych kąpieli. Jezus uzdrawia tam człowieka w szabat, co wywołało głęboki konflikt teologiczny z przywódcami religijnymi i zdefiniowało Go jako Pana Szabatu. Przez wieki sceptycy wątpili w opis Ewangelisty Jana o pięciu krużgankach (portykach). Jednak wykopaliska archeologiczne w XIX i XX wieku w pełni potwierdziły istnienie sadzawki o unikalnym, prostokątnym podziale z dokładnie pięcioma portykami, ukazując materialną autentyczność biblijnego przekazu.\n\n**Czytanie (J 5, 1-15):** „W Jerozolimie zaś znajduje się przy Bramie Owiec sadzawka, nazwana po hebrajsku Bethesda, mająca pięć krużganków. [...] Znajdował się tam pewien człowiek, który już od lat trzydziestu ośmiu chorował. [...] Rzekł do niego Jezus: «Wstań, weź swoje łoże i chodź!» Natychmiast wyzdrowiał ów człowiek, wziął swoje łoże i chodził. Jednakże dnia tego był szabat.”",
      "iconName": "Waves",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Wskrzeszenie syna wdowy w Nain",
      "locationName": "Nain",
      "lat": 32.6311,
      "lng": 35.3581,
      "period": "znaki_galilea",
      "periodLabel": "Cuda w Galilei",
      "bibleRef": "Łk 7, 11-17",
      "desc": "Wzruszająca interwencja przy bramie miejskiej i przywrócenie życia jedynemu synowi wdowy.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Nain leży na północno-zachodnim stoku Jebel Dahy (Góry Moreh). Spotkanie u wrót miasta dwóch procesji – wielkiego tłumu idącego za Dawcą Życia i orszaku pogrzebowego niosącego śmierć – ukazuje przejmujące miłosierdzie Boga wobec samotnej kobiety, która straciła jedynego żywiciela. Nowoczesna archeologia chrześcijańska potwierdza obecność starożytnych żydowskich grobowców i cmentarza poza historyczną granicą miasta z I wieku po Chr., co uwiarygadnia topograficzny realizm ewangelicznego zapisu.\n\n**Czytanie (Łk 7, 11-17):** „Gdy zbliżył się do bramy miejskiej, właśnie wynoszono umarłego – jedynego syna matki, a ta była wdową. Towarzyszył jej spory tłum z miasta. Na jej widok Pan użalił się nad nią i rzekł do niej: «Nie płacz!» Potem przystąpił, dotknął się mar... i rzekł: «Młodzieńcze, tobie mówię, wstań!» A zmarły usiadł i zaczął mówić; i oddał go jego matce.”",
      "iconName": "Heart",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Cudowne rozmnożenie chleba",
      "locationName": "Tabgha",
      "lat": 32.8728,
      "lng": 35.5492,
      "period": "znaki_galilea",
      "periodLabel": "Cuda w Galilei",
      "bibleRef": "Mt 14, 13-21",
      "desc": "Paschalny i eucharystyczny znak nakarmienia tysięcy z pięciu chlebów i dwóch ryb.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Tabgha (leżąca w żyznym zakolu północno-zachodniego brzegu Jeziora Galilejskiego) słynęła ze źródeł siarkowych przyciągających ryby. Cud nakarmienia pięciu tysięcy ludzi ma monumentalne znaczenie paschalne i eucharystyczne, prefigurując ustanowienie Najświętszego Sakramentu. Starożytne mozaiki z VI wieku w zachowanej do dziś w tym miejscu bazylice w Tabgha utrwalają to wielkie wydarzenie, ukazując splot koszy z chlebem oraz ryb jako ponadczasowy symbol chrześcijański.\n\n**Czytanie (Mt 14, 13-21):** „... wziął pięć chlebów i dwie ryby, spojrzał w niebo, odmówił błogosławieństwo i połamawszy chleby dał je uczniom, uczniowie zaś tłumom. Jedli wszyscy do sytości, a z tego, co pozostało, zebrano dwanaście pełnych koszów ułomków.”",
      "iconName": "Compass",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Uzdrowienie sługi setnika",
      "locationName": "Kafarnaum (Garnizon)",
      "lat": 32.882,
      "lng": 35.577,
      "period": "znaki_galilea",
      "periodLabel": "Cuda w Galilei",
      "bibleRef": "Mt 8, 5-13",
      "desc": "Pochwała wiary rzymskiego oficera i uzdrowienie na odległość sługi.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ten cud nosi fundamentalne znaczenie misyjne. Setnik jako oficer rzymskiego garnizonu stacjonującego w pogranicznym Kafarnaum reprezentuje wiarę świata pogańskiego. Tradycja podkreśla, że słowa setnika stały się stałym elementem katolickiej liturgii Mszy Świętej przed Komunią: „Panie, nie jestem godzien...”. Ukazuje to, że zbawienie i owoce cudów Chrystusa przekraczają granice fizyczne i narodowościowe.\n\n**Czytanie (Mt 8, 5-13):** „Lecz setnik odpowiedział: «Panie, nie jestem godzien, abyś wszedł pod dach mój, ale powiedz tylko słowo, a mój sługa odzyska zdrowie». [...] Słysząc to, Jezus zadziwił się i rzekł do tych, którzy szli za Nim: «Zaprawdę powiadam wam: U nikogo w Izraelu nie znalazłem tak wielkiej wiary». [...] Do setnika zaś Jezus rzekł: «Idź, niech ci się stanie, jak uwierzyłeś».”",
      "iconName": "Shield",
      "chronologyOrder": 6
    }
  ]
};

export default ntMiraclesJourney;
