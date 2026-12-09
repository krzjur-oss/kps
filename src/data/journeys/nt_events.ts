import type { Journey } from './types';

export const ntEventsJourney: Journey = {
  "id": "nt_events",
  "title": "Nowy Testament: Ucieleśnienie Wiary",
  "subtitle": "Kluczowe Drogi Nowego Testamentu",
  "description": "Geograficzna wędrówka przez epokowe wydarzenia Nowego Testamentu – od narodzin Chrystusa, przez chrzest i publiczną misję, aż po nawrócenie św. Pawła i chrystianizację Europy. Zobacz, jak wiara ucieleśnia się w czasie, miejscu i kulturze.",
  "era": "I wiek po Chr. (ok. 4 r. przed Chr. – ok. 52 r. po Chr.)",
  "mapCenter": [
    34.5,
    31
  ],
  "mapZoom": 5.2,
  "periods": {
    "dziecinstwo": {
      "id": "dziecinstwo",
      "label": "Narodziny i dzieciństwo Jezusa",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Podróż Świętej Rodziny z Nazaretu do Betlejem w Judei."
    },
    "publiczna": {
      "id": "publiczna",
      "label": "Działalność i misja",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Inicjacja publicznej misji Jezusa nad Jordanem oraz Jego nauczanie w Kafarnaum."
    },
    "pawel_wschod": {
      "id": "pawel_wschod",
      "label": "Damaszek i Syria",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Dramatyczna próba, olśnienie z nieba i początek apostolstwa św. Pawła."
    },
    "pawel_europa": {
      "id": "pawel_europa",
      "label": "Ateny i Europa",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Misja europejska św. Pawła i legendarne wystąpienie na Areopagu w Atenach."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Zwiastowanie i Nazaret",
      "locationName": "Nazaret (Galileja)",
      "lat": 32.7019,
      "lng": 35.3035,
      "period": "dziecinstwo",
      "periodLabel": "Narodziny i dzieciństwo Jezusa",
      "bibleRef": "Łk 2, 1-4",
      "desc": "Nazaret jako ojczyzna Maryi, Józefa i ukrytego życia Zbawiciela.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Nazaret w czasach Jezusa był niewielką żydowską wioską w Galilei. Tradycja katolicka podkreśla, że „każdy kamień” tego miejsca został uświęcony przez trzydzieści lat życia Odkupiciela opartego na pokorze i pracy, przygotowującego do publicznej posługi. Stąd Józef musiał udać się z brzemienną Maryją w daleką trasę ku Judei.\n\n**Czytanie (Łk 2, 4-5):** „Udał się także Józef z Galilei, z miasta Nazaret, do Judei, do miasta Dawidowego zwanego Betlejem, ponieważ pochodził z domu i rodu Dawida, żeby się dać zapisać z poślubioną sobie Maryją, która była brzemienna.”",
      "biblicalText": "**1** W owym czasie wyszło rozporządzenie cezara Augusta, żeby przeprowadzić spis ludności w całym świecie. **2** Pierwszy ten spis odbył się wówczas, gdy wielkorządcą Syrii był Kwiryniusz. **3** Podążali więc wszyscy, aby się dać zapisać, każdy do swego miasta. **4** Udał się także Józef z Galilei, z miasta Nazaret, do Judei, do miasta Dawidowego zwanego Betlejem, ponieważ pochodził z domu i rodu Dawida,",
      "iconName": "Home",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Narodzenie Pańskie w Betlejem",
      "locationName": "Betlejem (Judeja)",
      "lat": 31.7057,
      "lng": 35.2026,
      "period": "dziecinstwo",
      "periodLabel": "Narodziny i dzieciństwo Jezusa",
      "bibleRef": "Łk 2, 5-7",
      "desc": "Wypełnienie obietnic proroków i narodziny Mesjasza w mieście Dawidowym.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Betlejem, położone w Judei pierwotne miasto króla Dawida, stanowiło punkt docelowy trudnej podróży Świętej Rodziny w czasach rzymskich. Narodziny Jezusa w ubóstwie stajenki potwierdzają Jego królewską tożsamość i duchową bliskość z ludźmi zapomnianymi przez ówczesny świat.\n\n**Czytanie (Łk 2, 5-7):** „[Udał się] żeby się dać zapisać z poślubioną sobie Maryją, która była brzemienna. Kiedy tam przebywali, nadszedł dla Maryi czas rozwiązania. Powiła swego pierworodnego Syna, owinęła Go w pieluszki i położyła w żłobie, gdyż nie było dla nich miejsca w gospodzie.”",
      "biblicalText": "**5** żeby się dać zapisać z poślubioną sobie Maryją, która była brzemienna. **6** Kiedy tam przebywali, nadszedł dla Maryi czas rozwiązania. **7** Powiła swego pierworodnego Syna, owinęła Go w pieluszki i położyła w żłobie, gdyż nie było dla nich miejsca w gospodzie.",
      "iconName": "Award",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Chrzest w Jordanie",
      "locationName": "Betania za Jordanem",
      "lat": 31.8375,
      "lng": 35.5458,
      "period": "publiczna",
      "periodLabel": "Działalność i misja",
      "bibleRef": "Mt 3, 13-17",
      "desc": "Objawienie Trójcy Świętej i początek zbawczego dzieła Pana.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Rzeka Jordan była naturalną linią demarkacyjną i symbolem przejścia. Przychodząc do Jana, Jezus uświęca wody i ukazuje uniżenie Boga biorącego na siebie winy człowieka. Niebiosa się roztwierają, a Duch Święty zstępuje jako tchnienie Ojca.\n\n**Czytanie (Mt 3, 13.15-16):** „Wtedy przyszedł Jezus z Galilei nad Jordan do Jana, żeby przyjąć od niego chrzest. [...] Jezus mu odpowiedział: «Ustąp teraz, bo tak godzi się nam wypełnić wszystko, co sprawiedliwe». Wtedy Mu ustąpił. A gdy Jezus został ochrzczony, natychmiast wyszedł z wody. A oto otworzyły się nad Nim niebiosa i ujrzał Ducha Bożego zstępującego jak gołębica i przychodzącego nad Niego.”",
      "biblicalText": "**13** Wtedy przyszedł Jezus z Galilei nad Jordan do Jana, żeby przyjąć od niego chrzest. **14** Lecz Jan powstrzymywał Go, mówiąc: To ja potrzebuję chrztu od Ciebie, a Ty przychodzisz do mnie? **15** Jezus mu odpowiedział: Ustąp teraz, bo tak godzi się nam wypełnić wszystko, co sprawiedliwe. Wtedy Mu ustąpił. **16** A gdy Jezus został ochrzczony, natychmiast wyszedł z wody. A oto otworzyły się nad Nim niebiosa i ujrzał Ducha Bożego zstępującego jak gołębica i przychodzącego nad Niego. **17** A oto głos z nieba mówił: Ten jest mój Syn umiłowany, w którym mam upodobanie.",
      "iconName": "Droplet",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Działalność w Kafarnaum",
      "locationName": "Kafarnaum",
      "lat": 32.8808,
      "lng": 35.575,
      "period": "publiczna",
      "periodLabel": "Działalność i misja",
      "bibleRef": "Mt 4, 12-17",
      "desc": "Sercem Jezusa staje się małe miasteczko rybackie nad Jeziorem Galilejskim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Kafarnaum (hebr. *Kfar Nahum* – „Wioska Pocieszenia”) stało się centrum misji Jezusa. Archeologia potwierdza istnienie tam synagogi oraz domów rybackich, w tym domu św. Piotra. Jezus przeniósł się tam z Nazaretu, co św. Tomasz z Akwinu interpretuje mistycznie jako przejście od „kwiatu” (Nazaret) do „najpiękniejszej wioski” (Kafarnaum), symbolizującej Kościół.\n\n**Czytanie (Mt 4, 12-17):** „Gdy [Jezus] posłyszał, że Jan został uwięziony, usunął się do Galilei. Opuścił jednak Nazaret, przyszedł i osiadł w Kafarnaum nad jeziorem, na pograniczu [ziem] Zabulona i Neftalego. Tak miało się spełnić słowo proroka Izajasza: «Ziemia Zabulona i ziemia Neftalego, na drodze ku morzu, Zajordanie, Galilea pogan! Lud, który siedział w ciemności, ujrzał światło wielkie, i mieszkańcom cienistej krainy śmierci wzeszło światło». Odtąd począł Jezus nauczać i mówić: «Nawracajcie się, albowiem bliskie jest królestwo niebieskie».”",
      "biblicalText": "**12** Gdy [Jezus] posłyszał, że Jan został uwięziony, usunął się do Galilei. **13** Opuścił jednak Nazaret, przyszedł i osiadł w Kafarnaum nad jeziorem, na pograniczu [ziem] Zabulona i Neftalego. **14** Tak miało się spełnić słowo proroka Izajasza: **15** Ziemia Zabulona i ziemia Neftalego, na drodze ku morzu, Zajordanie, Galilea pogan! **16** Lud, który siedział w ciemności, ujrzał światło wielkie, i mieszkańcom cienistej krainy śmierci wzeszło światło. **17** Odtąd począł Jezus nauczać i mówić: Nawracajcie się, albowiem bliskie jest królestwo niebieskie.",
      "iconName": "Compass",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Damaszek: Droga do Damaszku",
      "locationName": "Droga do Damaszku (Syria)",
      "lat": 33.5138,
      "lng": 36.292,
      "period": "pawel_wschod",
      "periodLabel": "Damaszek i Syria",
      "bibleRef": "Dz 9, 1-6",
      "desc": "Cudowne oślepienie Saula i wezwanie do zaniechania prześladowań Kościoła.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Damaszek jest jednym z najstarszych miast świata. W I wieku n.e. posiadał liczną społeczność żydowską (ok. 50 000 osób). Wydarzenie na drodze do Damaszku zmieniło prześladowcę Saula w Apostoła Narodów. Archeologia wskazuje na ulicę Prostą (*Via Recta*), która do dziś istnieje w strukturze miasta i jest wymieniona w Dziejach Apostolskich jako miejsce pobytu Pawła po nawróceniu.\n\n**Czytanie (Dz 9, 1-6):** „Szaweł ciągle jeszcze siał grozę i dyszał żądzą zabijania uczniów Pańskich. Udał się do arcykapłana i poprosił go o listy do synagog w Damaszku, aby mógł uwięzić i przyprowadzić do Jeruzalem mężczyzn i kobiety, zwolenników tej drogi, jeśliby jakichś znalazł. Gdy zbliżał się już w swojej podróży do Damaszku, olśniła go nagle światłość z nieba. A gdy upadł na ziemię, usłyszał głos, który mówił: «Szawle, Szawle, dlaczego Mnie prześladujesz?» «Kto jesteś, Panie?» – powiedział. A On: «Ja jestem Jezus, którego ty prześladujesz. Wstań i wejdź do miasta, tam ci powiedzą, co masz czynić».”",
      "biblicalText": "**1** Szaweł ciągle jeszcze siał grozę i dyszał żądzą zabijania uczniów Pańskich. Udał się do arcykapłana **2** i poprosił go o listy do synagog w Damaszku, aby mógł uwięzić i przyprowadzić do Jeruzalem mężczyzn i kobiety, zwolenników tej drogi, jeśliby jakichś znalazł. **3** Gdy zbliżał się już w swojej podróży do Damaszku, olśniła go nagle światłość z nieba. **4** A gdy upadł na ziemię, usłyszał głos, który mówił: Szawle, Szawle, dlaczego Mnie prześladujesz? **5** Kto jesteś, Panie? – powiedział. A On: Ja jestem Jezus, którego ty prześladujesz. **6** Wstań i wejdź do miasta, tam ci powiedzą, co masz czynić.",
      "iconName": "Flame",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Ateny: Paweł na Areopagu",
      "locationName": "Kopiec Areopagu (Ateny)",
      "lat": 37.9715,
      "lng": 23.7269,
      "period": "pawel_europa",
      "periodLabel": "Ateny i Europa",
      "bibleRef": "Dz 17, 22-24",
      "desc": "Most między chrześcijaństwem a światem helleńskim i filozofią antyczną.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Ateny, choć politycznie podupadłe, wciąż były stolicą kultury i filozofii. Paweł, przemawiając na Areopagu, zbudował „most” między Ewangelią a światem pogańskim, odwołując się do ołtarza „Nieznanego Boga”. Papież Franciszek wskazuje to wydarzenie jako wzór inkulturacji. Archeologia pozwala zidentyfikować Areopag oraz Agorę, gdzie Paweł dyskutował z filozofami.\n\n**Czytanie (Dz 17, 22-24):** „«Mężowie ateńscy – przemówił Paweł, stanąwszy w środku Areopagu – widzę, że jesteście pod każdym względem bardzo religijni. Przechodząc bowiem i oglądając wasze świętości jedną po drugiej, znalazłem też ołtarz z napisem: „Nieznanemu Bogu”. Ja wam głoszę to, co czcicie, nie znając. Bóg, który stworzył świat i wszystko, co w nim istnieje, On, który jest Panem nieba i ziemi, nie mieszka w świątyniach ręką zbudowanych».”",
      "biblicalText": "**22** Mężowie ateńscy – przemówił Paweł, stanąwszy w środku Areopagu – widzę, że jesteście pod każdym względem bardzo religijni. **23** Przechodząc bowiem i oglądając wasze świętości jedną po drugiej, znalazłem też ołtarz z napisem: Nieznanemu Bogu. Ja wam głoszę to, co czcicie, nie znając. **24** Bóg, który stworzył świat i wszystko, co w nim istnieje, On, który jest Panem nieba i ziemi, nie mieszka w świątyniach ręką zbudowanych",
      "iconName": "BookOpen",
      "chronologyOrder": 6
    }
  ]
};

export default ntEventsJourney;
