import type { Journey } from './types';

export const peterJourneyJourney: Journey = {
  "id": "peter_journey",
  "title": "Śladami św. Piotra",
  "subtitle": "Od Galilejskich Łodzi do Rzymskiej Skały",
  "description": "Droga Szymona Piotra – od rybackich łodzi i powołania na Jeziorze Tyberiackim, przez prymat i przewodnictwo w Jerozolimie, misje w Antiochii, aż po ostateczne świadectwo rzymskiej krwi pod Wzgórzem Watykańskim.",
  "era": "I wiek po Chr. (ok. 28 – 67 r. po Chr.)",
  "mapCenter": [
    35,
    31.8
  ],
  "mapZoom": 5,
  "periods": {
    "peter_galilee": {
      "id": "peter_galilee",
      "label": "Etap Galilejski: Powołanie i Formacja (ok. 28-33 r.)",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Powołanie i formacja nad Jeziorem Galilejskim i wyznanie pod Hermonem."
    },
    "peter_judea": {
      "id": "peter_judea",
      "label": "Etap Judejski: Jerozolima i Okolice (ok. 33-44 r.)",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Lokalna posługa w Jerozolimie, wizja w Joppie i kerygma w Cezarei."
    },
    "peter_missionary": {
      "id": "peter_missionary",
      "label": "Etap Misyjny: Antiochia i Azja (ok. 44-54 r.)",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Ewangelizacja diaspory w prowincjach rzymskich oraz stolicy w Antiochii."
    },
    "peter_rome": {
      "id": "peter_rome",
      "label": "Etap Rzymski: Fundament i Męczeństwo (ok. 54-67 r.)",
      "colorClass": "bg-[#f5f2e9] text-[#2a2a1e] border-[#dcdcc5]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-stone-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Droga do stolicy cesarstwa, rzymski prymat i chwalebne uwieńczenie krwi."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Powołanie w Kafarnaum",
      "locationName": "Kafarnaum / Betsaida",
      "lat": 32.8808,
      "lng": 35.5752,
      "period": "peter_galilee",
      "periodLabel": "Etap Galilejski: Powołanie",
      "bibleRef": "Mt 4, 18-20; J 1, 44",
      "desc": "Szymon, syn Jana, pochodzący z Betsaidy grodu, zostaje powołany przez Chrystusa w Kafarnaum na rybaka ludzi.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Szymon (Piotr) pochodził z pobliskiej Betsaidy, ale mieszkał i pracował jako rybak wraz z bratem Andrzejem oraz synami Zebedeusza w Kafarnaum, dynamicznym miasteczku rybackim nad Jeziorem Genezaret. To właśnie tutaj, pośród trudów codziennej pracy rybackiej, Jezus skierował do nich przełomowe wezwanie.\n\n* **Geografia i archeologia:** Dzisiejsze Kafarnaum skrywa unikalne, poświadczone przez tradycję i liczne wykopaliska ruiny **domu św. Piotra (tzw. Insula św. Piotra)**, nad którymi wznosi się współczesny kościół. Odkryto tam inskrypcje chrześcijańskie z III i IV wieku potwierdzające wczesny kult domowy.\n* **Duchowe znaczenie:** Z powołaniem Szymona łączy się dar nowego imienia. Jezus nadał mu aramejskie imię **Kefas (Skała)**, co zapowiedziało jego wyjątkową odpowiedzialność w gronie Dwunastu.\n\n**Czytanie (Mt 4, 18-19):** „Gdy Jezus przechodził obok Jeziora Galilejskiego, ujrzał dwóch braci: Szymona, zwanego Piotrem, i brata jego, Andrzeja, jak zarzucali sieć w jezioro; byli bowiem rybakami. I rzekł do nich: «Pójdźcie za Mną, a uczynię was rybakami ludzi».”",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Prymat pod Cezareą Filipową",
      "locationName": "Cezarea Filipowa (Banias)",
      "lat": 33.2486,
      "lng": 35.6944,
      "period": "peter_galilee",
      "periodLabel": "Etap Galilejski: Powołanie",
      "bibleRef": "Mt 16, 13-19",
      "desc": "Przełomowe wyznanie wiary: 'Ty jesteś Mesjasz' i uroczysta obietnica kluczy królestwa niebieskiego.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pod usytuowanym na skrajach północnego Izraela ufortyfikowanym miastem Cezarea Filipowa, u stóp góry Hermon, Piotr w imieniu wszystkich uczniów wypowiedział kluczowe Credo nowej wiary. W zamian za to wyznanie Jezus ogłosił go fundamentem Swego Kościoła.\n\n* **Topografia i kult pogański:** Okolica ta słynęła z kultów pogańskich – znajdowało się tam m.in. sanktuarium greckiego boga Pana (Banias), wybudowane bezpośrednio przy wielkiej grocie i źródle rzeki Jordan, pod olbrzymim pionowym skalnym urwiskiem. Słowa o 'Skale' i 'bramach piekielnych, które nie przemogą' nabierały niesamowitego, lokalnego wydźwięku w tym otoczeniu.\n\n**Czytanie (Mt 16, 18):** „A Ja tobie powiadam: Ty jesteś Piotr [czyli Skała], i na tej Skale zbuduję mój Kościół, a bramy piekielne go nie przemogą.”",
      "iconName": "Key",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Potwierdzenie misji nad Brzegiem",
      "locationName": "Tabha (Prymat św. Piotra)",
      "lat": 32.8719,
      "lng": 35.5492,
      "period": "peter_galilee",
      "periodLabel": "Etap Galilejski: Powołanie",
      "bibleRef": "J 21, 15-17",
      "desc": "Potrójne wyznanie miłości i pasterskie posłannictwo: 'Pasuj owce moje' nad brzegiem Jeziora Tyberiackiego.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po dramatycznym zaparciu się Jezusa w Jerozolimie, zmartwychwstały Chrystus ukazał się apostołom nad brzegiem Jeziora Galilejskiego. W miejscu zwanym dziś Tabha (Mensae Christi) Jezus trzykrotnie zapytał Piotra o miłość, dając mu szansę na zatarcie dawnej zdrady.\n\n* **Prymat miłości:** Po uzyskaniu potrójnej odpowiedzi, Jezus powierzył mu najwyższą, pasterską troskę nad młodą wspólnotą chrześcijańską, wypowiadając słowa: „Paś baranki moje... Pasuj owce moje”.\n* **Pielgrzymka:** Obecnie w Tabha, tuż nad samą wodą, wznosi się urokliwa, skromna kaplica Prymatu św. Piotra zbudowana z ciemnego bazaltu na fundamentach z IV / V stulecia.\n\n**Czytanie (J 21, 15):** „Gdy zjedli śniadanie, rzekł Jezus do Szymona Piotra: «Szymonie, synu Jana, czy miłujesz Mnie więcej aniżeli ci?» Odpowiedział Mu: «Tak, Panie, Ty wiesz, że Cię kocham». Rzekł do niego: «Paś baranki moje».”",
      "iconName": "Heart",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Przywództwo w Jerozolimie",
      "locationName": "Jerozolima (Wieczernik i Świątynia)",
      "lat": 31.7719,
      "lng": 35.2292,
      "period": "peter_judea",
      "periodLabel": "Etap Judejski: Jerozolima",
      "bibleRef": "Dz 3, 1-10; Dz 4, 1-22",
      "desc": "Piotr jako nieustraszony przewodniczący gminy w Jerozolimie, uzdrawiający chromego i dający świadectwo przed Sanhedrynem.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po Zesłaniu Ducha Świętego Piotr odważnie podjął ster rodzącego się Kościoła w stolicy judaizmu, głosząc chwałę Chrystusa w murach Świątyni Jerozolimskiej i czyniąc cuda na oczach rzesz ludzi.\n\n* **Cud pod Bramą Piękną:** Piotr wraz z Janem uzdrowili chromego od urodzenia człowieka żebrającego pod bramą Świątyni, wypowiadając słowa: „Nie mam srebra ani złota, ale co mam, to ci daję: W imię Jezusa Chrystusa Nazarejczyka, chodź!”.\n* **Męstwo wobec władców:** Aresztowany i postawiony przed najwyższą radą (Sanhedrynem) rybak z Galilei nie ugiął się przed groźbami arcykapłanów, deklarując pierwszeństwo prawa Bożego nad ludzkim.\n\n**Czytanie (Dz 4, 19-20):** „Lecz Piotr i Jan odpowiedzieli im: «Rozsądźcie, czy sprawiedliwe jest w oczach Bożych słuchać was bardziej niż Boga? Bo my nie możemy nie mówić tego, cośmy widzieli i słyszeli».”",
      "iconName": "Shield",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Wizja w Joppie u Garbarza",
      "locationName": "Joppa (Jafa)",
      "lat": 32.0545,
      "lng": 34.7525,
      "period": "peter_judea",
      "periodLabel": "Etap Judejski: Jerozolima",
      "bibleRef": "Dz 9, 36-43; Dz 10, 9-16",
      "desc": "Wizja płachty ze zwierzętami u Szymona Garbarza w Joppie – otwarcie bram Kościoła dla pogan.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Podczas podróży pasterskich po Wybrzeżu, Piotr przebywał w porcie Joppa (dzisiejsza malownicza dzielnica Jafy w Tel Awiwie), gdzie wskrzesił miłosierną Tabitę. Zamieszkał u rzemieślnika Szymona Garbarza, którego zawód uchodził w ortodoksyjnym judaizmie za rytualnie nieczysty.\n\n* **Wizja nieczystych dań:** Modląc się na tarasie domu nad brzegiem morza, Piotr ujrzał spuszczającą się z nieba płachtę pełną czworonogów, płazów i ptaków. Usłyszał głos nakazujący mu jeść. Gdy odmówił z powołaniem na prawo koszerności, usłyszał: „Co Bóg oczyścił, ty nie nazywaj skażonym”.\n* **Teologiczny przełom:** Objawienie to otworzyło oczy Apostoła na potrzebę zaniesienia Ewangelii wszystkim narodom, bez narzucania jarzma obrzędów judaizmu.\n\n**Czytanie (Dz 10, 15):** „I powtórnie odezwał się do niego głos: «Oto co Bóg oczyścił, ty nie nazywaj nieczystym».”",
      "iconName": "Eye",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Chrzest Korneliusza w Cezarei",
      "locationName": "Cezarea Nadmorska (Maritima)",
      "lat": 32.5011,
      "lng": 34.8922,
      "period": "peter_judea",
      "periodLabel": "Etap Judejski: Jerozolima",
      "bibleRef": "Dz 10, 17-48",
      "desc": "Przełomowy chrzest rzymskiego setnika Korneliusza i zstąpienie Ducha Świętego na pogan.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Prowadzony natchnieniem Ducha, Piotr udał się z Joppy na północ do rzymskiej stolicy administracyjnej Judei – **Cezarei Nadmorskiej**. Tam czekał na niego rzymski setnik Korneliusz z kohorty o nazwie Italska.\n\n* **Zstąpienie Ducha Świętego:** Gdy Piotr głosił Ewangelię domownikom Korneliusza, stała się rzecz niezwykła – dar języków i uwielbienia Boga (Pentekost Paganorum) zstąpił na nieochrzczonych pogan. Piotr natychmiast zarządził ich chrzest wodą.\n* **Świadectwo narodów:** Był to oficjalny początek powszechnej misji Kościoła, potwierdzony później przez Piotr na Soborze Jerozolimskim.\n\n**Czytanie (Dz 10, 47):** „«Któż może odmówić chrztu wodą tym, którzy otrzymali Ducha Świętego tak samo jak my?» - zapytał Piotr. I rozkazał ochrzcić ich w imię Jezusa Chrystusa.”",
      "iconName": "Droplet",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Posługa na Stolicy w Antiochii",
      "locationName": "Antiochia Syryjska (Antakya)",
      "lat": 36.2023,
      "lng": 36.1614,
      "period": "peter_missionary",
      "periodLabel": "Etap Misyjny: Antiochia i Azja",
      "bibleRef": "Dz 11, 26; Ga 2, 11-14",
      "desc": "Założenie pierwszej stolicy biskupiej Piotra w wielkiej metropolii Wschodu i słynny spór ze św. Pawłem.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po cudownym oswobodzeniu z jerozolimskiego więzienia za Heroda Agryppy (ok. 44 r. po Chr.), Piotr opuszcza Judeę. Zgodnie z powszechną tradycją Kościoła wschodniego i zachodniego, osiadł na kilka lat w **Antiochii nad Orontem**, zakładając tamtejszą stolicę apostolską.\n\n* **Grota św. Piotra:** Inicjatywa utworzenia ufortyfikowanego w skale kościoła pod wezwaniem Apostoła przetrwała w dzisiejszej Antakyi (Turcja), gdzie u stóp Góry Starius znajduje się zabytkowa fasada wykutej w skale groty kościelnej, uważanej przez chrześcijan za pierwotne miejsce tajnych zgromadzeń wspólnoty Piotrowej.\n* **Spór Antiochijski:** To tutaj doszło do wspomnianego przez św. Pawła w Liście do Galatów sporu twarzą w twarz, dotyczącego wspólnego jedzenia posiłków z pogańskimi chrześcijanami, co ugruntowało wolność Ewangelii od rygorów prawa mojżeszowego.\n\n**Czytanie (Ga 2, 11):** „Gdy następnie Kefas przybył do Antiochii, otwarcie mu się sprzeciwiłem, bo na to zasłużył.”",
      "iconName": "Castle",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Świadectwo i Śmierć w Rzymie",
      "locationName": "Watykan (Rzym)",
      "lat": 41.9022,
      "lng": 12.4533,
      "period": "peter_rome",
      "periodLabel": "Etap Rzymski: Fundament i Męczeństwo",
      "bibleRef": "1 Pt 5, 13; J 21, 18-19",
      "desc": "Dotarcie do serca mocarstwa, rzymska posługa, uwięzienie i chwalebna śmierć męczeńska na krzyżu głową w dół pod Wzgórzem Watykańskim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ostatni okres ziemskiego pielgrzymowania pierwszego biskupa Rzymu. Piotr przybywa do wiecznego miasta, zwanego w jego własnym liście potocznie 'Babilonem', głosząc wiarę i jednocząc stołeczną, prześladowaną gminę chrześcijan.\n\n* **Nekropolia Watykańska i Grób:** Podczas strasznych prześladowań za cesarza Nerona po pożarze Rzymu (ok. 64-67 r. po Chr.), Piotr zostaje uwięziony, a następnie uśmiercony w rzymskim Cyrku na Wzgórzu Watykańskim. Z głębokiej pokory prosi katów, by ukrzyżowali go głową w dół, czując się niegodnym umierać w identycznej pozycji jak jego Mistrz.\n* **Badania archeologiczne:** Prowadzone w XX wieku (z rozkazu papieża Piusa XII) wykopaliska archeologiczne głęboko pod ołtarzem głównym współczesnej Bazyliki św. Piotra ujawniły starożytny grobowiec ze słynnym czerwonym murem pokrytym greckimi napisami: *PETROS ENI* (Piotr tu jest) oraz kośćmi owiniętymi w purpurową tkaninę.\n\n**Czytanie (J 21, 18-19):** „«...gdy się zestarzejesz, wyciągniesz ręce swoje, a inny cię opasze i poprowadzi, dokąd nie chcesz». To powiedział, aby zaznaczyć, jaką śmiercią uwielbi Boga.”",
      "iconName": "Skull",
      "chronologyOrder": 8
    }
  ]
};

export default peterJourneyJourney;
