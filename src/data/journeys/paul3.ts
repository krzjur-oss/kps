import type { Journey } from './types';

export const paul3Journey: Journey = {
  "id": "paul3",
  "title": "III Podróż Misyjna św. Pawła",
  "subtitle": "Nauczyciel w Efezie i Pożegnanie w Milecie",
  "description": "Trzecia wielka trasa (ok. 53-58 r. po Chr.), której epicentrum stanowiło spektakularne 3-letnie nauczanie w metropolii Efez.",
  "era": "ok. 53 – 58 r. po Chr.",
  "mapCenter": [
    38,
    27
  ],
  "mapZoom": 5.6,
  "periods": {
    "efez": {
      "id": "efez",
      "label": "Praca w Efezie",
      "colorClass": "bg-[#fcfbf7] text-[#a64d32] border-[#e5e5d1]",
      "markerBg": "bg-[#a64d32]",
      "markerRing": "ring-red-200",
      "textColor": "text-[#a64d32]",
      "description": "Dwuletnie codzienne dysputy w szkole Tyrannosa i dynamiczny rozwój gminy w Efezie."
    },
    "powrot": {
      "id": "powrot",
      "label": "Ku Jerozolimie i uwięzieniu",
      "colorClass": "bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]",
      "markerBg": "bg-[#5a5a40]",
      "markerRing": "ring-emerald-100",
      "textColor": "text-[#5a5a40]",
      "description": "Zgromadzenie w Milecie, wzruszające pożegnanie starszych i mężne pójście na uwięzienie."
    }
  },
  "events": [
    {
      "id": 1,
      "name": "Wyjście i umacnianie krain Galacji",
      "locationName": "Galacja i Frygia (Azja Mniejsza)",
      "lat": 38.3,
      "lng": 32.5,
      "period": "efez",
      "periodLabel": "Praca w Efezie",
      "bibleRef": "Dz 18, 23",
      "desc": "Trzecie wyruszenie z Antiochii lądem do gmin w Galacji i Frygii.",
      "fullDesc": "„Zabawił tam pewien czas i wyruszył, aby obejść kolejno krainę galacką i Frygię, umacniając wszystkich uczniów” (Dz 18, 23). Wykazuje to pasterską troskę Pawła o ciągłość i doktrynalną siłę wspólnot, które zakładał podczas poprzednich misji.",
      "biblicalText": "**23** Zabawił tam pewien czas i wyruszył, aby obejść kolejno krainę galacką i Frygię, umacniając wszystkich uczniów.",
      "iconName": "HelpCircle",
      "chronologyOrder": 1
    },
    {
      "id": 2,
      "name": "Efez",
      "locationName": "Efez (Szkoła Tyrannosa)",
      "lat": 37.9391,
      "lng": 27.3409,
      "period": "efez",
      "periodLabel": "Praca w Efezie",
      "bibleRef": "Dz 19, 10",
      "desc": "Dwuletnia owocna działalność Pawła w Efezie i dynamiczny rozrost Kościoła.",
      "fullDesc": "**Kontekst biblijny:** Dwuletnia niezłomna działalność Pawła w Efezie (Dz 19, 1-22) odniosła tak spektakularny sukces, że rzemieślnicy produkujący srebrne świątyńki i figurki Artemidy wywołali wielkie rozruchy, obawiając się utraty swoich zysków (Dz 19, 23-40). Słowo Pańskie potężnie rozprzestrzeniało się i umacniało, a wielu porzucało tutejsze praktyki magiczne.\n\n**Kontekst historyczny:** Efez był tętniącą życiem metropolią prowincji Azji Prokonsularnej i słynną siedzibą świątyni Artemidy – jednego z siedmiu cudów świata starożytnego. Miasto stanowiło powszechnie znany ośrodek magii, handlu i kultury helleńskiej, co czyniło je kluczowym punktem strategicznym dla dynamicznego promieniowania chrześcijaństwa na całą Azję Mniejszą.",
      "biblicalText": "**10** Trwało to dwa lata, tak że wszyscy mieszkańcy Azji, Żydzi i Grecy, usłyszeli słowo Pańskie.",
      "iconName": "BookOpen",
      "chronologyOrder": 2
    },
    {
      "id": 3,
      "name": "Pożegnanie w Milecie",
      "locationName": "Milet (Port)",
      "lat": 37.5302,
      "lng": 27.2758,
      "period": "powrot",
      "periodLabel": "Ku Jerozolimie i uwięzieniu",
      "bibleRef": "Dz 20, 29",
      "desc": "Pożegnanie starszych z Efezu w Milecie – testament i wzruszające rozstanie.",
      "fullDesc": "**Kontekst biblijny:** Mowa pożegnalna skierowana przez Pawła do starszych (prezbiterów) Kościoła z Efezu ma uroczysty i proroczy charakter testamentu pasterskiego (Dz 20, 17-38). Paweł, ponaglany Duchem Świętym, świadomie i dobrowolnie zmierza ku Jerozolimie, gdzie czekają go więzy, co głęboko upodabnia jego drogę do pasyjnej drogi samego Chrystusa. Przestrzega przywódców przed „wilkami drapieżnymi”, które spróbują wyniszczyć stado po jego odejściu (Dz 20, 29).\n\n**Kontekst historyczny:** Położony u ujścia rzeki Meander Milet był wspaniałym, starożytnym portem jońskim. Pożegnanie na molo portowym w Milecie stanowiło dla Pawła ostateczne, rozdzierające serce rozstanie z umiłowanymi wspólnotami terytorium Azji Mniejszej przed trudną wyprawą drogą morską do Palestyny.",
      "biblicalText": "**29** Wiem, że po moim odejściu wejdą między was wilki drapieżne, nie oszczędzając stada.",
      "iconName": "Users",
      "chronologyOrder": 3
    },
    {
      "id": 4,
      "name": "Powrót do Jerozolimy i uwięzienie",
      "locationName": "Jerozolima (Świątynia)",
      "lat": 31.778,
      "lng": 35.2354,
      "period": "powrot",
      "periodLabel": "Ku Jerozolimie i uwięzieniu",
      "bibleRef": "Dz 21, 13",
      "desc": "Aresztowanie w świątyni i zignorowanie ostrzeżeń dla miłości do Chrystusa.",
      "fullDesc": "**Kontekst biblijny:** Przybycie do Jerozolimy następuje pomimo dramatycznych ostrzeżeń i łez przyjaciół. Paweł mężnie odpowiada: „Ja przecież gotów jestem nie tylko na więzienie, ale i na śmierć w Jeruzalem dla imienia Pana Jezusa” (Dz 21, 13). Wkrótce po przybyciu w świątyni wybuchają gwałtowne zamieszki, tłum wywleka go na zewnątrz, a rzymski trybun interweniuje i aresztuje go, co inauguruje jego drogę więzienną ku Rzymowi.\n\n**Kontekst historyczny:** W drugiej połowie lat 50. I wieku napięcia religijno-polityczne między ortodoksyjnymi Żydami a chrześcijanami w Jerozolimie osiągały punkt krytyczny. Fałszywe oskarżenie Pawła o rzekome wprowadzenie poganina (Trofima z Efezu) do wewnętrznego, świętego dziedzińca świątyni stało się bezpośrednim zarzutem i zapalnikiem do wściekłych rozruchów oraz aresztowania.",
      "biblicalText": "**13** Wtedy Paweł odpowiedział: Co robicie? Dlaczego płaczecie i rozdzieracie mi serce? Ja przecież gotów jestem nie tylko na więzienie, ale i na śmierć w Jeruzalem dla imienia Pana Jezusa.",
      "iconName": "ShieldAlert",
      "chronologyOrder": 4
    }
  ]
};

export default paul3Journey;
