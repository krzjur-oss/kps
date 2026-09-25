import { useState } from 'react';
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
  Award,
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

  const steps: Step[] = [
    {
      title: "Witamy w Atlasie!",
      subtitle: "Interaktywna podróż przez karty Pisma Świętego",
      description: "Program „Krainy Pisma Świętego” to zaawansowany przewodnik łączący geografię, historię, archeologię i teologię. Odkrywaj szlaki biblijne od Genesis po kres Dziejów Apostolskich.",
      icon: Compass,
      color: "text-[#a64d32] bg-[#a64d32]/10 border-[#a64d32]/20",
      bulletPoints: [
        "Przemieszczaj się w czasie od Patriarchów (ok. 1850 r. p.n.e.) po I wiek n.e.",
        "Studiuj cytaty oparte na autorytatywnym V wydaniu Biblii Tysiąclecia.",
        "Przedsięwźmij fascynujący dialog z historią i geografią zbawienia."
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
        "Przełączaj widok między tradycyjną mapą cieniowaną a widokiem satelitarnym.",
        "Badaj dystanse: system automatycznie oblicza odległości między stacjami w linii prostej."
      ]
    },
    {
      title: "Krok 3: Analiza i Słowo Boże",
      subtitle: "Wiarygodne komentarze i tło naukowe",
      description: "Dla każdej wybranej stacji otrzymujesz pełny pakiet wiarygodnej wiedzy biblijnej, archeologicznej oraz historycznej zweryfikowanej we współpracy z Magisterium AI.",
      icon: BookOpen,
      color: "text-[#a64d32] bg-[#fcfbf7] border-[#e5e5d1]",
      bulletPoints: [
        "Skompletowane teksty i cytaty z V wydania Biblii Tysiąclecia.",
        "Znakomite tło archeologiczne wskazujące na konkretne wykopaliska (np. dom św. Piotra).",
        "Przegląd współczesnych państw, na obszarze których leżą dzisiejsze stacje biblijne."
      ]
    },
    {
      title: "Krok 4: Autolektor i Autoodtwarzanie",
      subtitle: "Multimedialny asystent głosu i ruchu",
      description: "Jeśli wolisz chłonąć wiedzę bez ciągłego klikania, aplikacja oferuje zaawansowany system automatycznego odtwarzania i odczytywania opisów.",
      icon: Volume2,
      color: "text-sky-700 bg-sky-50 border-sky-200",
      bulletPoints: [
        "Kliknij ikonę głośnika „Czytaj na głos” na panelu bocznym lub dolnym pasku, by usłyszeć lektora.",
        "Włącz przycisk „Autoodtwarzanie” (Play) na dole, by trasa przewijała się samoczynnie.",
        "Zsynchronizuj autoprzewijanie ze skończeniem wypowiedzi lektora dla pełnej harmonii."
      ]
    },
    {
      title: "Krok 5: Sprawdź Swoją Wiedzę!",
      subtitle: "Interaktywne miniquizy biblijne",
      description: "Aby nauka stała się zabawą i ugruntowała wiedzę, każda trasa posiada swój spersonalizowany, interaktywny quiz z natychmiastowym wyjaśnieniem.",
      icon: HelpCircle,
      color: "text-purple-700 bg-purple-5 border-purple-200",
      bulletPoints: [
        "Przełącz się na zakładkę „Quiz” na panelu bocznym obok „Opisu stacji”.",
        "Wybierz właściwe spośród czterech możliwych odpowiedzi i zobacz wynik.",
        "Zapoznaj się ze szczegółowymi wyjaśnieniami u dołu każdego pytania badającego detale."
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
      <div className="relative w-full max-w-xl bg-[#fcfbf7] border-2 border-[#e5e5d1] rounded-2xl shadow-2xl overflow-hidden font-sans text-[#2a2a1e] flex flex-col max-h-[90vh]">
        
        {/* Corner frame ornaments */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-parchment-300 pointer-events-none rounded-tl-2xl m-1.5 opacity-55"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-parchment-300 pointer-events-none rounded-tr-2xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-parchment-300 pointer-events-none rounded-bl-2xl m-1.5 opacity-55"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-parchment-300 pointer-events-none rounded-br-2xl m-1.5 opacity-55"></div>

        {/* Header bar */}
        <header className="flex-none bg-parchment-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-parchment-300/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#a64d32]" />
            <span className="text-[10px] font-mono tracking-widest text-[#dcdcd0] uppercase">Przewodnik po Aplikacji</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
            aria-label="Pomiń"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Content body inside card */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            {/* Visual Header of current step */}
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl border flex-none ${stepData.color} shadow-sm`}>
                <StepIcon className="w-8 h-8" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a64d32] font-semibold">
                  Krok {currentStep + 1} z {steps.length}
                </span>
                <h3 className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#2a2a1e]">
                  {stepData.title}
                </h3>
                <p className="text-xs font-medium text-[#8a8a70] italic">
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
                    : 'w-2 bg-parchment-300 hover:bg-[#8a8a70]'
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
            className="px-3.5 py-1.5 hover:bg-parchment-250 rounded-lg text-xs font-semibold text-[#8a8a70] tracking-wide transition-all cursor-pointer"
          >
            Pomiń
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#e5e5d1] text-xs font-semibold tracking-wide transition-all select-none
                ${currentStep === 0 
                  ? 'opacity-35 cursor-not-allowed bg-parchment-100 text-stone-400' 
                  : 'bg-white hover:bg-parchment-55 text-[#5a5a40] cursor-pointer'
                }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Wstecz</span>
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-4 py-1.5 bg-[#a64d32] hover:bg-[#8e3c23] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <span>{currentStep === steps.length - 1 ? "Rozpocznij" : "Dalej"}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
