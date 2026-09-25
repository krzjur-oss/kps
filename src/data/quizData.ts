export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  biblicalContext: string;
}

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
        "W Betel i Dan",
        "W Samarii i Sychem",
        "W Jerozolimie i Betlejem",
        "W Hebronie i Beer-Szewie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "1 Krl 12, 28-29",
      explanation: "Jeroboam I ustawił złote cielce w Betel (granica południowa) oraz Dan (granica północna), aby powstrzymać lud przed podróżami do świątyni w Jerozolimie."
    },
    {
      id: 3,
      question: "Który król Izraela odkupił wzgórze Szemera i wzniósł na nim miasto Samaria, czyniąc je trwałą stolicą Królestwa Północnego?",
      options: [
        "Omri",
        "Achab",
        "Jehu",
        "Jeroboam II"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "1 Krl 16, 24",
      explanation: "To król Omri, ojciec Achaba i założyciel wybitnej dynastii, wybudował warowną stolicę w Samarii."
    },
    {
      id: 4,
      question: "W którym roku zdobyto Samarię przez siły rządu asyryjskiego, co doprowadziło do ostatecznego wysiedlenia dziesięciu plemion i końca Królestwa Północnego?",
      options: [
        "W 722 roku przed Chr.",
        "W 587 roku przed Chr.",
        "W 931 roku przed Chr.",
        "W 1015 roku przed Chr."
      ],
      correctAnswerIndex: 0,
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
        "W Dotain",
        "W Jerozolimie",
        "W Heliopolis",
        "W Hebronie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 37, 28",
      explanation: "Wydarzenie to miało miejsce w miejscowości Dotain (Dothan), leżącej na północ od Sychem, gdzie bracia paśli stada swego ojca Jakuba."
    },
    {
      id: 2,
      question: "Jakie imię otrzymał Józef od egipskiego faraona po tym, jak mianowano go zarządcą całego kraju?",
      options: [
        "Safnat Paneach",
        "Potifar",
        "Asenat",
        "Abimelek"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 41, 45",
      explanation: "Faraon nadał Józefowi egipskie imię Safnat Paneach, co tradycyjnie oznacza 'Bóg przemawia i żyje' lub 'Odkupiciel świata'."
    },
    {
      id: 3,
      question: "W jakiej żyznej części Egiptu na polecenie faraona i Józefa osiedliła się cała rodzina sędziwego Jakuba?",
      options: [
        "W krainie Goszen (wschodnia Delta Nilu)",
        "W Tebach",
        "W Memfis",
        "Na półwyspie Synaj"
      ],
      correctAnswerIndex: 0,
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
        "W Hebronie, w jaskini Makpela",
        "W krainie Goszen w Egipcie",
        "W Sychem koło studni",
        "W Babilonie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 50, 13",
      explanation: "Ciało Jakuba zostało przeniesione z Egiptu do Hebronu w Kanaanie, aby spocząć w jaskini Makpela u boku jego dziadka Abrahama i ojca Izaaka."
    }
  ],
  gospel: [
    {
      id: 1,
      question: "Gdzie Jezus wygłosił słynne Kazanie na Górze, ustanawiając osiem błogosławieństw?",
      options: [
        "Na Górze Błogosławieństw nad Jeziorem Galilejskim",
        "Na Górze Synaj",
        "W Świątyni Jerozolimskiej",
        "Na Górze Oliwnej"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Mt 5, 1-12",
      explanation: "Kazanie na Górze odbyło się na malowniczym wzgórzu wznoszącym się nad Jeziorem Galilejskim, skąd roztaczał się widok na całą okolicę, co pozwalało zgromadzonym rzeszom dobrze słyszeć słowa Nauczyciela."
    },
    {
      id: 2,
      question: "Gdzie stała się zamiana wody w wino – pierwszy zarejestrowany cud w Ewangelii św. Jana?",
      options: [
        "W Nazarecie",
        "W Kanie Galilejskiej",
        "W Kafarnaum",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 1,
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
    }
  ],
  nations: [
    {
      id: 1,
      question: "Który z synów Noego według tradycji biblijnej dał początek plemionom i narodom południowym (afrykańskim i kananejskim)?",
      options: [
        "Cham",
        "Sem",
        "Jafet",
        "Nimrod"
      ],
      correctAnswerIndex: 0,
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
      explanation: "Nimrod, opisany jako 'pierwszy mocarz na ziemi' i wielki myśliwy, był synem Kusa (Chamyty) i budowniczym potężnych miast takich jak Babel, Erech i Akkad."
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
        "W Beer-szebie",
        "W Hebronie",
        "W Dolinie Geraru",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 26, 23-33",
      explanation: "Słudzy Izaaka dokopali się do studni tego samego dnia, gdy zawarto pokój z Abimelekiem. Stąd nazwa miasta 'Beer-szeba' znacząca 'Studnia Przysięgi' lub 'Studnia Siedmiu'."
    },
    {
      id: 3,
      question: "Nad jaką rzeką (dopływem Jordanu) Jakub zmagał się nocą z aniołem i otrzymał królewskie imię Izrael?",
      options: [
        "Nad potokiem Jabbok (Penuel)",
        "Nad potokiem Cedron",
        "Nad Nilem",
        "Nad Eufratem"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 32, 23-33",
      explanation: "Nocna walka nad potokiem Jabbok w górzystym Gileadzie symbolizowała zmaganie człowieka z Bogiem. Pamiątką tego spotkania jest imię 'Izrael' oraz nazwa miejsca Penuel ('Oblicze Boga')."
    }
  ],
  exodus: [
    {
      id: 1,
      question: "Pod jaką górą Mojżesz rozmawiał z Bogiem w krzewie gorejącym i później odebrał tablice Dekalogu?",
      options: [
        "Góra Synaj (Horeb)",
        "Góra Nebo",
        "Góra Tabor",
        "Góra Syjon"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Wj 3, 1; Wj 19-20",
      explanation: "Góra Synaj (zwana też Horeb) na pustyni Synaj była miejscem najważniejszych teofanii przymierza starotestamentowego."
    },
    {
      id: 2,
      question: "Gdzie zmarł Mojżesz, po tym jak zobaczył z oddali całą Ziemię Obiecaną?",
      options: [
        "Na Górze Nebo",
        "W Jerychu",
        "W Kadesz-Barnea",
        "Na Górze Synaj"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Pwt 34, 1-6",
      explanation: "Mojżesz wstąpił ze stepów Moabu na górę Nebo (w dzisiejszej Jordanii), skąd ujrzał piękną panoramę Kanaanu, po czym zmarł tam zgodnie ze słowem Pana."
    }
  ],
  joshua: [
    {
      id: 1,
      question: "Jakie było pierwsze ufortyfikowane miasto kananejskie zdobyte przez Jozuego po cudownym przejściu przez rzekę Jordan?",
      options: [
        "Jerycho",
        "Aj",
        "Gibeon",
        "Hazor"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Joz 6, 1-21",
      explanation: "Do zdobycia Jerycha doszło po obejściu murów miasta przez Izraelitów niosących Arkę Przymierza. Po zadęciu w trąby mury runęły na ziemię."
    }
  ],
  paul1: [
    {
      id: 1,
      question: "W którym rzymskim i pogańskim mieście Listry poganie uznali Barnabę za Zeusa, a Pawła za Hermesa po cudownym uzdrowieniu kaleki?",
      options: [
        "W Listrze",
        "W Antiochii Syryjskiej",
        "W Pafos na Cyprze",
        "W Perge"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 14, 8-18",
      explanation: "Uzdrowienie paralityka sprawiło, że mieszkańcy Listry, mówiący językiem likaońskim, próbowali złożyć apostołom ofiary ze zwierząt, biorąc ich za greckich bogów."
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
      explanation: "Ateny, choć utraciły militarną moc, były stolicą akademicką świata. Mowa Pawła ołtarzem ku 'Nieznanemu Bogu' zyskała sceptyczną odpowiedź filozofów: 'Posłuchamy cię o tym innym razem'."
    },
    {
      id: 2,
      question: "Gdzie Paweł i Sylas zostali wtrąceni do celi, a ich nocny śpiew hymnów dziękczynnych połączył się z trzęsieniem ziemi uwalniającym więźniów?",
      options: [
        "W Filippi",
        "W Atenach",
        "W Antiochii",
        "W Koryncie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 16, 16-40",
      explanation: "Do trzęsienia ziemi doszło w rzymskiej kolonii Filippi, co doprowadziło do cudownego nawrócenia i chrztu przerażonego strażnika więzienia wraz z jego domownikami."
    }
  ],
  paul3: [
    {
      id: 1,
      question: "Gdzie wybuchły rozruchy złotników z powodu spadku sprzedaży małych świątyń Artemidy wywołanego nauczaniem Pawła?",
      options: [
        "W Efezie",
        "W Milecie",
        "W Jerozolimie",
        "W Troadzie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 19, 23-40",
      explanation: "Efez był światowym centrum kultu Artemidy. Kazania Pawła głoszące, że bóstwa uczynione rękami ludzkimi nie są prawdziwe, uderzyły w dochody rzemieślnika Demetriusza i jego cechu."
    }
  ],
  nt_events: [
    {
      id: 1,
      question: "Z jakiego miasta w Galilei Józef wyruszył z brzemienną Maryją w posłuszeństwie rozporządzeniu cesarskiemu do Betlejem?",
      options: [
        "Z Nazaretu",
        "Z Kafarnaum",
        "Z Jerycha",
        "Z Damaszku"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Łk 2, 4",
      explanation: "Święta Rodzina wyruszyła z małej wioski Nazaret w Galilei do odległego o ponad 120 kilometrów Betlejem w Judei."
    },
    {
      id: 2,
      question: "Gdzie św. Paweł wygłosił słynne przemówienie nawiązujące do ołtarza poświęconego 'Nieznanemu Bogu'?",
      options: [
        "Na Areopagu w Atenach",
        "Na drodze do Damaszku",
        "W Kafarnaum",
        "W Betlejem"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dz 17, 22-24",
      explanation: "Paweł wygłosił tę rewolucyjną mowę na wzgórzu Areopagu w Atenach, budując genialny most kulturowy z ateńskimi filozofami i poganami."
    }
  ],
  nt_miracles: [
    {
      id: 1,
      question: "W jakiej miejscowości Jezus dokonał swego pierwszego publicznego 'znaku', przemieniając wodę w wino na weselu?",
      options: [
        "W Kanie Galilejskiej (Kefr Kenna)",
        "W Betlejem",
        "W Kafarnaum",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 0,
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
        "W Nain",
        "W Kanie Galilejskiej",
        "W Tabgha",
        "W Atenach"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Łk 7, 11-15",
      explanation: "Cud wskrzeszenia młodzieńca wydarzył się przy bramie miasteczka Nain w Galilei, na północno-zachodnim stoku góry Moreh."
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
    }
  ],
  israel_conquests: [
    {
      id: 1,
      question: "W którym roku p.n.e. upadła Samaria under the assault of Assyria, co zakończyło istnienie królestwa północnego (Izraela)?",
      options: [
        "722 r. p.n.e.",
        "586 r. p.n.e.",
        "63 r. p.n.e.",
        "930 r. p.n.e."
      ],
      correctAnswerIndex: 0,
      biblicalContext: "2 Król 17, 5-6",
      explanation: "Samaria została zdobyta przez asyryjskie wojska pod wodzą Sargona II w 722 r. p.n.e., co przypieczętowało upadek Państwa Północnego i doprowadziło do masowych deportacji."
    },
    {
      id: 2,
      question: "Które starożytne potężne miasto zostało zburzone i spalone jako 'głowa wszystkich tych królestw' w kampanii północnej Jozuego?",
      options: [
        "Hazor",
        "Gibeon",
        "Lakisz",
        "Ai"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Joz 11, 10-11",
      explanation: "Hazor było uważane za głowę królestw północnego Kanaanu i zostało spalone ogniem przez Jozuego po bitwie nad wodami Merom."
    }
  ],
  apostles_journeys: [
    {
      id: 1,
      question: "Który z apostołów (zwany 'Apostołem Indii') według tradycji zaniósł ewangelię aż na subkontynent indyjski, płynąc do tamtejszego portu Muziris?",
      options: [
        "Św. Tomasz",
        "Św. Szymon Zelota",
        "Św. Jan Ewangelista",
        "Św. Jakub Większy"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "J 20, 24-29",
      explanation: "Tradycja wczesnochrześcijańska oraz tożsamość chrześcijan św. Tomasza w Kerali jednogłośnie wskazują św. Tomasza jako misjonarza, który przyniósł wiarę do Indii około 52 r. po Chr."
    },
    {
      id: 2,
      question: "Z którym miastem prowincji Azja tradycja patrystyczna najsilniej wiąże dojrzałą posługę i śmierć św. Jana Ewangelisty oraz schyłek ziemskiego życia Maryi?",
      options: [
        "Z Efezem",
        "Z Aleksandrią",
        "Z rzymskim Salerno",
        "Z Salaminą"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Ap 1, 9; J 19, 26-27",
      explanation: "Efez był główną bazą św. Jana Ewangelisty na starość. To stamtąd zarządzał gminami chrześcijańskimi i tam – według tradycji – mieszkał wraz z powierzoną jego opiece Matką Bożą."
    }
  ],
  peter_journey: [
    {
      id: 1,
      question: "W okolicach którego starożytnego miasta, u stóp góry Hermon, Piotr złożył słynne wyznanie wiary („Ty jesteś Mesjasz”), na co Jezus obiecał klucze Królestwa Niebieskiego?",
      options: [
        "Cezarea Filipowa",
        "Kafarnaum",
        "Antiochia",
        "Joppa"
      ],
      correctAnswerIndex: 0,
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
    }
  ],
  ruth_journey: [
    {
      id: 1,
      question: "Z jakiego powodu rodzina Elimeleka i Noemi opuściła Betlejem w Judzie i udała się do kraju Moabu?",
      options: [
        "Z powodu najazdu Filistynów",
        "Z powodu klęski głodu w Judzie",
        "Z powodu nakazu spisu ludności",
        "Z powodu zarazy"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Rt 1, 1",
      explanation: "Księga Rut rozpoczyna się od migracji Elimeleka z rodziną do Moabu wywołanej wielką klęską głodu panującą wówczas w terytorium Judy."
    },
    {
      id: 2,
      question: "Które słynne wyznanie złożyła Rut Moabitka swojej teściowej Noemi decydując o wspólnej podróży do Betlejem?",
      options: [
        "„Choćby wszyscy cię opuścili, ja pozostanę z tobą”",
        "„Gdzie ty pójdziesz, tam ja pójdę... twój lud będzie moim ludem, a twój Bóg będzie moim Bogiem”",
        "„Przysięgam na moją krew, że odkupię ziemię mojego męża”",
        "„Oto ja, służebnica twoja, będę prać i mlić zboże dla ciebie”"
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
      biblicalContext: "1 Sam 3, 1-10",
      explanation: "Samuel dorastał w Szilo, które było głównym centrum religijnym zjednoczonych plemion i miejscem przechowywania Namiotu Spotkania z Arką, zanim zostało zniszczone przez Filistynów."
    },
    {
      id: 2,
      question: "Jak nazywa się pamiątkowy kamień wzniesiony przez Samuela po pokutnym zwycięstwie nad Filistynami pod Mispą?",
      options: [
        "Ebenezer (Kamień Pomocy)",
        "Galeed (Kopiec Świadectwa)",
        "Maccabaeus (Młot)",
        "Betel (Dom Boży)"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "1 Sam 7, 12",
      explanation: "Samuel wzniósł kamień i nazwał go Ebenezer, wyznając z głęboką wdzięcznością: „Aż dotąd pomagał nam Pan”."
    },
    {
      id: 3,
      question: "Które starożytne miasta wchodziły w skład corocznego, legendarnego objazdu sędziowskiego proroka Samuela?",
      options: [
        "Gaza, Aszkelon, Ekron i Gat",
        "Hebron, Sychem, Samaria i Nazaret",
        "Betel, Gilgal, Mispa oraz Rama",
        "Damaszek, Tyr, Sydon i Cezarea"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "1 Sam 7, 16-17",
      explanation: "Samuel odbywał coroczne podróże sędziowskie na trasie Betel, Gilgal i Mispa, po czym wracał do swojej stałej siedziby w Ramie."
    }
  ],
  elijah_journey: [
    {
      id: 1,
      question: "W jakim pogańskim regionie leżała Sarepta, do której został posłany uchodzący przed głodem Eliasz i gdzie dokonał cudu rozmnożenia mąki i oliwy?",
      options: [
        "W terytorium Edomu",
        "W Fenicji w pobliżu Sydonu",
        "W Egipcie nad Deltą Nilu",
        "W Filistynii nad Morzem Śródziemnym"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "1 Król 17, 9",
      explanation: "Sarepta Sydońska leżała na fenickim wybrzeżu (dzisiejszy Liban), co pokazywało, że miłosierdzie i opieka Boga Izraela wykracza poza granice narodu wybranego."
    },
    {
      id: 2,
      question: "W którym miejscu na Górze Karmel, według archeologii i tradycji chrześcijańskiej, odprawiona została ofiara strawiona przez ogień z nieba?",
      options: [
        "W Kanie Galilejskiej",
        "W sanktuarium Stella Maris",
        "W El-Muhraqa („miejsce spalenia”)",
        "Na Górze Tabor"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "1 Król 18, 20-39",
      explanation: "Lokalna tradycja geograficzno-archeologiczna utożsamia miejsce pojedynku z El-Muhraqa na południowo-wschodnim skraju pasma Karmel, gdzie do dziś wznosi się klasztor karmelitów."
    },
    {
      id: 3,
      question: "W jaki sposób Bóg objawił się zrezygnowanemu Eliaszowi na świętej górze Horeb, wskazując na nowy wymiar intymnej relacji?",
      options: [
        "W niszczycielskim wichrze kruszącym skały",
        "W gwałtownym trzęsieniu ziemi",
        "W palącym, widowiskowym ogniu",
        "W szmerze łagodnego powiewu (ciszy)"
      ],
      correctAnswerIndex: 3,
      biblicalContext: "1 Król 19, 11-12",
      explanation: "Choć wcześniejszemu objawieniu Mojżesza towarzyszyły spektakularne zjawiska, Eliasz odkrywa niezwykłą bliskość Boga w szmerze łagodnego, intymnego tchnienia ciszy."
    }
  ],
  isaiah_journey: [
    {
      id: 1,
      question: "Który zabytek archeologiczny z VIII wieku p.n.e., odkryty w Jerozolimie, potwierdza pośpieszne przygotowywanie umocnień obronnych przeciw Asyryjczykom przed oblężeniem opisanym u Proto-Izajasza?",
      options: [
        "Tunel Ezechiasza i Szeroki Mur (Broad Wall)",
        "Stela z Tel Dan",
        "Brama Isztar",
        "Sadzawka Betesda"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Iz 36 - 37; 2 Król 18-19",
      explanation: "Wykopaliska tzw. Szerokiego Muru o szerokości ponad 7 metrów w Jerozolimie dowodzą gwałtownego wzmacniania murów przez króla Ezechiasza przed asyryjskim najazdem Sennacheryba w 701 r. p.n.e."
    },
    {
      id: 2,
      question: "Z jakim wydarzeniem historyczno-archeologicznym z VI w. p.n.e. biblistyka łączy zapowiedzi Deutero-Izajasza o upadku bóstw Bel i Nebo oraz wyzwoleniu Izraela z niewoli babilońskiej?",
      options: [
        "Z podbojem Egiptu przez Aleksandra Wielkiego",
        "Ze zdobyciem Babilonu przez perskiego króla Cyrusa i jego słynnym edyktem tolerancyjnym",
        "Z najazdem Rzymian pod wodzą Pompejusza",
        "Z odkryciem Kodeksu Hammurabiego"
      ],
      correctAnswerIndex: 1,
      biblicalContext: "Iz 40, 1-11; 46, 1-2",
      explanation: "Zdobycie Babilonu w 539 r. p.n.e. przez perskiego króla Cyrusa II Wielkiego i jego tolerancyjny edykt (potwierdzony słynnym Walcem Cyrusa) otworzyły wygnańcom drogę powrotu do ojczyzny, co zapowiadał Deutero-Izajasz."
    },
    {
      id: 3,
      question: "Jaką uniwersalistyczną funkcję przypisuje odbudowywanej świątyni (Drugiej Świątyni) trzeci autor księgi (Trito-Izajasz) pod panowaniem perskim?",
      options: [
        "Ma być wyłączną twierdzą militarną królestwa",
        "Ma stać się domem modlitwy wyłącznie dla pokolenia Lewiego",
        "Będzie nazwana domem modlitwy dla wszystkich narodów",
        "Będzie służyła jako spichlerz zbożowy dla imperium perskiego"
      ],
      correctAnswerIndex: 2,
      biblicalContext: "Iz 56, 7; 60, 1-22",
      explanation: "Trito-Izajasz unosi się ponad partykularyzm narodowy, głosząc, że nowa świątynia stanie się otwarta dla cudzoziemców i osób dotąd wykluczonych, zyskując status kosmicznego centrum kultu wszystkich narodów ziemi."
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
        "W górach Ararat (starożytny region Urartu)",
        "Na górze Synaj",
        "Na górze Nebo",
        "Na górze Tabor"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 8, 4",
      explanation: "Księga Rodzaju wskazuje na góry Ararat (dzisiejsza wschodnia Turcja), które w starożytności utożsamiano z górzystym królestwem Urartu."
    },
    {
      id: 3,
      question: "Jaki liść przyniosła Noemu gołębica wypuszczona z arki, dając dowód na obniżenie się poziomu wód?",
      options: [
        "Świeży listek z drzewa oliwnego",
        "Listek figowy",
        "Gałązkę palmową",
        "Gałązkę cedrową"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Rdz 8, 11",
      explanation: "Gołębica powróciła wieczorem niosąc w dziobie świeży listek oliwny, co oznaczało, że niżej położone doliny, w których rosną drzewa oliwne, zaczęły wysychać sprzyjając odrodzeniu wegetacji."
    }
  ],
  daniel: [
    {
      id: 1,
      question: "Z jakiego kruszcu była wykonana głowa posągu w proroczym śnie króla Nabuchodonozora, który objaśnił Daniel?",
      options: [
        "Ze złota",
        "Ze srebra",
        "Z miedzi",
        "Z żelaza"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dn 2, 32.38",
      explanation: "Głowa posągu była ze szczerego złota, co Daniel zinterpretował jako samego króla Nabuchodonozora i jego potężne imperium babilońskie."
    },
    {
      id: 2,
      question: "W jakim mieście lub regionie (starożytnej stolicy Elamu i zimowej rezydencji królów perskich) znajdował się Daniel, gdy miał wizję barana i kozła nad rzeką Ulai?",
      options: [
        "W Susie",
        "W Babilonie",
        "W Niniwie",
        "W Jerozolimie"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dn 8, 2",
      explanation: "Daniel miał tę wizję w zamku w Susie (dzisiejszy Szusz w Iranie) nad rzeką/kanałem Ulai, która była jedną z kluczowych metropolii imperium perskiego."
    },
    {
      id: 3,
      question: "Jaki tajemniczy napis pojawił się na ścianie pałacu podczas bezbożnej uczty regenta Baltazara, zapowiadając nagły kres królestwa Babilonu?",
      options: [
        "Mane, Tekel, Phares",
        "Abba, Ojcze",
        "Eloi, Eloi, lema sabachthani",
        "Sanctus, Sanctus, Sanctus"
      ],
      correctAnswerIndex: 0,
      biblicalContext: "Dn 5, 25",
      explanation: "Tajemnicza dłoń nakreśliła słowa: Mane, Tekel, Phares. Prorok Daniel wyjaśnił, że oznaczają one policzenie, zważenie i rozdarcie/podział królestwa babilońskiego."
    }
  ]
};
