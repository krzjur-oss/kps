import { useState, useRef } from 'react';
import { useModalAccessibility } from '../lib/useModalAccessibility';
import { BT_FULL_TEXT_ENABLED, ESRI_SATELLITE_ENABLED } from '../lib/contentCompliance';
import { 
  X, 
  Map, 
  BookOpen, 
  Volume2, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Compass, 
  Layers,
  Sparkles
} from 'lucide-react';

interface TutorialDialogProps {
  onClose: () => void;
}

interface Step {
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  color: string;
  bulletPoints: string[];
}

export default function TutorialDialog({ onClose }: TutorialDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(dialogRef, onClose);

  const steps: Step[] = [
    {
      title: "Witamy w Atlasie!",
      subtitle: "Interaktywna podróż przez karty Pisma Świętego",
      description: "Program „Krainy Pisma Świętego” to zaawansowany przewodnik łączący geografię, historię, archeologię i teologię. Odkrywaj szlaki biblijne od Księgi Rodzaju po kres Dziejów Apostolskich.",
      icon: Compass,
      color: "text-[#a64d32] bg-[#a64d32]/10 border-[#a64d32]/20",
      bulletPoints: [
        "Przemieszczaj się w czasie od Patriarchów (ok. 1850 r. p.n.e.) po I wiek n.e.",
        BT_FULL_TEXT_ENABLED
          ? "Odniesienia biblijne oparte są na Biblii Tysiąclecia (wyd. V). Uwaga: oficjalny tekst liturgiczny podaje Lekcjonarz mszalny i może się nieznacznie różnić od tekstu Biblii Tysiąclecia."
          : "Odniesienia biblijne (sigla) prowadzą do odpowiednich miejsc w Piśmie Świętym, a opisy wydarzeń stanowią autorskie streszczenia dydaktyczne.",
        "Przedsięweź fascynujący dialog z historią i geografią zbawienia."
      ]
    },
    {
      title: "Krok 1: Wybór Szlaku",
      subtitle: "Przemieszczaj się między epokami i postaciami",
      description: "Panel boczny po lewej stronie pozwala łatwo przechodzić między kolejnymi historiami biblijnymi. Użyj menu wyboru w nagłówku panelu bocznego, aby wybrać interaktywny szlak.",
      icon: Layers,
      color: "text-amber-700 bg-amber-50 border-amber-200",
      bulletPoints: [
        "Stary Testament: Wędrówka Abrahama, Wyjście Mojżesza, Podbój Jozuego, Wojny Izraela.",
        "Nowy Testament: Drogi Jezusa Chrystusa, cuda ewangeliczne i Droga Świętej Rodziny.",
        "Wyprawy misyjnej ekspansji: szlaki misyjne św. Pawła, św. Piotra oraz pozostałych Apostołów."
      ]
    },
    {
      title: "Krok 2: Interaktywna Mapa",
      subtitle: "Precyzyjna topografia starożytności",
      description: "Każdą stację oznaczono na mapie numerowanym, pulsującym markerem. Możesz zmieniać perspektywę i badać topografię wydarzeń w czasie rzeczywistym.",
      icon: Map,
      color: "text-[#5a5a40] bg-[#f9f7f2] border-[#e5e5d1]",
      bulletPoints: [
        "Klikaj markery na mapie, aby natychmiast wycentrować widok i przeczytać opis.",
        ESRI_SATELLITE_ENABLED
          ? "Przełączaj widok między tradycyjną mapą cieniowaną a widokiem satelitarnym."
          : "Korzystaj z czytelnej mapy kartograficznej OpenStreetMap, przybliżaj teren i wracaj do pełnego widoku szlaku jednym kliknięciem.",
        "Badaj dystanse: system automatycznie oblicza odległości między stacjami w linii prostej."
      ]
    },
    {
      title: "Krok 3: Analiza i Odniesienia",
      subtitle: BT_FULL_TEXT_ENABLED
        ? "Pełny tekst biblijny, komentarze historyczne i archeologia"
        : "Odniesienia biblijne, autorskie streszczenia i archeologia",
      description: BT_FULL_TEXT_ENABLED
        ? "Dla każdej wybranej stacji otrzymujesz streszczenie wydarzenia, pełen tekst biblijny z V wydania Biblii Tysiąclecia oraz kontekst biblijno-historyczny opracowany z użyciem narzędzi AI (m.in. Magisterium AI), wymagający weryfikacji redakcyjnej."
        : "Dla każdej wybranej stacji otrzymujesz odniesienie biblijne (siglum), autorskie streszczenie wydarzenia oraz kontekst biblijno-historyczny opracowany z użyciem narzędzi AI (m.in. Magisterium AI), wymagający weryfikacji redakcyjnej.",
      icon: BookOpen,
      color: "text-[#a64d32] bg-[#fcfbf7] border-[#e5e5d1]",
      bulletPoints: [
        BT_FULL_TEXT_ENABLED
          ? "Pełen tekst biblijny (BT wyd. V) w sekcji „Tekst biblijny” z możliwością rozwinięcia i odsłuchania przez lektora."
          : "Wyraźne odniesienia biblijne (sigla, np. Rdz 12, 1-4) ułatwiające lekturę we własnym wydaniu Pisma Świętego.",
        BT_FULL_TEXT_ENABLED
          ? "Streszczenia, cytaty i odniesienia oparte na V wydaniu Biblii Tysiąclecia."
          : "Autorskie streszczenia stacji napisane własnymi słowami bez wklejania chronionych tekstów przekładu.",
        "Tło archeologiczne wskazujące na konkretne wykopaliska (np. dom św. Piotra) oraz przegląd współczesnych państw."
      ]
    },
    {
      title: "Krok 4: Lektor i Kontemplacja",
      subtitle: "Spokojne czytanie i chwila ciszy przy każdej stacji",
      description: BT_FULL_TEXT_ENABLED
        ? "Lektor czyta opisy oraz fragmenty Biblii Tysiąclecia spokojnym rytmem z naturalnymi przerwami, dając czas na skupienie i refleksję."
        : "Lektor czyta tytuły, autorskie streszczenia i kontekst historyczny spokojnym rytmem z naturalnymi przerwami, dając czas na skupienie i refleksję.",
      icon: Volume2,
      color: "text-sky-700 bg-sky-50 border-sky-200",
      bulletPoints: [
        BT_FULL_TEXT_ENABLED
          ? "Kliknij „Odtwórz” przy Streszczeniu lub „Czytaj” przy Tekście biblijnym, aby odsłuchać wybraną część stacji."
          : "Kliknij „Odtwórz” przy sekcji Streszczenie, aby odsłuchać opis wydarzenia i kontekst historyczny.",
        "W ustawieniach odtwarzania na dolnym pasku możesz wybrać preferowany polski głos z urządzenia i odsłuchać jego próbkę.",
        BT_FULL_TEXT_ENABLED
          ? "Po włączeniu „Autoodtwarzania” wraz z „Czytaj automatycznie (lektor)” program odczyta opis stacji oraz pełny tekst biblijny, po czym zatrzyma się w ciszy na kontemplację aż do kliknięcia „Dalej”."
          : "Po włączeniu „Autoodtwarzania” wraz z „Czytaj automatycznie (lektor)” program odczyta opis stacji, po czym zatrzyma się w ciszy na kontemplację aż do kliknięcia „Dalej”."
      ]
    },
    {
      title: "Krok 5: Sprawdź Swoją Wiedzę!",
      subtitle: "Interaktywne miniquizy dla tras",
      description: "Aby utrwalić zdobytą wiedzę, dla większości tras przygotowano interaktywny miniquiz dla całej trasy z natychmiastowym wyjaśnieniem odpowiedzi.",
      icon: HelpCircle,
      color: "text-purple-700 bg-purple-50 border-purple-200",
      bulletPoints: [
        "Przełącz się na zakładkę „Miniquiz” obok zakładki „Miejsca” w panelu bocznym (lub użyj przycisku „Miniquiz tej trasy” w karcie stacji).",
        "Wybierz jedną z czterech możliwych odpowiedzi i zatwierdź swój wybór.",
        "Zapoznaj się z komentarzem biblijno-historycznym pod pytaniem i sprawdź wynik końcowy."
      ]
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const stepData = steps[currentStep];
  const StepIcon = stepData.icon;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center px-4 bg-black/70 backdrop-blur-md">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tutorial-dialog-title"
        tabIndex={-1}
        className="relative w-full max-w-xl bg-[#fcfbf7] border-2 border-[#e5e5d1] rounded-2xl shadow-2xl overflow-hidden font-sans text-[#2a2a1e] flex flex-col max-h-[90vh] focus:outline-none"
      >
        
        {/* Corner frame ornaments */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-parchment-300 pointer-events-none rounded-tl-2xl m-1.5 opacity-55"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-parchment-300 pointer-events-none rounded-tr-2xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-parchment-300 pointer-events-none rounded-bl-2xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-parchment-300 pointer-events-none rounded-br-2xl m-1.5 opacity-55"></div>

        {/* Header bar */}
        <header className="flex-none bg-parchment-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-parchment-300/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#e8a890]" aria-hidden="true" />
            <span className="text-xs font-mono tracking-widest text-[#dcdcd0] uppercase">Przewodnik po Aplikacji</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
            aria-label="Zamknij samouczek"
            id="tutorial-close-btn"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {/* Content body inside card */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            {/* Visual Header of current step */}
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl border flex-none ${stepData.color} shadow-sm`}>
                <StepIcon className="w-8 h-8" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-mono uppercase tracking-widest text-[#a64d32] font-semibold">
                  Krok {currentStep + 1} z {steps.length}
                </span>
                <h2 id="tutorial-dialog-title" className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#2a2a1e]">
                  {stepData.title}
                </h2>
                <p className="text-xs font-medium text-[#6b6b52] italic">
                  {stepData.subtitle}
                </p>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-xs md:text-sm text-[#5a5a40] leading-relaxed font-serif pt-1">
              {stepData.description}
            </p>

            {/* Bullet Points */}
            <div className="p-4 bg-[#f4f2ea]/50 rounded-xl border border-[#e5e5d1]/70 space-y-2.5">
              {stepData.bulletPoints.map((bp, i) => (
                <div key={i} className="flex gap-2.5 items-start text-xs text-[#4a4a35] leading-normal">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#a64d32] mt-1.5 flex-none" />
                  <p>{bp}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stepper Dot Indicators */}
          <div className="flex items-center justify-center gap-1.5 pt-4">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`h-2 rounded-full cursor-pointer transition-all ${
                  index === currentStep 
                    ? 'w-6 bg-[#a64d32]' 
                    : 'w-2 bg-parchment-300 hover:bg-[#6b6b52]'
                }`}
                aria-label={`Przejdź do kroku ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <footer className="flex-none bg-[#f4f2ea] px-6 py-4 border-t border-[#e5e5d1] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 hover:bg-parchment-250 rounded-lg text-xs font-semibold text-[#6b6b52] hover:text-[#2a2a1e] tracking-wide transition-all cursor-pointer"
          >
            Pomiń
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#e5e5d1] text-xs font-semibold tracking-wide transition-all select-none
                ${currentStep === 0 
                  ? 'opacity-45 cursor-not-allowed bg-parchment-100 text-[#6b6b52]' 
                  : 'bg-white hover:bg-parchment-55 text-[#5a5a40] cursor-pointer'
                }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Wstecz</span>
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-4 py-1.5 bg-[#a64d32] hover:bg-[#8e3c23] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <span>{currentStep === steps.length - 1 ? "Rozpocznij" : "Dalej"}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
