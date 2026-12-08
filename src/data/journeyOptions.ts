export interface JourneyOptionItem {
  id: string;
  label: string;
}

export interface JourneyOptionGroup {
  label: string;
  className: string;
  options: JourneyOptionItem[];
}

export const INTRO_JOURNEY_OPTION: JourneyOptionItem = {
  id: 'intro',
  label: '🗺️ WPROWADZENIE DO ATLASU',
};

export const JOURNEY_OPTION_GROUPS: JourneyOptionGroup[] = [
  {
    label: '📖 STARY TESTAMENT',
    className: 'font-serif font-bold text-[#6b6b52] bg-white',
    options: [
      { id: 'noah_journey', label: '🚢 Księga Rodzaju: Historia Noego (Arka i Przymierze)' },
      { id: 'nations', label: '🌍 Tablica Narodów (Księga Rodzaju 10)' },
      { id: 'abraham', label: '🐫 Droga Patriarchów: Abraham, Izaak, Jakub' },
      { id: 'joseph', label: '🌾 Historia Józefa Egipskiego: Opatrzność i Wywyższenie' },
      { id: 'exodus', label: '⛰ Wyjście z Egiptu i Synaj (Pustynia)' },
      { id: 'joshua', label: '🗺 Podział Ziemi Obiecanej (Księga Jozuego)' },
      { id: 'israel_conquests', label: '⚔ Wojny i Podboje Izraela (XIII–I w. p.n.e.)' },
      { id: 'ruth_journey', label: '🌾 Księga Rut: Droga do Odkupienia (Rut i Booz)' },
      { id: 'samuel_journey', label: '👑 Księga Samuela: Prorok i Sędzia (Od Szilo do Królestwa)' },
      { id: 'elijah_journey', label: '🔥 Księga Królewska: Prorok Eliasz (Od Potoku Kerit po Wóz Ognisty)' },
      { id: 'kings', label: '👑 Historia Królów: Izrael i Juda (Schizma, Upadek i Prorocy)' },
      { id: 'isaiah_journey', label: '📜 Księga Izajasza: Proroctwo i Wygnanie (Trzy Warstwy Dziejów)' },
      { id: 'daniel', label: '🦁 Księga Daniela: Wierność i Wizje Apokaliptyczne' },
    ],
  },
  {
    label: '✝ NOWY TESTAMENT',
    className: 'font-serif font-bold text-[#a64d32] bg-white',
    options: [
      { id: 'holy_family', label: '🏠 Droga Świętej Rodziny (Droga Posłuszeństwa)' },
      { id: 'gospel', label: '✝ Śladami Ewangelii (Jezus Chrystus)' },
      { id: 'nt_miracles', label: '✨ Cuda Nowego Testamentu (Znaki i Nadzieja)' },
      { id: 'nt_events', label: '📖 Nowy Testament: Ucieleśnienie Wiary' },
      { id: 'apostles_journeys', label: '👣 Śladami Apostołów (Misje i Tradycja)' },
      { id: 'peter_journey', label: '🔑 Śladami św. Piotra (Od Galilei do Rzymu)' },
      { id: 'paul1', label: '⛵ I Podróż Misyjna św. Pawła (45–49 r.)' },
      { id: 'paul2', label: '🏛 II Podróż Misyjna św. Pawła (50–52 r.)' },
      { id: 'paul3', label: '📜 III Podróż Misyjna św. Pawła (53–58 r.)' },
    ],
  },
];
