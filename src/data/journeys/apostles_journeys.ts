import type { Journey } from './types';

export const apostlesJourneysJourney: Journey = {
  "id": "apostles_journeys",
  "title": "Śladami Apostołów",
  "subtitle": "Wędrówki i Świadectwo na Krańcach Świata",
  "description": "Geograficzny i duchowy obraz misyjnego zapału pierwszych uczniów Chrystusa (poza św. Pawłem). Szlaki od Bliskiego Wschodu i Egiptu, przez Azję Mniejszą, po starożytną Europę i dalekie Indie.",
  "era": "I wiek po Chr. (ok. 33 – 100 r. po Chr.)",
  "mapCenter": [
    32,
    36
  ],
  "mapZoom": 4.5,
  "periods": {
    "wschod_indie": {
      "id": "wschod_indie",
      "label": "Kierunek Wschodni (Mezopotamia i Indie)",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Podróże misyjne św. Tomasza i św. Bartłomieja na wschód, od Syrii po serce Indii i Armenię."
    },
    "zachod_europa": {
      "id": "zachod_europa",
      "label": "Kierunek Zachodni (Hiszpania i Brytania)",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Misje św. Jakuba Większego v Hiszpanii i św. Szymona Zeloty ku najdalszym terytoriom rzymskim."
    },
    "bliski_wschod_azja": {
      "id": "bliski_wschod_azja",
      "label": "Azja Mniejsza i Bliski Wschód",
      "colorClass": "bg-[#fbf9f4] text-[#a16207] border-[#e5e5d1]",
      "markerBg": "bg-[#a16207]",
      "markerRing": "ring-amber-200",
      "textColor": "text-[#a16207]",
      "description": "Działalność apostolska św. Jana Ewangelisty w Efezie oraz św. Barnaby ze św. Markiem na Cyprze."
    },
    "afryka_rzym": {
      "id": "afryka_rzym",
      "label": "Egipt, Afryka i Włochy",
      "colorClass": "bg-[#f5f2e9] text-[#2a2a1e] border-[#dcdcc5]",
      "markerBg": "bg-[#2a2a1e]",
      "markerRing": "ring-stone-200",
      "textColor": "text-[#2a2a1e]",
      "description": "Zalążki Kościoła w Aleksandrii pod przewodem św. Marka oraz ostateczne rzymskie świadectwo apostołów."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Św. Barnaba i Jan Marek na Cyprze",
      "locationName": "Salamina i Pafos (Cypr)",
      "lat": 35.1834,
      "lng": 33.91,
      "period": "bliski_wschod_azja",
      "periodLabel": "Azja Mniejsza i Bliski Wschód",
      "bibleRef": "Dz 13, 4-5; Dz 15, 39",
      "desc": "Pierwsza wspólna odrębna misja Barnaby i Jana Marka po odłączeniu się od św. Pawła, umacniająca wczesne wspólnoty wyspy.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Początki misji są głęboko zakorzenione w relacjach biblijnych. Barnaba, lewita rodem z Cypru, oraz jego kuzyn Jan Marek, wyruszyli z Jerozolimy do Antiochii, a następnie na Cypr. Po znanym sporze z Pawłem przed drugą podróżą misyjną, Barnaba z Markiem odłączyli się i udali ponownie na Cypr, by kontynuować dzieło ewangelizacji.\n\n* **Geografia i archeologia:** Salamina była głównym portem wschodniego Cypru, posiadającym liczną społeczność żydowską i liczne synagogi. Niedaleko dzisiejszego rzymskiego teatru i ruin starożytnego gimnazjonu bije serce tożsamości tamtejszego Kościoła.\n* **Duchowe dziedzictwo:** Barnaba ostatecznie poniósł śmierć męczeńską w Salaminie przez ukamienowanie, a jego grób stał się miejscem czci.\n\n**Czytanie (Dz 15, 39):** „Doszło do ostrego starcia, tak że się rozdzielili. Barnaba wziął ze sobą Marka i odpłynął na Cypr.”",
      "iconName": "Compass",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Św. Jan Ewangelista w Efezie",
      "locationName": "Efez (Azja Mniejsza)",
      "lat": 37.94,
      "lng": 27.34,
      "period": "bliski_wschod_azja",
      "periodLabel": "Azja Mniejsza i Bliski Wschód",
      "bibleRef": "Ap 1, 9; J 19, 26-27",
      "desc": "Dojrzała posługa św. Jana – umiłowanego ucznia, który opiekował się Maryją i uczynił z Efezu wiodący ośrodek wiary.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Choć Pismo Święte nie opisuje bezpośrednio podróży Jana do Efezu, wczesnochrześcijańska tradycja (potwierdzona m.in. przez św. Ireneusza z Lyonu oraz Klemensa Aleksandryjskiego) silnie wiąże go z tą metropolią handlową i religijną Azji Mniejszej.\n\n* **Życie i posługa:** Jako jedyny z apostołów nie poniósł męczeńskiej śmierci. Z Efezu zarządzał Kościołami prowincji Azja, tam napisał swoją Ewangelię, a po zesłaniu na wyspę Patmos spisał księgę Apokalipsy. Maryja, zgodnie z wolą Jezusa pod krzyżem („Oto syn Twój...”), spędziła tam ostatnie lata Swego ziemskiego życia.\n* **Architektura sakralna:** Bazylika św. Jana w Selçuk skrywa ruinę grobu apostoła, który przez stulecia był sercem rzymskiej i bizantyńskiej tradycji teologicznej.\n\n**Czytanie (Ap 1, 9):** „Ja, Jan, wasz brat i współuczestnik w ucisku, w królestwie i wytrwałości w Jezusie, byłem na wyspie, zwanej Patmos, z powodu słowa Bożego i świadectwa Jezusa.”",
      "iconName": "BookOpen",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Św. Tomasz w Indiach",
      "locationName": "Muziris (Kerala, Indie)",
      "lat": 10.21,
      "lng": 76.2,
      "period": "wschod_indie",
      "periodLabel": "Kierunek Wschodni (Mezopotamia i Indie)",
      "bibleRef": "J 20, 24-29; Mk 16, 15",
      "desc": "4000 kilometrów na wschód – misyjny szlak 'Niewiernego Tomasza', który zaniósł Dobrą Nowinę na subkontynent indyjski.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Tradycja patrystyczna (m.in. *Akty Tomasza*, Orygenes, św. Hieronim) zgodnie uznaje św. Tomasza Apostoła za głównego głosiciela prawdy chrześcijańskiej w Mezopotamii, Persji, a ostatecznie w **Indiach** (ok. 52 r. po Chr.).\n\n* **Droga i geolokalizacja:** Tomasz przypłynął szlakiem handlowym do tętniącego życiem rzymsko-indyjskiego portu **Muziris** (dzisiejszy Pattanam, Kerala). Ewangelizował tamtejsze społeczności żydowskie oraz miejscowych Hindusów, dając impuls powstaniu silniej wspólnoty chrześcijan św. Tomasza (Nasrani).\n* **Męczeństwo:** Poniósł śmierć męczeńską, przebity włócznią na Górze św. Tomasza (St. Thomas Mount) w Madrasie (Mylapore) około 72 r. po Chr.\n\n**Czytanie (J 20, 29):** „Jezus mu rzekł: «Uwierzyłeś dlatego, ponieważ Mnie ujrzałeś? Błogosławieni, którzy nie widzieli, a uwierzyli».”",
      "iconName": "Send",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Św. Bartłomiej w Armenii",
      "locationName": "Artaszat (Armenia)",
      "lat": 39.88,
      "lng": 44.57,
      "period": "wschod_indie",
      "periodLabel": "Kierunek Wschodni (Mezopotamia i Indie)",
      "bibleRef": "J 1, 45-51; Mt 10, 3",
      "desc": "Od dalekich Indii po wysokie góry Kaukazu – apostoł prawdy obdarty ze skóry za wierność Chrystusowi.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Pisma wczesnochrześcijańskie (zwłaszcza św. Hieronim) wskazują, że św. Bartłomiej (utożsamiany z Natanaelem) głosił najpierw słowo Boże w Indiach, gdzie zostawił cenny dar – kopię Ewangelii Mateusza w języku hebrajskim. Później przeniósł się na kaukaskie rubieże do **Armenii**.\n\n* **Męczeństwo w Armenii:** Działał w starożytnej stolicy **Artaszat** (Artaxata) i tam, po nawróceniu brata króla Polimiusza, został schwytany z rozkazu króla Astiagesa. Poniósł straszliwą męczeńską śmierć poprzez obdarcie ze skóry i ścięcie głowy. Wydarzenie to stało się fundamentem chrystianizacji Armenii, która jako pierwszy kraj na świecie przyjęła chrześcijaństwo jako religię państwową (301 r. po Chr.).\n\n**Czytanie (J 1, 47):** „Jezus ujrzał, jak Natanael zbliżał się do Niego, i powiedział o nim: «Patrz, to prawdziwy Izraelita, w którym nie ma podstępu».”",
      "iconName": "ShieldAlert",
      "chronologyOrder": 4
    },
    {
      "id": 5,
      "name": "Św. Jakub Większy w Hiszpanii",
      "locationName": "Santiago de Compostela (Hiszpania)",
      "lat": 42.8803,
      "lng": -8.5448,
      "period": "zachod_europa",
      "periodLabel": "Kierunek Zachodni (Hiszpania i Brytania)",
      "bibleRef": "Dz 12, 1-2; Mk 10, 38-39",
      "desc": "Ewangelizacja rzymskiej prowincji Hispania i rzymskie świadectwo krwi, leżące u stóp El Camino.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Jakub, syn Zebedeusza, był pierwszym z apostołów, który przelał krew za Chrystusa (ścięty mieczem z rozkazu Heroda Agryppy w Jerozolimie w 44 r. po Chr.). Tradycja hiszpańska głosi jednak, że przed śmiercią Jakub odbył dynamiczną podróż misyjną na Półwysep Iberyjski, docierając do mitycznego 'finis terrae' (krańca ziemi).\n\n* **Droga i relikwie:** Według pobożnych podań, po ścięciu jego ciało zostało cudownie przeniesione łodzią do Galicji (dzisiejsze rzymskie Iria Flavia). Odnaleziony w IX wieku przez biskupa Teodomira grób rzucił podwaliny pod kult w **Santiago de Compostela** i słynny na cały świat szlak pielgrzymkowy **El Camino de Santiago**.\n\n**Czytanie (Dz 12, 1-2):** „W owym czasie król Herod zaczął prześladować niektórych członków Kościoła. Ściął mieczem Jakuba, brata Jana.”",
      "iconName": "Crown",
      "chronologyOrder": 5
    },
    {
      "id": 6,
      "name": "Św. Szymon Zelota w Egipcie i Brytanii",
      "locationName": "Glastonbury (Brytania)",
      "lat": 51.1472,
      "lng": -2.718,
      "period": "zachod_europa",
      "periodLabel": "Kierunek Zachodni (Hiszpania i Brytania)",
      "bibleRef": "Łk 6, 15; Mt 10, 4",
      "desc": "Od gorącego Egiptu po mgły Avalonu – niesamowite podróże gorliwego apostoła na północne terytoria imperium.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Szymon, nazywany Zelotą (Gorliwym), pojawia się w Ewangeliach jedynie na listach Dwunastu. Tradycja przypisuje mu jednak niezwykle dalekosiężne szlaki. Głosił on ewangelię w Egipcie, Afryce Północnej (Cyrenajka), a według źródeł greckich i rzymskich (np. św. Doroteusza z Tyru, Nicefora) przeprawił się przez kanał i dotarł do **Brytanii** (okolice Glastonbury).\n\n* **Przekazy historyczne:** Szymon przyniósł światło Ewangelii rzymskim legionistom i rdzennym Brytom, po czym powrócił na Bliski Wschód (do Persji lub Kolchidy/Gruzji), gdzie poniósł śmierć męczeńską przez przecięcie piłą.\n\n**Czytanie (Łk 6, 15):** „...Mateusza i Tomasza, Jakuba, syna Alfeusza, i Szymona, zwanego Gorliwym...”",
      "iconName": "Compass",
      "chronologyOrder": 6
    },
    {
      "id": 7,
      "name": "Św. Marek Ewangelista w Aleksandrii",
      "locationName": "Aleksandria (Egipt)",
      "lat": 31.2,
      "lng": 29.9167,
      "period": "afryka_rzym",
      "periodLabel": "Egipt, Afryka i Włochy",
      "bibleRef": "1 Pt 5, 13; Dz 12, 12",
      "desc": "Założenie starożytnego Kościoła w metropolii egipskiej i chrześcijański świt na kontynencie afrykańskim.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Jan Marek, uczeń i tłumacz św. Piotra, autor najstarszej Ewangelii, odegrał kluczową rolę w chrystianizacji Afryki. Choć nie był w gronie Dwunastu, jego rola apostolska u boku św. Piotra i św. Pawła była nieoceniona. Tradycja jednoczy go z założeniem Patriarchatu w **Aleksandrii** około 43 r. po Chr.\n\n* **Wrota Afryki:** Aleksandria była drugim co do wielkości miastem Imperium Rzymskiego i tętniącym życiem centrum filozofii i nauki. Działalność Marka doprowadziła do nawrócenia wielu intelektualistów i dała impuls rozwojowi sformalizowanych studiów teologicznych (Szkoła Aleksandryjska). Poniósł śmierć męczeńską, będąc wleczonym końmi przez ulice miasta w 68 r. po Chr.\n\n**Czytanie (1 Pt 5, 13):** „Pozdrawia was współwybrany Kościół w Babilonie i Marek, mój syn.”",
      "iconName": "Book",
      "chronologyOrder": 7
    },
    {
      "id": 8,
      "name": "Św. Mateusz we Włoszech i Etiopii",
      "locationName": "Salerno (Włochy)",
      "lat": 40.678,
      "lng": 14.7588,
      "period": "afryka_rzym",
      "periodLabel": "Egipt, Afryka i Włochy",
      "bibleRef": "Mt 9, 9; Mt 28, 19",
      "desc": "Dalszy życiorys celnika, który zapisał słowa Chrystusa i podążył za nimi, niosąc pokój na rubieżach świata.",
      "fullDesc": "**Kontekst biblijno-historyczny:** Mateusz (Lewi), powołany od komory celnej w Kafarnaum, opisał ziemskie słowa Jezusa w Ewangelii przeznaczonej głównie dla nawróconych Żydów. Tradycja dotycząca jego późniejszej drogi wskazuje, że po 15 latach głoszenia w Judei udał się do Etiopii lub Persji, a według niektórych źródeł rzymskich jego ciało spoczęło ostatecznie we **Włoszech**.\n\n* **Katedra w Salerno:** Ciało ewangelisty zostało sprowadzone w X wieku do Salerno, gdzie do dziś spoczywa w krypcie tamtejszej Katedry p.w. św. Mateusza, będąc wymownym znakiem powszechności i zachodniego uwieńczenia misji apostolskiej.\n\n**Czytanie (Mt 9, 9):** „Odchodząc stamtąd, Jezus ujrzał człowieka imieniem Mateusz, siedzącego w komorze celnej, i rzekł do niego: «Pójdź za Mną!» On wstał i poszedł za Nim.”",
      "iconName": "Heart",
      "chronologyOrder": 8
    }
  ]
};

export default apostlesJourneysJourney;
