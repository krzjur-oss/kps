import type { Journey } from './types';

export const exodusJourney: Journey = {
  "id": "exodus",
  "title": "Wyjście z Egiptu i Synaj",
  "subtitle": "Droga przez pustynię do Ziemi Obiecanej",
  "description": "Wielka 40-letnia wędrówka ludu Izraela z niewoli egipskiej przez Morze Czerwone i Synaj ku Ziemi Obiecanej, spisana w Księgach Wyjścia, Kapłańskiej, Liczb i Powtórzonego Prawa.",
  "era": "Epoka Mojżesza (ok. XIII w. przed Chr.)",
  "mapCenter": [
    29.8,
    33.8
  ],
  "mapZoom": 6,
  "periods": {
    "exodus1": {
      "id": "exodus1",
      "label": "I: Wyjście i Morze Czerwone",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Opuszczenie Egiptu z Rameses i cudowne przejście przez morze."
    },
    "exodus2": {
      "id": "exodus2",
      "label": "II & III: Pustynia i Przymierze",
      "colorClass": "bg-[#fcfbf7] text-[#8a8a70] border-[#e5e5d1]",
      "markerBg": "bg-[#8a8a70]",
      "markerRing": "ring-[#dcdcd0]",
      "textColor": "text-[#8a8a70]",
      "description": "Droga przez Mara, Elim, pustynię Sin do góry Synaj i nadanie Dekalogu."
    },
    "exodus3": {
      "id": "exodus3",
      "label": "IV & V: Kadesz i Step Moabu",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Bunt w Kadesz-Barnea, pustynne próby, góra Hor i pamiątka na stepach Moabu."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wyruszenie z Rameses",
      "locationName": "Rameses, Goszen (Egipt)",
      "lat": 30.7833,
      "lng": 31.8333,
      "period": "exodus1",
      "periodLabel": "I: Wyjście i Morze Czerwone",
      "bibleRef": "Lb 33, 3",
      "desc": "Izraelici rozpoczęli swoją podróż z miasta Rameses w krainie Goszen.",
      "fullDesc": "„Izraelici wyruszyli z Rameses w pierwszym miesiącu, piętnastego dnia pierwszego miesiąca. Nazajutrz po Paschy wyszli Izraelici z podniesioną ręką na oczach wszystkich Egipcjan”. To początek wielkiej drogi ku wolności.",
      "iconName": "Flame",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Obóz w Sukkot i Etam",
      "locationName": "Sukkot i Etam (skraj pustyni)",
      "lat": 30.55,
      "lng": 32.25,
      "period": "exodus1",
      "periodLabel": "I: Wyjście i Morze Czerwone",
      "bibleRef": "Lb 33, 5-6",
      "desc": "Pierwsze przystanki na skraju pustyni pod stałą osłoną Bożego obłoku.",
      "fullDesc": "„Wyruszyli z Rameses i rozbili obóz w Sukkot. A po wyruszeniu z Sukkot rozbili obóz w Etam, które leży na skraju pustyni”. Pan szedł przed nimi w dzień jako słup obłoku, a w nocy jako słup ognia.",
      "iconName": "Compass",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Przejście przez Morze Czerwone",
      "locationName": "Morze Czerwone (Morze Sitowia)",
      "lat": 29.98,
      "lng": 32.55,
      "period": "exodus1",
      "periodLabel": "I: Wyjście i Morze Czerwone",
      "bibleRef": "Wj 14, 21-22",
      "desc": "Cudowne rozdzielenie wód, przejście Izraelitów i klęska pościgu faraona.",
      "fullDesc": "„Mojżesz wyciągnął rękę nad morze, a Pan cofnął wody gwałtownym wiatrem wschodnim... i uczynił morze suchą ziemią. Wody się rozstąpiły, a Izraelici szli przez środek morza po suchej ziemi, mając mur z wód po prawej i po lewej stronie”. Wydarzenie to jest centralnym znakiem zbawczym Starego Testamentu.",
      "iconName": "Waves",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Mara – Gorzkie wody",
      "locationName": "Mara (Ain Hawara, Synaj)",
      "lat": 29.3167,
      "lng": 32.9667,
      "period": "exodus2",
      "periodLabel": "II & III: Pustynia i Przymierze",
      "bibleRef": "Wj 15, 23. 25",
      "desc": "Przemiana gorzkiej wody w słodką za pomocą wrzuconego drewna.",
      "fullDesc": "„Przybyli potem do Mara i nie mogli pić wód z Mara, gdyż były gorzkie... Pan wskazał mu drewno; wrzucił je do wody, i wody stały się słodkie”. Pierwsza próba zaradzenia pragnieniu i zapowiedź Bożej opieki zdrowotnej nad wiernym ludem.",
      "iconName": "Droplet",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Elim – Oaza dwunastu źródeł",
      "locationName": "Elim (Gharandel, Synaj)",
      "lat": 29.215,
      "lng": 32.99,
      "period": "exodus2",
      "periodLabel": "II & III: Pustynia i Przymierze",
      "bibleRef": "Wj 15, 27",
      "desc": "Odpoczynek u oazy dwunastu źródeł i siedemdziesięciu palm.",
      "fullDesc": "„Potem przybyli do Elim, gdzie było dwanaście źródeł wody i siedemdziesiąt palm. I tam rozbili obóz nad wodą”. Oaza ta symbolizuje pełnię i upragnione wytchnienie w trudach wędrówki pustynnej.",
      "iconName": "Home",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Pustynia Sin – Manna i przepiórki",
      "locationName": "Pustynia Sin (płd.-zach. Synaj)",
      "lat": 28.85,
      "lng": 33.32,
      "period": "exodus2",
      "periodLabel": "II & III: Pustynia i Przymierze",
      "bibleRef": "Wj 16, 1",
      "desc": "Rozpoczęcie karmienia ludu chlebem z nieba – manną oraz wieczornym stadem przepiórek.",
      "fullDesc": "„Wyruszyli z Elim i przybyło całe zgromadzenie Izraelitów na pustynię Sin, która leży między Elim a Synajem”. Gdy lud szemrał z głodu, Bóg zesłał mannę: „Oto ześlę wam chleb z nieba, jak deszcz”. Manna stanowiła pokarm Izraelitów przez 40 lat.",
      "iconName": "Gift",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Refidim – Woda ze skały i walka",
      "locationName": "Refidim (Wadi Feiran)",
      "lat": 28.71,
      "lng": 33.62,
      "period": "exodus2",
      "periodLabel": "II & III: Pustynia i Przymierze",
      "bibleRef": "Wj 17, 1",
      "desc": "Wyprowadzenie wody ze skały Horeb i zwycięskie odparcie Amalekitów dzięki modlitwie Mojżesza.",
      "fullDesc": "„Całe zgromadzenie Izraelitów rozbiło obóz w Refidim, gdzie lud nie miał wody do picia”. Mojżesz uderzył laską w skałę i wypłynęła woda. Tam też Jozue pokonał Amalekitów, podczas gdy Mojżesz trzymał ręce wzniesione w modlitwie ku niebu.",
      "iconName": "Sword",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Góra Synaj (Horeb)",
      "locationName": "Góra Synaj (Dżabal Musa)",
      "lat": 28.5394,
      "lng": 33.9744,
      "period": "exodus2",
      "periodLabel": "II & III: Pustynia i Przymierze",
      "bibleRef": "Wj 19, 1-2; Wj 34, 1",
      "desc": "Nadanie Dziesięciu Przykazań (Dekalogu), zawarcie Przymierza oraz budowa Namiotu Spotkania.",
      "fullDesc": "„Przybyli oni na pustynię Synaj... Izrael rozbił tam obóz naprzeciw góry”. Bóg zstąpił w ogniu i obłoku. Przekazał Mojżeszowi Tablice Przymierza. Pomimo odstępstwa ludu (złoty cielak), przymierze zostaje odnowione, a tablice wyryte na nowo jako wieczna norma życia Bożego.",
      "iconName": "BookOpenCheck",
      "chronologyOrder": 8
    },
    {
      "id": 9,
      "name": "Kadesz-Barnea – Wyrok buntu",
      "locationName": "Kadesz-Barnea (Ain el-Qudeirat)",
      "lat": 30.645,
      "lng": 34.418,
      "period": "exodus3",
      "periodLabel": "IV & V: Kadesz i Step Moabu",
      "bibleRef": "Lb 12, 16; Pwt 29, 4",
      "desc": "Wysłanie dwunastu zwiadowców, bunt ludu i skazanie na 40-letnie błądzenie po pustyni.",
      "fullDesc": "„Wyruszyli z Hazerot i rozbili obóz na pustyni Paran (Kadesz)”. Z powodu strachu przed mieszkańcami Kanaanu i braku wiary, lud zapragnął wrócić do Egiptu. Karą było błądzenie po pustyni przez 40 lat, aż wymrze niewierne pokolenie. Jednak we wszystkim Bóg podtrzymywał ich: „nie poniszczyły się na was wasze szaty”.",
      "iconName": "Footprints",
      "chronologyOrder": 9
    },
    {
      "id": 10,
      "name": "Góra Hor – Śmierć Aarona",
      "locationName": "Góra Hor (Dżabal Harun koło Petry)",
      "lat": 30.3175,
      "lng": 35.4075,
      "period": "exodus3",
      "periodLabel": "IV & V: Kadesz i Step Moabu",
      "bibleRef": "Lb 33, 37",
      "desc": "Odejście pierwszego arcykapłana Aarona na granicy ziemi Edom.",
      "fullDesc": "„Wyruszyli z Kadesz i rozbili obóz na górze Hor, na granicy ziemi Edom”. Tam, na rozkaz Pana, na szczycie góry Aaron przekazał szaty kapłańskie swemu synowi Eleazarowi i umarł, a lud opłakiwał go przez trzydzieści dni.",
      "iconName": "UserMinus",
      "chronologyOrder": 10
    },
    {
      "id": 11,
      "name": "Równiny Moabu – U wrót Kanaanu",
      "locationName": "Nizina Moabu (naprzeciw Jerycha)",
      "lat": 31.815,
      "lng": 35.615,
      "period": "exodus3",
      "periodLabel": "IV & V: Kadesz i Step Moabu",
      "bibleRef": "Lb 33, 48",
      "desc": "Ostatni obóz nowego pokolenia nad Jordanem i pożegnanie Mojżesza przed wejściem do Ziemi Obiecanej.",
      "fullDesc": "„Wyruszyli z gór Abarim i rozbili obóz na stepach Moabu nad Jordanem, naprzeciw Jerycha”. W tym miejscu Mojżesz ogłosił całe Powtórzone Prawo, przekazał przywództwo Jozuemu, ujrzał Kanaan ze szczytu góry Nebo i odszedł do Pana.",
      "iconName": "Compass",
      "chronologyOrder": 11
    }
  ]
};

export default exodusJourney;
