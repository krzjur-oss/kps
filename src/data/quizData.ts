export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  biblicalContext: string;
}

// TODO(właściciel): Potwierdzić model quizu (per trasa czy per stacja), celowe pozostawienie trasy `intro` bez quizu oraz merytorycznie zatwierdzić nowe pytania oznaczone `// DO REDAKCJI`.
export const quizQuestions: Record<string, QuizQuestion[]> = {
  kings: [
    {
      id: 1,
      question: "Który król po zjednoczeniu plemion przeniósł Arkę Przymierza do nowej stolicy – Jerozolimy?",
      options: [
        "Dawid",
        "Saul",
        "Salomon",
        "Roboam"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "2 Sm 5, 3-4",
      explanation: "Król Dawid po zjednoczeniu wszystkich pokoleń Izraela i Judy uczynił Jerozolimę stolicą całego zjednoczonego państwa."
    },
    {
      id: 2,
      question: "Jakie dwa graniczne ośrodki sanktuaryjne ustanowił król Jeroboam I na północy po schizmie, stawiając w nich złote cielce?",
      options: [
        "W Samarii i Sychem",
        "W Betel i Dan",
        "W Jerozolimie i Betlejem",
        "W Hebronie i Beer-Szewie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Krl 12, 28-29",
      explanation: "Jeroboam I ustawił złote cielce w Betel (granica południowa) oraz Dan (granica północna), aby powstrzymać lud przed podróżami do świątyni w Jerozolimie."
    },
    {
      id: 3,
      question: "Który król Izraela odkupił wzgórze Szemera i wzniósł na nim miasto Samaria, czyniąc je trwałą stolicą Królestwa Północnego?",
      options: [
        "Achab",
        "Jehu",
        "Omri",
        "Jeroboam II"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "1 Krl 16, 24",
      explanation: "To król Omri, ojciec Achaba i założyciel wybitnej dynastii, wybudował warowną stolicę w Samarii."
    },
    {
      id: 4,
      question: "W którym roku zdobyto Samarię przez siły rządu asyryjskiego, co doprowadziło do ostatecznego wysiedlenia dziesięciu plemion i końca Królestwa Północnego?",
      options: [
        "W 587 roku przed Chr.",
        "W 931 roku przed Chr.",
        "W 1015 roku przed Chr.",
        "W 722 roku przed Chr."
      ],
      correctAnswerIndex: 3,
      biblicalContext: "2 Krl 17, 6",
      explanation: "Upadek stolicy w Samarii w 722 r. przed Chr. pod asyryjskim oblężeniem zakończył bytność polityczną Królestwa Izraela na północy."
    },
    {
      id: 5,
      question: "Co stało się bezpośrednim impulsem do przeprowadzenia wielkiej reformy religijnej przez sprawiedliwego króla Jozjasza w Judzie?",
      options: [
        "Odnalezienie Księgi Prawa w Świątyni",
        "Oblężenie Jerozolimy przez Sennacheryba",
        "Zniszczenie złotych cielców przez Eliasza",
        "Niewola babilońska"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "2 Krl 22, 8-11; 2 Krl 23, 1-3",
      explanation: "Odnalezienie zwoju Prawa Pańskiego w trakcie prac remontowo-budowlanych w Świątyni przez kapłana Hilkjasza wstrząsnęło królem Jozjaszem, motywując go do głębokiego odnowienia przymierza i zniszczenia pogańskich ołtarzy."
    }
  ],
  joseph: [
    {
      id: 1,
      question: "Gdzie bracia Józefa wrzucili go do pustej cysterny, a następnie sprzedali kupcom izmaelickim?",
      options: [
        "W Jerozolimie",
        "W Dotain",
        "W Heliopolis",
        "W Hebronie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rdz 37, 28",
      explanation: "Wydarzenie to miało miejsce w miejscowości Dotain (Dothan), leżącej na północ od Sychem, gdzie bracia paśli stada swego ojca Jakuba."
    },
    {
      id: 2,
      question: "Jakie imię otrzymał Józef od egipskiego faraona po tym, jak mianowano go zarządcą całego kraju?",
      options: [
        "Potifar",
        "Asenat",
        "Safnat Paneach",
        "Abimelek"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Rdz 41, 45",
      explanation: "Faraon nadał Józefowi egipskie imię Safnat Paneach, co tradycyjnie oznacza 'Bóg przemawia i żyje' lub 'Odkupiciel świata'."
    },
    {
      id: 3,
      question: "W jakiej żyznej części Egiptu na polecenie faraona i Józefa osiedliła się cała rodzina sędziwego Jakuba?",
      options: [
        "W Tebach",
        "W Memfis",
        "Na półwyspie Synaj",
        "W krainie Goszen (wschodnia Delta Nilu)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rdz 45, 10; Rdz 46, 28",
      explanation: "Ziemia Goszen, położona we wschodniej części Delty Nilu, zapewniała doskonałe warunki pasterskie dla powiększającego się rodu Izraela."
    },
    {
      id: 4,
      question: "Kto z braci Józefa zaoferował samego siebie jako niewolnika w miejsce najmłodszego Beniamina, wykazując głęboką przemianę?",
      options: [
        "Juda",
        "Symeon",
        "Ruben",
        "Lewi"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 44, 18-34",
      explanation: "To Juda wygłosił przed Józefem niezwykle poruszającą mowę i zaoferował się za Beniamina, co doprowadziło Józefa do łez i ujawnienia swojej prawdziwej tożsamości."
    },
    {
      id: 5,
      question: "Gdzie ostatecznie po śmierci został pochowany Jakub (ojciec Józefa), zgodnie z jego ostatnią wolą?",
      options: [
        "W krainie Goszen w Egipcie",
        "W Hebronie, w jaskini Makpela",
        "W Sychem koło studni",
        "W Babilonie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rdz 50, 13",
      explanation: "Ciało Jakuba zostało przeniesione z Egiptu do Hebronu w Kanaanie, aby spocząć w jaskini Makpela u boku jego dziadka Abrahama i ojca Izaaka."
    }
  ],
  gospel: [
    {
      id: 1,
      question: "Gdzie Jezus wygłosił słynne Kazanie na Górze, ustanawiając osiem błogosławieństw?",
      options: [
        "Na Górze Synaj",
        "W Świątyni Jerozolimskiej",
        "Na Górze Błogosławieństw nad Jeziorem Galilejskim",
        "Na Górze Oliwnej"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Mt 5, 1-12",
      explanation: "Kazanie na Górze odbyło się na malowniczym wzgórzu wznoszącym się nad Jeziorem Galilejskim, skąd roztaczał się widok na całą okolicę, co pozwalało zgromadzonym rzeszom dobrze słyszeć słowa Nauczyciela."
    },
    {
      id: 2,
      question: "Gdzie stała się zamiana wody w wino – pierwszy zarejestrowany cud w Ewangelii św. Jana?",
      options: [
        "W Nazarecie",
        "W Kafarnaum",
        "W Jerozolimie",
        "W Kanie Galilejskiej"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "J 2, 1-11",
      explanation: "Zamiana wody w wino miała miejsce podczas wesela w Kanie Galilejskiej, co zapoczątkowało publiczną misję Jezusa i wzbudziło wiarę u Jego uczniów."
    },
    {
      id: 3,
      question: "W jakim miejscu (i rzece) Jezus przyjął chrzest z rąk Jana Chrzciciela?",
      options: [
        "W rzece Jordan, w okolicy Betanii za Jordanem",
        "W Jeziorze Galilejskim",
        "W rzece Eufrat",
        "W potoku Cedron"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Mt 3, 13-17; J 1, 28",
      explanation: "Chrzest Jezusa odbył się w wodach Jordanu w Betanii za Jordanem (Al-Maghtas). Miejsce to ma głęboką ciągłość archeologiczną i do dziś przyciąga wielu pielgrzymów."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Ile dni trwał post Jezusa na Pustyni Judzkiej po przyjęciu chrztu w Jordanie?",
      options: [
        "Siedem dni",
        "Czterdzieści dni",
        "Trzy dni",
        "Sto dni"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Mt 4, 1-11; Mk 1, 12-13",
      explanation: "Zaraz po chrzcie Duch Święty wyprowadził Jezusa na pustynię, gdzie przez czterdzieści dni pościł, modlił się i odpierał pokusy słowami Pisma Świętego."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Które miasto było ostatnim przystankiem przed stromym podejściem do Jerozolimy, gdzie Jezus uzdrowił niewidomego Bartymeusza i spotkał celnika Zacheusza?",
      options: [
        "Betania",
        "Nazaret",
        "Jerycho",
        "Naim"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Łk 18, 35-43; Łk 19, 1-10",
      explanation: "Jerycho było ostatnim przystankiem przed drogą do Jerozolimy; tam Jezus uzdrowił niewidomego Bartymeusza i spotkał bogatego celnika Zacheusza."
    }
  ],
  nations: [
    {
      id: 1,
      question: "Który z synów Noego według tradycji biblijnej dał początek plemionom i narodom południowym (afrykańskim i kananejskim)?",
      options: [
        "Sem",
        "Jafet",
        "Nimrod",
        "Cham"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rdz 10, 6-20",
      explanation: "Zgodnie z tzw. Tablicą Narodów, czterej synowie Chama (Kusz, Misraim, Put i Kanaan) stali się protoplastami ludów Afryki Północnej i Wschodniej oraz Kanaanu."
    },
    {
      id: 2,
      question: "Z kim utożsamiany jest potężny myśliwy Nimrod, uważany za założyciela imperium Babel w krainie Szinear?",
      options: [
        "Z synem Kusa, wnukiem Chama",
        "Z najstarszym synem Sem",
        "Z władcą rzymskim",
        "Z królem Egiptu"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 10, 8-10",
      explanation: "Nimrod, przedstawiony w tradycji biblijnej jako pierwszy wielki władca na ziemi i sławny łowca, był synem Kusa (Chamyty) i budowniczym potężnych miast takich jak Babel, Erech i Akkad."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Do jakiego ludu zamieszkującego Grecję kontynentalną oraz zachodnie wybrzeże Azji Mniejszej odnosi się w Tablicy Narodów nazwa Jawan?",
      options: [
        "Do Medów",
        "Do Greków (Jonów)",
        "Do Filistynów",
        "Do Aramejczyków"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rdz 10, 2",
      explanation: "Wśród synów Jafeta nazwa Jawan odnosi się do Greków (Jonów), którzy zamieszkiwali Grecję kontynentalną i zachodnie wybrzeże Azji Mniejszej."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Który kraj określany jest w Tablicy Narodów biblijną nazwą Misraim?",
      options: [
        "Asyria nad górnym Tygrysem",
        "Elam w południowo-zachodnim Iranie",
        "Egipt (dolina i delta Nilu)",
        "Lidia w Azji Mniejszej"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Rdz 10, 6",
      explanation: "Misraim, wymieniony wśród synów Chama, to biblijna nazwa Egiptu obejmująca dolinę i deltę rzeki Nil."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Z czego według opisu osadnictwa potomków Joktana na południowym Półwyspie Arabskim słynął Ofir?",
      options: [
        "Z cedrów",
        "Z purpury",
        "Z winnic",
        "Ze złota"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rdz 10, 26-29",
      explanation: "Plemiona wywodzące się od Joktana zamieszkiwały południowy Półwysep Arabski (dzisiejszy Jemen i Arabię Saudyjską), a Ofir słynął tam ze złota."
    }
  ],
  abraham: [
    {
      id: 1,
      question: "W którym miejscu Jakub, uciekając przed Ezawem, doznał wizji drabiny sięgającej nieba z aniołami?",
      options: [
        "W Betel (dawnym Luz)",
        "W Sychem",
        "W Beer-szebie",
        "W Haranie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 28, 11-22",
      explanation: "Miejsce to Jakub nazwał Betel, co oznacza 'Dom Boży'. Tamtejsza kamienna stela stała się później jednym z centralnych ośrodków kultu w historii narodu wybranego."
    },
    {
      id: 2,
      question: "Gdzie Izaak zawarł pokój z rzymskim/filistyńskim królem Abimelekiem i wzniósł ołtarz przy studni 'Sziba'?",
      options: [
        "W Hebronie",
        "W Beer-szebie",
        "W Dolinie Geraru",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rdz 26, 23-33",
      explanation: "Słudzy Izaaka dokopali się do studni tego samego dnia, gdy zawarto pokój z Abimelekiem. Stąd nazwa miasta 'Beer-szeba' znacząca 'Studnia Przysięgi' lub 'Studnia Siedmiu'."
    },
    {
      id: 3,
      question: "Nad jaką rzeką (dopływem Jordanu) Jakub zmagał się nocą z aniołem i otrzymał królewskie imię Izrael?",
      options: [
        "Nad potokiem Cedron",
        "Nad Nilem",
        "Nad potokiem Jabbok (Penuel)",
        "Nad Eufratem"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Rdz 32, 23-33",
      explanation: "Nocna walka nad potokiem Jabbok w górzystym Gileadzie symbolizowała zmaganie człowieka z Bogiem. Pamiątką tego spotkania jest imię 'Izrael' oraz nazwa miejsca Penuel ('Oblicze Boga')."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "W jakim wieku Abram wyruszył z Haranu do ziemi Kanaan na wezwanie Boga?",
      options: [
        "W wieku 40 lat",
        "W wieku 99 lat",
        "W wieku 120 lat",
        "W wieku 75 lat"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rdz 12, 1-5",
      explanation: "Na głos Bożego wezwania w Haranie Abram wyruszył do ziemi Kanaan w wieku 75 lat, zabierając Saraj, Lota, cały dobytek i służbę."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Jakie zwierzę zostało złożone w ofierze na Górze Moria zamiast ocalonego Izaaka?",
      options: [
        "Baran uwikłany rogami w zaroślach",
        "Para synogarlic",
        "Cielec",
        "Biała gołębica"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 22, 1-19",
      explanation: "Gdy Anioł Pański powstrzymał rękę Abrahama w ostatniej chwili, zamiast Izaaka ofiarowany został baran uwikłany rogami w zaroślach."
    }
  ],
  exodus: [
    {
      id: 1,
      question: "Pod jaką górą Mojżesz rozmawiał z Bogiem w krzewie gorejącym i później odebrał tablice Dekalogu?",
      options: [
        "Góra Nebo",
        "Góra Synaj (Horeb)",
        "Góra Tabor",
        "Góra Syjon"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Wj 3, 1; Wj 19-20",
      explanation: "Góra Synaj (zwana też Horeb) na pustyni Synaj była miejscem najważniejszych teofanii przymierza starotestamentowego."
    },
    {
      id: 2,
      question: "Gdzie zmarł Mojżesz, po tym jak zobaczył z oddali całą Ziemię Obiecaną?",
      options: [
        "W Jerychu",
        "W Kadesz-Barnea",
        "Na Górze Nebo",
        "Na Górze Synaj"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Pwt 34, 1-6",
      explanation: "Mojżesz wstąpił ze stepów Moabu na górę Nebo (w dzisiejszej Jordanii), skąd ujrzał piękną panoramę Kanaanu, po czym zmarł tam zgodnie ze słowem Pana."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Co znajdowało się w oazie Elim, gdzie Izraelici rozbili obóz po przejściu przez Mara?",
      options: [
        "Siedem studni i góra oliwna",
        "Kamienna twierdza i trzy rzeki",
        "Czterdzieści namiotów i studnia przysięgi",
        "Dwanaście źródeł wody i siedemdziesiąt palm"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Wj 15, 27",
      explanation: "W oazie Elim na Synaju znajdowało się dwanaście źródeł wody i siedemdziesiąt palm, dających wytchnienie w trudach wędrówki pustynnej."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Który wódz izraelski pokonał Amalekitów pod Refidim, gdy Mojżesz trzymał ręce wzniesione w modlitwie?",
      options: [
        "Jozue",
        "Aaron",
        "Kaleb",
        "Eleazar"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Wj 17, 1",
      explanation: "W Refidim Mojżesz wyprowadził wodę ze skały, a Jozue pokonał Amalekitów, podczas gdy Mojżesz trzymał ręce wzniesione ku niebu w modlitwie."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Komu arcykapłan Aaron przekazał szaty kapłańskie przed śmiercią na górze Hor?",
      options: [
        "Jozuemu",
        "Swemu synowi Eleazarowi",
        "Kalebowi",
        "Mojżeszowi"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Lb 33, 37",
      explanation: "Na szczycie góry Hor, na granicy ziemi Edom, Aaron przekazał na rozkaz Pana szaty kapłańskie swemu synowi Eleazarowi i tam umarł."
    }
  ],
  joshua: [
    {
      id: 1,
      question: "Jakie było pierwsze ufortyfikowane miasto kananejskie zdobyte przez Jozuego po cudownym przejściu przez rzekę Jordan?",
      options: [
        "Aj",
        "Gibeon",
        "Jerycho",
        "Hazor"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Joz 6, 1-21",
      explanation: "Do zdobycia Jerycha doszło po obejściu murów miasta przez Izraelitów niosących Arkę Przymierza. Po zadęciu w trąby mury runęły na ziemię."
    },
    // DO REDAKCJI
    {
      id: 2,
      question: "Które miasto otrzymał w dziedzictwo zwiadowca Kaleb jako nagrodę za pełną wierność Panu?",
      options: [
        "Sychem",
        "Szilo",
        "Megiddo",
        "Hebron (Kiriat-Arba)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Joz 14, 13-14",
      explanation: "Jozue pobłogosławił Kaleba, syna Jefunnego, i oddał mu w dziedzictwo Hebron ze względu na jego bezgraniczną wierność Panu, Bogu Izraela."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Gdzie całe zgromadzenie synów Izraela ustawiło Namiot Spotkania i rzucało losy dla pozostałych siedmiu pokoleń?",
      options: [
        "W Szilo",
        "W Betel",
        "W Jerychu",
        "W Aroer"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Joz 18, 1",
      explanation: "Zgromadzenie synów Izraela zebrało się w Szilo, ustawiło tam Namiot Spotkania i losowało przed obliczem Pana działy ziemi dla siedmiu pozostałych pokoleń."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Ile łącznie miast ucieczki wyznaczono po obu stronach Jordanu dla ochrony osób winnych nieumyślnego zabójstwa?",
      options: [
        "Trzy miasta",
        "Sześć miast",
        "Dwanaście miast",
        "Czterdzieści osiem miast"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Joz 20, 7",
      explanation: "Wyznaczono sześć miast schronienia: Kedesz w Galilei, Sychem i Hebron na zachód od Jordanu oraz Becer, Ramot i Golan po jego wschodniej stronie."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Ile miast wraz z pastwiskami wydzielono dla synów Lewiego pośród posiadłości synów Izraela?",
      options: [
        "Dwanaście miast",
        "Dwadzieścia cztery miasta",
        "Czterdzieści osiem miast",
        "Siedemdziesiąt miast"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Joz 21, 41",
      explanation: "Wszystkich miast lewickich wydzielonych pośród dziedzictwa synów Izraela było czterdzieści osiem wraz z ich pastwiskami."
    }
  ],
  paul1: [
    {
      id: 1,
      question: "W którym rzymskim i pogańskim mieście Listry poganie uznali Barnabę za Zeusa, a Pawła za Hermesa po cudownym uzdrowieniu kaleki?",
      options: [
        "W Antiochii Syryjskiej",
        "W Pafos na Cyprze",
        "W Perge",
        "W Listrze"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dz 14, 8-18",
      explanation: "Uzdrowienie paralityka sprawiło, że mieszkańcy Listry, mówiący językiem likaońskim, próbowali złożyć apostołom ofiary ze zwierząt, biorąc ich za greckich bogów."
    },
    // DO REDAKCJI
    {
      id: 2,
      question: "W którym mieście uczniów Chrystusa po raz pierwszy nazwano „chrześcijanami” i stamtąd rozesłano Barnabę oraz Szawła?",
      options: [
        "W Antiochii Syryjskiej",
        "W Antiochii Pizydyjskiej",
        "W Salaminie",
        "W Listrze"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 13, 2-3",
      explanation: "Wspólnota w Antiochii Syryjskiej była miejscem, gdzie uczniów po raz pierwszy nazwano chrześcijanami i skąd Duch Święty posłał Barnabę oraz Szawła."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Kto towarzyszył Pawłowi i Barnabie jako pomocnik podczas żeglugi na Cypr i głoszenia Słowa Bożego w synagogach Salaminy?",
      options: [
        "Sylas",
        "Jan Marek",
        "Tymoteusz",
        "Łukasz"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dz 13, 4-5",
      explanation: "Po zejściu do Seleucji i przybyciu do Salaminy na Cyprze Pawłowi i Barnabie towarzyszył jako pomocnik Jan Marek."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Kto w Pafos na zachodnim Cyprze uwierzył po tym, jak sprzeciwiający się apostołom czarnoksiężnik Elimas czasowo oślepł?",
      options: [
        "Setnik Korneliusz",
        "Filozof Dionizy",
        "Prokonsul Sergiusz Paweł",
        "Król Agryppa"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dz 13, 4-6",
      explanation: "W Pafos apostołowie spotkali rzymskiego prokonsula Sergiusza Pawła, którego wiara ugruntowała się po czasowym oślepieniu czarnoksiężnika Elimasa."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Co ustanawiali Paweł i Barnaba w każdym nowo założonym Kościele podczas drogi powrotnej przez te same miasta?",
      options: [
        "Nowe synagogi",
        "Kamienne ołtarze",
        "Kolegium filozofów",
        "Starszych (prezbiterów)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dz 14, 23. 27",
      explanation: "Wracając przez odwiedzone miasta, apostołowie w każdym Kościele wśród modlitw i postów ustanowili uczniom starszych (prezbiterów) i zawierzyli ich Panu."
    }
  ],
  paul2: [
    {
      id: 1,
      question: "W którym greckim mieście intelektualnym Paweł wygłosił mowę na areopagu o 'Nieznanym Bogu'?",
      options: [
        "W Atenach",
        "W Koryncie",
        "W Filippi",
        "W Tesalonice"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 17, 22-34",
      explanation: "Ateny, choć utraciły militarną moc, były stolicą akademicką świata. Mowa Pawła nawiązująca do ołtarza ku 'Nieznanemu Bogu' zyskała sceptyczną reakcję części słuchaczy odkładających rozmowę na później."
    },
    {
      id: 2,
      question: "Gdzie Paweł i Sylas zostali wtrąceni do celi, a ich nocny śpiew hymnów dziękczynnych połączył się z trzęsieniem ziemi uwalniającym więźniów?",
      options: [
        "W Atenach",
        "W Filippi",
        "W Antiochii",
        "W Koryncie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dz 16, 16-40",
      explanation: "Do trzęsienia ziemi doszło w rzymskiej kolonii Filippi, co doprowadziło do cudownego nawrócenia i chrztu przerażonego strażnika więzienia wraz z jego domownikami."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "W którym porcie św. Paweł miał w nocy widzenie z prośbą Macedończyka, otwierające misję ewangelizacyjną w Europie?",
      options: [
        "W Koryncie",
        "W Antiochii Syryjskiej",
        "W Troadzie (Aleksandrii Troas)",
        "W Efezie"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dz 16, 9-10",
      explanation: "W porcie Troada Paweł otrzymał wezwanie macedońskie — nocne widzenie kierujące apostołów z Azji do Europy."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Jak miała na imię handlarka purpurą nawrócona w Filippi, która ugościła apostołów w swoim domu?",
      options: [
        "Pryscylla",
        "Tabita",
        "Marta",
        "Lidia"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dz 16, 14",
      explanation: "Pierwszym nawróceniem w Europie podczas pobytu w Filippi było przyjęcie wiary przez Lidię, zamożną handlarkę purpurą, w której domu powstała wspólnota."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Z jakimi małżonkami wydalonymi z Rzymu Paweł pracował przy wyrobie namiotów podczas 18-miesięcznej posługi w Koryncie?",
      options: [
        "Z Akwilą i Pryscyllą",
        "Z Ananiaszem i Safirą",
        "Z Barnabą i Markiem",
        "Z Zachariaszem i Elżbietą"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 18, 9-11",
      explanation: "W Koryncie Paweł przebywał przez 18 miesięcy, pracując przy wyrobie namiotów z Akwilą i Pryscyllą, wydalonymi wcześniej z Rzymu na mocy edyktu cesarza Klaudiusza."
    }
  ],
  paul3: [
    {
      id: 1,
      question: "Gdzie wybuchły rozruchy złotników z powodu spadku sprzedaży małych świątyń Artemidy wywołanego nauczaniem Pawła?",
      options: [
        "W Milecie",
        "W Efezie",
        "W Jerozolimie",
        "W Troadzie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dz 19, 23-40",
      explanation: "Efez był światowym centrum kultu Artemidy. Kazania Pawła głoszące, że bóstwa uczynione rękami ludzkimi nie są prawdziwe, uderzyły w dochody rzemieślnika Demetriusza i jego cechu."
    },
    // DO REDAKCJI
    {
      id: 2,
      question: "Przez jakie dwie krainy Azji Mniejszej Paweł przeszedł na początku trzeciej podróży lądem, aby umacniać wszystkich uczniów?",
      options: [
        "Przez Cylicję i Pamfilię",
        "Przez Macedonię i Achaję",
        "Przez Galację i Frygię",
        "Przez Cypr i Kretę"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dz 18, 23",
      explanation: "Na początku trzeciej podróży misyjnej Paweł wyruszył z Antiochii lądem, przechodząc kolejno krainę galacką i Frygię oraz umacniając wszystkich uczniów."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Jak długo trwała owocna działalność nauczycielska św. Pawła w Efezie (m.in. w szkole Tyrannosa)?",
      options: [
        "Trzy miesiące",
        "Pół roku",
        "Siedem lat",
        "Dwa lata"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dz 19, 10",
      explanation: "Dwuletnia codzienna działalność Pawła w Efezie sprawiła, że słowo Pańskie potężnie rozprzestrzeniało się i umacniało w całej prowincji Azja."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Przed czym przestrzegał Paweł starszych z Efezu podczas pożegnalnego spotkania w porcie Milet?",
      options: [
        "Przed fałszywymi nauczycielami porównanymi do drapieżnych wilków zagrażających wspólnocie",
        "Przed głodem w Palestynie",
        "Przed burzą na Morzu Jońskim",
        "Przed zamknięciem synagog w Antiochii"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 20, 29",
      explanation: "W mowie pożegnalnej w Milecie, mającej charakter testamentu pasterskiego, Paweł przestrzegał starszych z Efezu przed fałszywymi nauczycielami zagrażającymi jedności i wierze Kościoła."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Jakie fałszywe oskarżenie stało się bezpośrednim zapalnikiem gwałtownych zamieszek i aresztowania Pawła w Świątyni Jerozolimskiej?",
      options: [
        "Oskarżenie o kradzież skarbca świątynnego",
        "Zarzut wprowadzenia poganina (Trofima z Efezu) na wewnętrzny dziedziniec świątyni",
        "Oskarżenie o bunt przeciwko podatkom rzymskim",
        "Odmowa złożenia przysięgi przed prokonsulem"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dz 21, 13",
      explanation: "Zapalnikiem rozruchów i interwencji rzymskiego trybuna w Jerozolimie było fałszywe oskarżenie Pawła o rzekome wprowadzenie poganina (Trofima z Efezu) na wewnętrzny dziedziniec świątyni."
    }
  ],
  nt_events: [
    {
      id: 1,
      question: "Z jakiego miasta w Galilei Józef wyruszył z brzemienną Maryją w posłuszeństwie rozporządzeniu cesarskiemu do Betlejem?",
      options: [
        "Z Kafarnaum",
        "Z Jerycha",
        "Z Nazaretu",
        "Z Damaszku"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Łk 2, 4",
      explanation: "Święta Rodzina wyruszyła z małej wioski Nazaret w Galilei do odległego o ponad 120 kilometrów Betlejem w Judei."
    },
    {
      id: 2,
      question: "Gdzie św. Paweł wygłosił słynne przemówienie nawiązujące do ołtarza poświęconego 'Nieznanemu Bogu'?",
      options: [
        "Na drodze do Damaszku",
        "W Kafarnaum",
        "W Betlejem",
        "Na Areopagu w Atenach"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dz 17, 22-24",
      explanation: "Paweł wygłosił tę rewolucyjną mowę na wzgórzu Areopagu w Atenach, budując genialny most kulturowy z ateńskimi filozofami i poganami."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "W jakiej postaci Duch Boży zstąpił na Jezusa podczas chrztu w wodach rzeki Jordan?",
      options: [
        "W postaci gołębicy",
        "W postaci ognistego rydwanu",
        "W postaci jasnego obłoku",
        "W postaci błyskawicy"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Mt 3, 13-17",
      explanation: "Gdy Jezus wyszedł z wód Jordanu, otworzyły się niebiosa, a Duch Boży zstąpił na Niego jak gołębica."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Co oznacza hebrajska nazwa Kfar Nahum (Kafarnaum), które stało się centrum publicznej misji Jezusa?",
      options: [
        "Dom Chleba",
        "Wioska Pocieszenia",
        "Brama Niebios",
        "Miasto Dawidowe"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Mt 4, 12-17",
      explanation: "Hebrajska nazwa Kafarnaum (Kfar Nahum) oznacza „Wioskę Pocieszenia”; po opuszczeniu Nazaretu Jezus przeniósł tam centrum swojej działalności nad Jeziorem Galilejskim."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Jaka ulica w Damaszku, istniejąca do dziś w strukturze miasta, została wymieniona w Dziejach Apostolskich jako miejsce pobytu Pawła po nawróceniu?",
      options: [
        "Via Maris",
        "Via Dolorosa",
        "Ulica Prosta (Via Recta)",
        "Droga Patriarchów"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dz 9, 1-6",
      explanation: "Po wydarzeniu na drodze do Damaszku Paweł przebywał przy istniejącej do dzisiaj ulicy Prostej (Via Recta)."
    }
  ],
  nt_miracles: [
    {
      id: 1,
      question: "W jakiej miejscowości Jezus dokonał swego pierwszego publicznego 'znaku', przemieniając wodę w wino na weselu?",
      options: [
        "W Betlejem",
        "W Kafarnaum",
        "W Jerozolimie",
        "W Kanie Galilejskiej (Kefr Kenna)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "J 2, 1-11",
      explanation: "Pierwszym cudem Chrystusa, opisanym przez św. Jana, była przemiana wody w wino podczas wesela w Kanie Galilejskiej (identyfikowanej z Kefr Kenna)."
    },
    {
      id: 2,
      question: "Które z jerozolimskich miejsc uzdrowienia, znane z pięciu krużganków, zostało w pełni potwierdzone i odkryte przez nowożytną archeologię chrześcijańską?",
      options: [
        "Sadzawka Bethesda",
        "Sadzawka Siloam",
        "Studnia Jakuba",
        "Potok Cedron"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "J 5, 2",
      explanation: "Sadzawka Bethesda przy Bramie Owiec w Jerozolimie posiadała dokładnie pięć krytych portyków (krużganków), co materialnie i niezaprzeczalnie potwierdziły wykopaliska archeologiczne."
    },
    {
      id: 3,
      question: "Gdzie Jezus spotkał orszak pogrzebowy, litując się i przywracając życie jedynemu synowi ubogiej wdowy?",
      options: [
        "W Kanie Galilejskiej",
        "W Nain",
        "W Tabgha",
        "W Atenach"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Łk 7, 11-15",
      explanation: "Cud wskrzeszenia młodzieńca wydarzył się przy bramie miasteczka Nain w Galilei, na północno-zachodnim stoku góry Moreh."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "W jaki sposób przyjaciele chorego wnieśli paralityka przed Jezusa w Kafarnaum, gdy tłum uniemożliwiał wejście drzwiami?",
      options: [
        "Przez tylne okno ogrodu",
        "Wnieśli go tajnym tunelem wodnym",
        "Odkryli dach nad miejscem pobytu Jezusa i spuścili nosze przez otwór",
        "Zaczekali nocą przy bramie miejskiej"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Mk 2, 1-12",
      explanation: "Nie mogąc przedrzeć się przez tłum, przyjaciele paralityka odkryli dach domu w Kafarnaum i spuścili nosze z chorym prosto przed Jezusa."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Ile pełnych koszów ułomków zebrano w Tabgha po cudownym nakarmieniu pięciu tysięcy ludzi pięcioma chlebami i dwiema rybami?",
      options: [
        "Siedem koszów",
        "Pięć koszów",
        "Trzy kosze",
        "Dwanaście pełnych koszów"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Mt 14, 13-21",
      explanation: "Wszyscy najedli się do sytości z pięciu chlebów i dwóch ryb, a z pozostałych okruchów uczniowie zebrali dwanaście pełnych koszów ułomków."
    }
  ],
  holy_family: [
    {
      id: 1,
      question: "Zgodnie z pismami św. Alfonsa Liguoriego, jak długo mogła trwać i jak daleka była ucieczka Świętej Rodziny przed Herodem do Egiptu?",
      options: [
        "Około 400 mil (ok. 640 km) i 30 dni marszu",
        "Około 50 mil (ok. 80 km) i 3 dni marszu",
        "Około 100 mil (ok. 160 km) i tydzień marszu",
        "Około 1000 mil (ok. 1600 km) i pół roku marszu"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Mt 2, 13-14",
      explanation: "Według pism św. Alfonsa Liguoriego, droga z Judei do Egiptu liczyła około 400 mil (ok. 640 km), co zajmowało około 30 dni wyczerpującego marszu w zimowych trudnych warunkach."
    },
    {
      id: 2,
      question: "Gdzie znajduje się ostatnie bezpośrednie wspomnienie Maryi, Matki Jezusa, w całym kanonie Pisma Świętego?",
      options: [
        "Pod Krzyżem na Golgocie w Ewangelii Jana",
        "W Dziejach Apostolskich, we wspólnocie modlitwy w Wieczerniku",
        "W Ewangelii Łukasza podczas pielgrzymki Paschy",
        "W Drugim Liście św. Pawła do Tymoteusza"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dz 1, 14",
      explanation: "Ostatnia bezpośrednia wzmianka o Maryi w całym kanonie biblijnym znajduje się w Dz 1, 14, gdzie jest wymieniona jako trwająca jednomyślnie na modlitwie z apostołami na samym początku istnienia Kościoła."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Który anioł zwiastował Maryi narodziny Syna Bożego w galilejskim Nazarecie?",
      options: [
        "Archanioł Michał",
        "Archanioł Rafał",
        "Anioł Gabriel",
        "Serafin"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Łk 1, 26-38",
      explanation: "W szóstym miesiącu Bóg posłał anioła Gabriela do galilejskiego miasta Nazaret, do Dziewicy imieniem Maryja, poślubionej Józefowi z rodu Dawida."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Dlaczego po śmierci Heroda Józef, ostrzeżony we śnie, udał się do Galilei i osiadł w Nazarecie zamiast pozostać w Judei?",
      options: [
        "Ponieważ w Betlejem wybuchł pożar",
        "Ponieważ spisy ludności odbywały się tylko w Galilei",
        "Ponieważ w Jerozolimie trwała susza",
        "Ponieważ w Judei panował syn Heroda, Archelaos"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Mt 2, 19-23",
      explanation: "Słysząc, że po śmierci Heroda w Judei rządzi Archelaos, Józef otrzymał we śnie nakaz skierowania się do Galilei i ponownie osiadł z Rodziną w Nazarecie."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Po ilu dniach poszukiwań Józef i Maryja odnaleźli dwunastoletniego Jezusa w Świątyni Jerozolimskiej?",
      options: [
        "Po trzech dniach",
        "Po jednym dniu",
        "Po siedmiu dniach",
        "Po czterdziestu dniach"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Łk 2, 41-52",
      explanation: "Rodzice odnaleźli dwunastoletniego Jezusa w świątyni dopiero po trzech dniach, gdy siedział pośród nauczycieli, przysłuchiwał się im i zadawał pytania."
    }
  ],
  israel_conquests: [
    {
      id: 1,
      question: "W którym roku p.n.e. upadła Samaria pod naporem Asyrii, co zakończyło istnienie królestwa północnego (Izraela)?",
      options: [
        "586 r. p.n.e.",
        "722 r. p.n.e.",
        "63 r. p.n.e.",
        "930 r. p.n.e."
      ],
      correctAnswerIndex: 1,
      biblicalContext: "2 Krl 17, 5-6",
      explanation: "Samaria została zdobyta przez asyryjskie wojska pod wodzą Sargona II w 722 r. p.n.e., co przypieczętowało upadek Państwa Północnego i doprowadziło do masowych deportacji."
    },
    {
      id: 2,
      question: "Które starożytne warowne miasto, będące głównym ośrodkiem koalicji władców północnego Kanaanu, zostało zdobyte i spalone w kampanii Jozuego?",
      options: [
        "Gibeon",
        "Lakisz",
        "Hazor",
        "Ai"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Joz 11, 10-11",
      explanation: "Chasor (Hazor) było niegdyś stolicą wszystkich tych królestw północnego Kanaanu i zostało spalone ogniem przez Jozuego po bitwie nad wodami Merom."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "W jaki sposób mieszkańcy Gibeonu skłonili Izraelitów do zawarcia traktatu pokojowego?",
      options: [
        "Zaproponowali coroczny haracz ze złota",
        "Otworzyli nocą bramy twierdzy i złożyli broń",
        "Przekazali mapę podziemnych tuneli Jerozolimy",
        "Udali posłańców z dalekich krajów w zniszczonych szatach i ze spleśniałym chlebem"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Joz 9 - 10",
      explanation: "Mieszkańcy Gibeonu użyli fortelu: przebrani w zniszczone szaty i zaopatrzeni w spleśniały chleb udawali posłańców z dalekich stron, skłaniając starszyznę do traktatu."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "W którym roku p.n.e. wojska babilońskie Nabuchodonozora zburzyły Jerozolimę i Pierwszą Świątynię po buncie Sedecjasza?",
      options: [
        "586 r. p.n.e.",
        "722 r. p.n.e.",
        "538 r. p.n.e.",
        "63 r. p.n.e."
      ],
      correctAnswerIndex: 0,
      biblicalContext: "2 Krl 25, 1-12",
      explanation: "Po buncie Sedecjasza w 586 r. p.n.e. Babilończycy zburzyli mury Jerozolimy i spalili Pierwszą Świątynię Salomonową, rozpoczynając Niewolę Babilońską."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "W którym miasteczku kapłan Matatiasz podniósł w 166 r. p.n.e. sztandar powstania machabejskiego przeciw despotyzmowi Antiocha IV Epifanesa?",
      options: [
        "W Megiddo",
        "W Modin",
        "W Lakisz",
        "W Samarii"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Mch 2, 1-28",
      explanation: "W 166 r. p.n.e. kapłan Matatiasz wezwał do wierności Prawu w miasteczku Modin, dając sygnał do narodowego zrywu Machabeuszy."
    }
  ],
  apostles_journeys: [
    {
      id: 1,
      question: "Który z apostołów (zwany 'Apostołem Indii') według tradycji zaniósł ewangelię aż na subkontynent indyjski, płynąc do tamtejszego portu Muziris?",
      options: [
        "Św. Szymon Zelota",
        "Św. Jan Ewangelista",
        "Św. Tomasz",
        "Św. Jakub Większy"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "J 20, 24-29",
      explanation: "Tradycja wczesnochrześcijańska oraz tożsamość chrześcijan św. Tomasza w Kerali jednogłośnie wskazują św. Tomasza jako misjonarza, który przyniósł wiarę do Indii około 52 r. po Chr."
    },
    {
      id: 2,
      question: "Z którym miastem prowincji Azja tradycja patrystyczna najsilniej wiąże dojrzałą posługę i śmierć św. Jana Ewangelisty oraz schyłek ziemskiego życia Maryi?",
      options: [
        "Z Aleksandrią",
        "Z rzymskim Salerno",
        "Z Salaminą",
        "Z Efezem"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Ap 1, 9; J 19, 26-27",
      explanation: "Efez był główną bazą św. Jana Ewangelisty na starość. To stamtąd zarządzał gminami chrześcijańskimi i tam – według tradycji – mieszkał wraz z powierzoną jego opiece Matką Bożą."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Co według pism wczesnochrześcijańskich św. Bartłomiej pozostawił w Indiach przed przeniesieniem się do Armenii?",
      options: [
        "Kopię Ewangelii Mateusza w języku hebrajskim",
        "Kamienną stelę przymierza",
        "Srebrny kielich z Wieczernika",
        "List św. Pawła do Rzymian"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "J 1, 45-51; Mt 10, 3",
      explanation: "Według przekazów wczesnochrześcijańskich (zwłaszcza św. Hieronima) św. Bartłomiej głosił wcześniej w Indiach, pozostawiając tam Ewangelię Mateusza po hebrajsku, zanim udał się do Armenii."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Z założeniem jakiego starożytnego patriarchatu w Afryce tradycja łączy posługę św. Marka Ewangelisty około 43 r. po Chr.?",
      options: [
        "Patriarchatu w Kartaginie",
        "Patriarchatu w Aleksandrii",
        "Patriarchatu w Antiochii",
        "Patriarchatu w Jerozolimie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 P 5, 13; Dz 12, 12",
      explanation: "Tradycja kościelna łączy św. Marka, ucznia Piotra i autora najstarszej Ewangelii, z założeniem około 43 r. po Chr. Patriarchatu w Aleksandrii w Egipcie."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "W którym włoskim mieście od X wieku spoczywa według tradycji ciało św. Mateusza Ewangelisty?",
      options: [
        "W Mediolanie",
        "W Wenecji",
        "W Salerno",
        "W Neapolu"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Mt 9, 9; Mt 28, 19",
      explanation: "Ciało św. Mateusza Ewangelisty zostało sprowadzone w X wieku do Salerno we Włoszech, gdzie spoczywa w krypcie miejscowej Katedry."
    }
  ],
  peter_journey: [
    {
      id: 1,
      question: "W okolicach którego starożytnego miasta, u stóp góry Hermon, Piotr wyznał wiarę w Jezusa jako Mesjasza i Syna Boga żywego, otrzymując obietnicę kluczy Królestwa Niebieskiego?",
      options: [
        "Kafarnaum",
        "Antiochia",
        "Joppa",
        "Cezarea Filipowa"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Mt 16, 13-19",
      explanation: "Miało to miejsce pod Cezareą Filipową (dzisiejszy Banias). Tam Jezus zapowiedział, że na Piotrze (Skale) zbuduje swój Kościół."
    },
    {
      id: 2,
      question: "W którym rzymskim porcie, goszcząc u Szymona Garbarza, św. Piotr otrzymał w wizji nakaz nie dzielenia ludzi na czystych i skażonych?",
      options: [
        "W Joppie",
        "W Cezarei Nadmorskiej",
        "W Aleksandrii",
        "W Salerno"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 10, 9-16",
      explanation: "Piotr otrzymał tę rewolucyjną wizję na dachu domu Szymona Garbarza w porcie Joppa (Jafa), tuż przed wezwaniem do domu Korneliusza."
    },
    // DO REDAKCJI
    {
      id: 3,
      question: "Jakie pytanie Zmartwychwstały Jezus zadał Piotrowi trzykrotnie nad brzegiem Jeziora Galilejskiego w Tabha?",
      options: [
        "Pytanie o powód opuszczenia Jezusa w godzinie procesu",
        "Pytanie o to, czy Piotr miłuje Go bardziej niż pozostali uczniowie",
        "Pytanie o to, za kogo tłumy uważają Syna Człowieczego",
        "Pytanie o przyczynę zwątpienia podczas burzy na jeziorze"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "J 21, 15-17",
      explanation: "W Tabha nad Jeziorem Galilejskim Jezus trzykrotnie zapytał Piotra o miłość i oddanie, powierzając mu pasterską troskę o całą wspólnotę uczniów."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Kim był rzymski oficer Korneliusz ochrzczony wraz z domownikami przez św. Piotra w Cezarei Nadmorskiej?",
      options: [
        "Prokonsulem Cypru",
        "Filozofem z Areopagu",
        "Setnikiem kohorty Italskiej",
        "Trybunem z Jerozolimy"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dz 10, 17-48",
      explanation: "Korneliusz był rzymskim setnikiem kohorty Italskiej w Cezarei Nadmorskiej; po zstąpieniu Ducha Świętego na nieochrzczonych pogan Piotr zarządził ich chrzest."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Jaki grecki napis, potwierdzający grób Apostoła, odkryto podczas XX-wiecznych wykopalisk pod ołtarzem głównym Bazyliki św. Piotra w Watykanie?",
      options: [
        "Via Recta",
        "Ebenezer",
        "Mene Tekel",
        "PETROS ENI („Piotr tu jest”)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "1 P 5, 13; J 21, 18-19",
      explanation: "Wykopaliska archeologiczne głęboko pod Bazyliką św. Piotra w Rzymie odsłoniły starożytny grobowiec ze słynnym czerwonym murem z greckim napisem „PETROS ENI” („Piotr tu jest”)."
    }
  ],
  ruth_journey: [
    {
      id: 1,
      question: "Z jakiego powodu rodzina Elimeleka i Noemi opuściła Betlejem w Judzie i udała się do kraju Moabu?",
      options: [
        "Z powodu klęski głodu w Judzie",
        "Z powodu najazdu Filistynów",
        "Z powodu nakazu spisu ludności",
        "Z powodu zarazy"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rt 1, 1",
      explanation: "Księga Rut rozpoczyna się od migracji Elimeleka z rodziną do Moabu wywołanej wielką klęską głodu panującą wówczas w terytorium Judy."
    },
    {
      id: 2,
      question: "Jakie zobowiązanie złożyła Rut Moabitka swojej teściowej Noemi, decydując się na wspólną podróż do Betlejem?",
      options: [
        "Zapowiedź opieki wyłącznie do czasu dotarcia na równinę Jordanu",
        "Złożenie wierności na całe życie, przyjęcie ludu Izraela oraz wiary w Boga Noemi",
        "Przysięgę wykupienia pola zmarłego męża przed sądem moabskim",
        "Obietnicę powrotu do rodzinnego domu w Moabie po zakończeniu żniw"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rt 1, 16",
      explanation: "To wyjątkowe wyznanie lojalności Rut stanowi teologiczne i emocjonalne centrum całej księgi, wskazując na jej głębokie nawrócenie i oddanie."
    },
    {
      id: 3,
      question: "Jaki symboliczny gest pieczętował w starożytnym Izraelu transakcję zrzeczenia się prawa wykupu u bramy miejskiej?",
      options: [
        "Przekazanie złotego pasu starszyźnie",
        "Złożenie podpisu na pergaminowej tablicy",
        "Zdejmowanie i przekazanie sandała drugiemu",
        "Wylanie oliwy na próg wejściowy"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Rt 4, 7-8",
      explanation: "Według dawnego izraelskiego zwyczaju, zrzeczenie się prawa wykupu lub zamiany pieczętowano poprzez publiczne zdjęcie sandała i wręczenie go nabywcy."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Na początku jakich prac rolniczych Noemi i Rut dotarły z Moabu do Betlejem (Efrata)?",
      options: [
        "Na początku winobrania",
        "W porze siewu pszenicy",
        "Podczas zbioru oliwek",
        "Na początku żniw jęczmienia"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rt 1, 22",
      explanation: "Noemi wraz ze swą synową Rut Moabitką przybyły do Betlejem wczesną wiosną, na samym początku żniw jęczmienia."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Jakie imię otrzymał syn Rut i Booza, który został ojcem Jessego i dziadkiem króla Dawida?",
      options: [
        "Obed",
        "Chilion",
        "Machlon",
        "Elimelek"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rt 4, 13-22",
      explanation: "Rut urodziła Boozowi syna, któremu sąsiadki nadały imię Obed; został on ojcem Jessego, ojca króla Dawida."
    }
  ],
  samuel_journey: [
    {
      id: 1,
      question: "W jakim centralnym sanktuarium Izraela młody Samuel dorastał pod okiem arcykapłana Helego i usłyszał słynne wezwanie Boże?",
      options: [
        "W Jerozolimie",
        "W Szilo",
        "W Sychem",
        "W Hebronie"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Sm 3, 1-10",
      explanation: "Samuel dorastał w Szilo, które było głównym centrum religijnym zjednoczonych plemion i miejscem przechowywania Namiotu Spotkania z Arką, zanim zostało zniszczone przez Filistynów."
    },
    {
      id: 2,
      question: "Jak nazywa się pamiątkowy kamień wzniesiony przez Samuela po pokutnym zwycięstwie nad Filistynami pod Mispą?",
      options: [
        "Galeed (Kopiec Świadectwa)",
        "Maccabaeus (Młot)",
        "Ebenezer (Kamień Pomocy)",
        "Betel (Dom Boży)"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "1 Sm 7, 12",
      explanation: "Samuel wzniósł kamień i nazwał go Eben-Haezer (Ebenezer), upamiętniając w ten sposób Bożą pomoc okazaną Izraelowi."
    },
    {
      id: 3,
      question: "Które starożytne miasta wchodziły w skład corocznego, legendarnego objazdu sędziowskiego proroka Samuela?",
      options: [
        "Gaza, Aszkelon, Ekron i Gat",
        "Hebron, Sychem, Samaria i Nazaret",
        "Damaszek, Tyr, Sydon i Cezarea",
        "Betel, Gilgal, Mispa oraz Rama"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "1 Sm 7, 16-17",
      explanation: "Samuel odbywał coroczne podróże sędziowskie na trasie Betel, Gilgal i Mispa, po czym wracał do swojej stałej siedziby w Ramie."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Jakie pouczenie przekazał prorok Samuel w Gilgal wobec nieposłuszeństwa króla Saula?",
      options: [
        "Że posłuszeństwo i uległość woli Bożej są cenniejsze niż składane ofiary ze zwierząt",
        "Że każdy prorok ma pozostać w sanktuarium w Szilo",
        "Że lud powinien wybrać monarchę na wzór sąsiednich plemion",
        "Że kamień Ebenezer jest ważniejszy od Arki Przymierza"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "1 Sm 15, 22",
      explanation: "W Gilgal Samuel ogłosił odrzucenie nieposłusznego Saula, przypominając, że wierne posłuszeństwo Bogu przewyższa wartość samych rytualnych ofiar."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Dlaczego Bóg nakazał Samuelowi w Betlejem nie kierować się wzrostem starszych synów Jessego przy wyborze przyszłego króla?",
      options: [
        "Ponieważ Dawid był najstarszym wojownikiem w rodzie",
        "Ponieważ ludzie oceniają wygląd zewnętrzny, a Bóg patrzy w głąb serca człowieka",
        "Ponieważ Dawid mieszkał najbliżej sanktuarium w Szilo",
        "Ponieważ pozostali bracia nie byli w domu ojca"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Sm 16, 1-13",
      explanation: "W Betlejem Bóg pouczył Samuela, by odrzucił zewnętrzne kryteria wyglądu i wzrostu, gdyż Pan patrzy na serce — i wskazał najmłodszego pasterza Dawida."
    }
  ],
  elijah_journey: [
    {
      id: 1,
      question: "W jakim pogańskim regionie leżała Sarepta, do której został posłany uchodzący przed głodem Eliasz i gdzie dokonał cudu rozmnożenia mąki i oliwy?",
      options: [
        "W terytorium Edomu",
        "W Egipcie nad Deltą Nilu",
        "W Fenicji w pobliżu Sydonu",
        "W Filistynii nad Morzem Śródziemnym"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "1 Krl 17, 9",
      explanation: "Sarepta Sydońska leżała na fenickim wybrzeżu (dzisiejszy Liban), co pokazywało, że miłosierdzie i opieka Boga Izraela wykracza poza granice narodu wybranego."
    },
    {
      id: 2,
      question: "W którym miejscu na Górze Karmel, według archeologii i tradycji chrześcijańskiej, odprawiona została ofiara strawiona przez ogień z nieba?",
      options: [
        "W Kanie Galilejskiej",
        "W sanktuarium Stella Maris",
        "Na Górze Tabor",
        "W El-Muhraqa („miejsce spalenia”)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "1 Krl 18, 20-39",
      explanation: "Lokalna tradycja geograficzno-archeologiczna utożsamia miejsce pojedynku z El-Muhraqa na południowo-wschodnim skraju pasma Karmel, gdzie do dziś wznosi się klasztor karmelitów."
    },
    {
      id: 3,
      question: "W jaki sposób Bóg objawił się zrezygnowanemu Eliaszowi na świętej górze Horeb, wskazując na nowy wymiar intymnej relacji?",
      options: [
        "W szmerze łagodnego powiewu (ciszy)",
        "W niszczycielskim wichrze kruszącym skały",
        "W gwałtownym trzęsieniu ziemi",
        "W palącym, widowiskowym ogniu"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "1 Krl 19, 11-12",
      explanation: "Choć wcześniejszemu objawieniu Mojżesza towarzyszyły spektakularne zjawiska, Eliasz odkrywa niezwykłą bliskość Boga w szmerze łagodnego, intymnego tchnienia ciszy."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Jakie ptaki z Bożego nakazu żywiły Eliasza chlebem i mięsem podczas ukrycia przy potoku Kerit?",
      options: [
        "Gołębice",
        "Kruki",
        "Orły",
        "Jaskółki"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Krl 17, 2-7",
      explanation: "Podczas pobytu w wąwozie potoku Kerit na wschód od Jordanu kruki z Bożego nakazu przynosiły Eliaszowi rano i wieczorem chleb oraz mięso."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "O co poprosił uczeń Elizeusz swojego mistrza Eliasza tuż przed jego wniebowzięciem nad brzegiem Jordanu?",
      options: [
        "O płaszcz arcykapłański z Samarii",
        "O zbudowanie ołtarza na Karmelu",
        "O podwójną część ducha Eliasza",
        "O powrót do Tiszbe w Gileadzie"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "2 Krl 2, 1-18",
      explanation: "Po przejściu rozdzielonych wód Jordanu Elizeusz poprosił Eliasza o podwójną część jego ducha, a po porwaniu mistrza w ognistym rydwanie podjął jego płaszcz jako znak sukcesji."
    }
  ],
  isaiah_journey: [
    {
      id: 1,
      question: "Który zabytek archeologiczny z VIII wieku p.n.e., odkryty w Jerozolimie, potwierdza pośpieszne przygotowywanie umocnień obronnych przeciw Asyryjczykom przed oblężeniem opisanym u Proto-Izajasza?",
      options: [
        "Stela z Tel Dan",
        "Brama Isztar",
        "Sadzawka Betesda",
        "Tunel Ezechiasza i Szeroki Mur (Broad Wall)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Iz 36 - 37; 2 Krl 18-19",
      explanation: "Wykopaliska tzw. Szerokiego Muru o szerokości ponad 7 metrów w Jerozolimie dowodzą gwałtownego wzmacniania murów przez króla Ezechiasza przed asyryjskim najazdem Sennacheryba w 701 r. p.n.e."
    },
    {
      id: 2,
      question: "Z jakim wydarzeniem historyczno-archeologicznym z VI w. p.n.e. biblistyka łączy zapowiedzi Deutero-Izajasza o upadku bóstw Bel i Nebo oraz wyzwoleniu Izraela z niewoli babilońskiej?",
      options: [
        "Ze zdobyciem Babilonu przez perskiego króla Cyrusa i jego słynnym edyktem tolerancyjnym",
        "Z podbojem Egiptu przez Aleksandra Wielkiego",
        "Z najazdem Rzymian pod wodzą Pompejusza",
        "Z odkryciem Kodeksu Hammurabiego"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Iz 40, 1-11; 46, 1-2",
      explanation: "Zdobycie Babilonu w 539 r. p.n.e. przez perskiego króla Cyrusa II Wielkiego i jego tolerancyjny edykt (potwierdzony słynnym Walcem Cyrusa) otworzyły wygnańcom drogę powrotu do ojczyzny, co zapowiadał Deutero-Izajasz."
    },
    {
      id: 3,
      question: "Jaką uniwersalistyczną funkcję przypisuje odbudowywanej świątyni (Drugiej Świątyni) trzeci autor księgi (Trito-Izajasz) pod panowaniem perskim?",
      options: [
        "Ma być wyłączną twierdzą militarną królestwa",
        "Będzie nazwana domem modlitwy dla wszystkich narodów",
        "Ma stać się domem modlitwy wyłącznie dla pokolenia Lewiego",
        "Będzie służyła jako spichlerz zbożowy dla imperium perskiego"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Iz 56, 7; 60, 1-22",
      explanation: "Trito-Izajasz unosi się ponad partykularyzm narodowy, głosząc, że nowa świątynia stanie się otwarta dla cudzoziemców i osób dotąd wykluczonych, zyskując status kosmicznego centrum kultu wszystkich narodów ziemi."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "W jaki sposób serafin oczyścił usta młodego Izajasza podczas wizji chwały Bożej w Świątyni Jerozolimskiej?",
      options: [
        "Wodą ze źródła Gichon",
        "Namaszczeniem oliwą z drzewa oliwnego",
        "Żarzącym się węglem z ołtarza",
        "Gałązką cedrową"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Iz 6, 1-13",
      explanation: "Podczas wizji w Świątyni Jerozolimskiej serafin dotknął ust Izajasza żarzącym się węglem z ołtarza, oczyszczając go przed podjęciem powierzonej mu misji prorockiej."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Która dolina koło Jerycha, dawniej symbol klątwy i grzechu Achana, ma według Trito-Izajasza stać się miejscem wypoczynku dla bydła ludu szukającego Pana?",
      options: [
        "Dolina Arnon",
        "Dolina Hinnoma",
        "Dolina Geraru",
        "Dolina Akor"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Iz 65, 8-16; Joz 7, 24-26",
      explanation: "W końcowej obietnicy odnowy Trito-Izajasz zapowiada, że równina Saron stanie się pastwiskiem dla trzód, a dawna przeklęta Dolina Akor — miejscem wypoczynku dla bydła."
    }
  ],
  noah_journey: [
    {
      id: 1,
      question: "Jakie były przybliżone wymiary arki Noego w przeliczeniu na współczesne miary metryczne?",
      options: [
        "Około 135 metrów długości, 22.5 metra szerokości i 13.5 metra wysokości",
        "Około 50 metrów długości, 10 metrów szerokości i 5 metrów wysokości",
        "Około 300 metrów długości, 100 metrów szerokości i 50 metrów wysokości",
        "Około 210 metrów długości, 45 metrów szerokości i 30 metrów wysokości"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 6, 15",
      explanation: "Wymiary arki podane w łokciach (300 x 50 x 30) odpowiadają w przybliżeniu długości 135 m, szerokości 22,5 m i wysokości 13,5 m, co stanowiło niespotykaną na tamte czasy i niezwykle stabilną konstrukcję pływającą."
    },
    {
      id: 2,
      question: "Na jakim paśmie górskim osiadła arka Noego po uciszeniu wód potopu?",
      options: [
        "Na górze Synaj",
        "W górach Ararat (starożytny region Urartu)",
        "Na górze Nebo",
        "Na górze Tabor"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rdz 8, 4",
      explanation: "Księga Rodzaju wskazuje na góry Ararat (dzisiejsza wschodnia Turcja), które w starożytności utożsamiano z górzystym królestwem Urartu."
    },
    {
      id: 3,
      question: "Jaki liść przyniosła Noemu gołębica wypuszczona z arki, dając dowód na obniżenie się poziomu wód?",
      options: [
        "Listek figowy",
        "Gałązkę palmową",
        "Świeży listek z drzewa oliwnego",
        "Gałązkę cedrową"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Rdz 8, 11",
      explanation: "Gołębica powróciła wieczorem niosąc w dziobie świeży listek oliwny, co oznaczało, że niżej położone doliny, w których rosną drzewa oliwne, zaczęły wysychać sprzyjając odrodzeniu wegetacji."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Ile dni i nocy według przekazu o potopie padał deszcz na ziemię po otwarciu upustów nieba?",
      options: [
        "Siedem dni i siedem nocy",
        "Sto pięćdziesiąt dni i nocy",
        "Trzy dni i trzy noce",
        "Czterdzieści dni i czterdzieści nocy"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Rdz 7, 11-24",
      explanation: "W sześćsetnym roku życia Noego trysnęły źródła wielkiej otchłani i otworzyły się upusty nieba, a deszcz padał na ziemię przez czterdzieści dni i czterdzieści nocy."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "Co Bóg ustanowił na obłokach jako widzialny znak wiecznego przymierza z Noem i całą ziemią po potopie?",
      options: [
        "Łuk tęczy na obłokach",
        "Kamienną stelę na górze Ararat",
        "Słup ognia nad doliną",
        "Gałązkę oliwną na ołtarzu"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 8, 15 - 9, 17",
      explanation: "Po wyjściu z arki i złożeniu ofiary dziękczynnej Bóg zawarł formalne przymierze nietykalności życia, a jego znakiem stała się tęcza na obłokach."
    }
  ],
  daniel: [
    {
      id: 1,
      question: "Z jakiego kruszcu była wykonana głowa posągu w proroczym śnie króla Nabuchodonozora, który objaśnił Daniel?",
      options: [
        "Ze srebra",
        "Ze złota",
        "Z miedzi",
        "Z żelaza"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dn 2, 32.38",
      explanation: "Głowa posągu była ze szczerego złota, co Daniel zinterpretował jako samego króla Nabuchodonozora i jego potężne imperium babilońskie."
    },
    {
      id: 2,
      question: "W jakim mieście lub regionie (starożytnej stolicy Elamu i zimowej rezydencji królów perskich) znajdował się Daniel, gdy miał wizję barana i kozła nad rzeką Ulai?",
      options: [
        "W Babilonie",
        "W Niniwie",
        "W Susie",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Dn 8, 2",
      explanation: "Daniel miał tę wizję w zamku w Susie (dzisiejszy Szusz w Iranie) nad rzeką/kanałem Ulai, która była jedną z kluczowych metropolii imperium perskiego."
    },
    {
      id: 3,
      question: "Jaki tajemniczy napis pojawił się na ścianie pałacu podczas bezbożnej uczty regenta Baltazara, zapowiadając nagły kres królestwa Babilonu?",
      options: [
        "Abba, Ojcze",
        "Eloi, Eloi, lema sabachthani",
        "Sanctus, Sanctus, Sanctus",
        "Mane, Tekel, Phares"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "Dn 5, 25",
      explanation: "Tajemnicza dłoń nakreśliła słowa: Mane, Tekel, Phares. Prorok Daniel wyjaśnił, że oznaczają one policzenie, zważenie i rozdarcie/podział królestwa babilońskiego."
    },
    // DO REDAKCJI
    {
      id: 4,
      question: "Na jakiej równinie koło Babilonu król Nabuchodonozor wzniósł złoty posąg i kazał wrzucić trzech młodzieńców do rozpalonego pieca?",
      options: [
        "Na Równinie Dura",
        "Na Równinie Saron",
        "Na Równinie Jerycha",
        "W Dolinie Akor"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dn 3, 1-30",
      explanation: "Na równinie Dura (południowy wschód od Babilonu) król Nabuchodonozor wzniósł złoty posąg wysokości sześćdziesięciu łokci, a trzej młodzieńcy zostali cudownie ocaleni z ognistego pieca."
    },
    // DO REDAKCJI
    {
      id: 5,
      question: "W jakim kierunku Daniel otwierał okna swojego górnego pokoju i modlił się trzykrotnie w ciągu dnia mimo królewskiego zakazu?",
      options: [
        "W stronę Babilonu",
        "W stronę Jerozolimy",
        "W stronę Niniwy",
        "W stronę Egiptu"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Dn 6, 1-28",
      explanation: "Mimo zakazu króla Dariusza Daniel trzy razy dziennie modlił się na kolanach przy otwartych oknach skierowanych ku Jerozolimie, za co został wrzucony do lwiej jamy i cudownie ocalony."
    }
  ]
};
