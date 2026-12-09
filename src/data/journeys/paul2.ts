import type { Journey } from './types';

export const paul2Journey: Journey = {
  "id": "paul2",
  "title": "II Podróż Misyjna św. Pawła",
  "subtitle": "Wizja Macedończyka i Chrzest Europy",
  "description": "Historyczne wejście chrześcijaństwa do Europy m.in. przez Ateny, Korynt i Filippi (ok. 50-52 r. po Chr.), wspólnie z Sylasem i Tymoteuszem.",
  "era": "ok. 50 – 52 r. po Chr.",
  "mapCenter": [
    39,
    24.5
  ],
  "mapZoom": 5.5,
  "periods": {
    "azja": {
      "id": "azja",
      "label": "Przez Azję do Europy",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Wymarsz z Antiochii, wizja w Troadzie i przekroczenie granic kontynentu."
    },
    "grecja": {
      "id": "grecja",
      "label": "Ewangelizacja Grecji",
      "colorClass": "bg-[#fcfbf7] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Działalność w Filippi, mądrość Areopagu w Atenach oraz długa misja w Koryncie."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wezwanie i wybór Sylasa w Antiochii",
      "locationName": "Antiochia Syryjska",
      "lat": 36.2023,
      "lng": 36.1613,
      "period": "azja",
      "periodLabel": "Przez Azję do Europy",
      "bibleRef": "Dz 15, 39-40",
      "desc": "Spór o Marka, podział sił i wyruszenie Pawła z Sylasem drogą lądową.",
      "fullDesc": "„Zaostrzył się spór, tak iż oddalili się od siebie wzajemnie: Barnaba zabrał Marka i popłynął na Cypr, a Paweł dobrał sobie za towarzysza Sylasa i odszedł, polecony przez braci łasce Pana” (Dz 15, 39-40). Paweł odwiedzał gminy w Syrii i Cylicji, utwierdzając Kościoły.",
      "biblicalText": "**39** Zaostrzył się spór, tak iż oddalili się od siebie wzajemnie: Barnaba zabrał Marka i popłynął na Cypr, **40** a Paweł dobrał sobie za towarzysza Sylasa i odszedł, polecony przez braci łasce Pana.",
      "iconName": "HelpCircle",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Wizja w Troadzie i przejście do Macedonii",
      "locationName": "Troada (Aleksandria Troas)",
      "lat": 39.7523,
      "lng": 26.1645,
      "period": "azja",
      "periodLabel": "Przez Azję do Europy",
      "bibleRef": "Dz 16, 9-10",
      "desc": "Duch Święty zamyka inne drogi w Azji, otwierając w nocy bramy dla misji w Europie.",
      "fullDesc": "**Kontekst biblijny:** „Wezwanie macedońskie” (Dz 16, 9-10) jest interpretowane jako bezpośrednia interwencja Ducha Świętego, która skierowała misję Pawła na nowy kontynent – Europę. Słysząc prośbę tajemniczego Macedończyka w nocnym widzeniu, apostołowie niezwłocznie podjęli starania, by przeprawić się do Europy.\n\n**Kontekst historyczny:** Troada była ważnym rzymskim portem łączącym Azję z Europą. Przejście Pawła do Macedonii oznaczało bezpośrednią konfrontację chrześcijaństwa z rdzenną kulturą grecką i rzymskim systemem prawnym w sposób o wiele bardziej bezpośredni niż dotychczas.",
      "biblicalText": "**9** W nocy miał Paweł widzenie: jakiś Macedończyk stanął [przed nim] i błagał go: Przepraw się do Macedonii i pomóż nam! **10** Zaraz po tym widzeniu staraliśmy się wyruszyć do Macedonii, w przekonaniu, że Bóg nas wezwał, abyśmy głosili im Ewangelię.",
      "iconName": "Compass",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Pobyt w Filippi",
      "locationName": "Filippi (Macedonia)",
      "lat": 41.0125,
      "lng": 24.2858,
      "period": "grecja",
      "periodLabel": "Ewangelizacja Grecji",
      "bibleRef": "Dz 16, 14",
      "desc": "Pierwsze nawrócenie w Europie (Lidia) i powołanie dynamicznej wspólnoty domowej.",
      "fullDesc": "**Kontekst biblijny:** Nawrócenie Lidii, zamożnej handlarki purpurą (Dz 16, 14-15), pokazuje kluczową rolę kobiet w finansowaniu i organizowaniu wczesnych wspólnot domowych. Posiadająca głęboką wiarę Lidia ugościła apostołów we własnym domu, który stał się zaczątkiem silnego lokalnego Kościoła.\n\n**Kontekst historyczny:** Filippi posiadało status rzymskiej kolonii wojskowej (Colonia Augusta Julia Philippensis), co dawało mieszkańcom cenne przywileje obywatelstwa rzymskiego. Bardzo mała liczba Żydów (brak synagogi, modlitwy nad rzeką) sprawiła, że wspólnota w Filippi miała od początku charakter wybitnie pogańsko-chrześcijański.",
      "biblicalText": "**14** Przysłuchiwała się nam też pewna bojąca się Boga kobieta z miasta Tiatyry, imieniem Lidia, która sprzedawała purpurę. Pan otworzył jej serce, tak że uważnie słuchała słów Pawła.",
      "iconName": "Users",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Areopag w Atenach",
      "locationName": "Ateny (Areopag)",
      "lat": 37.9715,
      "lng": 23.7269,
      "period": "grecja",
      "periodLabel": "Ewangelizacja Grecji",
      "bibleRef": "Dz 17, 22",
      "desc": "Słynna mowa na Areopagu o Nieznanym Bogu do filozofów epikurejskich i stoickich.",
      "fullDesc": "**Kontekst biblijny:** Mowa Pawła na Areopagu (Dz 17, 22-34) to pierwsza próba inkulturacji Ewangelii w język filozofii greckiej (stoicyzmu i epikureizmu). Choć mowa oparta na koncepcji ołtarza „Nieznanemu Bogu” zakończyła się ograniczonym sukcesem pośród greckich elit, nawrócenie Dionizego Areopagity dało mocny początek Kościołowi w Atenach.\n\n**Kontekst historyczny:** Ateny w I wieku nie były już potęgą polityczną ani militarną, ale niezmiennie pozostawały intelektualną stolicą antycznego świata, pełną wpływowych szkół filozoficznych, akademii i ołtarzy poświęconych licznym pogańskim bóstwom.",
      "biblicalText": "**22** Mężowie ateńscy – przemówił Paweł, stanąwszy w środku Areopagu – widzę, że jesteście pod każdym względem bardzo religijni.",
      "iconName": "BookOpen",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Korynt",
      "locationName": "Korynt (Peloponez)",
      "lat": 37.9356,
      "lng": 22.9284,
      "period": "grecja",
      "periodLabel": "Ewangelizacja Grecji",
      "bibleRef": "Dz 18, 9-11",
      "desc": "Półtora roku stabilnej posługi z Akwilą i Pryscyllą pod opieką obietnicy Chrystusa.",
      "fullDesc": "**Kontekst biblijny:** Paweł spędził tu 18 miesięcy, pracując przy wyrobie namiotów z Akwilą i Pryscyllą, którzy zostali niedawno wydaleni z Rzymu na mocy edyktu cesarza Klaudiusza (Dz 18, 1-3). Po nocy pełnej obaw otrzymał krzepiące widzenie Pana: «Przestań się lękać, a przemawiaj... bo Ja jestem z tobą».\n\n**Kontekst historyczny:** Korynt był niezwykle dynamicznym, gwarnym i kosmopolitycznym portem oraz stolicą rzymskiej prowincji Achaja. Obecność historycznego rzymskiego prokonsula Galliona (brata filozofa Seneki) pozwala badaczom na bardzo precyzyjne datowanie pobytu Pawła w tym mieście na lata 51–52 n.e.",
      "biblicalText": "**9** W nocy Pan przemówił do Pawła w widzeniu: Przestań się lękać, a przemawiaj i nie milcz, **10** bo Ja jestem z tobą i nikt nie targnie się na ciebie, aby cię skrzywdzić, dlatego że wiele Ludu mam w tym mieście. **11** Pozostał więc i głosił im słowo Boże przez rok i sześć miesięcy.",
      "iconName": "ShieldAlert",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Powrót i wizyta w Jerozolimie",
      "locationName": "Jerozolima i Cezarea",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "grecja",
      "periodLabel": "Ewangelizacja Grecji",
      "bibleRef": "Dz 18, 21-22",
      "desc": "Odpłynięcie z Efezu ku Cezarei, nawiedzenie Kościoła w Jerozolimie i powrót do Antiochii.",
      "fullDesc": "Opuszczając Korynt, Paweł udał się do Efezu, obiecując wrócić. „Po przybyciu do Cezarei udał się w górę do Jerozolimy. A pozdrowiwszy tamtejszy Kościół, zeszedł do Antiochii” (Dz 18, 22). Druga epicka podróż misyjna została szczęśliwie ukończona.",
      "biblicalText": "**21** ale żegnając się z nimi, powiedział: Wrócę do was, jeżeli Bóg zechce. I odpłynął z Efezu. **22** Po przybyciu do Cezarei udał się w górę do Jerozolimy. A pozdrowiwszy tamtejszy Kościół, zeszedł do Antiochii.",
      "iconName": "CheckCircle",
      "chronologyOrder": 6
    }
  ]
};

export default paul2Journey;
