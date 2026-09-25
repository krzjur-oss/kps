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
      "bibleRef": "1 Sam 3, 1-21",
      "desc": "Służba młodego Samuela u Helego w przybytku i nocne powołanie przez Boga, zwiastujące kres starej epoki.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Samuel, oddany przez swoją matkę Annę na służbę Bogu (jako wotum dziękczynne), dorasta w centralnym sanktuarium Izraela w Szilo pod opieką arcykapłana Helego. Pewnej nocy słyszy głos wołający go po imieniu. Początkowo sądzi, że to Heli, lecz za trzecim razem kapłan rozumie, że to Pan przemawia do chłopca, i nakazuje mu odpowiedzieć: „Mów, Panie, bo sługa Twój słucha”. Wizja ta zapowiada odrzucenie zepsutego domu Helego i powołanie Samuela na proroka całego Izraela.\n\n* **Archeologia i historia:** Szilo (dzisiejsze Seilun, położone w terytorym Efraima) było głównym religijnym i politycznym centrum zjednoczonych plemion przez ponad 300 lat sędziów, mieszcząc Namiot Spotkania i Arkę Przymierza. Wykopaliska archeologiczne potwierdziły gwałtowne zniszczenie i pożar miasta z rąk Filistynów około 1050 r. p.n.e. po bitwie pod Afek, co doprowadziło do utraty i tułaczki Arki.\n\n**Czytanie (1 Sam 3, 10):** „Przybył Pan i stanąwszy zawołał jak poprzednim razem: «Samuelu, Samuelu!» Samuel odpowiedział: «Mów, bo sługa Twój słucha».”",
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
      "bibleRef": "1 Sam 7, 15-17; 9, 1-27",
      "desc": "Rodzinne miasto Samuela, będące jego stałą rezydencją, miejscem sprawowania sądów i odprawiania kultu.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rama (utożsamiana z Ramataim-Cofim na wzgórzach Efraima) była rodzinnym miastem Samuela, gdzie przyszedł na świat i gdzie ostatecznie powrócił po zniszczeniu Szilo. Stamtąd zarządzał sprawami narodu, zbudował tam ołtarz dla Pana i tam też udawały się delegacje ludu z żądaniem: „Ustanów nam króla, aby nami rządził, jak to jest u innych narodów”.\n\n* **Geografia lokalna:** Rama leżała około 8 km na północ od Jerozolimy (wówczas jeszcze jebusyckiej twierdzy) na strategicznym wzniesieniu o dominującym widoku na okoliczne góry, co czyniło ją naturalnym punktem administracyjnym.\n\n**Czytanie (1 Sam 7, 17):** „Potem wracał do Rama, bo tam był jego dom i tam też sądził Izraela. Tam również zbudował ołtarz dla Pana.”",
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
      "bibleRef": "1 Sam 7, 3-12",
      "desc": "Zgromadzenie pokutne Izraela, odwrócenie się od bożków i cudowne zwycięstwo nad Filistynami, przypieczętowane kamieniem Ebenezer.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Widząc skruchę ludu, Samuel zwołuje cały Izrael do Mispy, gdzie nakazuje im wylać wodę przed Panem na znak postu i pokuty za grzechy bałwochwalstwa. Gdy Filistyni dowiadują się o zgromadzeniu, ruszają zbrojnie do ataku. Przerażony lud błaga Samuela o wstawiennictwo. Bóg odpowiada potężnym grzmotem, który wywołuje panikę u wroga, pozwalając Izraelowi odnieść decydujące zwycięstwo.\n\n* **Kamień Ebenezer:** Po bitwie Samuel wznosi pamiątkowy kamień pomiędzy Mispą a Szen, nazywając go Ebenezer (Kamień Pomocy), wyznając: „Aż dotąd pomagał nam Pan”.\n* **Badania archeologiczne:** Mispa leżała w terytorium Beniamina i jest utożsamiana z Tell en-Nasbeh. Wykopaliska ukazały potężne mury obronne i bramy z epoki żelaza, potwierdzające jej funkcję jako ważnej strażnicy granicznej.\n\n**Czytanie (1 Sam 7, 12):** „Wziął Samuel jeden kamień i położył go między Mispą a Szen, i nazwał go Ebenezer, mówiąc: «Aż dotąd pomagał nam Pan».”",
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
      "bibleRef": "1 Sam 7, 16; Rdz 28, 10-19",
      "desc": "Objazd sędziowski Samuela: sprawowanie sprawiedliwości w starożytnym sanktuarium przymierza i snu Jakuba.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Aby zjednoczyć wewnętrznie rozbite i zdezorganizowane plemiona, Samuel wprowadza innowacyjny system sądownictwa objazdowego. Betel staje się jednym z filarów tego corocznego objazdu, obok Gilgal i Mispy. Rozstrzygając spory, Samuel jednocześnie przypominał ludowi o wierności Prawu Mojżeszowemu i autorytecie Przymierza.\n\n* **Tradycja i znaczenie:** Położone około 12 mil na północ od Jerozolimy Betel (niegdyś kananejska Luza) było niezwykle mocno zakorzenione w świadomości Izraelitów. To tutaj patriarcha Jakub przeżył swoją wizję drabiny sięgającej nieba i wzniósł stelę wotywną, nadając miejscu nazwę Bet-El (Dom Boży).\n\n**Czytanie (1 Sam 7, 16):** „I odbywał co roku objazd Betel, Gilgal i Mispy, a we wszystkich tych miejscowościach sprawował sądy nad Izraelem.”",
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
      "bibleRef": "1 Sam 11, 14-15; 15, 10-35",
      "desc": "Namaszczenie i potwierdzenie władzy Saula, a później surowe odrzucenie go przez Samuela za nieposłuszeństwo.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Gilgal staje się miejscem wielkich triumfów i dramatów raczkującej monarchii. To tutaj, po zwycięstwie Saula nad Ammonitami pod Jabesz w Gileadzie, Samuel zwołuje lud, by uroczyście odnowić i potwierdzić królestwo przed Panem. Jednak ten sam ołtarz staje się świadkiem upadku króla: gdy Saul składa ofiary bez czekania na przybycie proroka, a później ocala pogańskiego króla Agaga wraz z łupami z Amaleku ze szkodą dla nakazu świętej klątwy, Samuel ogłasza odrzucenie go przez Boga.\n\n* **Rys historyczny:** Gilgal na wschód od Jerycha było pierwszym obozowiskiem Izraelitów po przekroczeniu rzeki Jordan z Jozue, gdzie wzniesiono dwanaście kamieni pamięci, upamiętniających obrzezanie całego narodu po wędrówce pustynnej.\n\n**Czytanie (1 Sam 15, 22):** „Wtedy rzekł Samuel: «Czyż milsze są dla Pana całopalenia i ofiary rzeźne od posłuszeństwa głosowi Pana? Oto posłuszeństwo lepsze jest od ofiary, a uległość – od tłuszczu baranów».”",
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
      "bibleRef": "1 Sam 16, 1-13",
      "desc": "Potajemna podróż Samuela do Betlejem na wezwanie Pana, by spośród synów Jessego namaścić na króla młodego pasterza Dawida.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rozpaczawszy nad upadkiem i obłędem Saula, Samuel zostaje posłany przez Boga do Betlejem z naczyniem napełnionym oliwą. Aby uniknąć podejrzeń zazdrosnego króla, Samuel zabiera ze sobą jałowicę na ofiarę. Gdy Jesse przedstawia swoich postawnych, starszych synów, Bóg instruuje proroka: „Nie patrz na jego wygląd ani na wysoki wzrost, gdyż go odrzuciłem. [...] Człowiek patrzy na to, co widoczne dla oczu, Pan zaś patrzy na serce”. Ostatecznie z pola zostaje sprowadzony najmłodszy pasterz – Dawid, którego Samuel namaszcza pośrodku jego braci.\n\n* **Perspektywa geograficzna:** Przeniesienie namaszczenia królewskiego z górzystego terytorium Benjamina na południe, ku wzgórzom Judy i Betlejem, zdefiniowało przyszłą chwałę zjednoczonego państwa oraz otworzyło drogę do odległego o stulecia narodzenia Mesjasza w tym samym mieście.\n\n**Czytanie (1 Sam 16, 7.13):** „Wziął więc Samuel róg z oliwą i namaścił go pośrodku jego braci. Od tego dnia duch Pański opanował Dawida.”",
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
      "bibleRef": "1 Sam 25, 1",
      "desc": "Śmierć Samuela w Ramie – koniec epoki sędziów, moment wielkiej żałoby i pogrzebu na oczach całego zjednoczonego Izraela.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Droga ziemska proroka dobiega końca w jego ojczystym mieście Ramie. Informacja o jego odejściu głęboko wstrząsa narodem. Cały Izrael gromadzi się, by opłakiwać wielkiego sprawiedliwego lidera, który przeprowadził naród przez burzliwe lata przemian ustrojowych.\n\n* **Świętość pamięci:** Tradycja pochówku Samuela w jego domu w Ramie przetrwała stulecia. Dziś sanktuarium i rzekomy grobowiec Samuela (Nabi Samwil) leży na wysokim, malowniczym wzniesieniu koło Jerozolimy, odwiedzanym do dziś przez pielgrzymów judaizmu, chrześcijaństwa oraz islamu.\n\n**Czytanie (1 Sam 25, 1):** „Tymczasem umarł Samuel. Zebrał się cały Izrael, aby go opłakiwać, i pochowano go w jego posiadłości w Rama.”",
      "iconName": "Skull",
      "chronologyOrder": 7
    }
  ]
};

export default samuelJourneyJourney;
