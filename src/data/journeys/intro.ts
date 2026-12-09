import type { Journey } from './types';

export const introJourney: Journey = {
  "id": "intro",
  "title": "Wprowadzenie",
  "subtitle": "Interaktywny Atlas Biblijny",
  "description": "Szanowny Użytkowniku, witaj w interaktywnym atlasie Krainy Pisma Świętego. Ten program pozwoli Ci śledzić geograficzne ścieżki i chronologiczny przebieg historii zbawienia. Wybierz jedną z tras z poniższego menu, aby rozpocząć niesamowitą wędrówkę.",
  "era": "Wprowadzenie do Atlasu",
  "mapCenter": [
    31.5,
    39
  ],
  "mapZoom": 5.5,
  "periods": {
    "wstep": {
      "id": "wstep",
      "label": "Wprowadzenie i Przewodnik",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#a64d32]",
      "description": "Opis kluczowych regionów biblijnych łączących Stary i Nowy Testament."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Jerozolima – Serce Ziemi Świętej",
      "locationName": "Jerozolima",
      "lat": 31.7761,
      "lng": 35.2355,
      "period": "wstep",
      "periodLabel": "Wprowadzenie i Przewodnik",
      "bibleRef": "Ps 122, 1-9",
      "desc": "Duchowa stolica, łącząca dzieje królów, proroków, ofiarę Jezusa Chrystusa oraz narodziny Kościoła.",
      "fullDesc": "**Zanim wybierzesz trasę, przeczytaj Samouczek.**\n\n**Witaj w Krainach Pisma Świętego!**\n\nJerozolima to geograficzne i duchowe centrum opowieści biblijnej. Tutaj Salomon wzniósł świątynię, Dawid ustanowił swoją stolicę, a Jezus Chrystus dokonał dzieła Odkupienia na wzgórzu Golgoty.\n\n### Jak korzystać z programu?\n\n1. **Wybór Podróży:** Z rozwijanego menu w panelu bocznym wybierz dowolny szlak ze Starego lub Nowego Testamentu.\n2. **Przewijanie Osi Czasu:** Używaj dolnego panelu lub przycisków *Wstecz/Dalej* do poruszania się po wydarzeniach w kolejności chronologicznej.\n3. **Mapy i Podgląd:** Przybliżaj, oddalaj i przełączaj widok mapy (Karta lub Teren / Satelita) w lewym górnym rogu oraz korzystaj z kontrolek powiększenia w prawym górnym rogu.\n4. **Lektor:** Kliknij przycisk **Odtwórz**, aby odsłuchać opis wydarzenia czytany przez lektora w języku polskim (przycisk **Zatrzymaj** przerywa odtwarzanie).\n5. **Miniquiz trasy:** Dla większości tras (poza wprowadzeniem) przygotowano interaktywny quiz dotyczący całej podróży — znajdziesz go w zakładce **Miniquiz** obok zakładki **Miejsca** w panelu bocznym.\n\nŻyczymy owocnej i inspirującej wędrówki!",
      "biblicalText": "**1** Pieśń stopni. Dawidowa. Uradowałem się, gdy mi powiedziano: Pójdziemy do domu Pańskiego! **2** Już stoją nasze nogi w twych bramach, o Jeruzalem, **3** Jeruzalem, wzniesione jako miasto o gęstej i zwartej zabudowie. **4** Tam wstępują pokolenia, pokolenia Pańskie, według prawa Izraela, aby wielbić imię Pańskie. **5** Tam ustawiono trony sędziowskie, trony domu Dawida. **6** Proście o pokój dla Jeruzalem, niech zażywają pokoju ci, którzy ciebie miłują! **7** Niech pokój będzie w twoich murach, a bezpieczeństwo w twych pałacach! **8** Przez wzgląd na moich braci i przyjaciół będę mówił: Pokój w tobie! **9** Przez wzgląd na dom Pana, Boga naszego, będę się modlił o dobro dla ciebie.",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Mezopotamia – Początki i Wygnanie",
      "locationName": "Babilon / Ur chaldejskie",
      "lat": 32.5422,
      "lng": 44.4211,
      "period": "wstep",
      "periodLabel": "Wprowadzenie i Przewodnik",
      "bibleRef": "Rdz 12, 1; Dn 1, 1",
      "desc": "Kolebka patriarchów (powołanie Abrahama z Ur) oraz dramatyczny obszar przesiedlenia narodu wybranego (niewola babilońska).",
      "fullDesc": "**Mezopotamia w historii zbawienia**\n\nObszar między rzekami Tygrys i Eufrat pojawia się na samym początku Księgi Rodzaju. Stąd Bóg wezwał Abrama (Abrahama) do wyjścia do ziemi Kanaan. \n\nWiele stuleci później, Mezopotamia stała się miejscem bolesnej niewoli babilońskiej, gdzie pośród obcego państwa prorocy tacy jak Daniel, Ezechiel czy Jeremiasz podtrzymywali wierność Przymierzu i zapowiadali ostateczny powrót z wygnania.",
      "biblicalText": "**Rdz 12, 1**\n**1** Pan rzekł do Abrama: Wyjdź z twojej ziemi rodzinnej i z domu twego ojca do kraju, który ci ukażę.\n\n**Dn 1, 1**\n**1** W trzecim roku panowania króla judzkiego, Jojakima, przybył król babiloński, Nabuchodonozor, pod Jerozolimę i oblegał ją.",
      "iconName": "Map",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Półwysep Synaj – Przymierze z Narodem",
      "locationName": "Góra Synaj (Egipt)",
      "lat": 28.5394,
      "lng": 33.9749,
      "period": "wstep",
      "periodLabel": "Wprowadzenie i Przewodnik",
      "bibleRef": "Wj 19, 1-6",
      "desc": "Doświadczenie wyjścia z niewoli egipskiej, wędrówki przez pustynię i nadania Dekalogu Mojżeszowi.",
      "fullDesc": "**Droga Przez Pustynię**\n\nPustynia Synajska to przestrzeń formacji całego narodu powołanego do wolności. Na Górze Synaj (Horeb), Bóg zawiera wieczne przymierze z Izraelem, dając mu Dziesięć Przykazań (Dekalog) i wskazując drogę kultyczną oraz społeczną do realizacji Jego sprawiedliwości.",
      "biblicalText": "**1** Było to w trzecim miesiącu od wyjścia Izraelitów z Egiptu; w tym dniu przybyli na pustynię Synaj. **2** Wyruszyli z Refidim, a po przybyciu na pustynię Synaj rozbili obóz na pustyni. Izrael obozował tam naprzeciw góry. **3** Mojżesz wszedł wtedy na górę do Boga, a Pan zawołał na niego z góry i powiedział: Tak powiesz domowi Jakuba i to oznajmisz Izraelitom: **4** Wyście widzieli, co uczyniłem Egiptowi, jak niosłem was na skrzydłach orlich i przywiodłem was do Mnie. **5** Teraz, jeśli pilnie słuchać będziecie głosu mego i strzec mojego przymierza, będziecie szczególną moją własnością pośród wszystkich narodów, gdyż do Mnie należy cała ziemia. **6** Lecz wy będziecie Mi królestwem kapłanów i ludem świętym. Takie to słowa powiedz Izraelitom.",
      "iconName": "Flame",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Galilea – Ziemska Misja Zbawiciela",
      "locationName": "Nazaret / Jezioro Galilejskie",
      "lat": 32.7019,
      "lng": 35.3001,
      "period": "wstep",
      "periodLabel": "Wprowadzenie i Przewodnik",
      "bibleRef": "Mk 1, 14-15",
      "desc": "Miejsce dorastania Jezusa w Nazarecie, powołania rybaków oraz większości cudów i orędzia o Królestwie Bożym.",
      "fullDesc": "**Dramat i Piękno Galilei**\n\nGalilea, zwana w Starym Testamencie „Galileą pogan”, stała się główną sceną ziemskiego przepowiadania Jezusa Chrystusa. To na brzegach Jeziora Tyberiadzkiego (Galilejskiego) powołał pierwszych apostołów – Piotra, Andrzeja, Jakuba i Jana. \n\nTutaj wygłosił Kazanie na Górze i potwierdził swoje Boskie posłannictwo licznymi znakami, takimi jak uciszenie burzy czy rozmnożenie chleba, otwierając serca ludzkie na nową naukę pełną mocy i miłości.",
      "biblicalText": "**14** Gdy Jan został uwięziony, Jezus przyszedł do Galilei i głosił Ewangelię Bożą. Mówił: **15** Czas się wypełnił i bliskie jest królestwo Boże. Nawracajcie się i wierzcie w Ewangelię!",
      "iconName": "BookOpen",
      "chronologyOrder": 4
    }
  ]
};

export default introJourney;
