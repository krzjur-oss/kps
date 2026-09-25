import type { Journey } from './types';

export const isaiahJourneyJourney: Journey = {
  "id": "isaiah_journey",
  "title": "Księga Izajasza: Proroctwo i Wygnanie",
  "subtitle": "Trzy warstwy dziejów na mapie zbawienia",
  "description": "Historia Księgi Izajasza jest jednym z najbardziej fascynujących przykładów tego, jak tekst biblijny splata się z geografią i dramatycznymi zwrotami akcji w dziejach Bliskiego Wschodu. Współczesna biblistyka katolicka, opierając się na analizie literackiej i historycznej, wyróżnia w tej księdze trzy główne warstwy (Proto-Izajasz, Deutero-Izajasz i Trito-Izajasz), z których każda posiada własne, wyraźne „współrzędne” na mapie starożytnego świata.",
  "era": "Epoka Asyryjska, Babilońska i Perska (VIII–VI w. p.n.e.)",
  "mapCenter": [
    32.5,
    39.5
  ],
  "mapZoom": 6,
  "periods": {
    "proto_isaiah": {
      "id": "proto_isaiah",
      "label": "Proto-Izajasz (Asyria)",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Jerozolima i Juda w obliczu potęgi Asyrii (VIII w. p.n.e.). Prorok jako doradca królów królestwa południowego."
    },
    "deutero_isaiah": {
      "id": "deutero_isaiah",
      "label": "Deutero-Izajasz (Niewola)",
      "colorClass": "bg-[#fbf9f4] text-[#8a8a70] border-[#dcdcd0]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Głos nadziei z okresu niewoli babilońskiej (VI w. p.n.e.), zapowiadający nowy exodus i powrót przez pustynię."
    },
    "trito_isaiah": {
      "id": "trito_isaiah",
      "label": "Trito-Izajasz (Odbudowa)",
      "colorClass": "bg-[#fdf9ea] text-[#b48a07] border-[#dcdcc5]",
      "markerBg": "bg-[#b48a07]",
      "markerRing": "ring-yellow-200",
      "textColor": "text-[#b48a07]",
      "description": "Okres po powrocie z niewoli (koniec VI w. p.n.e.). Trudna odbudowa Syjonu, sprawiedliwość społeczna oraz uniwersalizm zbawienia."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wizja chwały Bożej w Świątyni",
      "locationName": "Jerozolima (Wzgórze Świątynne)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "proto_isaiah",
      "periodLabel": "Proto-Izajasz (Asyria)",
      "bibleRef": "Iz 6, 1-13",
      "desc": "Doświadczenie misterium Bożego majestatu w Świątyni Jerozolimskiej i powołanie Izajasza do głoszenia słowa Jahwe w VIII wieku p.n.e.",
      "fullDesc": "**Kontekst biblijno-historyczny:** W roku śmierci króla Ozjasza (ok. 740 r. p.n.e.) młody Izajasz przeżywa wspaniałą, numinotyczną wizję w Świątyni Jerozolimskiej. Widzi Pana zasiadającego na wysokim i wyniosłym tronie, otoczonego przez serafiny wołające: „Święty, Święty, Święty jest Pan Zastępów”. Przerażony własną nieczystością, zostaje oczyszczony przez serafina, który dotyka jego ust żarzącym się węglem z ołtarza, a następnie odpowiada na wezwanie Boże słynnymi słowami: „Oto ja, poślij mnie!”.\n\n* **Archeologia i historia:** Jerozolima w VIII w. p.n.e. była stolicą królestwa Judy, mniejszego lecz stabilniejszego niż północne królestwo Izraela. Świątynia Salomona (Pierwsza Świątynia) stanowiła serce kultu monoteistycznego, a archeologiczne badania z okresu monarchii potwierdzają ogromne bogactwo oraz piśmiennictwo tamtych czasów.\n\n**Czytanie (Iz 6, 3.8):** „I wołał jeden do drugiego: «Święty, Święty, Święty jest Pan Zastępów. Cała ziemia pełna jest Jego chwały». [...] I usłyszałem głos Pana mówiącego: «Kogo mam posłać? Kto by Nam poszedł?» Odpowiedziałem: «Oto ja, poślij mnie!»”",
      "iconName": "Volume2",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Oblężenie Jerozolimy i mury Ezechiasza",
      "locationName": "Jerozolima (Szeroki Mur)",
      "lat": 31.776,
      "lng": 35.228,
      "period": "proto_isaiah",
      "periodLabel": "Proto-Izajasz (Asyria)",
      "bibleRef": "Iz 36, 1 - 37, 38; 2 Król 18-19",
      "desc": "Cudowne ocalenie oblężonego przez Asyryjczyków miasta dzięki zaufaniu Ezechiasza i prororoczym zapowiedziom Izajasza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** W 701 r. p.n.e. asyryjski monarcha Sennacheryb najeżdża królestwo Judy, niszcząc warowne miasta (m.in. Lakisz) i otaczając Jerozolimę. Jego wysłannik (Rabszak) szydzi z zaufania Izraelitów pokładanego w Jahwe. Przerażony król Ezechiasz rozdziera szaty i prosi Izajasza o modlitwę. Prorok odpowiada dumną zapowiedzią: „Król asyryjski nie wejdzie do tego miasta!”. Tej samej nocy anioł Pański poraża obóz asyryjski, a Sennacheryb zmuszony jest do odwrotu.\n\n* **Odkrycia archeologiczne:** Potwierdzeniem tych przygotowań obronnych w Jerozolimie są wykopaliska tzw. Szerokiego Muru (Broad Wall) w dzisiejszej dzielnicy żydowskiej – gigantycznego muru obronnego wzniesionego w pośpiechu przez Ezechiasza o szerokości ponad 7 metrów, by chronić uchodźców z królestwa północnego, oraz słynny tunel wodny Siloe doprowadzający wodę ze źródła Gichon do wnętrza twierdzy.\n\n**Czytanie (Iz 37, 33-34):** „Dlatego tak mówi Pan o królu asyryjskim: «Nie wejdzie on do tego miasta ani nie wypuści tam strzały, nie nastawi przeciw niemu tarczy ani nie usypie przeciw niemu szańca. Powróci tą samą drogą, którą przybył».”",
      "iconName": "Shield",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Upadek moralny na wzgórzach Judy",
      "locationName": "Wzgórza Judy",
      "lat": 31.65,
      "lng": 35.15,
      "period": "proto_isaiah",
      "periodLabel": "Proto-Izajasz (Asyria)",
      "bibleRef": "Iz 1, 1-28; 2, 1-4",
      "desc": "Dramatyczne upomnienia proroka sprzeciwiającego się obłudnemu kultowi na wyżynach, połączone z zapowiedzią wiecznego pokoju na Syjonie.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pierwsza część Księgi Izajasza zawiera płomienne kazania potępiające formalizm religijny i niesprawiedliwość społeczną. Prorok demaskuje elity Judy, które składają bogate ofiary, gwałcąc jednocześnie prawa wdów i sierot. Piętnuje on pogańskie praktyki uprawiane na wzgórzach pod zielonymi dębami (aszerach), wzywając do powrotu na drogę prawości. Równocześnie kreśli wizję Góry Świątyni Pana, do której na końcu czasów napłyną wszystkie narody, by uczyć się dróg Jahwe i przekuć miecze na lemiesze.\n\n* **Perspektywa geograficzna i archeologiczna:** Wzgórza Judy (górzysta kraina ciągnąca się na południe i zachód od Jerozolimy) obfitowały w tradycyjne lokalne ołtarze (tzw. bamot / wyżyny), które były miejscem kultów synkretycznych przed reformą Jozjasza. Wykopaliska potwierdzają obecność takich ołtarzy w wielu prowincjonalnych osadach judejskich z VIII w. p.n.e.\n\n**Czytanie (Iz 2, 4):** „Wtedy swe miecze przekują na lemiesze, a swoje włócznie na sierpy. Naród przeciw narodowi nie podniesie miecza, nie będą się więcej zaprawiać do wojny.”",
      "iconName": "Compass",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Babilon i obietnica pocieszenia",
      "locationName": "Babilon",
      "lat": 32.54,
      "lng": 44.42,
      "period": "deutero_isaiah",
      "periodLabel": "Deutero-Izajasz (Niewola)",
      "bibleRef": "Iz 40, 1-11; 46, 1-2",
      "desc": "Początek przesłania Deutero-Izajasza ze słynną pieśnią nadziei dla załamanych wygnańców, zapowiadając upadek pogańskich bóstw babilońskich.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Druga część księgi (rozdziały 40–55), zwana Księgą Pocieszenia, powstaje w VI w. p.n.e. w głębi Mezopotamii, gdzie od 586 r. p.n.e. na wygnaniu przebywają deportowane elity judzkie. Prorok wzywa do odrzucenia lęku, niosąc radosną obietnicę wolności i wykazując bezsilność babilońskich bóstw, takich jak Bel (Marduk) czy Nebo, które zostaną powalone jako ciężkie łupy na bydlęcych grzbietach.\n\n* **Tło historyczne i archeologiczne:** Babilon pod panowaniem dynastii chaldejskiej (m.in. Nabuchodonozora II) był potężną metropolią ze słynną Bramą Isztar, Drogą Procesyjną oraz wieżą świątynną Etemenanki. Odkrycie słynnego Edyktu Cyrusa (zapisanego na glinianym walcu) potwierdza polityczną zmianę z 539 r. p.n.e., kiedy to król perski Cyrus zdobył bez walki Babilon i zezwolił przesiedlonym narodom na powrót oraz odbudowę sanktuariów, co biblistyka wiąże z proroczymi zapowiedziami Deutero-Izajasza.\n\n**Czytanie (Iz 40, 1.3):** „«Pocieszcie, pocieszcie mój lud!» – mówi wasz Bóg. [...] Głos się rozlega: «Drogę dla Pana przygotujcie na pustyni, wyrównajcie na pustkowiu gościniec dla naszego Boga!»”",
      "iconName": "BookOpen",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Głos na pustyni: Droga Pana",
      "locationName": "Pustynia Syryjska",
      "lat": 32.8,
      "lng": 38.5,
      "period": "deutero_isaiah",
      "periodLabel": "Deutero-Izajasz (Niewola)",
      "bibleRef": "Iz 40, 3-5; 43, 16-21",
      "desc": "Teologiczna wizja autostrady na pustkowiu, łączącej Mezopotamię z Syjonem, którą Bóg uroczyście poprowadzi swój naród ku odrodzeniu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Wygnanie nie ma zakończyć się powolnym wymarciem narodu, lecz nowym wyjściem, które przyćmi cuda dawnego exodusu z Egiptu. Prorok zapowiada, że Bóg uczyni drogę przez dotąd bezwodną, groźną pustynię, napełni pustkowia płynącymi strumieniami i posadzi na niej cedry i akacje, by ułatwić wędrówkę powracającym do ojczyzny dzieciom Abrahama.\n\n* **Topografia drogi:** Bezpośredni powrót z Babilonii do Judei wymagał pokonania niezwykle trudnej Pustyni Syryjskiej – pustkowia o skrajnych temperaturach i braku stałych źródeł wody. Wizja „drogi na pustyni” miała głębokie znaczenie psychologiczne i duchowe, wlewając nową odwagę w serca zniechęconych wygnańców.\n\n**Czytanie (Iz 43, 19):** „Oto Ja czynię rzecz nową: już się ona wyłania. Czyż jej nie poznajecie? Tak, otworzę drogę na pustyni i rzeki na pustkowiu.”",
      "iconName": "Compass",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Kraje przybrzeżne i śpiew Sługi Jahwe",
      "locationName": "Wyspy Morza Śródziemnego (Cypr)",
      "lat": 34.5,
      "lng": 33,
      "period": "deutero_isaiah",
      "periodLabel": "Deutero-Izajasz (Niewola)",
      "bibleRef": "Iz 42, 1-12; 49, 1-6",
      "desc": "Idea uniwersalnego królestwa Bożego i wezwanie dalekich wysp, by posłuchały głosu Cierpiącego Sługi Jahwe powołanego jako światłość świata.",
      "fullDesc": "**Kontekst biblijno-historyczny:** W pismach Deutero-Izajasza pojawiają się cztery słynne Pieśni o Słudze Jahwe (hebr. *Ebed Jahwe*). Postać ta, powołana już w łonie matki, ma za zadanie nie tylko odnowić Jakuba, ale stać się „światłością dla narodów”, aby zbawienie Boże dotarło aż po krańce ziemi. Prorok wzywa kraje przybrzeżne (wyspy) i ich mieszkańców, by śpiewali Panu pieśń nową i słuchali z daleka głosu Jego Sługi.\n\n* **Geografia antyczna:** Termin „wyspy” lub „kraje zamorskie/przybrzeżne” (hebr. *ijjim*) odnosił się w geografii biblijnej do fenickich i greckich kolonii na wybrzeżach Morza Śródziemnego (np. Cypr, Kreta, krańce Azji Mniejszej). Był to synonim najdalszych, zachodnich rubieży znanego wówczas świata ekumenicznego, co mocno podkreślało bezprecedensowy, uniwersalistyczny wymiar monoteizmu Izajaszowego.\n\n**Czytanie (Iz 49, 1.6):** „Posłuchajcie Mnie, wyspy, i uważajcie, dalekie narody! [...] Ustanowię cię światłością dla pogan, aby moje zbawienie dotarło aż do krańców ziemi.”",
      "iconName": "Flame",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Dom modlitwy dla wszystkich narodów",
      "locationName": "Jerozolima (Świątynia)",
      "lat": 31.7761,
      "lng": 35.2355,
      "period": "trito_isaiah",
      "periodLabel": "Trito-Izajasz (Odbudowa)",
      "bibleRef": "Iz 56, 1-8; 60, 1-22",
      "desc": "Powrót z niewoli w epoce perskiej i uniwersalistyczna redefinicja ludu Bożego: włączenie cudzoziemców i uciemiężonych.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ostatnia część Księgi Izajasza (rozdziały 56–66) odzwierciedla realia powrotu z wygnania, kiedy to pierwsza fala uchodźców zastała Jerozolimę i świątynię w ruinie, a społeczeństwo podzielone i skłócone. Trito-Izajasz głosi uniwersalizm wiary: obcokrajowcy i ludzie odrzuceni (np. rzezańcy), którzy zachowują Przymierze, będą mieli równe prawo do góry świętej, a dom Boży zyska miano „domu modlitwy dla wszystkich narodów”.\n\n* **Archeologia i historia:** Pod panowaniem perskim (prowincja Jehud Medinata) odbudowano ostatecznie Świątynię pod przewodnictwem Zorobabela (tzw. Druga Świątynia, ukończona ok. 515 r. p.n.e.). Choć znacznie skromniejsza od budowli Salomona, w prorockich wizjach zyskuje ona kosmiczny wymiar, stając się celem pielgrzymek królów ziemi niosących złoto i kadzidło.\n\n**Czytanie (Iz 56, 7):** „Bo dom mój będzie nazwany domem modlitwy dla wszystkich narodów.”",
      "iconName": "Sparkles",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Stróże na zrujnowanych murach",
      "locationName": "Jerozolima (Mury miejskie)",
      "lat": 31.774,
      "lng": 35.225,
      "period": "trito_isaiah",
      "periodLabel": "Trito-Izajasz (Odbudowa)",
      "bibleRef": "Iz 62, 1-12",
      "desc": "Konieczność cierpliwej odbudowy fizycznej i moralnej zrujnowanej stolicy pod skrzydłami czuwających strażników.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Prorok zachęca powracających do niestrudzonej pracy nad odbudową Jerozolimy i odzyskaniem jej dawnego blasku moralnego i obronnego. Ustanawia on symbolicznych „stróżów” (hebr. *szomerim*) na murach Syjonu, którzy mają dniem i nocą wołać do Pana, przypominając Mu o złożonych obietnicach, aż do momentu, gdy miasto stanie się przedmiotem chwały na ziemi.\n\n* **Badania archeologiczne:** Warstwy archeologiczne z przełomu epoki żelaza i okresu perskiego w Jerozolimie ukazują ślady katastrofalnego zniszczenia babilońskiego z 586 r. p.n.e. i powolną, trudną odbudowę murów, która została uwieńczona sukcesem dopiero w połowie V w. p.n.e. pod kierunkiem namiestnika Neheader Nehemiasza.\n\n**Czytanie (Iz 62, 6):** „Na twoich murach, Jerozolimo, postawiłem stróżów: przez cały dzień i przez całą noc nigdy milczeć nie będą. Wy, którzy przypominacie [obietnice] Panu, nie dajcie sobie spoczynku!”",
      "iconName": "Shield",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Rozkwit Saronu i Doliny Akor",
      "locationName": "Równina Saron i Jerycho (Akor)",
      "lat": 32.22,
      "lng": 34.95,
      "period": "trito_isaiah",
      "periodLabel": "Trito-Izajasz (Odbudowa)",
      "bibleRef": "Iz 65, 8-16; Joz 7, 24-26",
      "desc": "Rolnicze odrodzenie krainy i obietnica przemiany dawnego miejsca potępienia w zieloną oazę pokoju.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Na zakończenie proroctwa Trito-Izajasz rysuje obietnicę pełnej odnowy całego kraju. Ziemia spustoszona na skutek wojen odzyska niewiarygodną urodzajność. Szczególnym znakiem łaski jest przemiana Doliny Akor (wcześniej symbolu klątwy i grzechu Achana z czasów Jozuego) oraz płaskowyżu Saron w bezpieczne, bujne pastwiska dla bydła i trzód należących do ludu, który szuka Pana.\n\n* **Geografia historyczna:** Równina Saron była szerokim pasem nizin nadmorskich na północ od Jafy, niegdyś bagnistym i zalesionym, natomiast Dolina Akor leżała na suchym, surowym pograniczu Judei niedaleko Jerycha. Obietnica, że nawet te skrajne, dotknięte pamięcią dramatycznych klęsk obszary rolnicze staną się krainą obfitości i pokoju, niosła potężny ładunek teologicznej nadziei na pełne odkupienie stworzenia.\n\n**Czytanie (Iz 65, 10):** „Saron stanie się pastwiskiem dla trzód, a dolina Akor miejscem wypoczynku dla bydła – dla mojego ludu, który Mnie szuka.”",
      "iconName": "Droplet",
      "chronologyOrder": 9
    }
  ]
};

export default isaiahJourneyJourney;
