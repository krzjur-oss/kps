import type { Journey } from './types';

export const samuelJourneyJourney: Journey = {
  "id": "samuel_journey",
  "title": "Księga Samuela: Prorok i Sędzia",
  "subtitle": "Od Szilo do królestwa zjednoczonego",
  "description": "Historia Samuela, ostatniego z sędziów i pierwszego z wielkich proroków Izraela, jest nierozerwalnie związana z konkretnymi punktami na mapie starożytnego Kanaanu. Jego życie wyznacza przejście od luźnej federacji plemion do zjednoczonego królestwa, a kluczowe wydarzenia – od powołania w Szilo po namaszczenie królów w Ramie i Gilgal – tworzą spójną trasę geograficzną i duchową.",
  "era": "Epoka Sędziów i Narodziny Monarchii (ok. XI w. p.n.e.)",
  "mapCenter": [
    31.95,
    35.3
  ],
  "mapZoom": 10,
  "periods": {
    "samuel_youth": {
      "id": "samuel_youth",
      "label": "Młodość i powołanie",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Dorastanie w sanktuarium w Szilo, powołanie prorockie i kryzys religijny po utracie Arki Przymierza."
    },
    "samuel_circuit": {
      "id": "samuel_circuit",
      "label": "Sądownictwo i odnowa",
      "colorClass": "bg-[#fbf9f4] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Okres corocznego objazdu sędziowskiego po Betel, Gilgal i Mispie, jednoczenie ludu i obrona przed Filistynami."
    },
    "samuel_monarchy": {
      "id": "samuel_monarchy",
      "label": "Ustanowienie królestwa",
      "colorClass": "bg-[#fdf9ea] text-[#b48a07] border-[#dcdcc5]",
      "markerBg": "bg-[#b48a07]",
      "markerRing": "ring-yellow-200",
      "textColor": "text-[#b48a07]",
      "description": "Namaszczenie królów w Ramie i Betlejem oraz surowy sąd nad nieposłuszeństwem władców."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Służba i Powołanie w Szilo",
      "locationName": "Szilo (Seilun)",
      "lat": 32.0558,
      "lng": 35.2897,
      "period": "samuel_youth",
      "periodLabel": "Młodość i powołanie",
      "bibleRef": "1 Sm 3, 1-21",
      "desc": "Służba młodego Samuela u Helego w przybytku i nocne powołanie przez Boga, zwiastujące kres starej epoki.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Samuel, oddany przez swoją matkę Annę na służbę Bogu (jako wotum dziękczynne), dorasta w centralnym sanktuarium Izraela w Szilo pod opieką arcykapłana Helego. Pewnej nocy słyszy głos wołający go po imieniu. Początkowo sądzi, że to Heli, lecz za trzecim razem kapłan rozumie, że to Pan przemawia do chłopca, i nakazuje mu odpowiedzieć: „Mów, Panie, bo sługa Twój słucha”. Wizja ta zapowiada odrzucenie zepsutego domu Helego i powołanie Samuela na proroka całego Izraela.\n\n* **Archeologia i historia:** Szilo (dzisiejsze Seilun, położone na terytorium Efraima) było głównym religijnym i politycznym centrum zjednoczonych plemion przez ponad 300 lat sędziów, mieszcząc Namiot Spotkania i Arkę Przymierza. Wykopaliska archeologiczne potwierdziły gwałtowne zniszczenie i pożar miasta z rąk Filistynów około 1050 r. p.n.e. po bitwie pod Afek, co doprowadziło do utraty i tułaczki Arki.\n\n**Czytanie (1 Sm 3, 10):** „Przybył Pan i stanąwszy, zawołał jak poprzednim razem: «Samuelu, Samuelu!» Samuel odpowiedział: «Mów, bo sługa Twój słucha».”",
      "biblicalText": "**1** Młody Samuel usługiwał Panu pod okiem Helego. W owym czasie rzadko odzywał się Pan, a widzenia nie były częste. **2** Pewnego dnia Heli spał w zwykłym miejscu. Jego oczy zaczęły słabnąć i już nie widział. **3** A światło Boże jeszcze nie zagasło. Samuel zaś spał w przybytku Pańskim, gdzie znajdowała się Arka Przymierza. **4** Wtedy Pan zawołał Samuela, a ten odpowiedział: Oto jestem. **5** Potem pobiegł do Helego, mówiąc mu: Oto jestem: przecież mnie wołałeś. Heli odrzekł: Nie wołałem cię, wróć i połóż się spać. Położył się zatem spać. **6** Lecz Pan powtórzył wołanie: Samuelu! Wstał Samuel i poszedł do Helego, mówiąc: Oto jestem, przecież mnie wołałeś. Odrzekł mu: Nie wołałem cię, synu mój. Wróć i połóż się spać. **7** Samuel bowiem jeszcze nie znał Pana, a słowo Pańskie nie było mu jeszcze objawione. **8** I znów Pan powtórzył po raz trzeci swe wołanie: Samuelu! Wstał więc i poszedł do Helego, mówiąc: Oto jestem, przecież mnie wołałeś. Heli zrozumiał, że to Pan woła chłopca. **9** Rzekł więc Heli do Samuela: Idź spać! Gdyby jednak ktoś cię wołał, odpowiedz: Mów, Panie, bo sługa Twój słucha. Odszedł Samuel, położył się spać na swoim miejscu. **10** Przybył Pan i stanąwszy, zawołał jak poprzednim razem: Samuelu, Samuelu! Samuel odpowiedział: Mów, bo sługa Twój słucha. **11** Powiedział Pan do Samuela: Oto Ja uczynię taką rzecz Izraelowi, że wszystkim, którzy o niej usłyszą, zadzwoni w obydwu uszach. **12** W dniu tym dokonam na Helim wszystkiego, co mówiłem o jego domu, od początku do końca. **13** Dałem mu poznać, że ukarzę dom jego na wieki za grzech, o którym wiedział; synowie jego bowiem bluźnią Bogu, a on ich nie skarcił. **14** Dlatego przysiągłem domowi Helego: Wina domu Helego nie będzie nigdy odpuszczona ani przez ofiarę krwawą, ani przez pokarmową. **15** Samuel leżał do rana, potem otworzył bramę przybytku Pańskiego. Samuel obawiał się jednak oznajmić Helemu o widzeniu. **16** Lecz Heli zawołał Samuela i rzekł: Samuelu, synu mój! On odpowiedział i rzekł: Oto jestem. **17** [Heli] powiedział: Co to za słowa, które [Bóg] wyrzekł do ciebie? Niczego przede mną nie ukrywaj! Niechaj ci Bóg to uczyni i tamto dorzuci, gdybyś ukrył coś przede mną ze słów, które do ciebie powiedział. **18** Samuel opowiedział więc wszystkie te słowa i nic przed nim nie przemilczał. A [Heli] rzekł: On jest Panem! Niech czyni, co uznaje za dobre. **19** Samuel dorastał, a Pan był z nim. Nie pozwolił upaść żadnemu jego słowu na ziemię. **20** Cały Izrael od Dan aż do Beer-Szeby poznał, że Samuel zyskał potwierdzenie jako prorok Pański. **21** I nadal Pan ukazywał się Samuelowi w Szilo, przez słowo Pańskie.",
      "iconName": "Volume2",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Siedziba i Ołtarz w Ramie",
      "locationName": "Rama (Ramah)",
      "lat": 31.8419,
      "lng": 35.2281,
      "period": "samuel_youth",
      "periodLabel": "Młodość i powołanie",
      "bibleRef": "1 Sm 7, 15-17; 9, 1-27",
      "desc": "Rodzinne miasto Samuela, będące jego stałą rezydencją, miejscem sprawowania sądów i odprawiania kultu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rama (utożsamiana z Ramataim-Cofim na wzgórzach Efraima) była rodzinnym miastem Samuela, gdzie przyszedł na świat i gdzie ostatecznie powrócił po zniszczeniu Szilo. Stamtąd zarządzał sprawami narodu, zbudował tam ołtarz dla Pana i tam też udawały się delegacje ludu z żądaniem: „ustanów raczej nad nami króla, aby nami rządził, tak jak to jest u innych narodów”.\n\n* **Geografia lokalna:** Rama leżała około 8 km na północ od Jerozolimy (wówczas jeszcze jebusyckiej twierdzy) na strategicznym wzniesieniu o dominującym widoku na okoliczne góry, co czyniło ją naturalnym punktem administracyjnym.\n\n**Czytanie (1 Sm 7, 17):** „Potem wracał do Rama, tam bowiem był jego dom, tam także sądził Izraela, tam również zbudował ołtarz Panu.”",
      "biblicalText": "**1 Sm 7, 15-17**\n**15** Samuel sprawował sądy nad Izraelem przez całe swoje życie. **16** Corocznie odbywał podróż do Betel, Gilgal i Mispa, sprawując sądy nad Izraelem we wszystkich tych miejscowościach. **17** Potem wracał do Rama, tam bowiem był jego dom, tam także sądził Izraela, tam również zbudował ołtarz Panu.\n\n**1 Sm 9, 1-27**\n**1** Był pewien dzielny wojownik z rodu Beniamina – a na imię mu było Kisz, syn Abiela, syna Serora, syna Bekorata, syna Afijacha, syna Beniamina. **2** Miał on syna imieniem Saul, wysokiego i dorodnego, a nie było od niego piękniejszego człowieka wśród synów izraelskich. Wzrostem o głowę przewyższał cały lud. **3** Gdy zaginęły oślice Kisza, ojca Saula, rzekł Kisz do swego syna, Saula: Weź z sobą jednego z chłopców i udaj się na poszukiwanie oślic. **4** Przeszli więc przez górę Efraima, przeszli przez ziemię Szalisza, lecz ich nie znaleźli. Powędrowali przez krainę Szaalim: tam ich nie było. Poszli do ziemi Jemini i również nie znaleźli. **5** Gdy dotarli do ziemi Suf, rzekł Saul do chłopca, który mu towarzyszył: Wracajmy, by czasem mój ojciec, zaniechawszy troski o oślice, nie trapił się o nas. **6** Ten mu odpowiedział: Oto w mieście tym jest mąż Boży, człowiek poważny: co powie, wszystko się staje; chodźmy tam teraz, aby udzielił nam pouczenia w tej sprawie, z której powodu jesteśmy w drodze. **7** Rzekł Saul do chłopca: Dobrze, pójdziemy, lecz co zaniesiemy temu człowiekowi? Chleb bowiem wyczerpał się w naszych workach, żadnego zaś daru nie mamy, który moglibyśmy zanieść mężowi Bożemu. Co mamy z sobą? **8** Chłopiec znów odpowiedział Saulowi: Znalazłem u siebie czwartą część sykla srebrnego, oddam ją mężowi Bożemu, może wskaże nam drogę. **9** Ktokolwiek dawniej w Izraelu szedł o coś pytać Boga, mówił: Chodźmy do Widzącego. Proroka bowiem dzisiejszego w owym czasie nazywano Widzącym. **10** Rzekł Saul do swego chłopca: Słusznie mówisz. Chodźmy. Udali się do miasta, w którym przebywał mąż Boży. **11** Kiedy szli pod górę drogą do miasta, spotkali dziewczęta, które wyszły naczerpać wody. Zapytali je: Czy tu mieszka Widzący? **12** Odpowiedziały: Tak, oto jest przed tobą, pośpiesz się, gdyż dziś przyszedł do miasta. Dziś bowiem lud składa ofiarę na wyżynie. **13** Gdy wejdziecie do miasta, spotkacie go tam, zanim wyjdzie ucztować na wyżynę; lud nie je nic, dopóki on nie przybędzie. On bowiem błogosławi żertwę, a wtedy dopiero jedzą zaproszeni. A teraz idźcie, to go zaraz znajdziecie. **14** Ruszyli więc ku miastu. Kiedy weszli do bramy miasta, Samuel właśnie szedł naprzeciw nich, udając się na wyżynę. **15** Pan zaś objawił Samuelowi na dzień przed przybyciem do niego Saula, mówiąc mu: **16** W dniu jutrzejszym o tym czasie poślę do ciebie człowieka z ziemi Beniamina. Jego namaścisz na wodza ludu mego izraelskiego. On wybawi mój lud z ręki Filistynów, wejrzałem bowiem na mój lud, gdyż do mnie dotarło jego wołanie. **17** Kiedy Samuel spostrzegł Saula, odezwał się do niego Pan: Oto ten człowiek, o którym ci mówiłem, ten, który ma rządzić moim ludem. **18** Saul podszedł tymczasem do Samuela w bramie i rzekł: Wskaż mi, proszę, gdzie jest dom Widzącego. **19** Samuel odparł Saulowi: To ja jestem Widzący. Chodź ze mną na wyżynę! Dziś jeść będziecie ze mną, a jutro pozwolę ci odejść, powiem ci też wszystko, co jest w twym sercu. **20** A co do oślic, które ci zginęły przed trzema dniami, nie trap się, bo się znalazły. Czyje jest zresztą wszystko to, co Izrael ma wartościowego? Czyż nie twoje i całego domu twojego ojca? **21** Odpowiedział mu Saul: Czyż ja nie jestem Beniaminitą – z jednego z najmniejszych pokoleń izraelskich, a ród mój czyż nie jest najniższy ze wszystkich rodów pokolenia Beniamina? Czemu więc odzywasz się do mnie tymi słowami? **22** Samuel zabrał z sobą Saula i jego chłopca, zaprowadził do sali i dał mu miejsce naczelne wśród zaproszonych, a było ich około trzydziestu ludzi. **23** Odezwał się Samuel do kucharza: Podaj tę część, którą ci przekazałem, o której też powiedziałem ci: Zatrzymaj ją u siebie. **24** Kucharz podniósł łopatkę i to, co było przy niej, i położył przed Saulem. I odezwał się Samuel: Oto, co pozostało, leży przed tobą: jedz! Zostało to bowiem zachowane dla ciebie umyślnie, gdy postanowiłem zwołać lud. I tak Saul jadł tego dnia z Samuelem. **25** Gdy zeszli z wyżyny do miasta, rozmawiał [Samuel] z Saulem na tarasie. **26** Potem wstali wcześnie, gdy wschodziła zorza. Samuel obudził Saula na tarasie, mówiąc: Wstań, abym cię w drogę wyprawił. Saul więc wstał i wyszli z domu obaj, on i Samuel. **27** Gdy schodzili ku granicy miasta, Samuel odezwał się do Saula: Powiedz chłopcu, aby poszedł przed nami. A gdy ten poszedł, [powiedział]: Zatrzymaj się teraz, bym ci oznajmił słowo Boże.",
      "iconName": "Home",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Wielka Pokuta w Mispie",
      "locationName": "Mispa (Mizpah)",
      "lat": 31.8847,
      "lng": 35.2163,
      "period": "samuel_circuit",
      "periodLabel": "Sądownictwo i odnowa",
      "bibleRef": "1 Sm 7, 3-12",
      "desc": "Zgromadzenie pokutne Izraela, odwrócenie się od bożków i cudowne zwycięstwo nad Filistynami, przypieczętowane kamieniem Ebenezer.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Widząc skruchę ludu, Samuel zwołuje cały Izrael do Mispy, gdzie nakazuje im wylać wodę przed Panem na znak postu i pokuty za grzechy bałwochwalstwa. Gdy Filistyni dowiadują się o zgromadzeniu, ruszają zbrojnie do ataku. Przerażony lud błaga Samuela o wstawiennictwo. Bóg odpowiada potężnym grzmotem, który wywołuje panikę u wroga, pozwalając Izraelowi odnieść decydujące zwycięstwo.\n\n* **Kamień Ebenezer:** Po bitwie Samuel wznosi pamiątkowy kamień pomiędzy Mispą a Szen, nazywając go Eben-Haezer (Kamień Pomocy), wyznając: „Aż dotąd wspierał nas Pan”.\n* **Badania archeologiczne:** Mispa leżała w terytorium Beniamina i jest utożsamiana z Tell en-Nasbeh. Wykopaliska ukazały potężne mury obronne i bramy z epoki żelaza, potwierdzające jej funkcję jako ważnej strażnicy granicznej.\n\n**Czytanie (1 Sm 7, 12):** „Potem Samuel wziął jeden kamień i ustawił między Mispa a Szen, nazwał go Eben-Haezer, mówiąc: «Aż dotąd wspierał nas Pan».”",
      "biblicalText": "**3** Wtedy Samuel tak powiedział do całego domu Izraela: Jeśli chcecie się nawrócić do Pana z całego serca, usuńcie spośród siebie wszystkich bogów cudzych i Asztarty, a skierujcie wasze serca ku Panu, służcie tylko Jemu, a wybawi was z rąk Filistynów. **4** Synowie Izraela usunęli Baalów i Asztarty i służyli tylko samemu Panu. **5** Wtedy Samuel zarządził: Zgromadźcie wszystkich Izraelitów w Mispa: będę się modlił za wami do Pana. **6** Zgromadzili się w Mispa i czerpali wodę, którą rozlewali przed Panem. Pościli również w tym dniu, tam też wołali: Zgrzeszyliśmy przeciw Panu. Samuel sprawował sądy nad Izraelitami w Mispa. **7** Skoro Filistyni posłyszeli, że Izraelici zebrali się w Mispa, władcy Filistynów wyruszyli przeciw Izraelitom. Kiedy usłyszeli o tym Izraelici, zlękli się Filistynów. **8** Wtedy Izraelici prosili Samuela: Nie przestawaj modlić się za nami do Pana, Boga naszego, aby nas wybawił z rąk Filistynów. **9** Samuel wziął jedno jagnię ssące i złożył je na całopalenie Panu; wołał do Pana w sprawie Izraela, a Pan go wysłuchał. **10** W czasie gdy Samuel składał całopalną ofiarę, Filistyni przystąpili do walki z Izraelitami. W tym dniu zagrzmiał Pan potężnym gromem przeciw Filistynom, wywołując popłoch, tak iż ponieśli klęskę w obliczu Izraelitów. **11** Mężowie izraelscy wyruszyli z Mispa i puścili się w pogoń za Filistynami. Bili ich aż do Bet-Kar. **12** Potem Samuel wziął jeden kamień i ustawił między Mispa a Szen, nazwał go Eben-Haezer, mówiąc: Aż dotąd wspierał nas Pan.",
      "iconName": "Compass",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Sąd i Nauczanie w Betel",
      "locationName": "Betel (Bethel, Luza)",
      "lat": 31.9367,
      "lng": 35.2189,
      "period": "samuel_circuit",
      "periodLabel": "Sądownictwo i odnowa",
      "bibleRef": "1 Sm 7, 16; Rdz 28, 10-19",
      "desc": "Objazd sędziowski Samuela: sprawowanie sprawiedliwości w starożytnym sanktuarium przymierza i snu Jakuba.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Aby zjednoczyć wewnętrznie rozbite i zdezorganizowane plemiona, Samuel wprowadza innowacyjny system sądownictwa objazdowego. Betel staje się jednym z filarów tego corocznego objazdu, obok Gilgal i Mispy. Rozstrzygając spory, Samuel jednocześnie przypominał ludowi o wierności Prawu Mojżeszowemu i autorytecie Przymierza.\n\n* **Tradycja i znaczenie:** Położone około 12 mil na północ od Jerozolimy Betel (niegdyś kananejska Luza) było niezwykle mocno zakorzenione w świadomości Izraelitów. To tutaj patriarcha Jakub przeżył swoją wizję drabiny sięgającej nieba i wzniósł stelę wotywną, nadając miejscu nazwę Bet-El (Dom Boży).\n\n**Czytanie (1 Sm 7, 16):** „Corocznie odbywał podróż do Betel, Gilgal i Mispa, sprawując sądy nad Izraelem we wszystkich tych miejscowościach.”",
      "biblicalText": "**1 Sm 7, 16**\n**16** Corocznie odbywał podróż do Betel, Gilgal i Mispa, sprawując sądy nad Izraelem we wszystkich tych miejscowościach.\n\n**Rdz 28, 10-19**\n**10** Kiedy Jakub, wyszedłszy z Beer-Szeby, wędrował do Charanu, **11** trafił na jakieś miejsce i tam się zatrzymał na nocleg, gdyż słońce już zaszło. Wziął więc z tego miejsca kamień i podłożył go sobie pod głowę, układając się do snu na tym właśnie miejscu. **12** We śnie ujrzał drabinę opartą na ziemi, sięgającą swym wierzchołkiem nieba, oraz aniołów Bożych, którzy się wspinali i schodzili po niej na dół. **13** A oto Pan stał nad nim i mówił: Ja jestem Pan, Bóg twego ojca, Abrahama, i Bóg Izaaka. Ziemię, na której leżysz, oddaję tobie i twemu potomstwu. **14** A potomstwo twe będzie tak liczne jak proch ziemi, ty zaś rozprzestrzenisz się na zachód i na wschód, na północ i na południe; wszystkie plemiona ziemi otrzymają błogosławieństwo przez ciebie i przez twych potomków. **15** Ja jestem z tobą i będę cię strzegł, gdziekolwiek się udasz; a potem sprowadzę cię do tego kraju. Bo nie opuszczę cię, dopóki nie spełnię tego, co ci obiecuję. **16** A gdy Jakub zbudził się ze snu, pomyślał: Prawdziwie Pan jest na tym miejscu, a ja nie wiedziałem. **17** I zdjęty trwogą rzekł: O, jakże miejsce to przejmuje grozą! Prawdziwie jest to dom Boga i brama do nieba! **18** Wstawszy więc rano, wziął ów kamień, który podłożył sobie pod głowę, postawił go jako stelę i rozlał na jego wierzchu oliwę. **19** I dał temu miejscu nazwę Betel. – Natomiast pierwotna nazwa tego miejsca była Luz. –",
      "iconName": "BookOpen",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Potwierdzenie Władzy w Gilgal",
      "locationName": "Gilgal na Równinie Jerycha",
      "lat": 31.8797,
      "lng": 35.5003,
      "period": "samuel_circuit",
      "periodLabel": "Sądownictwo i odnowa",
      "bibleRef": "1 Sm 11, 14-15; 15, 10-35",
      "desc": "Namaszczenie i potwierdzenie władzy Saula, a później surowe odrzucenie go przez Samuela za nieposłuszeństwo.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Gilgal staje się miejscem wielkich triumfów i dramatów raczkującej monarchii. To tutaj, po zwycięstwie Saula nad Ammonitami pod Jabesz w Gileadzie, Samuel zwołuje lud, by uroczyście odnowić i potwierdzić królestwo przed Panem. Jednak ten sam ołtarz staje się świadkiem upadku króla: gdy Saul składa ofiary bez czekania na przybycie proroka, a później ocala pogańskiego króla Agaga wraz z łupami z Amaleku ze szkodą dla nakazu świętej klątwy, Samuel ogłasza odrzucenie go przez Boga.\n\n* **Rys historyczny:** Gilgal na wschód od Jerycha było pierwszym obozowiskiem Izraelitów po przekroczeniu rzeki Jordan z Jozue, gdzie wzniesiono dwanaście kamieni pamięci, upamiętniających obrzezanie całego narodu po wędrówce pustynnej.\n\n**Czytanie (1 Sm 15, 22):** „Samuel odrzekł: «Czyż milsze są Panu całopalenia i ofiary krwawe od posłuszeństwa głosowi Pana? Właśnie, lepsze jest posłuszeństwo od ofiary, uległość – od tłuszczu baranów».”",
      "biblicalText": "**1 Sm 11, 14-15**\n**14** Samuel odezwał się do ludu: Chodźcie, udamy się do Gilgal, tam odnowiona zostanie władza królewska. **15** Wszyscy wyruszyli do Gilgal i obwołali tam królem Saula, przed obliczem Pana w Gilgal. Tam też przed Panem złożyli ofiary biesiadne. Saul radował się bardzo wraz z całym ludem izraelskim.\n\n**1 Sm 15, 10-35**\n**10** Pan tymczasem skierował do Samuela takie słowa: **11** Żałuję tego, że Saula ustanowiłem królem, gdyż ode mnie odstąpił i nie wypełniał moich przykazań. Smuciło to Samuela, dlatego całą noc modlił się do Pana. **12** I wstał Samuel, aby rano spotkać się z Saulem. Zawiadomiono jednak Samuela: Saul przybył do Karmelu i tam właśnie postawił sobie pomnik [zwycięstwa], a udając się z powrotem, wstąpił do Gilgal. **13** Samuel udał się do Saula. I rzekł do niego Saul: Niech cię Pan błogosławi! Rozkaz Pana wykonałem. **14** A Samuel powiedział: Co za beczenie drobnego bydła w moich uszach i co za ryk większego bydła ja słyszę? **15** Odpowiedział Saul: Przygnano je od Amalekitów. Lud bowiem zlitował się nad najlepszymi owcami i większym bydłem, aby złożyć z nich ofiary Panu, Bogu twemu, a to, co pozostało, wytępiliśmy. **16** Samuel odpowiedział Saulowi: Dosyć! Powiem ci, co rzekł do mnie Pan tej nocy. Odrzekł: Mów! **17** I mówił Samuel: Czy to nie jest prawdą, że choć byłeś mały we własnych oczach, to jednak ty właśnie stałeś się głową pokoleń izraelskich? Pan bowiem namaścił cię na króla izraelskiego. **18** Pan wysłał cię w drogę i nakazał: Obłożysz klątwą tych występnych Amalekitów, będziesz z nimi walczył, aż ich zniszczysz. **19** Czemu więc nie posłuchałeś głosu Pana? Rzuciłeś się na łup, popełniłeś więc to, co złe w oczach Pana. **20** Saul odpowiedział Samuelowi: Posłuchałem głosu Pana: szedłem drogą, którą mnie posłał Pan. Przyprowadziłem Agaga, króla Amalekitów, a Amalekitów obłożyłem klątwą. **21** Lud zaś zabrał ze zdobyczy drobne i większe bydło, aby je w Gilgal ofiarować Panu, Bogu twemu, jako pierwociny rzeczy obłożonych klątwą. **22** Samuel odrzekł: Czyż milsze są Panu całopalenia i ofiary krwawe od posłuszeństwa głosowi Pana? Właśnie, lepsze jest posłuszeństwo od ofiary, uległość – od tłuszczu baranów. **23** Bo opór jest jak grzech wróżbiarstwa, a krnąbrność jak złość bałwochwalstwa. Ponieważ wzgardziłeś nakazem Pana, odrzucił cię On jako króla. **24** Saul odrzekł na to Samuelowi: Popełniłem grzech: Przekroczyłem nakaz Pana i twoje wskazania, bałem się bowiem ludu i usłuchałem jego głosu. **25** Ty jednak daruj moją winę i chodź ze mną, ażebym oddał pokłon Panu. **26** Na to Samuel odrzekł Saulowi: Nie pójdę z tobą, gdyż odrzuciłeś słowo Pana, dlatego też odrzucił cię Pan. Nie będziesz już królem nad Izraelem. **27** Kiedy Samuel odwrócił się, by odejść, [Saul] chwycił kraj jego płaszcza, tak że go rozdarł. **28** Wtedy rzekł do niego Samuel: Pan odebrał ci dziś królestwo izraelskie, a powierzył je komu innemu, lepszemu od ciebie. **29** Chwała Izraela nie kłamie i nie żałuje, gdyż to nie człowiek, aby żałował. **30** Odpowiedział Saul: Zgrzeszyłem. Bądź jednak łaskaw teraz uszanować mnie wobec starszyzny mego ludu i wobec Izraela, wróć ze mną, abym oddał pokłon Panu, Bogu twemu. **31** Wrócił Samuel i szedł za Saulem. Saul oddał pokłon Panu. **32** Samuel dał potem rozkaz: Przyprowadźcie do mnie króla Amalekitów – Agaga! Agag zbliżył się do niego chwiejnym krokiem i rzekł: Naprawdę znikła u mnie gorycz śmierci. **33** Samuel jednak powiedział: Jak mieczem swym czyniłeś bezdzietnymi kobiety, tak też niech będzie bezdzietna wśród kobiet twoja matka! I Samuel kazał stracić Agaga przed Panem w Gilgal. **34** Następnie udał się Samuel do Rama, a Saul wrócił do swej posiadłości w Gibea Saulowym. **35** Odtąd już Samuel nie zobaczył Saula aż do chwili swej śmierci. Smucił się jednak, iż Pan pożałował tego, że Saula uczynił królem nad Izraelem.",
      "iconName": "Shield",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Tajemne Namaszczenie w Betlejem",
      "locationName": "Betlejem (Dom Jessego)",
      "lat": 31.7042,
      "lng": 35.2078,
      "period": "samuel_monarchy",
      "periodLabel": "Ustanowienie królestwa",
      "bibleRef": "1 Sm 16, 1-13",
      "desc": "Potajemna podróż Samuela do Betlejem na wezwanie Pana, by spośród synów Jessego namaścić na króla młodego pasterza Dawida.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rozpaczając nad upadkiem i obłędem Saula, Samuel zostaje posłany przez Boga do Betlejem z naczyniem napełnionym oliwą. Aby uniknąć podejrzeń zazdrosnego króla, Samuel zabiera ze sobą jałowicę na ofiarę. Gdy Jesse przedstawia swoich postawnych, starszych synów, Bóg instruuje proroka: „Nie zważaj ani na jego wygląd, ani na wysoki wzrost, gdyż odsunąłem go... bo człowiek widzi to, co dostępne dla oczu, a Pan widzi serce”. Ostatecznie z pola zostaje sprowadzony najmłodszy pasterz – Dawid, którego Samuel namaszcza pośrodku jego braci.\n\n* **Perspektywa geograficzna:** Przeniesienie namaszczenia królewskiego z górzystego terytorium Benjamina na południe, ku wzgórzom Judy i Betlejem, zdefiniowało przyszłą chwałę zjednoczonego państwa oraz otworzyło drogę do odległego o stulecia narodzenia Mesjasza w tym samym mieście.\n\n**Czytanie (1 Sm 16, 7.13):** „Wziął więc Samuel róg z oliwą i namaścił go pośrodku jego braci. Od tego dnia duch Pański opanował Dawida.”",
      "biblicalText": "**1** Rzekł Pan do Samuela: Dokąd będziesz się smucił z powodu Saula? Uznałem go przecież za niegodnego, by panował nad Izraelem. Napełnij oliwą twój róg i idź: Posyłam cię do Jessego Betlejemity, gdyż między jego synami upatrzyłem sobie króla. **2** Samuel odrzekł: Jakże pójdę? Usłyszy o tym Saul i zabije mnie. Pan odpowiedział: Weźmiesz ze sobą jałowicę i będziesz mówił: Przybywam złożyć ofiarę Panu. **3** Zaprosisz więc Jessego na ucztę ofiarną, a Ja wtedy powiem ci, co masz robić: wtedy namaścisz tego, którego ci wskażę. **4** Samuel uczynił tak, jak polecił mu Pan, i udał się do Betlejem. Naprzeciw niego wyszła przelękniona starszyzna miasta. [Jeden z nich] zapytał: Czy twe przybycie oznacza pokój? **5** Odpowiedział: Pokój. Przybyłem złożyć ofiarę Panu. Oczyśćcie się i chodźcie złożyć ze mną ofiarę! Oczyścił też Jessego i jego synów i zaprosił ich na ofiarę. **6** Kiedy przybyli, spostrzegł Eliaba i powiedział: Z pewnością przed Panem jest jego pomazaniec. **7** Pan jednak rzekł do Samuela: Nie zważaj ani na jego wygląd, ani na wysoki wzrost, gdyż odsunąłem go, nie tak bowiem, jak człowiek widzi, widzi Bóg, bo człowiek widzi to, co dostępne dla oczu, a Pan widzi serce. **8** Następnie Jesse przywołał Abinadaba i przedstawił go Samuelowi, ale ten rzekł: Ten też nie został wybrany przez Pana. **9** Potem Jesse przedstawił Szammę. Samuel jednak oświadczył: Ten też nie został wybrany przez Pana. **10** I Jesse przedstawił Samuelowi siedmiu swoich synów, lecz Samuel oświadczył Jessemu: Nie ich wybrał Pan. **11** Samuel więc zapytał Jessego: Czy to już wszyscy młodzieńcy? Odrzekł: Pozostał jeszcze najmniejszy, lecz on pasie owce. Samuel powiedział do Jessego: Poślij po niego i sprowadź tutaj, gdyż nie rozpoczniemy uczty, dopóki on nie przyjdzie. **12** Posłał więc i przyprowadzono go: był on rudy, miał piękne oczy i pociągający wygląd. Pan rzekł: Wstań i namaść go, to ten. **13** Wziął więc Samuel róg z oliwą i namaścił go pośrodku jego braci. Od tego dnia duch Pański opanował Dawida. Samuel zaś ruszył w drogę i poszedł do Rama.",
      "iconName": "Key",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Śmierć i Opłakiwanie w Ramie",
      "locationName": "Rama (Grób Samuela)",
      "lat": 31.8419,
      "lng": 35.2281,
      "period": "samuel_monarchy",
      "periodLabel": "Ustanowienie królestwa",
      "bibleRef": "1 Sm 25, 1",
      "desc": "Śmierć Samuela w Ramie – koniec epoki sędziów, moment wielkiej żałoby i pogrzebu na oczach całego zjednoczonego Izraela.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Droga ziemska proroka dobiega końca w jego ojczystym mieście Ramie. Informacja o jego odejściu głęboko wstrząsa narodem. Cały Izrael gromadzi się, by opłakiwać wielkiego sprawiedliwego lidera, który przeprowadził naród przez burzliwe lata przemian ustrojowych.\n\n* **Świętość pamięci:** Tradycja pochówku Samuela w jego domu w Ramie przetrwała stulecia. Dziś sanktuarium i rzekomy grobowiec Samuela (Nabi Samwil) leży na wysokim, malowniczym wzniesieniu koło Jerozolimy, odwiedzanym do dziś przez pielgrzymów judaizmu, chrześcijaństwa oraz islamu.\n\n**Czytanie (1 Sm 25, 1):** „Tymczasem umarł Samuel. Wszyscy Izraelici zebrali się, by odbyć po nim żałobę; i pochowali go w jego posiadłości w Rama.”",
      "biblicalText": "**1** Tymczasem umarł Samuel. Wszyscy Izraelici zebrali się, by odbyć po nim żałobę; i pochowali go w jego posiadłości w Rama. Dawid zaś wyruszył i udał się na pustynię Paran.",
      "iconName": "Skull",
      "chronologyOrder": 7
    }
  ]
};

export default samuelJourneyJourney;
