import type { Journey } from './types';

export const ruthJourneyJourney: Journey = {
  "id": "ruth_journey",
  "title": "Księga Rut: Opowieść o Wierności",
  "subtitle": "Wędrówka od głodu ku odkupieniu",
  "description": "Opowieść o Rut i Boozie, choć często postrzegana jako sielanka, jest głęboko osadzona w realiach geograficznych i społecznych epoki sędziów (ok. XII–XI w. p.n.e.). Przedstawienie tej historii na mapie pozwala zrozumieć nie tylko dystans fizyczny, jaki pokonały bohaterki, ale także „geografię przetrwania” – od ucieczki przed głodem po odzyskanie statusu dzięki prawu lewiratu.",
  "era": "Epoka Sędziów (ok. XII – XI w. p.n.e.)",
  "mapCenter": [
    31.65,
    35.45
  ],
  "mapZoom": 10,
  "periods": {
    "ruth_exile": {
      "id": "ruth_exile",
      "label": "Ucieczka i Życie w Moabie",
      "colorClass": "bg-[#fcfbf7] text-[#8a7250] border-[#e5e5d1]",
      "markerBg": "bg-[#8a7250]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#8a7250]",
      "description": "Opuszczenie Betlejem z powodu głodu i osiedlenie się w pogańskim kraju Moabu."
    },
    "ruth_journey": {
      "id": "ruth_journey",
      "label": "Powrót do Betlejem (Wędrówka Nadziei)",
      "colorClass": "bg-[#fbf9f4] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-rose-200",
      "textColor": "text-[#a64d32]",
      "description": "Trudna droga Noemi i Rut z wyżyn Moabu, przez rzekę Jordan i Gibeon ku wyżynom Judy."
    },
    "ruth_redemption": {
      "id": "ruth_redemption",
      "label": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "colorClass": "bg-[#fdf9ea] text-[#b48a07] border-[#dcdcc5]",
      "markerBg": "bg-[#b48a07]",
      "markerRing": "ring-yellow-200",
      "textColor": "text-[#b48a07]",
      "description": "Okres żniw jęczmienia, zbieranie kłosów, noc na klepisku oraz zrzeczenie się praw u bramy miasta."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wyjście do Moabu (Głód)",
      "locationName": "Góry Moabu (dzisiejsza Jordania)",
      "lat": 31.5,
      "lng": 35.8,
      "period": "ruth_exile",
      "periodLabel": "Ucieczka i Życie w Moabie",
      "bibleRef": "Rt 1, 1-5",
      "desc": "Elimelek wraz z żoną Noemi i synami opuszcza ogarnięte głodem Betlejem, by zamieszkać w pogańskim kraju Moabu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Kryzys ekologiczny i głód zmuszają izraelską rodzinę do opuszczenia Betlejem w Judzie i migracji do kraju Moabu, żyznej górzystej krainy na wschód od Morza Martwego. W Moabie umiera mąż Noemi, Elimelek. Jej dwaj synowie żenią się z Moabitkami – Orpą i Rut. Niestety, po około dziesięciu latach obaj synowie również umierają, pozostawiając trzy wdowy bez środków do życia w głębokim kryzysie społecznym i ekonomicznym.\n\n* **Geografia i gospodarka:** Kraj Moabu leżał na wysokim płaskowyżu (ok. 900–1000 m n.p.m.), który dzięki obfitym opadom na stokach i żyznym glebom często oferował bezpieczeństwo żywnościowe w czasie susz nękających terytoria po zachodniej stronie Jordanu.\n\n**Czytanie (Rt 1, 1.3):** „W czasach, gdy rządzili sędziowie, nastał głód w kraju. Z Betlejem judzkiego wyszedł pewien człowiek ze swoją żoną i swymi dwoma synami, aby osiedlić się w ziemi Moabu. [...] Elimelek, mąż Noemi, zmarł, a Noemi pozostała ze swymi dwoma synami.”",
      "biblicalText": "**1** W czasach, gdy rządzili sędziowie, nastał głód w kraju. Z Betlejem judzkiego wyszedł pewien człowiek ze swoją żoną i swymi dwoma synami, aby osiedlić się w ziemi Moabu. **2** Nazywał się ten człowiek Elimelek, jego żona – Noemi, jego dwaj synowie – Machlon i Kilion. Byli oni Efratejczykami z Betlejem judzkiego. Przybyli na ziemię Moabu i tam zamieszkali. **3** Elimelek, mąż Noemi, zmarł, a Noemi pozostała ze swymi dwoma synami. **4** Oni wzięli sobie za żony Moabitki: jedna nazywała się Orpa, druga nazywała się Rut. Mieszkali tam około dziesięciu lat. **5** Obaj – tak Machlon, jak i Kilion – również zmarli, a kobieta pozostała, przeżywszy obu swych synów i swego męża.",
      "iconName": "Footprints",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Dolina Arnon (Początek Powrotu)",
      "locationName": "Dolina Arnon (Wadi al-Mujib)",
      "lat": 31.4673,
      "lng": 35.7876,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 6-18",
      "desc": "Noemi i Rut rozpoczynają powrót do Judy. Wyjątkowa deklaracja lojalności Rut: 'Gdzie ty pójdziesz, tam ja pójdę'.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Słysząc, że głód w Judzie minął, Noemi decyduje się powrócić do ojczyzny. Żegna swoje synowe, nakazując im powrót do domów ich matek. Podczas gdy Orpa z płaczem zawraca, Rut podejmuje heroiczną decyzję lojalności wypowiadając słynne teologiczne wyznanie wiary i oddania, które na zawsze połączy ją z narodem wybranym.\n\n* **Geologia i szlaki:** Zstępując z wyżyn, Moabitka i Izraelitka musiały zacząć od pokonania potężnego, ponad 1000-metrowego kanionu Arnon (dzisiejszy Wadi al-Mujib, nazywany wielkim kanionem Bliskiego Wschodu). Była to naturalna bariera geograficzna oddzielająca terytorium Moabu od dawnych ziem rubenowych.\n\n**Czytanie (Rt 1, 16):** „Odpowiedziała Rut: «Nie nalegaj na mnie, abym opuściła ciebie i abym odeszła od ciebie, gdyż: gdzie ty pójdziesz, tam ja pójdę, gdzie ty zamieszkasz, tam ja zamieszkam, twój naród będzie moim narodem, a twój Bóg będzie moim Bogiem».”",
      "biblicalText": "**6** Wyruszyła więc Noemi i z nią jej synowe, aby wrócić z ziemi Moabu, ponieważ usłyszała w ziemi Moabu, że Pan nawiedził swój lud, dając mu chleb. **7** Wyszła z tej miejscowości, którą tam zamieszkiwała, obie jej synowe z nią, i wyruszyły w drogę powrotną do ziemi Judy. **8** Powiedziała Noemi do obu swych synowych: Odejdźcie, wróćcie każda do domu swej matki, a Pan niech postępuje z wami według swej dobroci, tak jak wy postępowałyście wobec zmarłych i wobec mnie! **9** Niech Pan sprawi, abyście osiągnęły spokojne miejsce, każda w domu swego męża! Ucałowała je, ale one zaczęły głośno płakać, **10** mówiąc do niej: Nie, my wrócimy z tobą do twego narodu. **11** Noemi powiedziała: Wróćcie, moje córki, czemu idziecie ze mną? Czyż mam jeszcze w swoim łonie synów, którzy mogliby zostać waszymi mężami? **12** Wróćcie, córki moje, odejdźcie, jestem bowiem zbyt stara, aby wyjść za mąż. A jeślibym nawet powiedziała: mam nadzieję, że jeszcze tej nocy będę miała męża i zrodzę synów, **13** to czyż czekałybyście na nich, aż dorosną, czyż dla nich wyrzekłybyście się małżeństwa? Nie, moje córki, jestem bowiem jeszcze nieszczęśliwsza od was, gdyż podniosła się przeciw mnie dłoń Pana. **14** Znowu zaczęły głośno płakać. Potem Orpa ucałowała swoją teściową, a Rut pozostała przy niej. **15** Oto twoja szwagierka wróciła do swego narodu i do swego boga – powiedziała Noemi do Rut – wracaj i ty za twą szwagierką. **16** Odpowiedziała Rut: Nie nalegaj na mnie, abym opuściła ciebie i abym odeszła od ciebie, gdyż: gdzie ty pójdziesz, tam ja pójdę, gdzie ty zamieszkasz, tam ja zamieszkam, twój naród będzie moim narodem, a twój Bóg będzie moim Bogiem. **17** Gdzie ty umrzesz, tam ja umrę i tam będę pogrzebana. Niech mi Pan to uczyni i tamto dorzuci, jeśli coś innego niż śmierć oddzieli mnie od ciebie! **18** Noemi, widząc, że Rut uporczywie obstaje przy tym, aby iść z nią, przestała mówić do niej o tym.",
      "iconName": "Heart",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Przejście Jordanu",
      "locationName": "Równina Jordanu (brody koło Jerycha)",
      "lat": 31.85,
      "lng": 35.53,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 19",
      "desc": "Przejście przez graniczny Jordan – tradycyjny punkt tranzytowy do Judei dla wędrowców ze wschodu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Droga powrotna wiodła na północny zachód, omijając Morze Martwe trudnymi ścieżkami pustynnymi, aż do brodów rzeki Jordan niedaleko Jerycha. Przekroczenie tej trasy oznaczało wejście do Ziemi Obiecanej.\n\n* **Historyczny punkt tranzytowy:** Brody rzeki Jordan były tradycyjnym miejscem, przez które przechodzili wszyscy wędrowcy idący do krainy wzgórz judejskich z Transjordanii. To samo miejsce w tradycji biblijnej oznaczało wejście Izraelitów pod wodzą Jozuego oraz działalność proroków Eliasza i Elizeusza.\n\n**Czytanie (Rt 1, 19a):** „Poszły we dwie, aż doszły do Betlejem.”",
      "biblicalText": "**19** Poszły we dwie, aż doszły do Betlejem. A gdy weszły do Betlejem, zawrzało o nich w całym mieście, kobiety zaś mówiły: Więc to jest Noemi!",
      "iconName": "Droplet",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Węzeł w Gibeonie",
      "locationName": "Gibeon (Al-Jib)",
      "lat": 31.848,
      "lng": 35.1912,
      "period": "ruth_journey",
      "periodLabel": "Powrót do Betlejem (Wędrówka Nadziei)",
      "bibleRef": "Rt 1, 19b",
      "desc": "Ważny węzeł komunikacyjny, omijający jebusycką Jerozolimę w drodze na południe ku wzgórzom judzkim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po wejściu w głąb lądu od strony doliny rzeki Jordan, pod górę ku płaskowyżowi judejskiemu, wędrowcy musieli skorzystać z systemu dróg przecinających bezpieczne terytoria plemienia Benjamina. Omijając Jerozolimę, która w tamtych czasach była silnie ufortyfikowaną, wrogą twierdzą pogańskich Jebusytów (Jebus), trasa skręcała na południe przez Gibeon w stronę wzgórz judzkich.\n\n* **Strategia i drogi:** Gibeon stanowił kluczową, płaską wyżynę u stóp północnej drogi grzbietowej (tzw. Drogi Patriarchów), łączącej główne ośrodki Kanaanu w jednolity szlak handlowy i wędrówkowy.\n\n**Czytanie (Rt 1, 19b):** „A gdy weszły do Betlejem, zawrzało o nich w całym mieście, kobiety zaś mówiły: «Więc to jest Noemi!»”",
      "biblicalText": "**19** Poszły we dwie, aż doszły do Betlejem. A gdy weszły do Betlejem, zawrzało o nich w całym mieście, kobiety zaś mówiły: Więc to jest Noemi!",
      "iconName": "Compass",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Przybycie do Betlejem (Efrata)",
      "locationName": "Starożytne Betlejem",
      "lat": 31.7042,
      "lng": 35.2078,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 1, 22",
      "desc": "Cel podróży: przybycie do Betlejem (Efrata) na samym początku wczesnowiosennych żniw jęczmienia.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Dwie ubogie wdowy przybywają do Betlejem (Efrata) na samym początku żniw jęczmienia, czyli wczesną wiosną (marzec/kwiecień). Miasto położone na wysokości ok. 715–775 m n.p.m. wyróżniało się urodzajnością i było tradycyjnie zwane „Domem Chleba” (Bet Lechem).\n\n* **Geografia lokalna:** Betlejem otaczały żyzne uprawy, rzędowe sady oliwne i rozległe pola u stóp wzgórz. Przyjście kobiet właśnie w tym czasie wyznaczyło ramy dla ich przetrwania dzięki społecznym regułom ochronnym Izraela.\n\n**Czytanie (Rt 1, 22):** „Wróciła więc Noemi, a z nią była Rut Moabitka, jej synowa, która przyszła z ziemi Moabu. Przyszły zaś do Betlejem na początku żniw jęczmiennych.”",
      "biblicalText": "**22** Wróciła więc Noemi, a z nią była Rut Moabitka, jej synowa, która przyszła z ziemi Moabu. Przyszły zaś do Betlejem na początku żniw jęczmiennych.",
      "iconName": "Home",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Pole Booza (Zbiór Kłosów)",
      "locationName": "Pola Booza pod Betlejem",
      "lat": 31.701,
      "lng": 35.215,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 2, 1-17",
      "desc": "Zbieranie kłosów przez Rut – prawo pokłosia chroniące wdowy, ubogich i cudzoziemców. Szlachetność Booza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rut decyduje się pójść zbierać kłosy, aby utrzymać siebie i teściową. Los sprzyja jej i trafia na pole Booza – bogatego, prawego krewnego Elimeleka. Booz okazuje jej niezwykłą gościnność i opiekę, nakazując swoim sługom, by celowo pozostawiali dla niej kłosy i zapewniali jej całkowite bezpieczeństwo przed zakusami innych.\n\n* **Prawo pokłosia:** W starożytnym Izraelu obowiązywało prawo lewickie (Kpł 19, 9-10; Pwt 24, 19), nakazujące właścicielom pól pozostawianie krawędzi i spadłych kłosów dla ubogich, wdów, sierot i osadników. Rut realizuje to prawo chroniące marginalizowaną ludność.\n\n**Czytanie (Rt 2, 2.8):** „Powiedziała Rut Moabitka do Noemi: «Pozwól mi pójść na pole zbierać kłosy za tym, który będzie mnie darzył życzliwością». [...] Powiedział Booz do Rut: «Słuchaj dobrze, moja córko! Nie chodź zbierać kłosów na innym polu i nie odchodź stąd, ale przyłącz się do moich dziewcząt».”",
      "biblicalText": "**1** Noemi miała powinowatego, krewnego jej męża, człowieka bardzo zamożnego z rodziny Elimeleka. Nazywał się Booz. **2** Powiedziała Rut Moabitka do Noemi: Pozwól mi pójść na pole zbierać kłosy za tym, który będzie mnie darzył życzliwością. Idź, moja córko – odpowiedziała jej Noemi. **3** Rut wyszła więc i przyszła zbierać kłosy na polu za żniwiarzami, a przypadkiem tak się stało, że było to pole Booza, który był z rodu Elimeleka. **4** A oto Booz przybył z Betlejem i powiedział do żniwiarzy: Niech Pan będzie z wami. Niech błogosławi ci Pan! – odpowiedzieli mu. **5** Zapytał Booz swego sługę pilnującego żniwiarzy: Czyja jest ta młoda kobieta? **6** Odpowiedział sługa pilnujący żniwiarzy: To jest młoda Moabitka, która przyszła z Noemi z ziemi Moabu. **7** Powiedziała ona: Pozwólcie mi szukać i zbierać kłosy za żniwiarzami. Przyszła i pozostała od rana aż dotąd, a jej odpoczynek w domu był krótki. **8** Powiedział Booz do Rut: Słuchaj dobrze, moja córko! Nie chodź zbierać kłosów na innym polu i nie odchodź stąd, ale przyłącz się do moich dziewcząt. **9** Spójrz na pole, na którym pracują żniwiarze, idź za nimi. Oto nakazałem młodym sługom, aby ci nie dokuczali. Kiedy będziesz miała pragnienie, idź do naczyń napić się tego, co będą czerpać młodzi słudzy. **10** Wtedy [Rut] padła na twarz, oddając pokłon aż do ziemi, i zawołała: Dlaczego darzysz mnie życzliwością, tak iż mnie uznajesz, choć jestem obca? **11** Odpowiedział jej Booz: Oznajmiono mi dokładnie to wszystko, co uczyniłaś swojej teściowej po śmierci swego męża: opuściłaś ojca swego i matkę swoją, i swoją ziemię rodzinną, a przyszłaś do narodu, którego przedtem nie znałaś. **12** Niech cię wynagrodzi Pan za to, coś uczyniła, i niech będzie pełna twoja nagroda u Pana, Boga Izraela, pod którego skrzydła przyszłaś się schronić. **13** Obyś darzył mnie życzliwością, panie mój – powiedziała – oto uspokoiłeś mnie i przemawiałeś z dobrocią do swej służebnicy, chociaż nie jestem nawet równa jednej z twoich służących. **14** W czasie posiłku powiedział do niej Booz: Podejdź tu i jedz chleb, maczając swój kawałek w kwaśnej polewce. Usiadła więc koło żniwiarzy, a Booz dał jej prażonych ziaren. Jadła je, a gdy nasyciła się, resztę schowała. **15** Potem wstała, by zbierać kłosy. Booz wydał polecenie swoim sługom: Wolno jej zbierać kłosy nawet między snopami, wy zaś nie czyńcie jej wstrętów. **16** Co więcej, wyrzucajcie dla niej kłosy z pokosu i pozostawiajcie, żeby je mogła zebrać. I nie krzyczcie na nią! **17** Rut zbierała kłosy na polu aż do wieczora, a gdy wymłóciła kijem to, co zebrała, było około efy jęczmienia.",
      "iconName": "Award",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Klepisko Booza (Spotkanie)",
      "locationName": "Klepisko Betlejemskie",
      "lat": 31.7055,
      "lng": 35.2205,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 3, 1-15",
      "desc": "Nocne spotkanie na klepisku. Rut prosi Booza o rozpostarcie płaszcza – symbolu wykupienia według prawa.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Noemi przygotowuje plan, zmierzający do zapewnienia przyszłości Rut według prawa lewiratu. Rut przychodzi nocą na klepisku, gdzie Booz odwiewa jęczmień i zasypia. Kładzie się u jego stóp. Gdy Booz budzi się w środku nocy, Rut prosi go o rozpostarcie skrzydła jego płaszcza nad nią, co w ówczesnej kulturze oznaczało prośbę o małżeństwo i zobowiązanie do opieki jako goel (wykupiciel).\n\n* **Rytm rolniczy:** Klepiska budowano zazwyczaj na odsłoniętych wzgórzach poza murami miejskimi, aby wykorzystać wieczorne wiatry do odwiewania plew od ziarna. Booz obiecuje podjąć starania o wykup i poślubienie Rut, jeśli bliższy krewny zrzeknie się tego prawa.\n\n**Czytanie (Rt 3, 9):** „Zapytał: «Kto ty jesteś?» Odpowiedziała: «Ja jestem Rut, służebnica twoja. Rozciągnij brzeg swego płaszcza nade mną, albowiem jesteś powinowatym».”",
      "biblicalText": "**1** Noemi, teściowa Rut, powiedziała do niej: Moja córko, czyż nie powinnam ci poszukać spokojnego miejsca, w którym byłabyś szczęśliwa? **2** Oto czyż nie jest naszym powinowatym Booz, z którego dziewczętami ty byłaś? On to właśnie dzisiaj wieczorem ma czyścić jęczmień na klepisku. **3** Umyj się i namaść, nałóż na siebie swój płaszcz i zejdź na klepisko, ale nie daj się mu rozpoznać, dopóki nie skończy jeść i pić. **4** A kiedy się położy, ty zauważywszy miejsce jego spoczynku, wyjdziesz, odkryjesz miejsce przy jego nogach i położysz się, a on sam wskaże ci, co masz czynić. **5** Odpowiedziała Rut: Wszystko, co mi powiedziałaś, wykonam. **6** Zeszła więc na klepisko i uczyniła to wszystko, co kazała jej teściowa. **7** Booz po jedzeniu i piciu, w dobrym samopoczuciu poszedł położyć się na brzegu stosu jęczmienia. Wtedy Rut podeszła cicho, odkryła miejsce przy jego nogach i położyła się. **8** A w środku nocy Booz poczuł zimno i rozglądając się dokoła, zobaczył kobietę leżącą przy jego nogach. **9** Zapytał: Kto ty jesteś? Odpowiedziała: Ja jestem Rut, służebnica twoja. Rozciągnij brzeg swego płaszcza nade mną, albowiem jesteś powinowatym. **10** Powiedział: Błogosławiona bądź, moja córko, przez Pana! Jeszcze lepiej niż za pierwszym razem okazałaś swoją miłość za drugim razem, gdy nie szukałaś młodych mężczyzn, biednych czy bogatych. **11** Nie lękaj się więc, moja córko; wszystko, co powiedziałaś, uczynię dla ciebie, gdyż wie każdy mieszkaniec mego miasta, że jesteś dzielną kobietą. **12** Jednakże, jeśli jest prawdą, że jako krewny [twego męża] mam prawo wykupu, to jest jeszcze krewny bliższy ode mnie. **13** Pozostań tutaj przez noc, a rankiem, jeśli on będzie chciał wypełnić wobec ciebie swój obowiązek jako krewny [twego męża], dobrze będzie, gdy go wypełni, lecz jeśli nie będzie chciał go wypełnić, to na życie Pana, ja go wypełnię względem ciebie. Śpij aż do rana! **14** Spała u jego nóg aż do świtu. O tej porze, kiedy człowiek nie może jeszcze odróżnić innego człowieka, wstał Booz. Mówił bowiem do siebie: Nie powinien nikt o tym wiedzieć, że kobieta przyszła do mnie na klepisko. **15** Powiedział [do niej]: Podaj okrycie, które masz na sobie, i trzymaj je mocno. Gdy trzymała je, odmierzył jej sześć [miar] jęczmienia i podał jej. Po czym poszła do miasta.",
      "iconName": "Sparkles",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Brama Betlejem (Prawo Wykupu)",
      "locationName": "Brama starożytnego Betlejem",
      "lat": 31.7061,
      "lng": 35.2065,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 4, 1-12",
      "desc": "Zgromadzenie przy bramie miasta. Zrzeczenie się praw przez bliższego krewnego przez symbol sandała. Booz wykupuje Rut.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Booz udaje się rano do bramy Betlejem, zwołuje dziesięciu starszych miasta i przedstawia sprawę wykupu ziemi Elimeleka oraz poślubienia Rut bliższemu krewnemu, który ma pierwszeństwo. Ów krewny odmawia, obawiając się naruszenia własnego dziedzictwa. Następuje symboliczny gest zrzeczenia się praw poprzez przekazanie sandała.\n\n* **Archeologia i prawo:** Starożytne bramy miejskie w Kanaanie i Izraelu (co potwierdzają wykopaliska m.in. w Tel Dan czy Megiddo) były nie tylko strukturami obronnymi, ale obszernymi placami publicznymi. To tam obradowali „starsi”, zawierano transakcje handlowe i wydawano wyroki sądowe. Booz oficjalnie bierze Rut za żonę pośród błogosławieństw ludu.\n\n**Czytanie (Rt 4, 7-8):** „A taki był dawniej zwyczaj w Izraelu co do prawa wykupu i co do zmiany: aby zatwierdzić całą sprawę, zdejmował człowiek swój sandał i dawał drugiej stronie. [...] Powiedział ów krewny do Booza: «Nabądź dla siebie moje prawo wykupu», i zdjął swój sandał.”",
      "biblicalText": "**1** Booz tymczasem wszedł do bramy miasta i usiadł tam. A oto przechodził krewny, o którym mówił Booz. Zawołał Booz: Podejdź, człowieku, usiądź tutaj! Tamten podszedł i usiadł. **2** Wtedy Booz wziął dziesięciu mężów ze starszych miasta, powiedział do nich: Usiądźcie tu! i usiedli. **3** Przemówił do tamtego krewnego: Pole, które należało do naszego krewnego, Elimeleka, sprzedaje Noemi, która wróciła z ziemi Moabu. **4** Uważałem, że należy cię o tym zawiadomić i powiedzieć ci wobec tych, którzy tutaj siedzą, i wobec starszyzny mojego narodu: jeśli chcesz nabyć to pole jako krewny, kupuj, a jeśli nie chcesz, daj mi znać, abym wiedział, gdyż nie ma nikogo przed tobą, kto by je mógł wykupić jako krewny, ja bowiem idę po tobie. Odpowiedział ów krewny: Ja wykupię. **5** W dniu, kiedy wykupisz pole z rąk Noemi – dodał Booz – weźmiesz również i Rut Moabitkę, żonę zmarłego, aby utrwalić jego imię na jego dziedzictwie. **6** Krewny ów odpowiedział: Nie mogę skorzystać z prawa wykupu, nie ponosząc szkody na swoim majątku. Wypełnij ty moje prawo krewnego, bo ja nie mogę go wypełnić. **7** A taki był dawniej zwyczaj w Izraelu co do prawa wykupu i co do zmiany: aby zatwierdzić całą sprawę, zdejmował człowiek swój sandał i dawał drugiej stronie. Taki był sposób zaświadczania w Izraelu. **8** Powiedział ów krewny do Booza: Nabądź dla siebie moje prawo wykupu, i zdjął swój sandał. **9** Wtedy powiedział Booz do starszyzny i do całego ludu: Świadkami jesteście, że nabyłem z rąk Noemi to wszystko, co należało do Elimeleka, i wszystko, co należało do Kiliona i Machlona. **10** A także nabyłem dla siebie za żonę Rut Moabitkę, żonę Machlona, aby utrwalić imię zmarłego na jego dziedzictwie, aby nie zginęło imię zmarłego wśród jego braci ani wśród jego współmieszkańców. Wy dzisiaj jesteście dla mnie świadkami tej sprawy. **11** Cały lud zebrany w bramie zawołał: Jesteśmy świadkami!, a starsi dodali: Niech Pan uczyni kobietę, która wejdzie do twego domu, podobną do Racheli i Lei, które to dwie niewiasty zbudowały dom Izraela. Stań się możnym w Efrata, zdobądź sobie imię w Betlejem! **12** Niech stanie się dom twój przez potomstwo, które da ci Pan z tej młodej kobiety, jak dom Peresa, którego Tamar zrodziła Judzie.",
      "iconName": "Key",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Narodzenie Obeda (Linia Dawida)",
      "locationName": "Betlejem (Dom Booza)",
      "lat": 31.7032,
      "lng": 35.2072,
      "period": "ruth_redemption",
      "periodLabel": "Odkupienie w Betlejem (Żniwa i Prawo Goela)",
      "bibleRef": "Rt 4, 13-22",
      "desc": "Narodzenie Obeda, dziadka króla Dawida, i ugruntowanie królewskiej i mesjańskiej linii rodowej.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rut rodzi Boozowi syna Obeda. Kobiety w Betlejem pocieszają Noemi, mówiąc, że jej miłość do Rut była dla niej warta więcej niż siedmiu synów. Obed zostaje ojcem Jessego, a ten ojcem Dawida. W ten sposób poganka z Moabu, Rut, dostępuje zaszczytu stania się prababką króla Dawida, a jej postać zostaje wymieniona na kartach Nowego Testamentu w uroczyście zapisanym rodowodzie Jezusa Chrystusa.\n\n* **Teologia zbawienia:** Księga Rut przełamuje opozycję między Izraelem a narodami pogańskimi, pokazując, że wiara i prawość przewyższają pochodzenie etniczne, stanowiąc integralną część planu Opatrzności.\n\n**Czytanie (Rt 4, 17):** „Sąsiadki nadały mu imię. Mówiły: «Narodził się syn dla Noemi», nadały mu imię Obed. On to jest ojcem Jessego, ojca Dawida.”",
      "biblicalText": "**13** Booz zaślubił więc Rut i stała się jego żoną. Gdy zbliżył się do niej, Pan sprawił, że poczęła i urodziła syna. **14** Kobiety mówiły do Noemi: Niech będzie błogosławiony Pan, który nie pozwolił, aby dzisiaj zabrakło ci powinowatego z prawem wykupu. Imię jego będzie wspominane w Izraelu. **15** On będzie dla ciebie pociechą, będzie cię utrzymywał w twojej starości. Zrodziła go dla ciebie twoja synowa, która cię kocha, która dla ciebie jest warta więcej niż siedmiu synów. **16** Wzięła Noemi dziecko i położyła je na swym łonie. Ona też je wychowywała. **17** Sąsiadki nadały mu imię. Mówiły: Narodził się syn dla Noemi, nadały mu imię Obed. On to jest ojcem Jessego, ojca Dawida. **18** A oto potomkowie Peresa. Peres był ojcem Chesrona. **19** Chesron był ojcem Rama, Ram był ojcem Amminadaba. **20** Amminadab był ojcem Nachszona, Nachszon był ojcem Szalmona. **21** Szalmon był ojcem Booza, Booz był ojcem Obeda. **22** Obed był ojcem Jessego, a Jesse był ojcem Dawida.",
      "iconName": "Compass",
      "chronologyOrder": 9
    }
  ]
};

export default ruthJourneyJourney;
