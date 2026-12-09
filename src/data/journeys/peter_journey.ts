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
      "fullDesc": "**Kontekst biblijno-historyczny:** Szymon (Piotr) pochodził z pobliskiej Betsaidy, ale mieszkał i pracował jako rybak wraz z bratem Andrzejem oraz synami Zebedeusza w Kafarnaum, dynamicznym miasteczku rybackim nad Jeziorem Genezaret. To właśnie tutaj, pośród trudów codziennej pracy rybackiej, Jezus skierował do nich przełomowe wezwanie.\n\n* **Geografia i archeologia:** Dzisiejsze Kafarnaum skrywa unikalne, poświadczone przez tradycję i liczne wykopaliska ruiny **domu św. Piotra (tzw. Insula św. Piotra)**, nad którymi wznosi się współczesny kościół. Odkryto tam inskrypcje chrześcijańskie z III i IV wieku potwierdzające wczesny kult domowy.\n* **Duchowe znaczenie:** Z powołaniem Szymona łączy się dar nowego imienia. Jezus nadał mu aramejskie imię **Kefas (Skała)**, co zapowiedziało jego wyjątkową odpowiedzialność w gronie Dwunastu.\n\n**Czytanie (Mt 4, 18-19):** „Przechodząc obok Jeziora Galilejskiego, [Jezus] ujrzał dwóch braci: Szymona, zwanego Piotrem, i brata jego, Andrzeja, jak zarzucali sieć w jezioro; byli bowiem rybakami. I rzekł do nich: «Pójdźcie za Mną, a uczynię was rybakami ludzi».”",
      "biblicalText": "**Mt 4, 18-20**\n**18** Przechodząc obok Jeziora Galilejskiego, [Jezus] ujrzał dwóch braci: Szymona, zwanego Piotrem, i brata jego, Andrzeja, jak zarzucali sieć w jezioro; byli bowiem rybakami. **19** I rzekł do nich: Pójdźcie za Mną, a uczynię was rybakami ludzi. **20** Oni natychmiast, zostawiwszy sieci, poszli za Nim.\n\n**J 1, 44**\n**44** Filip zaś pochodził z Betsaidy, z miasta Andrzeja i Piotra.",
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
      "desc": "Przełomowe wyznanie wiary: 'Ty jesteś Mesjasz, Syn Boga żywego' i uroczysta obietnica kluczy królestwa niebieskiego.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pod usytuowanym na skrajach północnego Izraela ufortyfikowanym miastem Cezarea Filipowa, u stóp góry Hermon, Piotr w imieniu wszystkich uczniów wypowiedział kluczowe Credo nowej wiary. W zamian za to wyznanie Jezus ogłosił go fundamentem Swego Kościoła.\n\n* **Topografia i kult pogański:** Okolica ta słynęła z kultów pogańskich – znajdowało się tam m.in. sanktuarium greckiego boga Pana (Banias), wybudowane bezpośrednio przy wielkiej grocie i źródle rzeki Jordan, pod olbrzymim pionowym skalnym urwiskiem. Słowa o 'Opoce' i 'bramach piekielnych, które nie przemogą' nabierały niesamowitego, lokalnego wydźwięku w tym otoczeniu.\n\n**Czytanie (Mt 16, 18):** „Otóż i Ja tobie powiadam: Ty jesteś Piotr [czyli Opoka] i na tej opoce zbuduję Kościół mój, a bramy piekielne go nie przemogą.”",
      "biblicalText": "**13** Gdy Jezus przyszedł w okolice Cezarei Filipowej, pytał swych uczniów: Za kogo ludzie uważają Syna Człowieczego? **14** A oni odpowiedzieli: Jedni za Jana Chrzciciela, inni za Eliasza, jeszcze inni za Jeremiasza albo za jednego z proroków. **15** Jezus zapytał ich: A wy za kogo Mnie uważacie? **16** Odpowiedział Szymon Piotr: Ty jesteś Mesjasz, Syn Boga żywego. **17** Na to Jezus mu rzekł: Błogosławiony jesteś, Szymonie, synu Jony. Albowiem nie objawiły ci tego ciało i krew, lecz Ojciec mój, który jest w niebie. **18** Otóż i Ja tobie powiadam: Ty jesteś Piotr [czyli Opoka] i na tej opoce zbuduję Kościół mój, a bramy piekielne go nie przemogą. **19** I tobie dam klucze królestwa niebieskiego; cokolwiek zwiążesz na ziemi, będzie związane w niebie, a co rozwiążesz na ziemi, będzie rozwiązane w niebie.",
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
      "desc": "Potrójne wyznanie miłości i pasterskie posłannictwo: 'Paś owce moje' nad brzegiem Jeziora Tyberiackiego.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po dramatycznym zaparciu się Jezusa w Jerozolimie, zmartwychwstały Chrystus ukazał się apostołom nad brzegiem Jeziora Galilejskiego. W miejscu zwanym dziś Tabha (Mensae Christi) Jezus trzykrotnie zapytał Piotra o miłość, dając mu szansę na zatarcie dawnej zdrady.\n\n* **Prymat miłości:** Po uzyskaniu potrójnej odpowiedzi, Jezus powierzył mu najwyższą, pasterską troskę nad młodą wspólnotą chrześcijańską, wypowiadając słowa: „Paś baranki moje... Paś owce moje”.\n* **Pielgrzymka:** Obecnie w Tabha, tuż nad samą wodą, wznosi się urokliwa, skromna kaplica Prymatu św. Piotra zbudowana z ciemnego bazaltu na fundamentach z IV / V stulecia.\n\n**Czytanie (J 21, 15):** „A gdy spożyli śniadanie, rzekł Jezus do Szymona Piotra: «Szymonie, synu Jana, czy miłujesz Mnie więcej aniżeli ci?» Odpowiedział Mu: «Tak, Panie, Ty wiesz, że Cię kocham». Rzekł do niego: «Paś baranki moje».”",
      "biblicalText": "**15** A gdy spożyli śniadanie, rzekł Jezus do Szymona Piotra: Szymonie, synu Jana, czy miłujesz Mnie więcej aniżeli ci? Odpowiedział Mu: Tak, Panie, Ty wiesz, że Cię kocham. Rzekł do niego: Paś baranki moje. **16** I znowu, po raz drugi, powiedział do niego: Szymonie, synu Jana, czy miłujesz Mnie? Odparł Mu: Tak, Panie, Ty wiesz, że Cię kocham. Rzekł do niego: Paś owce moje. **17** Powiedział mu po raz trzeci: Szymonie, synu Jana, czy kochasz Mnie? Zasmucił się Piotr, że mu po raz trzeci powiedział: Czy kochasz Mnie? I rzekł do Niego: Panie, Ty wszystko wiesz, Ty wiesz, że Cię kocham. Rzekł do niego Jezus: Paś owce moje.",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Po Zesłaniu Ducha Świętego Piotr odważnie podjął ster rodzącego się Kościoła w stolicy judaizmu, głosząc chwałę Chrystusa w murach Świątyni Jerozolimskiej i czyniąc cuda na oczach rzesz ludzi.\n\n* **Cud pod Bramą Piękną:** Piotr wraz z Janem uzdrowili chromego od urodzenia człowieka żebrającego pod bramą Świątyni, wypowiadając słowa: „Nie mam srebra ani złota – powiedział Piotr – ale co mam, to ci daję: W imię Jezusa Chrystusa Nazarejczyka, chodź!”.\n* **Męstwo wobec władców:** Aresztowany i postawiony przed najwyższą radą (Sanhedrynem) rybak z Galilei nie ugiął się przed groźbami arcykapłanów, deklarując pierwszeństwo prawa Bożego nad ludzkim.\n\n**Czytanie (Dz 4, 19-20):** „Lecz Piotr i Jan odpowiedzieli: «Rozsądźcie, czy słuszne jest w oczach Bożych bardziej słuchać was niż Boga? Bo my nie możemy nie mówić tego, cośmy widzieli i słyszeli».”",
      "biblicalText": "**Dz 3, 1-10**\n**1** Gdy Piotr i Jan wchodzili do świątyni na modlitwę o godzinie dziewiątej, **2** wnoszono właśnie pewnego człowieka, chromego od urodzenia. Umieszczano go codziennie przy bramie świątyni, zwanej Piękną, aby wchodzących do świątyni prosił o jałmużnę. **3** Ten, zobaczywszy Piotra i Jana, gdy mieli wejść do świątyni, prosił ich o jałmużnę. **4** Lecz Piotr, przypatrzywszy się mu wraz z Janem, powiedział: **5** Spójrz na nas! A on patrzył na nich, oczekując od nich jałmużny. **6** Nie mam srebra ani złota – powiedział Piotr – ale co mam, to ci daję: W imię Jezusa Chrystusa Nazarejczyka, chodź! **7** I ująwszy go za prawą rękę, podniósł go. A on natychmiast odzyskał władzę w nogach i stopach. **8** Zerwał się i stanął na nogach, i chodził, i wszedł z nimi do świątyni, chodząc, skacząc i wielbiąc Boga. **9** A cały lud zobaczył go chodzącego i chwalącego Boga. **10** I rozpoznawali w nim tego człowieka, który siedział przy Pięknej Bramie świątyni, aby żebrać, i ogarnęło ich zdumienie i zachwyt z powodu tego, co go spotkało.\n\n**Dz 4, 1-22**\n**1** Kiedy przemawiali do ludu, podeszli do nich kapłani i dowódca straży świątynnej oraz saduceusze **2** oburzeni, że nauczają lud i głoszą zmartwychwstanie umarłych w Jezusie. **3** Zatrzymali ich i oddali pod straż aż do następnego dnia, bo już był wieczór. **4** A wielu z tych, którzy słyszeli naukę, uwierzyło. Liczba mężczyzn sięgała pięciu tysięcy. **5** Następnego dnia zebrali się ich przełożeni i starsi, i uczeni w Jeruzalem: **6** arcykapłan Annasz, Kajfasz, Jan, Aleksander i ilu ich było z rodu arcykapłańskiego. **7** Postawiwszy ich pośrodku, pytali: Czyją mocą albo w czyim imieniu uczyniliście to? **8** Wtedy Piotr napełniony Duchem Świętym powiedział do nich: Przełożeni ludu i starsi! **9** Jeżeli przesłuchujecie nas dzisiaj w sprawie dobrodziejstwa, dzięki któremu chory człowiek odzyskał zdrowie, **10** to niech będzie wiadomo wam wszystkim i całemu ludowi Izraela, że w imię Jezusa Chrystusa Nazarejczyka – którego wy ukrzyżowaliście, a którego Bóg wskrzesił z martwych – że dzięki Niemu ten człowiek stanął przed wami zdrowy. **11** On jest kamieniem odrzuconym przez was budujących, tym, który stał się głowicą węgła. **12** I nie ma w żadnym innym zbawienia, gdyż nie dano ludziom pod niebem żadnego innego imienia, przez które moglibyśmy być zbawieni. **13** Widząc odwagę Piotra i Jana, a dowiedziawszy się, że są oni ludźmi nieuczonymi i prostymi, dziwili się. Rozpoznawali w nich też towarzyszy Jezusa. **14** A widząc nadto, że stoi z nimi uzdrowiony człowiek, nie znajdowali odpowiedzi. **15** Kazali więc im wyjść z sali Sanhedrynu i naradzali się między sobą: **16** Co mamy zrobić z tymi ludźmi? Bo dokonali jawnego znaku, oczywistego dla wszystkich mieszkańców Jeruzalem. Przecież temu nie możemy zaprzeczyć. **17** Aby jednak nie szerzyło się to wśród ludu, surowo zabrońmy im przemawiać do kogokolwiek w to imię! **18** Przywołali ich potem i zakazali im w ogóle przemawiać i nauczać w imię Jezusa. **19** Lecz Piotr i Jan odpowiedzieli: Rozsądźcie, czy słuszne jest w oczach Bożych bardziej słuchać was niż Boga? **20** Bo my nie możemy nie mówić tego, cośmy widzieli i słyszeli. **21** Oni zaś ponowili groźby, a nie znajdując żadnej podstawy do wymierzenia im kary, wypuścili ich ze względu na lud, bo wszyscy wielbili Boga z powodu tego, co się stało. **22** A człowiek, który doznał tego cudownego uzdrowienia, miał ponad czterdzieści lat.",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Podczas podróży pasterskich po Wybrzeżu, Piotr przebywał w porcie Joppa (dzisiejsza malownicza dzielnica Jafy w Tel Awiwie), gdzie wskrzesił miłosierną Tabitę. Zamieszkał u rzemieślnika Szymona Garbarza, którego zawód uchodził w ortodoksyjnym judaizmie za rytualnie nieczysty.\n\n* **Wizja nieczystych dań:** Modląc się na tarasie domu nad brzegiem morza, Piotr ujrzał spuszczającą się z nieba płachtę pełną czworonogów, płazów i ptaków. Usłyszał głos nakazujący mu jeść. Gdy odmówił z powołaniem na prawo koszerności, usłyszał: „Nie nazywaj nieczystym tego, co Bóg oczyścił”.\n* **Teologiczny przełom:** Objawienie to otworzyło oczy Apostoła na potrzebę zaniesienia Ewangelii wszystkim narodom, bez narzucania jarzma obrzędów judaizmu.\n\n**Czytanie (Dz 10, 15):** „A głos znowu po raz drugi do niego: «Nie nazywaj nieczystym tego, co Bóg oczyścił».”",
      "biblicalText": "**Dz 9, 36-43**\n**36** Mieszkała też w Jafie pewna uczennica imieniem Tabita, co znaczy Gazela. Czyniła ona dużo dobrego i dawała hojne jałmużny. **37** Wtedy właśnie zachorowała i umarła. Obmyto ją i położono w izbie na piętrze. **38** Lidda leżała blisko Jafy; gdy więc uczniowie dowiedzieli się, że jest tam Piotr, wysłali do niego dwóch posłańców z prośbą: Przyjdź do nas niezwłocznie. **39** Piotr poszedł z nimi, a gdy przybył, zaprowadzili go do izby na górze. Otoczyły go wszystkie wdowy i pokazywały mu ze łzami w oczach chitony i płaszcze, które zrobiła im Gazela za swego życia. **40** Po usunięciu wszystkich Piotr upadł na kolana i modlił się. Potem zwrócił się do zwłok i rzekł: Tabito, wstań! A ona otwarła oczy i zobaczywszy Piotra, usiadła. **41** Piotr podał jej rękę i podniósł ją. Zawołał świętych i wdowy, i ujrzeli ją żywą. **42** Wieść o tym rozeszła się po całej Jafie, i wielu uwierzyło w Pana. **43** [Piotr] zaś jeszcze przez dłuższy czas przebywał w Jafie u niejakiego Szymona, garbarza.\n\n**Dz 10, 9-16**\n**9** Następnego dnia, gdy oni byli w drodze i zbliżali się do miasta, wszedł Piotr na dach, aby się pomodlić. Była mniej więcej szósta godzina. **10** Poczuł głód i chciał [coś] zjeść. Kiedy przygotowywano mu posiłek, wpadł w zachwycenie: **11** Widzi niebo otwarte i jakiś spuszczający się przedmiot, podobny do wielkiego płótna czterema końcami opadającego ku ziemi. **12** Były w nim wszelkie zwierzęta czworonożne, płazy naziemne i ptaki podniebne. **13** Zabijaj, Piotrze, i jedz! – odezwał się do niego głos. **14** O nie, Panie! Bo nigdy nie jadłem nic skażonego i nieczystego – odpowiedział Piotr. **15** A głos znowu po raz drugi do niego: Nie nazywaj nieczystym tego, co Bóg oczyścił. **16** Powtórzyło się to trzy razy i natychmiast wzięty został ten przedmiot do nieba.",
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
      "fullDesc": "**Kontekst biblijno-historyczny:** Prowadzony natchnieniem Ducha, Piotr udał się z Joppy na północ do rzymskiej stolicy administracyjnej Judei – **Cezarei Nadmorskiej**. Tam czekał na niego rzymski setnik Korneliusz z kohorty o nazwie Italska.\n\n* **Zstąpienie Ducha Świętego:** Gdy Piotr głosił Ewangelię domownikom Korneliusza, stała się rzecz niezwykła – dar języków i uwielbienia Boga (Pentekost Paganorum) zstąpił na nieochrzczonych pogan. Piotr natychmiast zarządził ich chrzest wodą.\n* **Świadectwo narodów:** Był to oficjalny początek powszechnej misji Kościoła, potwierdzony później przez Piotra na Soborze Jerozolimskim.\n\n**Czytanie (Dz 10, 47-48):** „Wtedy odezwał się Piotr: «Któż może odmówić chrztu tym, którzy otrzymali Ducha Świętego tak samo jak my?» I rozkazał ochrzcić ich w imię Jezusa Chrystusa.”",
      "biblicalText": "**17** Kiedy Piotr zastanawiał się, co może oznaczać widzenie, które miał, przed bramą stanęli wysłańcy Korneliusza, dopytawszy się o dom Szymona. **18** Czy przebywa tu w gościnie Szymon, zwany Piotrem? – pytali głośno. **19** Kiedy Piotr rozmyślał jeszcze nad widzeniem, powiedział do niego Duch: Poszukuje cię trzech ludzi. **20** Zejdź więc i idź z nimi bez wahania, bo Ja ich posłałem. **21** Piotr zszedł do owych ludzi i powiedział: Ja jestem tym, którego szukacie. Z jaką sprawą przybyliście? **22** A oni odpowiedzieli: Setnik Korneliusz, człowiek sprawiedliwy i bogobojny, o czym zaświadczyć może cała ludność żydowska, otrzymał polecenie od anioła świętego, aby cię wezwał do swego domu i wysłuchał tego, co mu powiesz. **23** [Piotr] więc zaprosił ich do wnętrza i ugościł. A następnego dnia wyruszył razem z nimi w towarzystwie niektórych braci z Jafy. **24** Nazajutrz przyszedł do Cezarei. Korneliusz oczekiwał ich, zwoławszy swych krewnych i najbliższych przyjaciół. **25** A kiedy Piotr wchodził, Korneliusz wyszedł mu na spotkanie, padł mu do stóp i oddał pokłon. **26** Piotr podniósł go ze słowami: Wstań, ja też jestem człowiekiem. **27** A rozmawiając z nim, wszedł i zastał licznie zgromadzonych. **28** Przemówił więc do nich: Wiecie, że zabronione jest Żydowi przestawać z cudzoziemcem lub przychodzić do niego. Lecz Bóg mi pokazał, że nie wolno żadnego człowieka uważać za skażonego lub nieczystego. **29** Dlatego też wezwany przybyłem bez sprzeciwu. Zapytuję więc: po co mnie sprowadziliście? **30** Korneliusz odpowiedział: Cztery dni temu, gdy modliłem się o godzinie dziewiątej w swoim domu, stanął przede mną mąż w lśniącej szacie **31** i rzekł: Korneliuszu, twoja modlitwa została wysłuchana i Bóg wspomniał na twoje jałmużny. **32** Poślij więc do Jafy i wezwij Szymona, zwanego Piotrem. Jest on gościem w domu Szymona garbarza, nad morzem. **33** Posłałem więc natychmiast do ciebie [ludzi], a ty dobrze zrobiłeś, że przyszedłeś. Teraz my wszyscy stoimy przed Bogiem, aby wysłuchać wszystkiego, co Pan tobie polecił. **34** Wtedy Piotr przemówił w dłuższym wywodzie: Przekonuję się, że Bóg naprawdę nie ma względu na osoby. **35** Ale w każdym narodzie miły jest Mu ten, kto się Go boi i postępuje sprawiedliwie. **36** Posłał swe słowo synom Izraela, zwiastując im pokój przez Jezusa Chrystusa. On to jest Panem wszystkich. **37** Wiecie, co się działo w całej Judei, począwszy od Galilei, po chrzcie, który głosił Jan. **38** Znacie sprawę Jezusa z Nazaretu, którego Bóg namaścił Duchem Świętym i mocą. Dlatego że Bóg był z Nim, przeszedł On, dobrze czyniąc i uzdrawiając wszystkich, którzy byli pod władzą diabła. **39** A my jesteśmy świadkami wszystkiego, co zdziałał w ziemi żydowskiej i w Jeruzalem. Jego to zabili, zawiesiwszy na drzewie. **40** Bóg wskrzesił Go trzeciego dnia i pozwolił Mu ukazać się **41** nie całemu ludowi, ale nam, wybranym uprzednio przez Boga na świadków, którzyśmy z Nim jedli i pili po Jego zmartwychwstaniu. **42** On nam rozkazał ogłosić ludowi i dać świadectwo, że Bóg ustanowił Go sędzią żywych i umarłych. **43** Wszyscy prorocy świadczą o tym, że każdy, kto w Niego wierzy, przez Jego imię otrzymuje odpuszczenie grzechów. **44** Kiedy Piotr jeszcze mówił o tym, Duch Święty zstąpił na wszystkich, którzy słuchali nauki. **45** I zdumieli się wierni pochodzenia żydowskiego, którzy przybyli z Piotrem, że dar Ducha Świętego wylany został także na pogan. **46** Słyszeli bowiem, że mówią językami i wielbią Boga. **47** Wtedy odezwał się Piotr: Któż może odmówić chrztu tym, którzy otrzymali Ducha Świętego tak samo jak my? **48** I rozkazał ochrzcić ich w imię Jezusa Chrystusa. Potem uprosili go, aby pozostał u nich jeszcze kilka dni.",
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
      "biblicalText": "**Dz 11, 26**\n**26** A kiedy go znalazł, przyprowadził do Antiochii i przez cały rok pracowali razem w Kościele, nauczając wielką rzeszę ludzi. W Antiochii też po raz pierwszy nazwano uczniów chrześcijanami.\n\n**Ga 2, 11-14**\n**11** Gdy następnie Kefas przybył do Antiochii, otwarcie mu się sprzeciwiłem, bo na to zasłużył. **12** Zanim jeszcze nadeszli niektórzy z otoczenia Jakuba, brał udział w posiłkach z tymi, którzy pochodzili z pogaństwa. Kiedy jednak oni się zjawili, począł się odsuwać i trzymać z dala, bojąc się tych, którzy pochodzili z obrzezania. **13** To jego nieszczere postępowanie podjęli też inni pochodzenia żydowskiego, tak że wciągnięto w to udawanie nawet Barnabę. **14** Gdy więc spostrzegłem, że nie idą słuszną drogą, zgodną z prawdą Ewangelii, powiedziałem Kefasowi wobec wszystkich: Jeżeli ty, choć jesteś Żydem, żyjesz według obyczajów przyjętych wśród pogan, a nie wśród Żydów, to jak możesz zmuszać pogan do przyjmowania zwyczajów żydowskich?",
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
      "bibleRef": "1 P 5, 13; J 21, 18-19",
      "desc": "Dotarcie do serca mocarstwa, rzymska posługa, uwięzienie i chwalebna śmierć męczeńska na krzyżu głową w dół pod Wzgórzem Watykańskim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ostatni okres ziemskiego pielgrzymowania pierwszego biskupa Rzymu. Piotr przybywa do wiecznego miasta, zwanego w jego własnym liście potocznie 'Babilonem', głosząc wiarę i jednocząc stołeczną, prześladowaną gminę chrześcijan.\n\n* **Nekropolia Watykańska i Grób:** Podczas strasznych prześladowań za cesarza Nerona po pożarze Rzymu (ok. 64-67 r. po Chr.), Piotr zostaje uwięziony, a następnie uśmiercony w rzymskim Cyrku na Wzgórzu Watykańskim. Z głębokiej pokory prosi katów, by ukrzyżowali go głową w dół, czując się niegodnym umierać w identycznej pozycji jak jego Mistrz.\n* **Badania archeologiczne:** Prowadzone w XX wieku (z rozkazu papieża Piusa XII) wykopaliska archeologiczne głęboko pod ołtarzem głównym współczesnej Bazyliki św. Piotra ujawniły starożytny grobowiec ze słynnym czerwonym murem pokrytym greckimi napisami: *PETROS ENI* (Piotr tu jest) oraz kośćmi owiniętymi w purpurową tkaninę.\n\n**Czytanie (J 21, 18-19):** „«...Ale gdy się zestarzejesz, wyciągniesz ręce swoje, a inny cię opasze i poprowadzi, dokąd nie chcesz». To powiedział, aby zaznaczyć, jaką śmiercią uwielbi Boga.”",
      "biblicalText": "**1 P 5, 13**\n**13** Pozdrawia was ta, która jest w Babilonie, razem z wami wybrana, oraz Marek, mój syn.\n\n**J 21, 18-19**\n**18** Zaprawdę, zaprawdę, powiadam ci: Gdy byłeś młodszy, opasywałeś się sam i chodziłeś, gdzie chciałeś. Ale gdy się zestarzejesz, wyciągniesz ręce swoje, a inny cię opasze i poprowadzi, dokąd nie chcesz. **19** To powiedział, aby zaznaczyć, jaką śmiercią uwielbi Boga. A wypowiedziawszy to, rzekł do niego: Pójdź za Mną!",
      "iconName": "Skull",
      "chronologyOrder": 8
    }
  ]
};

export default peterJourneyJourney;
