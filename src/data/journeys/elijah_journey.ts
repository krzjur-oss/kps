import type { Journey } from './types';

export const elijahJourneyJourney: Journey = {
  "id": "elijah_journey",
  "title": "Księga Królewska: Prorok Eliasz",
  "subtitle": "Od potoku Kerit po wóz ognisty",
  "description": "Historia proroka Eliasza, jednej z najbardziej dynamicznych postaci Starego Testamentu, jest ściśle związana z topografią starożytnego Izraela, Fenicji oraz pustyni Synaj. Jego misja, przypadająca na czasy panowania króla Achaba (IX w. p.n.e.), prowadziła go od wyżyn Gileadu, przez nadmorskie pasmo Karmelu, aż po świętą górę Horeb. Przedstawienie tej historii na mapie pozwala dostrzec nie tylko fizyczny dystans, ale i duchową głębię jego zmagań o czystość wiary w Jahwe.",
  "era": "Królestwo Północne - Izrael (IX w. p.n.e.)",
  "mapCenter": [
    31.5,
    35
  ],
  "mapZoom": 8,
  "periods": {
    "elijah_confrontation": {
      "id": "elijah_confrontation",
      "label": "Konfrontacja i Ukrycie",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Początek działalności w Gileadzie, ukrycie przed Achabem przy Potoku Kerit oraz u wdowy w Sarepcie."
    },
    "elijah_triumph": {
      "id": "elijah_triumph",
      "label": "Triumf na Górze Karmel",
      "colorClass": "bg-[#fbf9f4] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Konfrontacja z 450 prorokami Baala na pasmie górskim Karmel i objawienie jedynego Boga Izraela."
    },
    "elijah_horeb_jordan": {
      "id": "elijah_horeb_jordan",
      "label": "Kryzys, Horeb i Jordan",
      "colorClass": "bg-[#fdf9ea] text-[#b48a07] border-[#dcdcc5]",
      "markerBg": "bg-[#b48a07]",
      "markerRing": "ring-yellow-200",
      "textColor": "text-[#b48a07]",
      "description": "Ucieczka przez Beer-Szebę na świętą górę Horeb (Synaj) oraz nadzwyczajne wniebowzięcie nad Jordanem."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wyjście z Tiszbe w Gileadzie",
      "locationName": "Tiszbe (Gilead)",
      "lat": 32.3956,
      "lng": 35.7331,
      "period": "elijah_confrontation",
      "periodLabel": "Konfrontacja i Ukrycie",
      "bibleRef": "1 Krl 17, 1",
      "desc": "Ojczyzna proroka po wschodniej stronie Jordanu, skąd wyrusza z surowym proroctwem suszy do Samarii.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Eliasz („Moim Bogiem jest Jahwe”) pojawia się nagle na arenie dziejów jako Tiszbita, mieszkaniec Gileadu. Kierując się słowem Bożym, staje przed obliczem króla Achaba w Samarii, zapowiadając straszliwą suszę jako karę za wprowadzenie kultu Baala przez królową Izebel.\n\n* **Geografia regionalna:** Gilead (dzisiejsza północno-zachodnia Jordania) był górzystą krainą położoną na wschód od rzeki Jordan. Region ten słynął z surowego klimatu, rozległych lasów dębowych, upraw oliwek oraz tradycyjnego, pasterskiego stylu życia mieszkańców, co ukształtowało ascetyczny profil duchowy Eliasza.\n\n**Czytanie (1 Krl 17, 1):** „Prorok Eliasz z Tiszbe w Gileadzie rzekł do Achaba: «Na życie Pana, Boga Izraela, któremu służę! Nie będzie w tych latach ani rosy, ani deszczu, dopóki nie powiem».”",
      "biblicalText": "**1** Prorok Eliasz z Tiszbe w Gileadzie rzekł do Achaba: Na życie Pana, Boga Izraela, któremu służę! Nie będzie w tych latach ani rosy, ani deszczu, dopóki nie powiem.",
      "iconName": "Volume2",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Ukrycie przy Potoku Kerit",
      "locationName": "Wadi Cherith (Wadi el-Yabis)",
      "lat": 32.3333,
      "lng": 35.6333,
      "period": "elijah_confrontation",
      "periodLabel": "Konfrontacja i Ukrycie",
      "bibleRef": "1 Krl 17, 2-7",
      "desc": "Cudowne schronienie w głębokim wąwozie, gdzie Eliasz pije wodę z potoku i jest karmiony przez kruki.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Bóg nakazuje Eliaszowi ukryć się przed gniewem króla Achaba przy potoku Kerit, położonym na wschód od Jordanu. Tam prorok doświadcza nadzwyczajnego zaopatrzenia: rano i wieczorem kruki przynoszą mu chleb oraz mięso, a wodę czerpie bezpośrednio z płynącego potoku, aż ten wysycha z powodu wszechobecnej suszy.\n\n* **Analiza topograficzna:** Wadi Cherith (utożsamiany najczęściej z Wadi el-Yabis w Gileadzie) to stromy, głęboki, skalisty wąwóz z wieloma naturalnymi jaskiniami i gęstą roślinnością. Zapewniał on idealną, naturalną kryjówkę i schronienie przed pościgiem królewskich wojsk.\n\n**Czytanie (1 Krl 17, 3-4):** „«Odejdź stąd i udaj się na wschód, aby ukryć się przy potoku Kerit, który jest na wschód od Jordanu. Wodę będziesz pił z potoku, krukom zaś kazałem, żeby cię tam żywiły».”",
      "biblicalText": "**2** Potem Pan skierował do niego to słowo: **3** Odejdź stąd i udaj się na wschód, aby ukryć się przy potoku Kerit, który jest na wschód od Jordanu. **4** Wodę będziesz pił z potoku, krukom zaś kazałem, żeby cię tam żywiły. **5** Poszedł więc, aby uczynić według rozkazu Pańskiego, i podążył, żeby zamieszkać przy potoku Kerit na wschód od Jordanu. **6** A kruki przynosiły mu rano chleb i mięso wieczorem, wodę zaś pił z potoku. **7** Lecz po pewnym czasie potok wysechł, gdyż w kraju nie padał deszcz.",
      "iconName": "Droplet",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Misja w Sarepcie Sydońskiej",
      "locationName": "Sarepta (dzisiejszy Liban)",
      "lat": 33.435,
      "lng": 35.298,
      "period": "elijah_confrontation",
      "periodLabel": "Konfrontacja i Ukrycie",
      "bibleRef": "1 Krl 17, 8-24",
      "desc": "Pobyt w pogańskiej Fenicji. Cud rozmnożenia mąki i oliwy w naczyniu oraz wskrzeszenie syna ubogiej wdowy.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Słowo Pańskie nakazuje Eliaszowi udać się do Sarepty w terytorium Sydonu (Fenicja). Spotyka tam skrajnie ubogą wdowę zbierającą drewno i prosi ją o wodę oraz kawałek chleba. Kobieta wyznaje, że ma jedynie garść mąki i odrobinę oliwy. Prorok zapowiada nieustające zaopatrzenie: dzban mąki nie wyczerpie się, a baryłka oliwy nie opróżni, dopóki deszcz nie spadnie na ziemię. Jakiś czas później synek wdowy umiera, a Eliasz przez modlitwę przywraca mu życie.\n\n* **Perspektywa teologiczna:** Wybór fenickiego państwa-miasta Sarepty (dzisiejszy Sarafand w południowym Libanie) leżącego w samym sercu kultu Baala udowadnia, że panowanie i miłosierdzie Boga Izraela przekracza granice polityczno-etniczne narodu wybranego.\n\n**Czytanie (1 Krl 17, 14):** „Bo tak mówi Pan, Bóg Izraela: «Dzban mąki nie wyczerpie się i baryłka oliwy nie opróżni się aż do dnia, w którym Pan spuści deszcz na ziemię».”",
      "biblicalText": "**8** Wówczas Pan skierował do niego to słowo: **9** Wstań! Idź do Sarepty koło Sydonu i tam będziesz mógł zamieszkać, albowiem kazałem tam pewnej wdowie, aby cię żywiła. **10** Wtedy wstał i zaraz poszedł do Sarepty. Kiedy wchodził do bramy tego miasta, pewna wdowa zbierała tam sobie drwa. Zawołał ją i powiedział: Daj mi, proszę, trochę wody w naczyniu, abym się napił. **11** Ona zaś zaraz poszła, aby jej nabrać, ale zawołał za nią i rzekł: Weź, proszę, dla mnie i kromkę chleba! **12** Na to odrzekła: Na życie Pana, Boga twego! Już nie mam pieczywa – tylko garść mąki w dzbanie i trochę oliwy w baryłce. Właśnie zbieram kilka kawałków drewna i kiedy przyjdę, przyrządzę sobie i memu synowi [strawę]. Zjemy to, a potem pomrzemy. **13** Eliasz zaś jej powiedział: Nie bój się! Idź, zrób, jak rzekłaś; tylko najpierw zrób z tego mały podpłomyk dla mnie i przynieś mi! A sobie i swemu synowi zrobisz potem. **14** Bo tak mówi Pan, Bóg Izraela: Dzban mąki nie wyczerpie się i baryłka oliwy nie opróżni się aż do dnia, w którym Pan spuści deszcz na ziemię. **15** Poszła więc i zrobiła, jak Eliasz powiedział, a potem zjadł on i ona oraz jej syn, i tak było co dzień. **16** Dzban mąki nie wyczerpał się i baryłka oliwy nie opróżniła się, zgodnie z obietnicą, którą Pan wypowiedział przez Eliasza. **17** Po tych wydarzeniach zachorował syn tej kobiety będącej głową rodziny. Niebawem jego choroba tak bardzo się wzmogła, że przestał oddychać. **18** Wówczas powiedziała ona Eliaszowi: Czego ty, mężu Boży, chcesz ode mnie? Czy po to przyszedłeś do mnie, aby mi przypomnieć moją winę i przyprawić o śmierć mego syna? **19** Na to Eliasz jej odpowiedział: Daj mi twego syna! Następnie, wziąwszy go z jej łona, zaniósł go do górnej izby, gdzie sam mieszkał, i położył go na swoim łóżku. **20** Potem, wzywając Pana, rzekł: O Panie, Boże mój! Czy nawet na wdowę, u której zamieszkałem, sprowadzasz nieszczęście, dopuszczając śmierć jej syna? **21** Później trzykrotnie rozciągnął się na dziecku i znów wzywając Pana, rzekł: O Panie, Boże mój! Błagam cię, niech dusza tego dziecka wróci do niego! **22** Pan zaś wysłuchał wołania Eliasza, gdyż dusza dziecka powróciła do niego, a ono ożyło. **23** Wówczas Eliasz wziął dziecko i zniósł z górnej izby tego domu, i zaraz oddał je matce. Następnie Eliasz rzekł: Patrz, syn twój żyje! **24** A wtedy ta kobieta powiedziała do Eliasza: Teraz już wiem, że naprawdę jesteś mężem Bożym i słowo Pańskie na twoich ustach jest prawdą.",
      "iconName": "Award",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Powrót i Spotkanie w Samarii",
      "locationName": "Samaria",
      "lat": 32.2772,
      "lng": 35.1906,
      "period": "elijah_triumph",
      "periodLabel": "Triumf na Górze Karmel",
      "bibleRef": "1 Krl 18, 1-19",
      "desc": "Konfrontacja z Achabem i wezwanie do wielkiego publicznego rozstrzygnięcia na górze Karmel.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po trzech latach suszy Eliasz powraca na wezwanie Boga do Izraela. Po drodze spotyka bogobojnego zarządcę pałacu Obadiasza, który ukrywał przed Izebel stu proroków Jahwe. Następnie Eliasz konfrontuje się z samym królem Achabem, który nazywa go burzycielem Izraela. Prorok odrzuca oskarżenie i wzywa do zgromadzenia całego ludu oraz 450 proroków Baala i 400 proroków Aszery na górze Karmel.\n\n* **Rys historyczny:** Samaria była ufortyfikowaną i luksusową stolicą Północnego Królestwa Izraela zbudowaną przez króla Omriego. Słynęła z wspaniałego pałacu zdobionego kością słoniową i rozwiniętej infrastruktury, ale stała się też centrum pogańskiej apostazji.\n\n**Czytanie (1 Krl 18, 17-18):** „Gdy Achab zobaczył Eliasza, powiedział mu: «To ty jesteś ten dręczyciel Izraela!» A on mu odrzekł: «Nie ja dręczę Izraela, ale właśnie ty i ród twego ojca waszym porzucaniem przykazań Pańskich, a ponadto ty poszedłeś za Baalami».”",
      "biblicalText": "**1** Po upływie wielu dni, w trzecim roku, Pan skierował do Eliasza to słowo: Idź, pokaż się Achabowi, albowiem ześlę deszcz na ziemię. **2** Poszedł więc Eliasz, aby pokazać się Achabowi, a wtedy w Samarii panował głód. **3** Achab wezwał Obadiasza, zarządcę pałacu. A Obadiasz odznaczał się wielką bojaźnią Pańską, **4** bo gdy Izebel tępiła proroków Pańskich, wówczas Obadiasz zaopiekował się stu prorokami, ukrył ich po pięćdziesięciu w grocie i żywił ich chlebem i wodą. **5** Otóż Achab powiedział do Obadiasza: Ruszaj przez kraj w kierunku wszystkich wód i do wszystkich potoków. Może gdzieś znajdziemy trawę, to wyżywimy konie i muły i nie zamorzymy bydła. **6** Potem podzielili między siebie kraj, aby go obejść. Achab poszedł osobno jedną drogą. Obadiasz zaś poszedł osobno drugą drogą. **7** Kiedy Obadiasz był w drodze, zdarzyło się, że właśnie spotkał go Eliasz. A on go poznał i padłszy na twarz, powiedział: Czyś to ty, panie mój, Eliaszu? **8** Eliasz mu odpowiedział: Ja. Idź, powiedz swemu panu: Oto jest Eliasz. **9** Obadiasz zaś rzekł: Czym zgrzeszyłem, że wydajesz twego sługę na śmierć z ręki Achaba? **10** Na życie Pana, Boga twego! Nie ma narodu ani królestwa, do którego by nie posłał mój pan, aby cię odszukać. Gdy zaś powiedziano: Nie ma, to kazał przysięgać każdemu królestwu i każdemu narodowi, że ciebie nie można znaleźć. **11** Ty zaś teraz mówisz: Idź, powiedz twemu panu: Oto jest Eliasz. **12** Przecież może się zdarzyć, że kiedy ja odejdę od ciebie, to tchnienie Pańskie uniesie ciebie, nie wiem dokąd. Gdy zaś przyjdę powiedzieć Achabowi, a on cię nie znajdzie, to wówczas może mnie zabić! A wszak twój sługa boi się Pana od swojej młodości. **13** Czyż nie oznajmiono memu panu, co uczyniłem, kiedy Izebel zabijała proroków Pańskich? Jak wówczas ukryłem stu ludzi spośród proroków Pańskich, po pięćdziesięciu w grocie, i żywiłem ich chlebem i wodą. **14** A ty teraz mówisz: Idź, powiedz twemu panu: Oto jest Eliasz! Ależ on mnie zabije! **15** Na to Eliasz odpowiedział: Na życie Pana Zastępów, któremu służę, na pewno dziś mu się pokażę. **16** Obadiasz więc poszedł naprzeciw Achaba, zaraz go zawiadomił. Achab zaś poszedł naprzeciw Eliasza. **17** Gdy Achab zobaczył Eliasza, powiedział mu: To ty jesteś ten dręczyciel Izraela! **18** A on mu odrzekł: Nie ja dręczę Izraela, ale właśnie ty i ród twego ojca waszym porzucaniem przykazań Pańskich, a ponadto ty poszedłeś za Baalami. **19** Teraz więc wydaj rozkaz, aby zgromadzono przy mnie całego Izraela na górze Karmel, a także czterystu pięćdziesięciu proroków Baala oraz czterystu proroków Aszery, stołowników Izebel.",
      "iconName": "Shield",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Pojedynek na Górze Karmel",
      "locationName": "Góra Karmel (El-Muhraqa)",
      "lat": 32.6739,
      "lng": 35.0861,
      "period": "elijah_triumph",
      "periodLabel": "Triumf na Górze Karmel",
      "bibleRef": "1 Krl 18, 20-46",
      "desc": "Cudowny ogień z nieba trawiący zroszony ołtarz. Usunięcie kapłanów czczych bóstw i nadejście upragnionego deszczu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Na szczycie pasma Karmelu dochodzi do wielkiego starcia. Prorocy Baala przez cały dzień bezskutecznie tańczą i ranią się wokół swojego ołtarza. Pod wieczór Eliasz naprawia zniszczony ołtarz Jahwe złożony z dwunastu kamieni, nakazuje zalać ofiarę wodą i modli się żarliwie. Wtedy z nieba spada gwałtowny ogień Boży, trawiąc drwa, kamienie, ziemię i wodę w rowie. Lud upada na twarz, wołając: „Naprawdę Pan jest Bogiem!”. Następnie spływa ulewny deszcz, kończący wieloletnią suszę.\n\n* **Geografia i kult:** Pasmo Karmelu (dzisiejsze sanktuarium rzymskokatolickie Stella Maris oraz położone na południowym wschodzie pasma El-Muhraqa czyli „miejsce spalenia”) stanowiło granicę między Izraelem a pogańską Fenicją i było tradycyjnym miejscem składania ofiar ze względu na obfite opady i stałą, gęstą zieleń.\n\n**Czytanie (1 Krl 18, 39):** „Cały lud to ujrzał i padł na twarz, a potem rzekł: «Naprawdę Pan jest Bogiem! Naprawdę Pan jest Bogiem!»”",
      "biblicalText": "**20** Achab rozesłał polecenie wszystkim Izraelitom i zgromadził proroków na górze Karmel. **21** Wówczas Eliasz przybliżył się do całego ludu i rzekł: Jak długo będziecie chwiać się na obie strony? Jeżeli Jahwe jest [prawdziwym] Bogiem, to Jemu służcie, a jeżeli Baal, to służcie jemu! Na to nie odpowiedzieli mu ani słowa. **22** Wtedy Eliasz przemówił do ludu: Tylko ja sam ocalałem jako prorok Pański, proroków zaś Baala jest czterystu pięćdziesięciu. **23** Wobec tego niech nam dadzą dwa młode cielce. Oni niech wybiorą sobie jednego cielca i porąbią go oraz niech go umieszczą na drwach, ale ognia niech nie podkładają! Ja zaś oprawię drugiego cielca oraz umieszczę na drwach i też ognia nie podłożę. **24** Potem wy będziecie wzywać imienia waszego boga, a następnie ja będę wzywać imienia Pana, aby się okazało, że ten Bóg, który odpowie ogniem, jest [naprawdę] Bogiem. Cały lud, odpowiadając na to, zawołał: Dobry pomysł! **25** Eliasz więc rzekł do proroków Baala: Wybierzcie sobie jednego młodego cielca i zacznijcie pierwsi, bo was jest więcej. Następnie wzywajcie imienia waszego boga, ale ognia nie podkładajcie! **26** Wzięli więc cielca i oprawili go, a potem wzywali imienia Baala od rana aż do południa, wołając: O Baalu, odpowiedz nam! Ale nie było ani głosu, ani odpowiedzi. Zaczęli więc tańczyć, przyklękając przy ołtarzu, który przygotowali. **27** Kiedy zaś nastało południe, Eliasz szydził z nich, mówiąc: Wołajcie głośniej, bo to bóg! Więc może jest zamyślony albo zajęty, albo udaje się w drogę. Może on śpi, więc niech się obudzi! **28** Potem wołali głośniej i kaleczyli się według swojego zwyczaju mieczami oraz oszczepami, aż się pokrwawili. **29** Kiedy już południe minęło, oni jeszcze prorokowali aż do czasu składania ofiary pokarmowej. Ale nie było ani głosu, ani odpowiedzi, ani też dowodu uwagi. **30** Wreszcie Eliasz przemówił do ludu: Przybliżcie się do mnie! A oni przybliżyli się do niego. Po czym naprawił rozwalony ołtarz Pański. **31** Eliasz wziął dwanaście kamieni według liczby pokoleń potomków Jakuba, któremu Pan powiedział: Imię twoje będzie Izrael. **32** Następnie ułożył kamienie na kształt ołtarza ku czci Pana i wykopał dokoła ołtarza rów o pojemności dwóch sea ziarna. **33** Potem ułożył drwa i porąbawszy młodego cielca, położył go na tych drwach **34** i rozkazał: Napełnijcie cztery dzbany wodą i wylejcie na całopalenie oraz na drwa! Potem polecił: Wykonajcie to drugi raz! Oni zaś to wykonali. I znów nakazał: Wykonajcie trzeci raz! **35** Oni zaś wykonali to po raz trzeci, aż woda oblała ołtarz dokoła i napełniła też rów. **36** Następnie w porze składania ofiary pokarmowej prorok Eliasz wystąpił i rzekł: O Panie, Boże Abrahama, Izaaka oraz Izraela! Niech dziś będzie wiadomo, że Ty jesteś Bogiem w Izraelu, a ja, Twój sługa, na Twój rozkaz to wszystko uczyniłem. **37** Wysłuchaj mnie, o Panie! Wysłuchaj, aby ten lud zrozumiał, że Ty, o Panie, jesteś Bogiem i Ty znów nawracasz ich serca. **38** A wówczas spadł ogień od Pana i strawił żertwę i drwa oraz kamienie i muł, jak i też pochłonął wodę z rowu. **39** Cały lud to ujrzał i padł na twarz, a potem rzekł: Naprawdę Pan jest Bogiem! Naprawdę Pan jest Bogiem! **40** Eliasz zaś im rozkazał: Chwytajcie proroków Baala! Niech żaden z nich nie ujdzie! Zaraz więc ich schwytali. Eliasz zaś sprowadził ich nad potok Kiszon i tam ich wytracił. **41** Potem Eliasz powiedział Achabowi: Idź! Jedz i pij, bo słyszę odgłos deszczu. **42** Achab zatem poszedł jeść i pić, a Eliasz wszedł na szczyt Karmelu i pochyliwszy się ku ziemi, wtulił twarz między kolana. **43** Potem powiedział swemu słudze: Podejdź no, spójrz w stronę morza! On podszedł, spojrzał i wnet powiedział: Nie ma nic! Na to mu odrzekł: Wracaj siedem razy! **44** Za siódmym razem [sługa] powiedział: Oto obłok mały jak dłoń człowieka podnosi się z morza! Wtedy mu rozkazał: Idź, powiedz Achabowi: Zaprzęgaj i odjeżdżaj, aby cię deszcz nie zaskoczył. **45** Niebawem chmury oraz wiatr zaciemniły niebo i spadła ulewa, więc Achab wsiadł na wóz i udał się do Jizreel. **46** A ręka Pańska wspomogła Eliasza, by przepasawszy swe biodra, pobiegł przed Achabem w kierunku Jizreel.",
      "iconName": "Flame",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Ucieczka do Beer-Szeby",
      "locationName": "Beer-Szeba",
      "lat": 31.2447,
      "lng": 34.7958,
      "period": "elijah_horeb_jordan",
      "periodLabel": "Kryzys, Horeb i Jordan",
      "bibleRef": "1 Krl 19, 1-8",
      "desc": "Ucieczka przed gniewem królowej Izebel na skraj królestwa Judy. Odpoczynek pod krzewem janowca i umocnienie przez anioła.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rozwścieczona zgładzeniem kapłanów Baala królowa Izebel poprzysięga Eliaszowi śmierć. Przerażony prorok ucieka na południe na terytorium królestwa Judy do Beer-Szeby. Zostawia tam sługę, a sam idzie na pustynię. Zupełnie załamany, kładzie się pod krzewem janowca i prosi Boga o śmierć, mówiąc: „Wielki już czas, o Panie!”. Anioł dwukrotnie budzi go, przynosząc upieczony na gorących kamieniach chleb oraz dzban wody. Posilony tym pokarmem, wędruje przez 40 dni i nocy aż do góry Horeb.\n\n* **Przestrzeń geograficzna:** Beer-Szeba była historyczną, wysuniętą najbardziej na południe oazą biblijnej ziemi Kanaan, wyznaczającą „bramę” do dziczy negewskiej i pustyni Synaj.\n\n**Czytanie (1 Krl 19, 4):** „...a sam o jeden dzień drogi odszedł na pustynię. Przyszedłszy, usiadł pod jednym z janowców i pragnąc umrzeć, powiedział: «Wielki już czas, o Panie! Zabierz moje życie, bo nie jestem lepszy od moich przodków».”",
      "biblicalText": "**1** Kiedy Achab opowiedział Izebel wszystko, co Eliasz uczynił, i jak pozabijał mieczem proroków, **2** wtedy Izebel wysłała do Eliasza posłańca, aby powiedział: Niech to sprawią bogowie i tamto dorzucą, jeśli nie zrobię jutro z twoim życiem [tak], jak [się stało] z życiem każdego z nich. **3** Widząc to, Eliasz powstał i ratując się ucieczką, przyszedł do Beer-Szeby w Judzie i tam zostawił swego sługę, **4** a sam o jeden dzień drogi odszedł na pustynię. Przyszedłszy, usiadł pod jednym z janowców i pragnąc umrzeć, powiedział: Wielki już czas, o Panie! Zabierz moje życie, bo nie jestem lepszy od moich przodków. **5** Po czym położył się pod jednym z janowców i zasnął. A oto anioł, trącając go, powiedział mu: Wstań, jedz! **6** Eliasz spojrzał, a oto przy jego głowie podpłomyk i dzban z wodą. Zjadł więc i wypił, i znów się położył. **7** Ponownie anioł Pański wrócił i trącając go, powiedział: Wstań, jedz, bo przed tobą długa droga. **8** Powstawszy zatem, zjadł i wypił. Następnie umocniony tym pożywieniem szedł czterdzieści dni i czterdzieści nocy aż do Bożej góry Horeb.",
      "iconName": "Droplet",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Szmer Łagodnego Powiewu na Horebie",
      "locationName": "Góra Horeb (Synaj)",
      "lat": 28.5392,
      "lng": 33.975,
      "period": "elijah_horeb_jordan",
      "periodLabel": "Kryzys, Horeb i Jordan",
      "bibleRef": "1 Krl 19, 9-18",
      "desc": "Spotkanie z Bogiem w jaskini. Bóg nie objawia się w potężnym wichrze, trzęsieniu ziemi czy ogniu, lecz w ciszy i łagodnym powiewie.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Eliasz przybywa na górę Horeb i chroni się w grocie. Bóg nakazuje mu wyjść, gdyż ma nastąpić objawienie majestatu Pana. Przechodzi gwałtowna wichura łamiąca skały, potem następuje trzęsienie ziemi i ogień, ale w żadnym z tych zjawisk nie ma Pana. Po ogniu następuje „szmer łagodnego powiewu” (hebr. *kol demama dakkah*). Słysząc go, zasłania twarz płaszczem i staje u wejścia. Bóg odnawia jego misję, nakazując mu namaścić Hazaela na króla Aramu, Jehu na króla Izraela i Elizeusza na swego następcę.\n\n* **Korelacja z Mojżeszem:** Wybór góry Horeb na Synaju nawiązuje wprost do objawienia Prawa Mojżeszowi w tym samym miejscu. Eliasz jako prorok ognia odkrywa, że Bóg spotyka człowieka w łagodnej ciszy, cierpliwości i intymnym dialogu serca.\n\n**Czytanie (1 Krl 19, 12-13):** „Po trzęsieniu ziemi powstał ogień: Pana nie było w ogniu. A po tym ogniu – szmer łagodnego powiewu. Kiedy tylko Eliasz go usłyszał, zasłoniwszy twarz płaszczem, wyszedł i stanął przy wejściu do groty.”",
      "biblicalText": "**9** Tam wszedł do pewnej groty, gdzie przenocował. Wtedy Pan skierował do niego słowo i przemówił: Co ty tu robisz, Eliaszu? **10** A on odpowiedział: Żarliwością zapłonąłem o Pana, Boga Zastępów, gdyż Izraelici opuścili Twoje przymierze, rozwalili Twoje ołtarze, a Twoich proroków zabili mieczem. Tak że ja sam tylko zostałem, a oni godzą jeszcze i na moje życie. **11** Wtedy rzekł: Wyjdź, aby stanąć na górze wobec Pana! A oto Pan przechodził. Gwałtowna wichura rozwalająca góry i druzgocąca skały [szła] przed Panem; ale Pana nie było w wichurze. A po wichurze – trzęsienie ziemi: Pana nie było w trzęsieniu ziemi. **12** Po trzęsieniu ziemi powstał ogień: Pana nie było w ogniu. A po tym ogniu – szmer łagodnego powiewu. **13** Kiedy tylko Eliasz go usłyszał, zasłoniwszy twarz płaszczem, wyszedł i stanął przy wejściu do groty. A wtedy rozległ się głos mówiący do niego: Co ty tu robisz, Eliaszu? **14** Eliasz odpowiedział: Żarliwością zapłonąłem o Pana, Boga Zastępów, gdyż Izraelici opuścili Twoje przymierze, rozwalili Twoje ołtarze, a Twoich proroków zabili mieczem. Tak że ja sam tylko zostałem, a oni godzą jeszcze i na moje życie. **15** Wtedy Pan rzekł do niego: Idź, wracaj swoją drogą ku pustyni Damaszku. A kiedy tam przybędziesz, namaścisz Chazaela na króla Aramu. **16** Później namaścisz Jehu, syna Nimsziego, na króla Izraela. A wreszcie Elizeusza, syna Szafata z Abel-Mechola, namaścisz na proroka po tobie. **17** A stanie się tak: uratowanego przed mieczem Chazaela zabije Jehu, a uratowanego przed mieczem Jehu zabije Elizeusz. **18** Zostawię jednak w Izraelu siedem tysięcy takich, których kolana nie ugięły się przed Baalem i których usta go nie ucałowały.",
      "iconName": "Compass",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Wniebowzięcie Eliasza nad Jordanem",
      "locationName": "Potok Jordan",
      "lat": 31.8502,
      "lng": 35.5395,
      "period": "elijah_horeb_jordan",
      "periodLabel": "Kryzys, Horeb i Jordan",
      "bibleRef": "2 Krl 2, 1-18",
      "desc": "Rozdzielenie wód Jordanu uderzeniem płaszcza. Ognisty rydwan i wicher unoszący wielkiego proroka na oczach Elizeusza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ziemska ścieżka Eliasza dobiega kresu. Wędrując z Gilgal do Betel, Jerycha i nad brzegi rzeki Jordan towarzyszy mu uczeń Elizeusz. Prorok uderza swoim płaszczem w wody Jordanu, które rozdzielają się, umożliwiając im przejście suchą nogą. Elizeusz prosi o podwójną część ducha swojego mistrza. Nagle pojawia się ognisty wóz ciągnięty przez ogniste rumaki, rozdzielając ich, a Eliasz w gwałtownym wichrze zostaje porwany do nieba. Elizeusz podejmuje jego płaszcz jako symbol sukcesji.\n\n* **Topografia przejścia i tradycja:** Dolina Jordanu koło Jerycha od zawsze była punktem granicznym między ziemią ustrukturyzowaną a nieokiełznaną pustynią. Wniebowzięcie Eliasza w tym miejscu uczyniło z tego obszaru przestrzeń mesjańskich oczekiwań, które kilkaset lat później dopełniły się w działalności św. Jana Chrzciciela (działającego w tym samym duchu i mocy co Eliasz) chrzczącego w wodach Jordanu.\n\n**Czytanie (2 Krl 2, 11):** „Podczas gdy oni szli i rozmawiali, oto [zjawił się] wóz ognisty wraz z rumakami ognistymi i rozdzielił obydwóch; a Eliasz wśród wichru wstąpił do niebios.”",
      "biblicalText": "**1** Kiedy Pan miał wśród wichru unieść Eliasza do nieba, Eliasz szedł z Elizeuszem z Gilgal. **2** Wtedy Eliasz rzekł do Elizeusza: Zostań, proszę, tutaj, bo Pan posłał mnie aż do Betel. Elizeusz zaś odpowiedział: Na życie Pana i na twoje życie: nie opuszczę cię! Przyszli zatem do Betel. **3** Wtedy synowie proroccy, którzy byli w Betel, wyszli do Elizeusza i powiedzieli do niego: Czy wiesz, że Pan dzisiaj uniesie twego pana w górę, ponad twą głowę? On zaś odrzekł: Również i ja to wiem. Zamilczcie! **4** Wtedy powiedział do niego Eliasz: Elizeuszu! Zostań, proszę, tutaj, bo Pan posłał mnie aż do Jerycha. On zaś odrzekł: Na życie Pana i na twoje życie: nie opuszczę cię! Weszli więc do Jerycha. **5** Wtedy synowie proroccy, którzy byli w Jerychu, przybliżyli się do Elizeusza i powiedzieli do niego: Czy wiesz, że Pan dzisiaj uniesie twego pana w górę, ponad twą głowę? On zaś odpowiedział: Również i ja to wiem. Zamilczcie! **6** Wtedy rzekł Eliasz do niego: Zostań, proszę, tutaj, bo Pan posłał mnie aż do Jordanu. Elizeusz zaś odpowiedział: Na życie Pana i na twoje życie: nie opuszczę cię! I szli dalej razem. **7** A pięćdziesięciu spośród synów prorockich poszło i stanęło z przeciwka, w oddali, podczas gdy oni obydwaj przystanęli nad Jordanem. **8** Wtedy Eliasz zdjął swój płaszcz, zwinął go i uderzył w wody, tak iż się rozdzieliły w obydwie strony. A oni we dwóch przeszli po suchym łożysku. **9** Kiedy zaś przeszli, Eliasz rzekł do Elizeusza: Żądaj, co mam ci uczynić, zanim wzięty będę od ciebie. Elizeusz zaś powiedział: Niechby – proszę – dwie części twego ducha przeszły na mnie! **10** On zaś odrzekł: Trudnej rzeczy zażądałeś. Jeżeli mnie ujrzysz, jak wzięty będę od ciebie, spełni się twoje życzenie; jeśli zaś nie ujrzysz, nie spełni się. **11** Podczas gdy oni szli i rozmawiali, oto [zjawił się] wóz ognisty wraz z rumakami ognistymi i rozdzielił obydwóch; a Eliasz wśród wichru wstąpił do niebios. **12** Elizeusz zaś patrzał i wołał: Ojcze mój! Ojcze mój! Rydwanie Izraela i jego jeźdźcze. I już go więcej nie ujrzał. Ująwszy następnie swoje szaty, Elizeusz rozdarł je na dwie części **13** i podniósł płaszcz Eliasza, który spadł od niego z góry. Wrócił i stanął nad brzegiem Jordanu. **14** I wziął płaszcz Eliasza, który spadł od niego z góry, i uderzył w wody. Wtedy rzekł: Gdzie jest Pan, Bóg Eliasza? I uderzył w wody, a one rozdzieliły się na obydwie strony. Elizeusz zaś przeszedł [środkiem]. **15** Synowie proroccy, którzy byli w Jerychu, ujrzeli go z przeciwka i oświadczyli: Duch Eliasza spoczął na Elizeuszu. Wyszli zatem naprzeciw niego, oddali mu pokłon do ziemi **16** i powiedzieli do niego: Oto wśród twoich sług jest pięćdziesięciu dzielnych ludzi. Niechaj pójdą i poszukają pana twojego, czy go nie uniósł Duch Pański i nie spuścił na jakąś górę lub na jakąś dolinę. Lecz on odpowiedział: Nie posyłajcie! **17** A gdy nalegali na niego zbyt mocno, powiedział: Poślijcie! Posłali więc pięćdziesięciu mężów, którzy szukali Eliasza trzy dni i nie znaleźli go. **18** Skoro wrócili do niego, gdy przebywał w Jerychu, rzekł do nich: Czyż wam nie powiedziałem: Nie chodźcie?",
      "iconName": "Sparkles",
      "chronologyOrder": 8
    }
  ]
};

export default elijahJourneyJourney;
