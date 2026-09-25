import type { Journey } from './types';

export const israelConquestsJourney: Journey = {
  "id": "israel_conquests",
  "title": "Wojny i Podboje Izraela",
  "subtitle": "Chronologia Podbojów i Obcej Dominacji",
  "description": "Wizualna i historyczna kronika walk o Ziemię Obiecaną – od wkroczenia Jozuego do Kanaanu, przez rozkwit monarchii, po tragiczny podział i najazdy wielkich imperiów starożytności.",
  "era": "XIII wiek przed Chr. – I wiek przed Chr.",
  "mapCenter": [
    31.8,
    35
  ],
  "mapZoom": 8,
  "periods": {
    "podbog_kanaanu": {
      "id": "podbog_kanaanu",
      "label": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Zajmowanie Ziemi Obiecanej pod wodzą Jozuego."
    },
    "zjednoczona_monarchia": {
      "id": "zjednoczona_monarchia",
      "label": "Zjednoczona Monarchia (XI-X w. p.n.e.)",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Szczyt potęgi militarnej pod wodzą Dawida i Salomona."
    },
    "rozpad_upadek": {
      "id": "rozpad_upadek",
      "label": "Rozpad i Upadek Królestw (X-VI w. p.n.e.)",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Podział królestwa, najazdy asyryjskie i katastrofa babilońska."
    },
    "obca_dominacja": {
      "id": "obca_dominacja",
      "label": "Okres Dominacji i Walki (VI-I w. p.n.e.)",
      "colorClass": "bg-[#f5f2e9] text-[#2a2a1e] border-[#dcdcc5]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-stone-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Panowanie Persów, Greków, powstanie Machabeuszy i wejście Rzymu."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Zburzenie Jerycha",
      "locationName": "Jerycho",
      "lat": 31.861,
      "lng": 35.4444,
      "period": "podbog_kanaanu",
      "periodLabel": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "bibleRef": "Joz 6, 1-21",
      "desc": "Pierwsze miasto zdobyte po przekroczeniu Jordanu. Mury obronne upadły po siedmiu dniach rytualnego okrążania.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po trwającej 40 lat wędrówce przez pustynię, Izraelici pod wodzą Jozuego przekroczyli rzekę Jordan. Jerycho, jedno z najstarszych ufortyfikowanych miast świata, stało na drodze ich ekspansji w Kanaan. Zamiast tradycyjnego oblężenia, zdobycie dokonało się poprzez niespotykany, liturgiczny akt posłuszeństwa Bożemu nakazowi.\n\n**Opis wydarzenia:** Mury upadły po rytualnym okrążeniu miasta raz dziennie przez sześć dni, a siódmego dnia siedmiokrotnie, przy dźwiękach trąb kapłańskich i głośnym okrzyku ludu. Cud ten pokazał, że walka o Ziemię Obiecaną opiera się przede wszystkim na zawierzeniu słowu Boga.\n\n**Czytanie (Joz 6, 20):** „Lud wzniósł okrzyk, a kapłani zagrali na trąbach. Skoro tylko usłyszał lud dźwięk trąb, wzniósł potężny okrzyk wojenny i mury rozpadły się na miejscu. A lud wkroczył do miasta, każdy wprost przed siebie, i tak opanowali miasto.”",
      "iconName": "ShieldAlert",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Zdobycie Ai (Hai)",
      "locationName": "Ai (Hai)",
      "lat": 31.914,
      "lng": 35.2635,
      "period": "podbog_kanaanu",
      "periodLabel": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "bibleRef": "Joz 8, 1-29",
      "desc": "Zdobycie strategicznego miasta na wyżynach Judei dzięki mądrze zaplanowanej zasadzce.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pierwsza próba zdobycia Ai zakończyła się haniebną klęską i śmiercią 36 wojowników. Przyczyną był grzech Achana, który złamał prawo świętego obłożenia klątwą łupów z Jerycha. Po oczyszczeniu moralnym narodu, Bóg ponownie wezwał Jozuego do walki, dając mu precyzyjny plan taktyczny.\n\n**Opis wydarzenia:** Miasto zostało zdobyte dzięki zastosowaniu fortelu militarnego – zasadzkowej strategii. Jozue zyskał miano znakomitego dowódcy, pozorując odwrót części swoich wojsk, co wywabiło obrońców poza bramy, pozostawiając bezbronne miasto na pastwę drugiej grupy Izraelitów ukrytych na tyłach.\n\n**Czytanie (Joz 8, 18-19):** „Wtedy rzekł Pan do Jozuego: «Wyciągnij oszczep, który trzymasz w ręku, w stronę Ai, gdyż oddaję to miasto w twoje ręce». [...] I powstała szybko zasadzka ze swego miejsca, i pośpieszyli, skoro tylko wyciągnął rękę; weszli do miasta, zdobyli je i natychmiast podpalili.”",
      "iconName": "Flag",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Obrona i Przymierze z Gibeonem",
      "locationName": "Gibeon",
      "lat": 31.848,
      "lng": 35.187,
      "period": "podbog_kanaanu",
      "periodLabel": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "bibleRef": "Joz 9 - 10",
      "desc": "Przymierze zawarte podstępem i wielka bitwa o ocalenie sojusznika, podczas której 'zatrzymało się słońce'.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Przerażeni sukcesami Jozuego, mieszkańcy potężnego miasta Gibeon uciekli się do fortelu. Udając posłańców z dalekich krajów (w zniszczonych szatach i ze spleśniałym chlebem), skłonili starszyznę do zawarcia traktatu pokojowego bez zasięgnięcia rady u Pana.\n\n**Opis wydarzenia:** Gdy przymierze wyszło na jaw, Jozue dotrzymał słowa i oszczędził ich, ale Gibeon stał się celem odwetu koalicji pięciu królów amoryckich. Izrael ruszył z pomocą. Podczas całonocnego marszu i heroicznej walki, Bóg wsparł Izraela gradobiciem, a słońce nad Gibeonem i księżyc nad doliną Ajjalonu zatrzymały się, dopóki naród nie dokonał pełnego zwycięstwa.\n\n**Czytanie (Joz 10, 12-13):** „Rzekł on do Pana przy świadkach: «Słońce, zatrzymaj się nad Gibeonem, i ty, księżycu, nad doliną Ajjalonu!» I zatrzymało się słońce, i stanął księżyc, aż naród pomścił się na swych wrogach.”",
      "iconName": "Users",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Podbój Południowego Kanaanu",
      "locationName": "Lakisz",
      "lat": 31.5657,
      "lng": 34.8465,
      "period": "podbog_kanaanu",
      "periodLabel": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "bibleRef": "Joz 10, 28-43",
      "desc": "Szybka kampania militarna, która złamała obronę królestw południa i otworzyła pas ziemi aż do Gazy.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po rozgromieniu koalicji gibeonickiej, Jozue natychmiast przeprowadził błyskawiczną i bezwzględną ofensywę na południu Kanaanu, by uniemożliwić innym miastom-państwom ponowne przegrupowanie sił.\n\n**Opis wydarzenia:** Podbój objął kluczowe twierdze regionu: Makkedę, Libnę, **Lakisz**, Gezer, Eglon, Hebron i Debir. Cały pas południowy – od Kadesz-Barnea aż po **Gazę** – padł ofiarą zwycięskich wojsk Izraela. Sukces ten ugruntował osadnictwo plemion Judy i Symeona.\n\n**Czytanie (Joz 10, 40-42):** „W ten sposób Jozue pobił cały kraj: góry, Negeb, Szefelę, zbocza górskie i wszystkich ich królów. [...] Opanował Jozue wszystkie te kraje i ich królów w jednej kampanii, ponieważ Pan, Bóg Izraela, walczył za Izraela.”",
      "iconName": "Sword",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Złamanie Koalicji Północnej i spalenie Hazor",
      "locationName": "Hazor",
      "lat": 33.018,
      "lng": 35.5678,
      "period": "podbog_kanaanu",
      "periodLabel": "Podbój Kanaanu (XIII-XII w. p.n.e.)",
      "bibleRef": "Joz 11, 1-15",
      "desc": "Decydująca bitwa na północy kraju, zakończona zburzeniem Hazor – 'głowy wszystkich tych królestw'.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Na północy Kanaanu Jabin, potężny król Hazor, zwołał kolosalną koalicję lokalnych władców. Dysponowali oni ogromną armią, rydwanami i konnicą, stanowiąc największe wyzwanie militarne dla Izraela.\n\n**Opis wydarzenia:** Do starcia doszło nad wodami Merom. Strategiczne zwycięstwo Jozuego zaowocowało rozbiciem wrogich sił oraz zdobyciem i doszczętnym spaleniem warownego **Hazor**, które było kluczem do panowania nad całą północną Galileą.\n\n**Czytanie (Joz 11, 10-11):** „W tym samym czasie Jozue cofnął się, zdobył Hazor, a jego króla zabił mieczem; Hazor bowiem było dawniej głową wszystkich tych królestw. [...] Wszystko, co miało tchnienie, zabili ostrzem miecza, obłożywszy klątwą, tak iż nie pozostała ani jedna żywa dusza, a Hazor zostało spalone ogniem.”",
      "iconName": "Flame",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Dawid zdobywa Jerozolimę (Jebus)",
      "locationName": "Jerozolima (Sion)",
      "lat": 31.7767,
      "lng": 35.2354,
      "period": "zjednoczona_monarchia",
      "periodLabel": "Zjednoczona Monarchia (XI-X w. p.n.e.)",
      "bibleRef": "2 Sm 5, 4-10",
      "desc": "Przełomowe zdobycie niezdobytej dotąd twierdzy Jebusejczyków i ustanowienie stolicy królestwa.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Przez stulecia Jerozolima (Jebus) pozostawała enklawą pogańską w sercu kraju, uważaną za całkowicie niezdobytą ze względu na naturalne, obronne usytuowanie na wzgórzu Syjon.\n\n**Opis wydarzenia:** Dawid, po zjednoczeniu wszystkich plemion i okrzyknięciu go królem całego Izraela (ok. 1010 r. p.n.e.), uderzył na miasto. Jego ludzie zdobyli twierdzę podstępem, przedostając się do wnętrza przez tunel wodny (kanał). Od tej pory miasto zaczęto nazywać Miastem Dawidowym, stając się religijną i polityczną stolicą zjednoczonego imperium, rozciągającego wpływy od Filistynu do rzeki Eufrat.\n\n**Czytanie (2 Sm 5, 7.9):** „Dawid jednak zdobył twierdzę Syjon, to jest Miasto Dawidowe. [...] Dawid zamieszkał w twierdzy i nazwał ją Miastem Dawidowym. Odbudował też Dawid mur dokoła: od Millo ku wnętrzu.”",
      "iconName": "Castle",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Fortyfikacje i stabilność Salomona",
      "locationName": "Megiddo",
      "lat": 32.5858,
      "lng": 35.1844,
      "period": "zjednoczona_monarchia",
      "periodLabel": "Zjednoczona Monarchia (XI-X w. p.n.e.)",
      "bibleRef": "1 Król 9, 15-19",
      "desc": "Fortyfikacja kluczowych twierdz Hazor, Megiddo i Gezer dla ochrony szlaków handlowych imperium.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Panowanie Salomona (ok. 970–930 p.n.e.) to złoty wiek spokoju, potęgi handlowej i dyplomacji. Salomon nie prowadził wojen zaborczych, lecz umacniał i unowocześniał obronność królestwa, budując mury i miasta-twierdze dla rydwanów.\n\n**Opis wydarzenia:** Do obrony strategicznych rubieży państwa i traktów handlowych (Via Maris) Salomon ufortyfikował Jerozolimę oraz trzy potężne warownie: **Hazor** na północy, **Megiddo** strzegące doliny Jizreel i **Gezer** zabezpieczające podejście od strony wybrzeża morskiego.\n\n**Czytanie (1 Król 9, 15):** „To było zarządzenie odnośnie do robotników przymusowych, których król Salomon powołał do budowy świątyni Pańskiej, swego pałacu, Millo, murów Jerozolimy, Hazor, Megiddo i Gezer.”",
      "iconName": "Hammer",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Katastrofa Północna – Asyryjczycy zdobywają Samarię",
      "locationName": "Samaria",
      "lat": 32.275,
      "lng": 35.1889,
      "period": "rozpad_upadek",
      "periodLabel": "Rozpad i Upadek Królestw (X-VI w. p.n.e.)",
      "bibleRef": "2 Król 17, 1-23",
      "desc": "Dramatyczny koniec Królestwa Północnego (Izraela) pod ciosami asyryjskiej machiny wojennej.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Sargon II zdobył Samarię w 722 r. p.n.e. po trzyletnim oblężeniu, co zakończyło istnienie Północnego Królestwa Izraela i rozpoczęło bolesne wysiedlenia.\n\n* **Deportacja:** Tiglat-Pileser III zaanektował Galileę w 734 r. p.n.e., a w 722 r. p.n.e. asyryjski monarcha Sargon II doprowadził do upadku stolicy. Ponad 27 tysięcy mieszkańców deportowano w głąb Azji Mniejszej i Mezopotamii.\n\n**Czytanie (2 Król 17, 5-6):** „Asyryjczyk najechał cały kraj, przyszedł pod Samarię i oblegał ją przez trzy lata. W dziewiątym roku Ozeasza król asyryjski zdobył Samarię i uprowadził Izraelitów do Asyrii”",
      "iconName": "Skull",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Zagłada Judy – Nabuchodonozor burzy Jerozolimę",
      "locationName": "Jerozolima (Zburzenie)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "rozpad_upadek",
      "periodLabel": "Rozpad i Upadek Królestw (X-VI w. p.n.e.)",
      "bibleRef": "2 Król 25, 1-12",
      "desc": "Tragedia roku 586 p.n.e. – zburzenie Jerozolimy i Pierwszej Świątyni oraz deportacja do Babilonu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Nabuchodonozor II uczynił Judę państwem wasalnym już w 604 r. p.n.e. Po buncie Sedecjasza w 586 r. p.n.e. Babilończycy doprowadzili do ostatecznej katastrofy Jerozolimy, burząc mury oraz pierwszą Świątynię Salomonową, co zapoczątkowało okres zwany Niewolą Babilońską.\n\n**Czytanie (2 Król 25, 8-9):** „W piątym miesiącu, siódmego dnia miesiąca... przybył do Jerozolimy Nebuzaradan, dowódca straży przybocznej, sługa króla babilońskiego. Spalił świątynię Pańską, pałac królewski i wszystkie domy Jerozolimy – wszystkie wielkie domy spalił ogniem.”",
      "iconName": "Flame",
      "chronologyOrder": 9
    },
    {
      "id": 10,
      "name": "Perski świt – powrót pod wodzą Zorobabela",
      "locationName": "Jerozolima (Druga Świątynia)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "obca_dominacja",
      "periodLabel": "Okres Dominacji i Walki (VI-I w. p.n.e.)",
      "bibleRef": "Ezd 1, 1-11",
      "desc": "Przełomowy dekret tolerancyjnego króla Persji Cyrusa i odbudowa Drugiej Świątyni.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po zdobyciu Babilonu przez Persów, Cyrus Wielki w **538 r. p.n.e.** ogłosił dekret pozwalający wygnańcom żydowskim na powrót i podjęcie trudu odbudowy domu Bożego. Prace zostały uwieńczone poświęceniem Drugiej Świątyni w **516 r. p.n.e.**\n\n**Czytanie (Ezd 1, 2-3):** „Tak mówi Cyrus, król perski: Wszystkie państwa ziemi dał mi Pan, Bóg niebios. I On mi nakazał zbudować Mu dom w Jerozolimie, w Judzie. Kto z was należy do całego ludu Jego, niech Bóg jego będzie z nim! I niech idzie do Jerozolimy i buduje dom Pana”",
      "iconName": "RotateCcw",
      "chronologyOrder": 10
    },
    {
      "id": 11,
      "name": "Wkroczenie Aleksandra Wielkiego i nowa kultura",
      "locationName": "Ziemia Judy",
      "lat": 32.794,
      "lng": 34.9896,
      "period": "obca_dominacja",
      "periodLabel": "Okres Dominacji i Walki (VI-I w. p.n.e.)",
      "bibleRef": "1 Mch 1, 1-10",
      "desc": "Gwałtowny podbój Bliskiego Wschodu przez młodego mocarza i początek przymusowej hellenizacji.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Aleksander Wielki zajął Kanaan w **332 r. p.n.e.** Po jego nagłej śmierci region wszedł pod rządy mocarstw hellenistycznych (najpierw egipskich Ptolemeuszy, potem syryjskich Seleucydów). Antioch IV Epifanes podjął bezwzględną próbę wykorzenienia wiary żydowskiej.\n\n**Czytanie (1 Mch 1, 1.10):** „Po pokonaniu perskiego i medyskiego króla Dariusza, rządzić zaczął Aleksander Macedoński... Wyszedł spośród nich korzeń wszelkiego grzechu – Antioch IV Epifanes, syn króla Antiocha, który przedtem był zakładnikiem w Rzymie.”",
      "iconName": "Globe",
      "chronologyOrder": 11
    },
    {
      "id": 12,
      "name": "Zwycięski zryw rodziny Machabeuszy",
      "locationName": "Modin",
      "lat": 31.9056,
      "lng": 35.0094,
      "period": "obca_dominacja",
      "periodLabel": "Okres Dominacji i Walki (VI-I w. p.n.e.)",
      "bibleRef": "1 Mch 2, 1-28",
      "desc": "Zbrojne powstanie przeciw despotyzmowi Antiocha IV Epifanesa i odzyskanie niepodległości.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po bezczelnym zbezczeszczeniu Świątyni przez wojska syryjskie, w **166 r. p.n.e.** kapłan Matatiasz podniósł oręż w miasteczku Modin, dając sygnał do narodowego powstania. Machabeusze pomyślnie oswobodzili kraj i oczyścili Świątynię.\n\n**Czytanie (1 Mch 2, 27):** „Matatiasz zaś wołał w mieście donośnym głosem: «Niech idzie za mną każdy, kto płonie gorliwością o Prawo i obstaje za przymierzem».”",
      "iconName": "Sword",
      "chronologyOrder": 12
    },
    {
      "id": 13,
      "name": "Rzymski orzeł nad Judeą – Pompejusz zdobywa Jerozolimę",
      "locationName": "Jerozolima (Rzym)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "obca_dominacja",
      "periodLabel": "Okres Dominacji i Walki (VI-I w. p.n.e.)",
      "bibleRef": "1 Mch 8; Mt 22, 15-22",
      "desc": "Wejście rzymskiego wodza Pompejusza Wielkiego do Jerozolimy i bezpowrotna utrata niezależności.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Interwencja rzymskiego wodza Pompejusza Wielkiego w **63 r. p.n.e.** zakończyła kruchą suwerenność żydowską Hasmoneuszy, ustanawiając rzymskie panowanie, które trwało również w czasach publicznej misji Chrystusa Pana.\n\n**Nawiązanie Nowotestamentalne (Mt 22, 21):** „Rzekli Mu: «Cezara». Wtedy rzekł do nich: «Oddajcie więc Cezarowi to, co należy do Cezara, a Bogu to, co należy do Boga».”",
      "iconName": "Flag",
      "chronologyOrder": 13
    }
  ]
};

export default israelConquestsJourney;
