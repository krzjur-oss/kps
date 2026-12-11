import { useState, useMemo, useEffect, useRef } from 'react';
import Markdown from 'react-markdown';
import { JourneyEvent, Journey } from '../data/journeysData';
import { quizQuestions, type QuizQuestion } from '../data/quizData';
import { INTRO_JOURNEY_OPTION, JOURNEY_OPTION_GROUPS } from '../data/journeyOptions';
import { getJourneyIcon } from '../lib/iconMap';
import { shuffleQuizQuestions } from '../lib/quizUtils';
import { BT_FULL_TEXT_ENABLED, BT_LICENSE_STATUS } from '../lib/contentCompliance';
import { getOptionalBiblicalText } from '../data/optionalBiblicalTexts';
import { 
  Search, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  BookOpenCheck,
  Feather,
  ChevronDown,
  ChevronUp,
  Compass,
  Play,
  Square,
  Award,
  HelpCircle,
  Globe,
  RefreshCw,
  MapPin
} from 'lucide-react';

interface SidebarProps {
  events: JourneyEvent[];
  activeEventId: number | null;
  onSelectEvent: (id: number | null) => void;
  filterPeriod: string;
  setFilterPeriod: (period: string) => void;
  showFullRoute: boolean;
  setShowFullRoute: (show: boolean) => void;
  activeJourney: Journey;
  onChangeJourney: (journeyId: string) => void;
  isPlayingSpeech: boolean;
  speechSource: 'summary' | 'biblicalText' | 'guided' | 'sample' | null;
  ttsAvailable: boolean;
  onToggleSectionSpeech: (source: 'summary' | 'biblicalText') => void;
  onOpenTutorial: () => void;
  quizRng?: () => number;
}

// Maps saved icon names from DB/Dataset to styled Lucide Components
function StoryIcon({ iconName, className }: { iconName: string; className?: string }) {
  const IconComponent = getJourneyIcon(iconName);
  return <IconComponent className={className} />;
}

// Custom story illustrations using SVG gradients and Lucide icons
function StoryIllustration({ event, activeJourney }: { event: JourneyEvent; activeJourney: Journey }) {
  let accentColor = 'text-[#6b6b52] bg-[#fcfbf7]';
  let innerIcon = 'Sparkles';

  if (event.period === 'galilea' || event.period === 'cypr' || event.period === 'efez' || event.period === 'egipt' || event.period === 'exodus1') {
    accentColor = 'text-[#a64d32] bg-[#fdfbf7]';
    innerIcon = 'Waves';
  } else if (event.period === 'podroz' || event.period === 'grecja' || event.period === 'powrot' || event.period === 'pizydia' || event.period === 'probawiary' || event.period === 'exodus3') {
    accentColor = 'text-[#5a5a40] bg-[#fcfbf7]';
    innerIcon = 'Crown';
  }

  if (event.iconName) {
    innerIcon = event.iconName;
  }

  return (
    <div className="relative h-20 w-full rounded-lg border bg-gradient-to-br from-parchment-200 to-parchment-100 flex items-center justify-center overflow-hidden shadow-xs border-[#e5e5d1]">
      {/* Dynamic background accents */}
      <div className="absolute inset-0 opacity-10 flex items-center justify-center">
        <Feather className="w-36 h-36 rotate-45 transform text-current" />
      </div>
      
      {/* Circular core emblem */}
      <div className={`relative z-10 p-3 rounded-full ${accentColor} border-2 border-white/60 shadow-md transform hover:scale-110 transition-transform duration-300`}>
        <StoryIcon iconName={innerIcon} className="w-6 h-6" />
      </div>

      <div className="absolute bottom-1.5 right-2 text-xs font-serif font-semibold text-[#6b6b52] bg-white/85 backdrop-blur-xs px-2 py-0.5 rounded border border-[#e5e5d1]">
        Stopień {event.id} z {activeJourney.events.length}
      </div>
    </div>
  );
}

export default function Sidebar({
  events,
  activeEventId,
  onSelectEvent,
  filterPeriod,
  setFilterPeriod,
  showFullRoute,
  setShowFullRoute,
  activeJourney,
  onChangeJourney,
  isPlayingSpeech,
  speechSource,
  ttsAvailable,
  onToggleSectionSpeech,
  onOpenTutorial,
  quizRng
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isBibleTextExpanded, setIsBibleTextExpanded] = useState(false);
  const quizSectionRef = useRef<HTMLDivElement>(null);

  const journeyCountries: Record<string, string[]> = {
    intro: ["Izrael", "Egipt", "Irak", "Grecja"],
    noah_journey: ["Turcja", "Irak", "Syria"],
    gospel: ["Izrael", "Autonomia Palestyńska"],
    nations: ["Bliski Wschód", "Egipt", "Grecja", "Turcja", "Włochy", "Irak", "Iran"],
    abraham: ["Irak", "Syria", "Turcja", "Izrael", "Egipt", "Jordania", "Autonomia Palestyńska"],
    joseph: ["Izrael", "Egipt", "Autonomia Palestyńska"],
    exodus: ["Egipt (półwysep Synaj)", "Jordania", "Izrael"],
    joshua: ["Izrael", "Autonomia Palestyńska", "Jordania"],
    paul1: ["Syria", "Turcja", "Cypr"],
    paul2: ["Syria", "Turcja", "Grecja"],
    paul3: ["Syria", "Turcja", "Grecja", "Izrael"],
    nt_events: ["Izrael", "Autonomia Palestyńska", "Syria", "Grecja"],
    nt_miracles: ["Izrael", "Autonomia Palestyńska"],
    holy_family: ["Izrael", "Autonomia Palestyńska", "Egipt"],
    israel_conquests: ["Izrael", "Autonomia Palestyńska"],
    apostles_journeys: ["Cypr", "Turcja", "Indie", "Armenia", "Hiszpania", "Wielka Brytania", "Egipt", "Włochy"],
    peter_journey: ["Izrael", "Turcja", "Włochy"],
    ruth_journey: ["Jordania", "Izrael"],
    samuel_journey: ["Izrael", "Autonomia Palestyńska"],
    elijah_journey: ["Jordania", "Izrael", "Liban", "Egipt"],
    isaiah_journey: ["Izrael", "Autonomia Palestyńska", "Irak"],
    daniel: ["Izrael", "Irak", "Iran", "Turcja"],
    kings: ["Izrael", "Autonomia Palestyńska", "Syria", "Irak"]
  };

  const getDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const calculateTotalDistance = (eventsList: JourneyEvent[]): number => {
    if (eventsList.length < 2) return 0;
    let total = 0;
    for (let i = 0; i < eventsList.length - 1; i++) {
      total += getDistanceKm(eventsList[i].lat, eventsList[i].lng, eventsList[i + 1].lat, eventsList[i + 1].lng);
    }
    return Math.round(total);
  };

  const [isQuizActive, setIsQuizActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState<QuizQuestion[]>([]);

  const rawQuizQuestions = useMemo(
    () => quizQuestions[activeJourney.id] || [],
    [activeJourney.id]
  );

  const startOrRestartQuiz = () => {
    const shuffled = shuffleQuizQuestions(rawQuizQuestions, quizRng);
    setCurrentQuizQuestions(shuffled);
    setIsQuizActive(true);
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setHasSubmittedAnswer(false);
    setQuizScore(0);
  };

  useEffect(() => {
    setIsQuizActive(false);
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setHasSubmittedAnswer(false);
    setQuizScore(0);
    setCurrentQuizQuestions([]);
  }, [activeJourney.id]);

  useEffect(() => {
    setIsBibleTextExpanded(false);
  }, [activeJourney.id, activeEventId]);

  const totalDistance = useMemo(() => {
    return calculateTotalDistance(events);
  }, [events]);

  const modernCountries = useMemo(() => {
    return journeyCountries[activeJourney.id] || [];
  }, [activeJourney.id]);

  const activeEvent = useMemo(() => {
    return events.find(e => e.id === activeEventId) || null;
  }, [events, activeEventId]);

  const resolvedBiblicalText = useMemo(() => {
    if (!activeEvent) return '';
    return getOptionalBiblicalText(activeJourney.id, activeEvent.id, activeEvent.biblicalText);
  }, [activeJourney.id, activeEvent]);

  const isSummaryPlaying = isPlayingSpeech && speechSource === 'summary';
  const isBiblicalTextPlaying = isPlayingSpeech && speechSource === 'biblicalText';

  const handlePrevEvent = () => {
    if (activeEventId === null) return;
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex > 0) {
      onSelectEvent(events[currentIndex - 1].id);
    }
  };

  const handleNextEvent = () => {
    if (activeEventId === null) return;
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex < events.length - 1) {
      onSelectEvent(events[currentIndex + 1].id);
    }
  };

  const filteredEventsForList = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = 
        event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.bibleRef.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPeriod = filterPeriod === 'all' || event.period === filterPeriod;

      return matchesSearch && matchesPeriod;
    });
  }, [events, searchQuery, filterPeriod]);

  const periodCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    events.forEach(e => {
      counts[e.period] = (counts[e.period] || 0) + 1;
    });
    return counts;
  }, [events]);

  return (
    <div className="w-full lg:w-[420px] h-full flex flex-col bg-[#f9f7f2] border-r border-[#e5e5d1] text-[#3c3c3c] shadow-xl overflow-hidden">
      
      {/* Sidebar Header Section */}
      <div className="p-3 border-b border-[#e5e5d1] bg-[#f9f7f2] flex-none">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="text-xs font-bold tracking-wide text-[#a64d32] block mb-0.5 font-mono break-words leading-snug">
              {activeJourney.era}
            </span>
            <h2 className="font-serif text-lg font-bold tracking-tight leading-snug text-[#2a2a1e]">
              {activeJourney.title}
            </h2>
          </div>
          <BookOpenCheck className="w-6 h-6 text-[#6b6b52] shrink-0 mt-0.5" aria-hidden="true" />
        </div>
        <p className="text-xs text-[#6b6b52] mt-1 font-sans leading-snug">
          {activeJourney.description}
        </p>

        {/* Journey Selector Dropdown */}
        <div className="mt-2.5 space-y-1">
          <label
            htmlFor="journey-selector"
            className="text-xs font-bold tracking-wide text-[#6b6b52] font-mono flex items-center gap-1"
          >
            <Compass className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
            Wybierz interaktywną podróż:
          </label>
          <div className="relative">
            <select
              value={activeJourney.id}
              onChange={(e) => onChangeJourney(e.target.value)}
              className="w-full bg-white border border-[#e5e5d1] rounded-lg px-3 py-1.5 text-sm font-semibold text-[#2a2a1e] focus:outline-none focus:ring-1 focus:ring-[#5a5a40] focus:border-[#5a5a40] shadow-sm cursor-pointer appearance-none pr-8 font-serif"
              id="journey-selector"
            >
              <option value={INTRO_JOURNEY_OPTION.id} className="font-sans font-bold text-[#a64d32] bg-[#fcfbf7]">
                {INTRO_JOURNEY_OPTION.label}
              </option>
              {JOURNEY_OPTION_GROUPS.map((group) => (
                <optgroup key={group.label} label={group.label} className={group.className}>
                  {group.options.map((opt) => (
                    <option key={opt.id} value={opt.id} className="font-sans font-medium text-[#2a2a1e]">
                      {opt.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#6b6b52]">
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Global toggles - e.g. Show full connecting route */}
        <div className="mt-2.5 flex items-center justify-between bg-[#f2f0e9]/85 px-2.5 py-1.5 rounded-lg border border-[#e5e5d1] text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input 
              type="checkbox"
              checked={showFullRoute}
              onChange={(e) => setShowFullRoute(e.target.checked)}
              className="w-4 h-4 rounded text-[#5a5a40] bg-white border-[#e5e5d1] focus:ring-[#5a5a40] cursor-pointer"
            />
            <span className="font-medium text-[#2a2a1e] font-sans">Pokazuj całą linię trasy</span>
          </label>
          <div className="text-xs font-semibold font-mono text-[#6b6b52]">
            {events.length} Stacji
          </div>
        </div>
      </div>

      {/* Main Panel Content Area (Scrollable body) */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">

        {activeJourney.id === 'intro' && (
          <button
            onClick={onOpenTutorial}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-[#a64d32] hover:bg-[#8f3e27] text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
            id="sidebar-open-tutorial-btn"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Otwórz Samouczek</span>
          </button>
        )}

        {/* 0. Przegląd Statystyczno-Geograficzny Drogi */}
        {!activeEventId && (
          <div className="bg-[#fcfbf9] rounded-xl border border-[#dcdcc5] border-l-4 border-l-[#a64d32] p-3.5 space-y-3 shadow-sm transition-all">
            <div className="flex items-center gap-2 pb-2 border-b border-[#e5e5d1]/80">
              <div className="p-1.5 rounded-md bg-[#a64d32]/10 text-[#a64d32]">
                <Compass className="w-4 h-4 motion-safe:animate-[spin_20s_linear_infinite]" aria-hidden="true" />
              </div>
              <span className="text-xs font-extrabold text-[#2a2a1e] uppercase tracking-wider font-mono">
                Analiza Geograficzna Trasy
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="bg-white p-2.5 rounded-lg border border-[#dcdcc5] shadow-2xs hover:border-[#a64d32]/40 transition-colors">
                <div className="text-xs font-bold font-mono text-[#6b6b52] uppercase">Szacowany Dystans</div>
                <div className="text-base font-black text-[#a64d32] font-serif mt-1">
                  ~{totalDistance.toLocaleString('pl-PL')} km
                </div>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-[#dcdcc5] shadow-2xs hover:border-[#5a5a40]/40 transition-colors">
                <div className="text-xs font-bold font-mono text-[#6b6b52] uppercase">Stacje / Punkty</div>
                <div className="text-base font-black text-[#5a5a40] font-serif mt-1">
                  {events.length} stacji
                </div>
              </div>
            </div>
            
            {/* Modern countries label and badges */}
            <div className="bg-[#f5f2e9] p-3 rounded-lg border border-[#dcdcc5] text-xs text-[#2a2a1e] flex flex-col gap-2 shadow-3xs">
              <div className="flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-[#5a5a40] font-mono">
                <Globe className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
                <span>Współczesne państwa terytorium:</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-0.5">
                {modernCountries.map((country, idx) => (
                  <span 
                    key={idx} 
                    className="bg-white text-[#2a2a1e] px-2.5 py-1 rounded-md text-xs font-sans font-bold border border-[#dcdcc5] shadow-3xs transition-colors hover:bg-[#a64d32]/5"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 1. Detail Panel (Show when an event is selected) */}
        {activeEvent ? (
          <div className="bg-white rounded-xl border border-[#e5e5d1] shadow-sm overflow-hidden p-3 space-y-2.5 transition-all animate-fade-in relative">
              
              {/* Context tag */}
              <div className="flex items-start justify-between gap-2 border-b border-[#e5e5d1] pb-2">
                <span className={`px-2 py-0.5 text-xs uppercase tracking-wider font-bold rounded border ${
                  activeEvent.period === 'galilea' || activeEvent.period === 'cypr' || activeEvent.period === 'efez'
                    ? 'bg-[#fdfbf7] text-[#a64d32] border-[#e5e5d1]'
                    : activeEvent.period === 'podroz' || activeEvent.period === 'grecja' || activeEvent.period === 'powrot' || activeEvent.period === 'pizydia'
                    ? 'bg-[#f9f7f2] text-[#5a5a40] border-[#e5e5d1]'
                    : 'bg-[#fcfbf7] text-[#6b6b52] border-[#e5e5d1]'
                }`}>
                  {activeEvent.periodLabel}
                </span>
                <button
                  onClick={() => onSelectEvent(null)}
                  className="text-xs font-semibold text-[#6b6b52] hover:text-[#2a2a1e] border border-[#e5e5d1] px-2 py-0.5 rounded hover:bg-[#f2f0e9]/50 transition-colors cursor-pointer"
                  id="sidebar-clear-select"
                >
                  Zamknij panel
                </button>
              </div>

              {/* Illustration Emblem */}
              <StoryIllustration event={activeEvent} activeJourney={activeJourney} />

              {/* Title & Location details */}
              <div>
                <h3 className="font-serif text-lg font-bold tracking-tight text-[#2a2a1e] leading-snug">
                  {activeEvent.name}
                </h3>
                {activeJourney.id === 'intro' && activeEvent.id === 1 && (
                  <p className="text-xs italic font-serif text-[#6b6b52] mt-1">
                    Rozważanie Słowa Bożego i geografii zbawienia (por. Mk 4, 9)
                  </p>
                )}
                <div className="flex items-center gap-1 text-[#6b6b52] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#6b6b52] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">{activeEvent.locationName}</span>
                  <span className="text-xs font-mono text-[#6b6b52] ml-auto">Klucz {activeEvent.id}</span>
                </div>
              </div>

              {/* Summary & Biblical Reference Panel */}
              <div className="p-2.5 bg-[#fcfbf7] border-l-4 border-[#5a5a40] rounded-r-lg space-y-1.5 relative group">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#5a5a40] uppercase tracking-wider font-mono">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Streszczenie</span>
                  </div>
                  <button
                    onClick={() => onToggleSectionSpeech('summary')}
                    disabled={!ttsAvailable}
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold font-mono border transition-all whitespace-nowrap shrink-0 ${
                      !ttsAvailable
                        ? 'bg-[#f2f0e9] text-[#6b6b52] border-[#e5e5d1] opacity-75 cursor-not-allowed'
                        : isSummaryPlaying
                        ? 'bg-[#a64d32] text-white border-transparent hover:bg-[#8e381f] cursor-pointer'
                        : 'bg-white text-[#5a5a40] border-[#e5e5d1] hover:bg-[#f2f0e9]/50 cursor-pointer'
                    }`}
                    title={
                      !ttsAvailable
                        ? "Brak polskiego głosu na tym urządzeniu"
                        : isSummaryPlaying
                        ? "Zatrzymaj lektora"
                        : "Odtwórz lektora"
                    }
                    aria-label={
                      !ttsAvailable
                        ? "Brak polskiego głosu na tym urządzeniu"
                        : isSummaryPlaying
                        ? "Zatrzymaj lektora"
                        : "Odtwórz lektora"
                    }
                  >
                    {isSummaryPlaying ? (
                      <>
                        <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                        <span>Zatrzymaj</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                        <span>Odtwórz</span>
                      </>
                    )}
                  </button>
                </div>
                {!ttsAvailable && (
                  <p className="text-xs text-[#6b6b52] font-sans">
                    Brak polskiego głosu na tym urządzeniu
                  </p>
                )}
                <div className="text-xs font-mono text-[#5a5a40]">
                  Odniesienie biblijne: <span className="font-semibold">{activeEvent.bibleRef}</span>
                </div>
                <p className="text-xs italic text-[#2a2a1e] font-serif leading-relaxed pr-1 pt-0.5">
                  {activeEvent.desc}
                </p>
              </div>

              {/* Historical Theological analysis */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-[#6b6b52] uppercase tracking-wider mb-1">
                  Kontekst biblijno-historyczny
                </h4>
                <div className="markdown-body text-xs text-[#2a2a1e] leading-relaxed font-sans text-justify space-y-2">
                  <Markdown
                    skipHtml
                    disallowedElements={['img', 'iframe', 'script', 'a']}
                    components={{
                      strong: ({ node, ...props }) => <strong className="font-semibold text-[#a64d32]" {...props} />,
                      p: ({ node, ...props }) => <p className="mb-2 last:mb-0 text-justify" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc pl-4 space-y-1 my-1.5 text-left" {...props} />,
                      ol: ({ node, ...props }) => <ol className="list-decimal pl-4 space-y-1 my-1.5 text-left" {...props} />,
                      li: ({ node, ...props }) => <li className="text-[#2a2a1e] list-item" {...props} />,
                    }}
                  >
                    {activeEvent.fullDesc}
                  </Markdown>
                </div>
              </div>

              {/* Full Biblical Passage (optional pluggable module) or Compliance Notice */}
              {BT_FULL_TEXT_ENABLED && resolvedBiblicalText ? (
                <div className="border border-[#e5e5d1] bg-[#fcfbf7] rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#5a5a40] uppercase tracking-wider font-mono">
                        Tekst biblijny (BT wyd. V)
                      </h4>
                      <div className="text-xs font-mono text-[#6b6b52] mt-0.5 break-words">
                        {activeEvent.bibleRef}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSectionSpeech('biblicalText')}
                        disabled={!ttsAvailable}
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold font-mono border transition-all whitespace-nowrap shrink-0 ${
                          !ttsAvailable
                            ? 'bg-[#f2f0e9] text-[#6b6b52] border-[#e5e5d1] opacity-75 cursor-not-allowed'
                            : isBiblicalTextPlaying
                            ? 'bg-[#a64d32] text-white border-transparent hover:bg-[#8e381f] cursor-pointer'
                            : 'bg-white text-[#5a5a40] border-[#e5e5d1] hover:bg-[#f2f0e9]/50 cursor-pointer'
                        }`}
                        title={
                          !ttsAvailable
                            ? "Brak polskiego głosu na tym urządzeniu"
                            : isBiblicalTextPlaying
                            ? "Zatrzymaj czytanie tekstu biblijnego"
                            : "Czytaj tekst biblijny"
                        }
                        aria-label={
                          !ttsAvailable
                            ? "Brak polskiego głosu na tym urządzeniu"
                            : isBiblicalTextPlaying
                            ? "Zatrzymaj czytanie tekstu biblijnego"
                            : "Czytaj tekst biblijny"
                        }
                      >
                        {isBiblicalTextPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                            <span>Zatrzymaj</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                            <span>Czytaj</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsBibleTextExpanded(prev => !prev)}
                        aria-expanded={isBibleTextExpanded}
                        aria-controls="sidebar-biblical-text-body"
                        id="sidebar-biblical-text-toggle"
                        className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold font-mono border border-[#e5e5d1] bg-white text-[#5a5a40] hover:bg-[#f2f0e9]/50 transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{isBibleTextExpanded ? 'Zwiń' : 'Rozwiń'}</span>
                        {isBibleTextExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div
                    id="sidebar-biblical-text-body"
                    className={`border-t border-[#e5e5d1]/70 pt-2 text-xs text-[#2a2a1e] font-serif leading-relaxed ${
                      isBibleTextExpanded ? '' : 'max-h-56 overflow-y-auto pr-1'
                    }`}
                  >
                    <Markdown
                      skipHtml
                      disallowedElements={['img', 'iframe', 'script', 'a']}
                      components={{
                        strong: ({ node, ...props }) => (
                          <strong className="font-semibold text-[#a64d32] tabular-nums" {...props} />
                        ),
                        p: ({ node, ...props }) => (
                          <p className="mb-2 last:mb-0 text-justify" {...props} />
                        ),
                      }}
                    >
                      {resolvedBiblicalText}
                    </Markdown>
                  </div>
                </div>
              ) : (
                <div
                  id="sidebar-biblical-text-notice"
                  className="border border-[#e5e5d1] bg-[#fcfbf7] rounded-lg p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-[#5a5a40] uppercase tracking-wider font-mono">
                      Tekst biblijny (BT wyd. V)
                    </h4>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f2f0e9] text-[#5a5a40] border border-[#e5e5d1]">
                      {BT_LICENSE_STATUS}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#a64d32] font-semibold break-words">
                    Odniesienie: {activeEvent.bibleRef}
                  </div>
                  <p className="text-xs text-[#5a5a40] leading-relaxed font-sans">
                    Pełny tekst przekładu oraz dosłowne cytaty z Biblii Tysiąclecia (wyd. V) są tymczasowo niedostępne do czasu potwierdzenia pisemnej licencji wydawcy. Możesz otworzyć wskazane siglum we własnym wydaniu Pisma Świętego i korzystać z mapy, streszczeń, kontekstu historycznego, lektora streszczenia oraz miniquizów.
                  </p>
                </div>
              )}

              {/* Quick link to journey miniquiz if available */}
              {rawQuizQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    startOrRestartQuiz();
                    setTimeout(() => {
                      quizSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 50);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-[#a64d32]/10 hover:bg-[#a64d32]/20 text-[#a64d32] border border-[#a64d32]/30 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                  id="sidebar-goto-quiz-btn"
                >
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Miniquiz tej trasy ({rawQuizQuestions.length})</span>
                </button>
              )}

              {/* Detail Navigation footer */}
              <div className="flex items-center justify-between border-t border-[#e5e5d1] pt-2.5">
                <button
                  onClick={handlePrevEvent}
                  disabled={activeEvent.id === events[0]?.id}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#5a5a40] hover:text-white hover:bg-[#5a5a40] disabled:hover:text-[#6b6b52] disabled:hover:bg-white disabled:opacity-45 border border-[#e5e5d1] bg-white rounded-lg transition-all cursor-pointer disabled:cursor-not-allowed"
                  id="sidebar-prev-btn"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Wstecz
                </button>
                
                <div className="text-xs font-mono text-[#6b6b52]">
                  Stacja {activeEvent.id} / {activeJourney.events.length}
                </div>

                <button
                  onClick={handleNextEvent}
                  disabled={activeEvent.id === events[events.length - 1]?.id}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#5a5a40] hover:text-white hover:bg-[#5a5a40] disabled:hover:text-[#6b6b52] disabled:hover:bg-white disabled:opacity-45 border border-[#e5e5d1] bg-white rounded-lg transition-all cursor-pointer disabled:cursor-not-allowed"
                  id="sidebar-next-btn"
                >
                  Dalej
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

            </div>
          ) : (
          /* Notice when nothing is active */
          <div className="bg-[#f2f0e9]/55 rounded-xl border border-dashed border-[#e5e5d1] p-5 text-center space-y-2">
            <Sparkles className="w-6 h-6 text-[#a64d32] mx-auto" aria-hidden="true" />
            <h3 className="font-serif text-sm font-bold text-[#2a2a1e]">
              Uruchom Podróż Historyczną
            </h3>
            <p className="text-xs text-[#6b6b52] leading-relaxed max-w-xs mx-auto font-sans">
              Wybierz dowolną stację z poniższej listy, kliknij pin bezpośrednio na mapie lub użyj dolnego suwaka czasu, aby rozpocząć!
            </p>
          </div>
        )}

        {/* 2. Group tabs & Search */}
        <div className="space-y-3">
          
          {/* Dynamic Filter tabs */}
          <div className="flex flex-wrap gap-1 p-1 bg-[#f2f0e9]/80 rounded-lg border border-[#e5e5d1]">
            <button
              type="button"
              onClick={() => setFilterPeriod('all')}
              aria-pressed={filterPeriod === 'all'}
              className={`flex-1 py-1 px-2.5 text-xs font-semibold rounded-md transition-all cursor-pointer text-center ${
                filterPeriod === 'all' 
                  ? 'bg-[#5a5a40] text-white shadow-xs' 
                  : 'text-[#5a5a40] hover:text-[#2a2a1e] hover:bg-[#f2f0e9]'
              }`}
            >
              Wszystkie ({events.length})
            </button>
            {Object.values(activeJourney.periods).map(p => {
              const count = periodCounts[p.id] || 0;
              const isSelected = filterPeriod === p.id;
              
              const activeClass = p.id === 'galilea' || p.id === 'cypr' || p.id === 'efez'
                ? 'bg-[#a64d32] text-white shadow-xs'
                : p.id === 'podroz' || p.id === 'grecja' || p.id === 'powrot' || p.id === 'pizydia'
                ? 'bg-[#5a5a40] text-white shadow-xs'
                : 'bg-[#5a5a40] text-white shadow-xs';
                
              const inactiveClass = p.id === 'galilea' || p.id === 'cypr' || p.id === 'efez'
                ? 'text-[#a64d32] bg-[#a64d32]/5 hover:bg-[#a64d32]/10'
                : p.id === 'podroz' || p.id === 'grecja' || p.id === 'powrot' || p.id === 'pizydia'
                ? 'text-[#5a5a40] bg-[#5a5a40]/5 hover:bg-[#5a5a40]/10'
                : 'text-[#5a5a40] bg-[#6b6b52]/10 hover:bg-[#6b6b52]/20';

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFilterPeriod(p.id)}
                  aria-pressed={isSelected}
                  className={`py-1 px-2.5 text-xs font-semibold rounded-md transition-all cursor-pointer text-center ${
                    isSelected ? activeClass : inactiveClass
                  }`}
                  title={p.description}
                >
                  {p.label.split(' ')[0]} ({count})
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative">
            <label htmlFor="sidebar-search-input" className="sr-only">
              Szukaj wydarzenia, cudu lub lokalizacji
            </label>
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#6b6b52]" aria-hidden="true" />
            <input
              type="text"
              placeholder="Szukaj wydarzenia, cudu lub lokalizacji..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#e5e5d1] rounded-lg text-[#2a2a1e] placeholder-[#6b6b52] focus:outline-none focus:ring-1 focus:ring-[#5a5a40] focus:border-[#5a5a40]"
              id="sidebar-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2 text-xs text-[#6b6b52] hover:text-[#2a2a1e] font-semibold cursor-pointer p-0.5"
                id="sidebar-clear-search"
                aria-label="Wyczyść wyszukiwanie"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 3. Chronicle Event List or Interactive Quiz */}
        <div ref={quizSectionRef} className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#e5e5d1]/60 pb-1.5">
            <div className="flex gap-1 bg-[#f2f0e9] p-1 rounded-lg border border-[#e5e5d1]/50" role="tablist" aria-label="Widok panelu bocznego">
              <button
                type="button"
                role="tab"
                aria-selected={!isQuizActive}
                id="sidebar-places-tab-btn"
                onClick={() => setIsQuizActive(false)}
                className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded transition-all cursor-pointer select-none ${
                  !isQuizActive 
                    ? 'bg-white text-[#5a5a40] shadow-xs border border-[#e5e5d1]/10' 
                    : 'text-[#6b6b52] hover:text-[#2a2a1e]'
                }`}
              >
                Miejsca ({filteredEventsForList.length})
              </button>
              {rawQuizQuestions.length > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isQuizActive}
                  id="sidebar-quiz-tab-btn"
                  onClick={startOrRestartQuiz}
                  className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded transition-all cursor-pointer select-none flex items-center gap-1 ${
                    isQuizActive 
                      ? 'bg-white text-[#a64d32] shadow-xs border border-[#e5e5d1]/10' 
                      : 'text-[#6b6b52] hover:text-[#a64d32]'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
                  Miniquiz ({rawQuizQuestions.length})
                </button>
              )}
            </div>
            
            {!isQuizActive && (
              <span className="text-xs uppercase font-mono font-semibold tracking-wider text-[#6b6b52] pr-1">
                Chronologia
              </span>
            )}
          </div>

          {isQuizActive ? (
            /* Render Interactive Biblical Quiz */
            <div className="bg-white rounded-xl border border-[#e5e5d1] p-4 space-y-4 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider font-mono text-[#a64d32] bg-[#a64d32]/10 px-2 py-0.5 rounded">
                  Miniquiz Biblijny
                </span>
                <span className="text-xs font-mono font-semibold text-[#6b6b52]">
                  Krok {currentQuestionIndex + 1} z {currentQuizQuestions.length}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#f2f0e9] rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-[#a64d32] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${((currentQuestionIndex + (hasSubmittedAnswer ? 1 : 0)) / currentQuizQuestions.length) * 100}%` }}
                />
              </div>

              {currentQuestionIndex < currentQuizQuestions.length ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-bold font-mono text-[#5a5a40] uppercase flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Źródło: {currentQuizQuestions[currentQuestionIndex].biblicalContext}</span>
                    </div>
                    <h4 className="font-serif text-sm font-bold text-[#2a2a1e] leading-snug">
                      {currentQuizQuestions[currentQuestionIndex].question}
                    </h4>
                  </div>

                  {/* Options List */}
                  <div className="space-y-2">
                    {currentQuizQuestions[currentQuestionIndex].options.map((option, idx) => {
                      let buttonStyle = 'bg-[#fcfbf7] border-[#e5e5d1] text-[#2a2a1e] hover:bg-[#f2f0e9]/55';
                      
                      if (selectedAnswerIndex === idx) {
                        if (hasSubmittedAnswer) {
                          if (idx === currentQuizQuestions[currentQuestionIndex].correctAnswerIndex) {
                            buttonStyle = "bg-emerald-50/75 border-emerald-400 text-emerald-800 ring-2 ring-emerald-100 font-semibold";
                          } else {
                            buttonStyle = "bg-rose-50/75 border-rose-400 text-rose-800 ring-2 ring-rose-100 font-semibold";
                          }
                        } else {
                          buttonStyle = "bg-amber-50/75 border-amber-400 text-amber-800 ring-2 ring-amber-100 font-semibold";
                        }
                      } else if (hasSubmittedAnswer && idx === currentQuizQuestions[currentQuestionIndex].correctAnswerIndex) {
                        buttonStyle = "bg-emerald-50/75 border-emerald-400 text-emerald-800 font-medium";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          aria-pressed={selectedAnswerIndex === idx}
                          onClick={() => {
                            if (!hasSubmittedAnswer) {
                              setSelectedAnswerIndex(idx);
                            }
                          }}
                          disabled={hasSubmittedAnswer}
                          className={`w-full text-left p-3 rounded-lg border text-xs leading-relaxed transition-all flex items-start gap-2.5 ${buttonStyle} ${
                            !hasSubmittedAnswer ? 'cursor-pointer hover:border-amber-300' : 'cursor-default'
                          }`}
                        >
                          <span className="font-bold font-mono text-xs uppercase mt-0.5 text-current shrink-0">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Submit and Answer Result Explanatory Panel */}
                  {hasSubmittedAnswer ? (
                    <div className="space-y-3 pt-1 animate-fade-in">
                      <div className="p-3 rounded-lg bg-parchment-100/50 border border-parchment-200/90 space-y-1">
                        <div className="text-xs font-bold font-mono text-[#7c4a03] uppercase">Komentarz Biblijno-Naukowy:</div>
                        <p className="text-xs text-[#5a5a40] leading-relaxed text-justify">
                          {currentQuizQuestions[currentQuestionIndex].explanation}
                        </p>
                      </div>

                      <button
                        type="button"
                        id="sidebar-quiz-next-btn"
                        onClick={() => {
                          if (currentQuestionIndex + 1 < currentQuizQuestions.length) {
                            setCurrentQuestionIndex(prev => prev + 1);
                            setSelectedAnswerIndex(null);
                            setHasSubmittedAnswer(false);
                          } else {
                            setCurrentQuestionIndex(currentQuizQuestions.length);
                          }
                        }}
                        className="w-full py-2 bg-[#5a5a40] text-white text-xs font-bold rounded-lg hover:bg-[#484833] transition-colors cursor-pointer select-none"
                      >
                        {currentQuestionIndex + 1 < currentQuizQuestions.length ? "Przejdź Dalej" : "Zobacz Końcowy Wynik"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      id="sidebar-quiz-submit-btn"
                      onClick={() => {
                        if (selectedAnswerIndex !== null) {
                          setHasSubmittedAnswer(true);
                          if (selectedAnswerIndex === currentQuizQuestions[currentQuestionIndex].correctAnswerIndex) {
                            setQuizScore(prev => prev + 1);
                          }
                        }
                      }}
                      disabled={selectedAnswerIndex === null}
                      className="w-full py-2 bg-[#a64d32] text-white text-xs font-bold rounded-lg hover:bg-[#8e381f] disabled:opacity-45 disabled:hover:bg-[#a64d32] transition-colors cursor-pointer disabled:cursor-not-allowed select-none"
                    >
                      Zatwierdź Odpowiedź
                    </button>
                  )}
                </div>
              ) : (
                /* Quiz Complete Result Panel */
                <div className="text-center py-4 space-y-4 animate-fade-in bg-[#fcfbf7] rounded-lg border border-[#e5e5d1] p-3">
                  <div className="inline-flex p-3 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                    <Award className="w-8 h-8 animate-bounce" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-extrabold text-[#2a2a1e]">
                      Quiz zakończony!
                    </h4>
                    <p className="text-xs text-[#6b6b52] mt-0.5 font-sans">
                      Uzyskany wynik na trasie: <strong className="text-[#2a2a1e] font-serif">{activeJourney.title}</strong>
                    </p>
                  </div>

                  <div className="inline-block px-4 py-2 bg-[#f2f0e9] border border-[#e5e5d1] rounded-lg text-lg font-extrabold text-[#5a5a40] font-mono">
                    {quizScore} / {currentQuizQuestions.length}
                  </div>

                  <p className="text-xs text-[#6b6b52] max-w-xs mx-auto leading-relaxed px-2 font-sans">
                    {quizScore === currentQuizQuestions.length 
                      ? "Perfekcyjnie! Odkryłeś wszystkie tajemnice historyczno-geograficzne tej podróży!" 
                      : "Doskonale! Każde pytanie przybliża Cię do pełnego zrozumienia dawnych krain."}
                  </p>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      id="sidebar-quiz-close-btn"
                      onClick={() => {
                        setIsQuizActive(false);
                      }}
                      className="flex-1 py-1.5 px-3 border border-[#e5e5d1] bg-white hover:bg-[#f2f0e9]/50 text-[#5a5a40] text-xs font-bold rounded-lg transition-colors cursor-pointer select-none"
                    >
                      Zamknij Quiz
                    </button>
                    <button
                      type="button"
                      id="sidebar-quiz-restart-btn"
                      onClick={startOrRestartQuiz}
                      className="flex-1 py-1.5 px-3 bg-[#a64d32] text-white text-xs font-bold rounded-lg hover:bg-[#8e381f] transition-all cursor-pointer flex items-center justify-center gap-1 select-none"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      Spróbuj Znowu
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Render Traditional Geozone Event List */
            <div className="space-y-1.5 divide-y divide-[#e5e5d1]/45">
              {filteredEventsForList.map(event => {
                const isSelected = event.id === activeEventId;
                const periodConfig = activeJourney.periods[event.period] || { markerBg: 'bg-[#6b6b52]' };
                const periodBulb = periodConfig.markerBg;

                return (
                  <button
                    key={event.id}
                    onClick={() => onSelectEvent(event.id)}
                    className={`w-full text-left p-2.5 rounded-lg flex items-center gap-3 transition-all cursor-pointer border ${
                      isSelected 
                        ? 'bg-white border-[#5a5a40] shadow-sm ring-1 ring-[#5a5a40]/10' 
                        : 'hover:bg-[#f2f0e9]/50 border-transparent'
                    }`}
                    id={`sidebar-event-item-${event.id}`}
                  >
                    {/* Sequence Number Indicator with period color code */}
                    <span className={`flex-none w-6 h-6 rounded-full ${periodBulb} text-white text-xs font-mono font-bold flex items-center justify-center shadow-xs`}>
                      {event.id}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`text-xs font-serif font-bold text-[#2a2a1e] truncate ${isSelected ? 'text-[#5a5a40] font-extrabold' : ''}`}>
                          {event.name}
                        </h4>
                        <span className="text-xs font-mono text-[#6b6b52] shrink-0">{event.bibleRef.split(';')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5 text-xs text-[#6b6b52] truncate font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-[#6b6b52] shrink-0" aria-hidden="true" />
                        <span className="truncate">{event.locationName}</span>
                      </div>
                    </div>

                    {/* Icon indicator */}
                    <div className="flex-none p-1.5 rounded-md bg-[#f2f0e9]/80 text-[#6b6b52]">
                      <StoryIcon iconName={event.iconName} className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}

              {filteredEventsForList.length === 0 && (
                <div className="p-8 text-center text-xs text-[#6b6b52] italic">
                  Brak wyników spełniających kryteria wyszukiwania.
                </div>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
