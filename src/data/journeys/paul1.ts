import type { Journey } from './types';

export const paul1Journey: Journey = {
  "id": "paul1",
  "title": "I Podróż Misyjna św. Pawła",
  "subtitle": "Wyprawa na Cypr i do Azji Mniejszej",
  "description": "Pierwsza wielka wyprawa apostolska św. Pawła i Barnaby (ok. 45-49 r. po Chr.), rozpoczynająca zorganizowaną misję głoszenia Ewangelii poganom.",
  "era": "ok. 45 – 49 r. po Chr.",
  "mapCenter": [
    36.5,
    33.5
  ],
  "mapZoom": 6,
  "periods": {
    "cypr": {
      "id": "cypr",
      "label": "Misja na Cyprze",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Początkowy etap podróży przez wyspę Cypr m.in. Salaminę i Pafos."
    },
    "pizydia": {
      "id": "pizydia",
      "label": "Góry i Azja Mniejsza",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Trudna wędrówka przez pasma górskie Taurus do Antiochii Pizydyjskiej i Listry."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Powołanie w Antiochii",
      "locationName": "Antiochia Syryjska (dzisiejsza Antakya)",
      "lat": 36.2023,
      "lng": 36.1613,
      "period": "cypr",
      "periodLabel": "Misja na Cyprze",
      "bibleRef": "Dz 13, 2-3",
      "desc": "Powołanie i rozesłanie Barnaby oraz Szawła (Pawła) pod natchnieniem Ducha Świętego.",
      "fullDesc": "**Kontekst biblijny:** Wspólnota w Antiochii Syryjskiej powstała dzięki wiernym uciekającym z Jerozolimy po męczeństwie Szczepana. To tutaj po raz pierwszy zaczęto głosić Ewangelię nie tylko Żydom, ale i Grekom (poganom), i to tutaj uczniów po raz pierwszy nazwano „chrześcijanami” (Dz 11, 19-21.26). Gdy odprawiali publiczne nabożeństwo i pościli, Duch Święty rzekł: «Wyznaczcie Mi już Barnabę i Szawła do dzieła, do którego ich powołałem» (Dz 13, 2). Wtedy po poście i modlitwie oraz po włożeniu na nich rąk, wyprawili ich.\n\n**Kontekst historyczny:** Antiochia była trzecim co do wielkości miastem Imperium Rzymskiego (po Rzymie i Aleksandrii), liczącym ponad pół miliona mieszkańców. Jako stolica prowincji Syrii, stanowiła idealny punkt wyjścia dla misji światowej ze względu na swoją wielokulturowość i strategiczne położenie.",
      "biblicalText": "**2** Gdy odprawiali publiczne nabożeństwo i pościli, rzekł Duch Święty: Wyznaczcie Mi już Barnabę i Szawła do dzieła, do którego ich powołałem. **3** Wtedy odprawiwszy post i modlitwę oraz położywszy na nich ręce, wyprawili ich.",
      "iconName": "Flame",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Lądowanie w Salaminie na Cyprze",
      "locationName": "Salamina (Cypr)",
      "lat": 35.1764,
      "lng": 33.9103,
      "period": "cypr",
      "periodLabel": "Misja na Cyprze",
      "bibleRef": "Dz 13, 4-5",
      "desc": "Zstąpienie do portu Seleucja i żegluga na Cypr. Głoszenie Słowa Bożego w synagogach.",
      "fullDesc": "„A oni wysłani przez Ducha Świętego zeszli do Seleucji, a stamtąd odpłynęli na Cypr. Gdy przybyli do Salaminy, głosili słowo Boże w synagogach żydowskich...” (Dz 13, 4-5). Towarzyszył im jako pomocnik Jan Marek, późniejszy ewangelista. Głoszenie rozpoczęto od tamtejszych synagog.",
      "biblicalText": "**4** A oni wysłani przez Ducha Świętego zeszli do Seleucji, a stamtąd odpłynęli na Cypr. **5** Gdy przybyli do Salaminy, głosili słowo Boże w synagogach żydowskich; mieli też Jana do pomocy.",
      "iconName": "Compass",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Misja na Cyprze i nawrócenie Prokonsula",
      "locationName": "Pafos (Cypr Zachodni)",
      "lat": 34.772,
      "lng": 32.4246,
      "period": "cypr",
      "periodLabel": "Misja na Cyprze",
      "bibleRef": "Dz 13, 4-6",
      "desc": "Przejście całej wyspy, starcie z czarnoksiężnikiem Elimasem i owocne świadectwo przed władzą rzymską.",
      "fullDesc": "**Kontekst biblijny:** Wybór Cypru był naturalny, gdyż Barnaba pochodził z tej wyspy. Kluczowym momentem było spotkanie i rozmowa w Pafos z prokonsulem Sergiuszem Pawłem, co symbolizowało otwarcie się Ewangelii na rzymskie elity władzy (Dz 13, 4-12). Szaweł (który odtąd nazywa się Pawłem) napełniony Duchem Świętym sprawił, że sprzeciwiający się mu czarnoksiężnik Elimas czasowo oślepł, co ugruntowało wiarę prokonsula.\n\n**Kontekst historyczny:** Cypr był rzymską prowincją senacką. Zamieszkiwała go mieszanka ludności greckojęzycznej oraz licznej diaspory żydowskiej, która posiadała tam swoje synagogi, co Paweł wykorzystywał jako pierwsze miejsca głoszenia.",
      "biblicalText": "**4** A oni wysłani przez Ducha Świętego zeszli do Seleucji, a stamtąd odpłynęli na Cypr. **5** Gdy przybyli do Salaminy, głosili słowo Boże w synagogach żydowskich; mieli też Jana do pomocy. **6** Gdy przeszli przez całą wyspę aż do Pafos, spotkali pewnego maga, fałszywego proroka żydowskiego, imieniem Bar-Jezus,",
      "iconName": "Eye",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Przełom w Antiochii Pizydyjskiej",
      "locationName": "Antiochia Pizydyjska (dzisiejszy Yalvaç)",
      "lat": 38.2936,
      "lng": 31.1856,
      "period": "pizydia",
      "periodLabel": "Góry i Azja Mniejsza",
      "bibleRef": "Dz 13, 14. 46",
      "desc": "Opuszczenie Cypru, przeprawa przez góry i przełomowa decyzja o skierowaniu misji do pogan.",
      "fullDesc": "W synagodze w Antiochii Pizydyjskiej Paweł wygłosił wielką mowę historyczno-teologiczną. Gdy część Żydów zaczęła bluźnić i zaprzeczać, apostołowie sformułowali wielką zasadę: „Należało głosić słowo Boże najpierw wam. Skoro jednak je odrzucacie i sami uznajecie się za niegodnych życia wiecznego, zwracamy się do pogan” (Dz 13, 46). Wywołało to radość wśród nie-Żydów.",
      "biblicalText": "**14** Oni zaś przeszli przez Perge, dotarli do Antiochii Pizydyjskiej, weszli w dzień szabatu do synagogi i usiedli. **46** Wtedy Paweł i Barnaba powiedzieli odważnie: Należało głosić słowo Boże najpierw wam. Skoro jednak odrzucacie je i sami uznajecie się za niegodnych życia wiecznego, zwracamy się do pogan.",
      "iconName": "ArrowUpRight",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Wydarzenia w Listrze",
      "locationName": "Listra (Lystra)",
      "lat": 37.5815,
      "lng": 32.4504,
      "period": "pizydia",
      "periodLabel": "Góry i Azja Mniejsza",
      "bibleRef": "Dz 14, 8-10",
      "desc": "Cudowne uzdrowienie chromego, reakcja tłumu i próba ukamienowania Pawła.",
      "fullDesc": "**Kontekst biblijny:** Uzdrowienie chromego od urodzenia doprowadziło do próby ubóstwienia apostołów przez lokalny tłum, który wziął ich za zstępujących z nieba bogów – Zeusa (Barnabę) i Hermesa (Pawła). Ukazuje to trudności w komunikacji z ludnością pogańską, która interpretowała chrześcijańskie cuda wyłącznie przez pryzmat własnej mitologii (Dz 14, 8-18).\n\n**Kontekst historyczny:** Listra była rzymską kolonią wojskową w Likaonii. Choć istniała tam mniejszość żydowska, miasto nie posiadało synagogi, co zmusiło Pawła do głoszenia Ewangelii bezpośrednio na placach publicznych bezpośrednio wśród pogan.",
      "biblicalText": "**8** W Listrze mieszkał pewien człowiek o bezwładnych nogach, kaleka od urodzenia, który nigdy nie chodził. **9** Słuchał on przemówienia Pawła; ten spojrzał na niego uważnie i widząc, że ma wiarę potrzebną do uzdrowienia, **10** zawołał głośno: Stań prosto na nogach! A on zerwał się i zaczął chodzić.",
      "iconName": "Sparkles",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Ustanowienie Starszych i Powrót",
      "locationName": "Antiochia Syryjska (Podsumowanie)",
      "lat": 36.2023,
      "lng": 36.1613,
      "period": "pizydia",
      "periodLabel": "Góry i Azja Mniejsza",
      "bibleRef": "Dz 14, 23. 27",
      "desc": "Krzepienie uczniów, ustanowienie prezbiterów (starszych) i powrót do macierzystego Kościoła.",
      "fullDesc": "Apostołowie wracali przez te same miasta, umacniając duchowo nowo założone gminy. „Kiedy w każdym Kościele wśród modlitw i postów ustanowili im starszych, polecili ich Panu, w którego uwierzyli” (Dz 14, 23). Po powrocie do Antiochii Syryjskiej zwołali Kościół i opowiedzieli, jak wiele Bóg przez nich zdziałał oraz jak „otworzył poganom podwoje wiary” (Dz 14, 27).",
      "biblicalText": "**23** Kiedy w każdym Kościele wśród modlitw i postów ustanowili im starszych, polecili ich Panu, w którego uwierzyli. **27** Kiedy przybyli i zebrali [miejscowy] Kościół, opowiedzieli, jak wiele Bóg przez nich zdziałał i jak otworzył poganom podwoje wiary.",
      "iconName": "CheckCircle",
      "chronologyOrder": 6
    }
  ]
};

export default paul1Journey;
