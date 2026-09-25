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
      "bibleRef": "1 Król 17, 1",
      "desc": "Ojczyzna proroka po wschodniej stronie Jordanu, skąd wyrusza z surowym proroctwem suszy do Samarii.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Eliasz („Moim Bogiem jest Jahwe”) pojawia się nagle na arenie dziejów jako Tiszbita, mieszkaniec Gileadu. Kierując się słowem Bożym, staje przed obliczem króla Achaba w Samarii, zapowiadając straszliwą suszę jako karę za wprowadzenie kultu Baala przez królową Izebel.\n\n* **Geografia regionalna:** Gilead (dzisiejsza północno-zachodnia Jordania) był górzystą krainą położoną na wschód od rzeki Jordan. Region ten słynął z surowego klimatu, rozległych lasów dębowych, upraw oliwek oraz tradycyjnego, pasterskiego stylu życia mieszkańców, co ukształtowało ascetyczny profil duchowy Eliasza.\n\n**Czytanie (1 Król 17, 1):** „Wtedy to Eliasz Tiszbita z Tiszbe w Gileadzie powiedział do Achaba: «Na życie Pana, Boga Izraela, któremu służę! Nie będzie w tych latach ani rosy, ani deszczu, tylko na moje słowo».”",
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
      "bibleRef": "1 Król 17, 2-7",
      "desc": "Cudowne schronienie w głębokim wąwozie, gdzie Eliasz pije wodę z potoku i jest karmiony przez kruki.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Bóg nakazuje Eliaszowi ukryć się przed gniewem króla Achaba przy potoku Kerit, położonym na wschód od Jordanu. Tam prorok doświadcza nadzwyczajnego zaopatrzenia: rano i wieczorem kruki przynoszą mu chleb oraz mięso, a wodę czerpie directamente z płynącego potoku, aż ten wysycha z powodu wszechobecnej suszy.\n\n* **Analiza topograficzna:** Wadi Cherith (utożsamiany najczęściej z Wadi el-Yabis w Gileadzie) to stromy, głęboki, skalisty wąwóz z wieloma naturalnymi jaskiniami i gęstą roślinnością. Zapewniał on idealną, naturalną kryjówkę i schronienie przed pościgiem królewskich wojsk.\n\n**Czytanie (1 Król 17, 3-4):** „«Odejść stąd i udaj się na wschód, by ukryć się przy potoku Kerit, który jest na wschód od Jordanu. Wodę będziesz pił z potoku, krukom zaś nakazałem, aby cię tam żywiły».”",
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
      "bibleRef": "1 Król 17, 8-24",
      "desc": "Pobyt w pogańskiej Fenicji. Cud rozmnożenia mąki i oliwy w naczyniu oraz wskrzeszenie syna ubogiej wdowy.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Słowo Pańskie nakazuje Eliaszowi udać się do Sarepty w terytorium Sydonu (Fenicja). Spotyka tam skrajnie ubogą wdowę zbierającą drewno i prosi ją o wodę oraz kawałek chleba. Kobieta wyznaje, że ma jedynie garść mąki i odrobinę oliwy. Prorok zapowiada nieustające zaopatrzenie: dzban mąki nie wyczerpie się, a baryłka oliwy nie opróżni, dopóki deszcz nie spadnie na ziemię. Jakiś czas później synek wdowy umiera, a Eliasz przez modlitwę przywraca mu życie.\n\n* **Perspektywa teologiczna:** Wybór fenickiego państwa-miasta Sarepty (dzisiezy Sarafand w południowym Libanie) leżącego w samym sercu kultu Baala udowadnia, że panowanie i miłosierdzie Boga Izraela przekracza granice polityczno-etniczne narodu wybranego.\n\n**Czytanie (1 Król 17, 14):** „Bo tak mówi Pan, Bóg Izraela: «Dzban mąki nie wyczerpie się i baryłka oliwy nie opróżni się aż do dnia, w którym Pan spuści deszcz na ziemię».”",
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
      "bibleRef": "1 Król 18, 1-19",
      "desc": "Konfrontacja z Achabem i wezwanie do wielkiego publicznego rozstrzygnięcia na górze Karmel.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Po trzech latach suszy Eliasz powraca na wezwanie Boga do Izraela. Po drodze spotyka bogobojnego zarządcę pałacu Obadiasza, który ukrywał przed Izebel stu proroków Jahwe. Następnie Eliasz konfrontuje się z samym królem Achabem, który nazywa go burzycielem Izraela. Prorok odrzuca oskarżenie i wzywa do zgromadzenia całego ludu oraz 450 proroków Baala i 400 proroków Aszery na górze Karmel.\n\n* **Rys historyczny:** Samaria była ufortyfikowaną i luksusową stolicą Północnego Królestwa Izraela zbudowaną przez króla Omriego. Słynęła z wspaniałego pałacu zdobionego kością słoniową i rozwiniętej infrastruktury, ale stała się też centrum pogańskiej apostazji.\n\n**Czytanie (1 Król 18, 17-18):** „Gdy Achab zobaczył Eliasza, rzekł mu: «To ty jesteś ten dręczyciel Izraela?» A on odpowiedział: «Nie ja dręczę Izraela, ale właśnie ty i ród twego ojca, bo porzuciliście przykazania Pana, a ty poszedłeś za Baalami».”",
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
      "bibleRef": "1 Król 18, 20-46",
      "desc": "Cudowny ogień z nieba trawiący zroszony ołtarz. Usunięcie kapłanów czczych bóstw i nadejście upragnionego deszczu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Na szczycie pasma Karmelu dochodzi do wielkiego starcia. Prorocy Baala przez cały dzień bezskutecznie tańczą i ranią się wokół swojego ołtarza. Pod wieczór Eliasz naprawia zniszczony ołtarz Jahwe złożony z dwunastu kamieni, nakazuje zalać ofiarę wodą i modli się żarliwie. Wtedy z nieba spada gwałtowny ogień Boży, trawiąc drwa, kamienie, ziemię i wodę w rowie. Lud upada na twarz, wołając: „Oto Pan jest Bogiem!”. Następnie spływa ulewny deszcz, kończący wieloletnią suszę.\n\n* **Geografia i kult:** Pasmo Karmelu (dzisiejsze sanktuarium rzymskokatolickie Stella Maris oraz położone na południowym wschodzie pasma El-Muhraqa czyli „miejsce spalenia”) stanowiło granicę między Izraelem a pogańską Fenicją i było tradycyjnym miejscem składania ofiar ze względu na obfite opady i stałą, gęstą zieleń.\n\n**Czytanie (1 Król 18, 39):** „Gdy to cały lud zobaczył, upadł na twarz i rzekł: «Pan jest Bogiem! Pan żywy jest Bogiem!»”",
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
      "bibleRef": "1 Król 19, 1-8",
      "desc": "Ucieczka przed gniewem królowej Izebel na skraj królestwa Judy. Odpoczynek pod krzewem janowca i umocnienie przez anioła.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rozwścieczona zgładzeniem kapłanów Baala królowa Izebel poprzysięga Eliaszowi śmierć. Przerażony prorok ucieka na południe na terytorium królestwa Judy do Beer-Szeby. Zostawia tam sługę, a sam idzie na pustynię. Zupełnie załamany, kładzie się pod krzewem janowca i prosi Boga o śmierć, mówiąc: „Dosyć już, Panie!”. Anioł dwukrotnie budzi go, przynosząc upieczony na gorących kamieniach chleb oraz dzban wody. Posilony tym pokarmem, wędruje przez 40 dni i nocy aż do góry Horeb.\n\n* **Przestrzeń geograficzna:** Beer-Szeba była historyczną, wysuniętą najbardziej na południe oazą biblijnej ziemi Kanaan, wyznaczającą „bramę” do dziczy negewskiej i pustyni Synaj.\n\n**Czytanie (1 Król 19, 4):** „A sam na odległość jednego dnia drogi poszedł na pustynię. Przyszedłszy, usiadł pod jednym z janowców i życząc sobie śmierci, rzekł: «Odszedł mój duch! Dosyć już, Panie! Odbierz mi moje życie, bo nie jestem lepszy od moich przodków».”",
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
      "bibleRef": "1 Król 19, 9-18",
      "desc": "Spotkanie z Bogiem w jaskini. Bóg nie objawia się w potężnym wichrze, trzęsieniu ziemi czy ogniu, lecz w ciszy i łagodnym powiewie.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Eliasz przybywa na góry Horeb i chroni się w jaskini. Bóg nakazuje mu wyjść, gdyż ma nastąpić objawienie majestatu Pana. Przechodzi gwałtowna wichura łamiąca skały, potem następuje trzęsienie ziemi i ogień, ale w żadnym z tych zjawisk nie ma Pana. Po ogniu następuje „szmer łagodnego powiewu” (hebr. *kol demama dakkah*). Słysząc go, zasłania twarz płaszczem i staje u wejścia. Bóg odnawia jego misję, nakazując mu namaścić Hazaela na króla Aramu, Jehu na króla Izraela i Elizeusza na swego następcę.\n\n* **Korelacja z Mojżeszem:** Wybór góry Horeb na Synaju nawiązuje wprost do objawienia Prawa Mojżeszowi w tym samym miejscu. Eliasz jako prorok ognia odkrywa, że Bóg spotyka człowieka w łagodnej ciszy, cierpliwości i intymnym dialogu serca.\n\n**Czytanie (1 Król 19, 11-12):** „A po trzęsieniu ziemi powstał ogień, lecz w ogniu nie było Pana. A po tym ogniu – szmer łagodnego powiewu. Gdy go Eliasz usłyszał, zasłonił twarz płaszczem, wyszedł i stanął przy wejściu do jaskini.”",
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
      "bibleRef": "2 Król 2, 1-18",
      "desc": "Rozdzielenie wód Jordanu uderzeniem płaszcza. Ognisty rydwan i wicher unoszący wielkiego proroka na oczach Elizeusza.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ziemska ścieżka Eliasza dobiega kresu. Wędrując z Gilgal do Betel, Jerycha i nad brzegi rzeki Jordan towarzyszy mu uczeń Elizeusz. Prorok uderza swoim płaszczem w wody Jordanu, które rozdzielają się, umożliwiając im przejście suchą nogą. Elizeusz prosi o podwójną część ducha swojego mistrza. Nagle pojawia się ognisty wóz ciągnięty przez ogniste konie, rozdzielając ich, a Eliasz w gwałtownym wichrze zostaje porwany do nieba. Elizeusz podejmuje jego płaszcz jako symbol sukcesji.\n\n* **Topografia przejścia i tradycja:** Dolina Jordanu koło Jerycha od zawsze była punktem granicznym między ziemią ustrukturyzowaną a nieokiełznaną pustynią. Wniebowzięcie Eliasza w tym miejscu uczyniło z tego obszaru przestrzeń mesjańskich oczekiwań, które kilkaset lat później dopełniły się w działalności św. Jana Chrzciciela (działającego w tym samym duchu i mocy co Eliasz) chrzczącego w wodach Jordanu.\n\n**Czytanie (2 Król 2, 11):** „Podczas gdy oni szli i rozmawiali, oto zjawił się wóz ognisty wraz z końmi ognistymi i rozdzielił obydwu; a Eliasz wśród wichru wstąpił do niebios.”",
      "iconName": "Sparkles",
      "chronologyOrder": 8
    }
  ]
};

export default elijahJourneyJourney;
