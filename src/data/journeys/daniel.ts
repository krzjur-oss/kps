import type { Journey } from './types';

export const danielJourney: Journey = {
  "id": "daniel",
  "title": "Księga Daniela: Wierność i Wizje",
  "subtitle": "Służba na dworze imperiów i profetyczne wizje apokaliptyczne",
  "description": "Geograficzna i teologiczna wędrówka przez dzieje proroka Daniela na dworze Babilonu, Medo-Persji i nad rzekami starożytnego Bliskiego Wschodu.",
  "era": "Epoka Niewoli Babilońskiej i Perskiej (VI w. przed Chr.)",
  "mapCenter": [
    33.5,
    41.5
  ],
  "mapZoom": 5.5,
  "periods": {
    "niewola": {
      "id": "niewola",
      "label": "I: Początek Niewoli i Służba Dworska",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Deportacja do Babilonu, odmowa kalania się potrawami i sen o wielkim posągu."
    },
    "upadek_kryzys": {
      "id": "upadek_kryzys",
      "label": "II: Upadek Królów i Cudowne Ocalenia",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Piec ognisty na Równinie Dura, uczta Baltazara oraz ocalenie z lwiej jamy."
    },
    "wizje_apokalipsa": {
      "id": "wizje_apokalipsa",
      "label": "III: Prorocze Wizje i Czane Ostateczne",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Wizje nad rzekami Ulai i Tygrys oraz spoczynek proroka w Susie."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Uprowadzenie Daniela i Towarzyszy",
      "locationName": "Jerozolima (Ziemia Judy)",
      "lat": 31.7761,
      "lng": 35.2355,
      "period": "niewola",
      "periodLabel": "I: Początek Niewoli i Służba Dworska",
      "bibleRef": "Dn 1, 1-21",
      "desc": "Król Nabuchodonozor II oblega Jerozolimę. Daniel wraz z trzema towarzyszami zostaje deportowany do Babilonu, aby służyć na dworze chaldejskim.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nW trzecim roku panowania króla Judy, Jojakima, król babiloński Nabuchodonozor przybył pod Jerozolimę i oblęgł ją. Daniel oraz trzej inni młodzieńcy szlacheckiego rodu (Ananiasz, Miszael i Azariasz) zostali wybrani do służby na dworze królewskim. Otrzymali nową edukację oraz nowe, babilońskie imiona (Baltazar, Szadrak, Meszak i Abed-Nego).\n\n* **Edukacja i dieta:** Daniel odmawia spożywania potraw ze stołu królewskiego, by zachować czystość rytualną zapisaną w Prawie Mojżeszowym. Próba z jarzynami i wodą kończy się triumfem religijnej wierności – po dziesięciu dniach młodzieńcy wyglądają zdrowiej i lepiej niż ich rówieśnicy, a Daniel otrzymuje od Boga nadprzyrodzoną mądrość oraz dar rozumienia snów i wizji.\n\n**Czytanie (Dn 1, 8.17):** „Daniel powziął postanowienie, by się nie kalać potrawami królewskimi ani winiem, które król pijał... Dał zaś Bóg tym czterem młodzieńcom wiedzę i umiejętność we wszelkim piśmie i mądrości. Daniel zaś posiadał dar rozumienia wszelkich widzeń i snów.”",
      "iconName": "BookOpen",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Sen o Wielkim Posągu",
      "locationName": "Babilon (Stolica Imperium)",
      "lat": 32.5422,
      "lng": 44.4211,
      "period": "niewola",
      "periodLabel": "I: Początek Niewoli i Służba Dworska",
      "bibleRef": "Dn 2, 1-49",
      "desc": "Daniel interpretuje sen Nabuchodonozora o kolosalnym posągu z czterech metali, zapowiadając upadek ludzkich mocarstw i wieczne Królestwo Boże.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nNabuchodonozor ma niepokojący sen, którego nikt z babilońskich mędrców nie potrafi odtworzyć ani wyjaśnić. Dopiero Daniel, po gorącej modlitwie błagalnej, otrzymuje w nocnym widzeniu tajemnicę królewską od Boga.\n\n* **Symbolika posągu:** Wielki, przerażający posąg składa się ze złotej głowy (Babilon), piersi i ramion ze srebra (Medo-Persja), brzucha i bioder z miedzi (Grecja) oraz nóg z żelaza i gliny (rozbite imperia, w tym zapowiedzi imperium rzymskiego i państw sukcesyjnych). Nagle oderwany głaz (królestwo Boże) uderza w stopy posągu i niszczy całą kolosalną budowlę, sam stając się wielką górą napełniającą całą ziemię.\n\n**Czytanie (Dn 2, 44):** „W czasach tych królów Bóg Nieba stworzy królestwo, które nigdy nie ulegnie zniszczeniu. Jego władza nie przejdzie na żaden inny naród. Zetrze i zniweczy ono wszystkie te królestwa, samo zaś będzie trwało na wieki.”",
      "iconName": "HelpCircle",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Piec Ognisty i Trzech Młodzieńców",
      "locationName": "Równina Dura (południowy wschód od Babilonu)",
      "lat": 32.35,
      "lng": 44.65,
      "period": "upadek_kryzys",
      "periodLabel": "II: Upadek Królów i Cudowne Ocalenia",
      "bibleRef": "Dn 3, 1-97",
      "desc": "Trzej towarzysze Daniela zostają wrzuceni do rozżarzonego pieca za odmowę oddania pokłonu złotemu posągowi, lecz zostają zachowani przy życiu przez Anioła Pańskiego.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nKról Nabuchodonozor wznosi na równinie Dura gigantyczny złoty posąg (o wysokości sześćdziesięciu łokci) i nakazuje wszystkim urzędnikom oraz narodom oddać mu boski pokłon pod karą śmierci w rozpalonym piecu.\n\n* **Cudowne ocalenie:** Trzej młodzieńcy – Szadrak, Meszak i Abed-Nego – odmawiają bałwochwalstwa, deklarując pełną ufność Bogu Jahwe. Rozgniewany władca nakazuje rozżarzyć piec siedmiokrotnie mocniej. Płomienie zabijają strażników, lecz trzej Żydzi chodzą pośrodku ognia, śpiewając cudowny hymn pochwalny (Pieśń Trzech Młodzieńców – dodatek deuterokanoniczny). Król widzi w piecu cztery postacie chodzące bez szkody, z których czwarta „wyglądem przypomina syna bożego”. Nabuchodonozor wydaje dekret nakazujący wszystkim szacunek wobec Boga Izraela.\n\n**Czytanie (Dn 3, 17-18.25):** „Jeżeli nasz Bóg, któremu służymy, zechce nas wybawić z rozpalonego pieca, wybawi nas z twej ręki, o królu! Jeśli zaś nie, niech ci będzie wiadome, o królu, że nie będziemy czcić twoich bogów... On zaś rzekł: «Lecz widzę czterech mężów rozwiązanych, przechadzających się pośród ognia, i nie ma na nich żadnego uszkodzenia; wygląd czwartego jest podobny do syna bożego».”",
      "iconName": "Flame",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Tajemniczy Napis na Uczcie Baltazara",
      "locationName": "Pałac Baltazara (Babilon)",
      "lat": 32.54,
      "lng": 44.42,
      "period": "upadek_kryzys",
      "periodLabel": "II: Upadek Królów i Cudowne Ocalenia",
      "bibleRef": "Dn 5, 1-30",
      "desc": "Podczas bezbożnej uczty Baltazara tajemnicza dłoń kreśli na ścianie napis Mane, Tekel, Phares. Daniel interpretuje zapowiedź upadku Babilonu pod naporem Persów.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nW ostatnią noc babilońskiego imperium (538 r. p.n.e.), regent Baltazar wyprawia huczną ucztę dla tysiąca swoich dostojników. Nakazuje przynieść złote i srebrne naczynia zrabowane ze Świątyni Jerozolimskiej przez jego ojca Nabuchodonozora, aby pić z nich wino i wychwalać pogańskich bożków kruszcowych.\n\n* **Sąd Boży:** Nagle pojawiają się palce ludzkiej dłoni, które piszą na wapiennej ścianie pałacu tajemnicze słowa. Król truchleje z przerażenia. Przywołany Daniel odmawia królewskich darów, lecz odważnie wyjaśnia napis: *MANE* (Bóg policzył dni your panowania i położył mu kres), *TEKEL* (zostałeś zważony na szali i okazałeś się zbyt lekki), *PHARES* / *PERES* (twoje królestwo zostało podzielone i oddane Medom oraz Persom). Jeszcze tej samej nocy Baltazar zostaje zabity, a królestwo przejmuje Dariusz Medyjczyk.\n\n**Czytanie (Dn 5, 25-28):** „A oto wypisane słowa: Mane, Tekel, Phares. Oto znaczenie słów: Mane – Bóg obliczył twoje panowanie i położył mu kres. Tekel – zważony jesteś na szali i znalezony zbyt lekkim. Peres – podzielone zostało twoje królestwo i oddane Medom i Persom.”",
      "iconName": "PenTool",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Daniel w Lwiej Jamie",
      "locationName": "Lwia Jama (Babilon / Susa)",
      "lat": 32.1944,
      "lng": 48.2433,
      "period": "upadek_kryzys",
      "periodLabel": "II: Upadek Królów i Cudowne Ocalenia",
      "bibleRef": "Dn 6, 1-29",
      "desc": "Daniel zostaje wrzucony do jaskini lwów za modlitwę do Jedynego Boga. Cudowne ocalenie owocuje królewskim dekretem nakazującym bojaźń przed Bogiem Daniela.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nPod panowaniem perskim (król Dariusz), Daniel ze względu na wybitną uczciwość i mądrość ma zostać mianowany zwierzchnikiem nad całym królestwem. Zazdrosne potęgi dworskie knują intrygę i wymuszają na królu dekret, zabraniający przez trzydzieści dni kierowania próśb do jakiegokolwiek bóstwa lub człowieka poza samym władcą, pod karą wrzucenia do jaskini lwów.\n\n* **Próba wiary:** Daniel, mimo zakazu, trzykrotnie w ciągu dnia otwiera okna swego górnego pokoju skierowane ku Jerozolimie i modli się na kolanach. Przyłapany na gorącym uczynku przymusza króla do wykonania prawa. Daniel zostaje wrzucony do lwiej jamy, a wejście zostaje zapieczętowane. Rano stroskany król przybiega do jaskini i słyszy radosny głos proroka: Bóg posłał swego anioła, który zamknął paszcze lwom, ponieważ znaleziono go niewinnym. Dariusz ogłasza dekret nakazujący bojaźń przed Bogiem Daniela.\n\n**Czytanie (Dn 6, 23):** „Mój Bóg posłał swego anioła i ten zamknął paszcze lwom, tak że nie wyrządziły mi żadnej szkody, ponieważ uznany zostałem za niewinnego przed Nim; również przed tobą, o królu, nie popełniłem nic złego.”",
      "iconName": "Shield",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Wizja Barana i Kozła nad Rzeką Ulai",
      "locationName": "Susa i kanał Ulai (dzisiejszy Iran, Shush)",
      "lat": 32.22,
      "lng": 48.22,
      "period": "wizje_apokalipsa",
      "periodLabel": "III: Prorocze Wizje i Czasy Ostateczne",
      "bibleRef": "Dn 8, 1-27",
      "desc": "Daniel otrzymuje wizję walki barana (Medo-Persja) z kozłem (Grecja pod wodzą Aleksandra Wielkiego), co zapowiada nadejście kolejnych mocarstw.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nW trzecim roku panowania króla Baltazara Daniel ma ekstatyczne widzenie profetyczne w rezydencji obronnej w Susie nad rzeką Ulai (identyfikowaną z rzeką Karkheh we współczesnym Iranie). Zbliża się kres Babilonu i przejście dominacji w ręce nowych mocarstw.\n\n* **Dynamiczna symbolika:** Daniel widzi dwurożnego barana poruszającego się na zachód, północ i południe (Medowie i Persowie), którego niespodziewanie atakuje i druzgoce pędzący z zachodu, bez dotykania ziemi, jednorożny kozioł (młode imperium macedońsko-greckie). Po pokonaniu barana, wielki róg kozła (Aleksander Wielki) nagle się łamie u szczytu potęgi, a w jego miejsce wyrastają cztery inne rogi (diadochowie, podział imperium greckiego). Z jednego z nich wyrasta „mały róg” symbolizujący prześladowcę świątyni, Antiocha IV Epifanesa.\n\n**Czytanie (Dn 8, 20-21):** „Baran, którego widziałeś z dwoma rogami, oznacza królów Medów i Persów. Kudłaty kozioł – to król Jawan [Grecji], a wielki róg między jego oczami – to pierwszy król.”",
      "iconName": "Compass",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Objawienie nad Rzeką Tygrys",
      "locationName": "Rzeka Tygrys (dzisiejszy Irak)",
      "lat": 36.34,
      "lng": 43.12,
      "period": "wizje_apokalipsa",
      "periodLabel": "III: Prorocze Wizje i Czasy Ostateczne",
      "bibleRef": "Dn 10, 1 - 12, 13",
      "desc": "Poszcząc nad rzeką Tygrys, Daniel otrzymuje objawienie anielskie o walkach między królami Północy (Seleucydami) i Południa (Ptolemeuszami) oraz ostatecznym triumfie sprawiedliwych.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nW trzecim roku panowania Cyrusa, króla Persji, Daniel spędza trzy tygodnie na poście, żałobie i gorącej modlitwie wstawienniczej nad brzegiem rzeki Chiddekel (Tygrys). Ukazuje mu się promienna, anielska postać (Gabriel lub sam Michał Archanioł), zmagająca się z demonicznymi potęgami („księciem królestwa Persów”).\n\n* **Szczegółowa apokalipsa dziejów:** Objawienie precyzyjnie opisuje walki dyplomatyczne i zbrojne między „królem północy” (dynastia Seleucydów z Syrii) a „królem południa” (dynastia Ptolemeuszy z Egiptu), profanację świątyni jerozolimskiej oraz nadejście ostatecznego ucisku. Najważniejszym punktem jest jednak zapowiedź zmartwychwstania umarłych na sąd i chwałę oraz obietnica wiecznego trwania sprawiedliwych jako gwiazdy na firmamencie nieba.\n\n**Czytanie (Dn 12, 2-3):** „Wielu zaś z tych, co śpią w prochu ziemi, obudzi się: jedni do wiecznego życia, drudzy ku hańbie, ku wiecznej odrazie. Mądrzy będą świecić jak blask sklepienia, a ci, którzy wiedli wielu do sprawiedliwości, jak gwiazdy na wieki i na zawsze.”",
      "iconName": "Sparkles",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Tradycyjny Grób Proroka Daniela",
      "locationName": "Susa (dzisiejszy Szusz, Iran)",
      "lat": 32.1915,
      "lng": 48.2422,
      "period": "wizje_apokalipsa",
      "periodLabel": "III: Prorocze Wizje i Czasy Ostateczne",
      "bibleRef": "Dn 12, 13",
      "desc": "Sanktuarium (Grób Daniela) w Shush jako trwałe świadectwo wierności wygnańca, który pozostał na ziemi perskiej aż do swojej śmierci.",
      "fullDesc": "**Kontekst biblijno-historyczny:**\n\nDaniel dożył sędziwego wieku w obcym kraju, służąc wiernie u boku kolejnych królów i nie decydując się na powrót do Judei po edykcie Cyrusa. Tradycja żydowska, chrześcijańska i muzułmańska zgodnie wskazują na grób Daniela w starożytnej Susie (obecnie miasto Szusz w południowo-zachodnim Iranie) jako miejsce spoczynku proroka.\n\n* **Dziedzictwo i symbolika:** Przez wieki grób Daniela stał się celem pielgrzymek i symbolem niezłomnej wiary, która potrafi owocować w sercu obcego, wrogiego państwa. Wskazuje to na uniwersalne powołanie człowieka wierzącego, który ma być świadkiem Boga w każdych czasach i okolicznościach, od babilońskiej niewoli po kres dni. Według tradycji historycznej, w pismach Roberta Bellarmina i innych, obrona autentyczności Księgi Daniela wiązała się z dowodami jej istnienia przed okresem machabejskim.\n\n**Czytanie (Dn 12, 13):** „«Ty zaś idź i oczekuj końca, i odpocznij, i powstaniesz na twój los u kresu dni».”",
      "iconName": "MapPin",
      "chronologyOrder": 8
    }
  ]
};

export default danielJourney;
