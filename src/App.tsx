import { useState, useEffect, useMemo, useRef } from 'react';
import { Journey, introJourney, loadJourney } from './data/journeysData';
import { INTRO_JOURNEY_OPTION, JOURNEY_OPTION_GROUPS } from './data/journeyOptions';
import { getOptionalBiblicalText } from './data/optionalBiblicalTexts';
import { quizQuestions } from './data/quizData';
import { safeStorage } from './lib/safeStorage';
import {
  pickPolishVoice,
  subscribePolishVoices,
  DIGNIFIED_SPEECH_RATE,
  DIGNIFIED_SPEECH_PITCH,
  buildSummarySpeechSegments,
  buildBiblicalSpeechSegments,
  buildGuidedStationSegments,
  type SpeechSegment,
} from './lib/tts';
import MapContainer from './components/MapContainer';
import Sidebar from './components/Sidebar';
import TimelineControl from './components/TimelineControl';
import AboutDialog from './components/AboutDialog';
import TutorialDialog from './components/TutorialDialog';
import { BookOpen, HelpCircle, Map, CloudOff, Award, MapPin, Play, Square, AlertCircle, X, Compass, ChevronDown } from 'lucide-react';

export default function App() {
  const [activeJourneyId, setActiveJourneyId] = useState<string>('intro');
  const [activeJourney, setActiveJourney] = useState<Journey>(introJourney);
  const [activeEventId, setActiveEventId] = useState<number | null>(1); // default to step 1
  const [filterPeriod, setFilterPeriod] = useState<string>('all');
  const [mapTheme, setMapTheme] = useState<'standard' | 'satellite'>('standard');
  const [showFullRoute, setShowFullRoute] = useState<boolean>(true);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);
  const [mobileView, setMobileView] = useState<'map' | 'info'>('map');
  const [journeyError, setJourneyError] = useState<string | null>(null);
  const loadedJourneyRef = useRef<Journey>(introJourney);
  const revertingFromErrorRef = useRef(false);

  const didInitDialogsRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!didInitDialogsRef.current) {
      didInitDialogsRef.current = true;
      // Show Walkthrough Tutorial on first load if never seen
      const hasSeenTutorial = safeStorage.get('gospel_map_tutorial_seen');
      const hasSeenAbout = safeStorage.get('gospel_map_about_seen');
      if (!hasSeenTutorial) {
        setIsTutorialOpen(true);
        safeStorage.set('gospel_map_tutorial_seen', 'true');
      } else if (!hasSeenAbout) {
        setIsAboutOpen(true);
        safeStorage.set('gospel_map_about_seen', 'true');
      }
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load active journey dynamically
  useEffect(() => {
    let isCancelled = false;
    loadJourney(activeJourneyId)
      .then(journey => {
        if (!isCancelled) {
          if (revertingFromErrorRef.current) {
            revertingFromErrorRef.current = false;
          } else {
            setJourneyError(null);
          }
          const isDifferentJourney = loadedJourneyRef.current.id !== journey.id;
          loadedJourneyRef.current = journey;
          setActiveJourney(journey);
          if (isDifferentJourney) {
            setActiveEventId(journey.events[0]?.id ?? 1);
            setFilterPeriod('all');
          }
        }
      })
      .catch(err => {
        if (!isCancelled) {
          console.error('Błąd wczytywania trasy:', err);
          revertingFromErrorRef.current = true;
          setJourneyError('Nie udało się wczytać trasy — sprawdź połączenie');
          setActiveJourneyId(loadedJourneyRef.current.id);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [activeJourneyId]);

  const events = activeJourney.events;

  const VOICE_STORAGE_KEY = 'gospel_map_voice_uri';

  const [isPlaying, setIsPlaying] = useState(false);
  const [speechPhase, setSpeechPhase] = useState<'idle' | 'speaking' | 'contemplating'>('idle');
  const [speechSource, setSpeechSource] = useState<'summary' | 'biblicalText' | 'guided' | 'sample' | null>(null);
  const [isAutoplaySpeechSynced, setIsAutoplaySpeechSynced] = useState(false);
  const [polishVoices, setPolishVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>(
    () => safeStorage.get(VOICE_STORAGE_KEY) || ''
  );
  const [ttsAvailable, setTtsAvailable] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  const isPlayingSpeech = speechPhase === 'speaking';
  const isContemplating = isPlaying && isAutoplaySpeechSynced && speechPhase === 'contemplating';

  const activePolishVoice = useMemo(
    () => pickPolishVoice(polishVoices, selectedVoiceURI || null),
    [polishVoices, selectedVoiceURI]
  );

  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechSessionRef = useRef(0);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isAutoplaySpeechSyncedRef = useRef(isAutoplaySpeechSynced);
  isAutoplaySpeechSyncedRef.current = isAutoplaySpeechSynced;
  const activePolishVoiceRef = useRef(activePolishVoice);
  activePolishVoiceRef.current = activePolishVoice;

  useEffect(() => {
    return subscribePolishVoices((voices, available) => {
      setPolishVoices(voices);
      setTtsAvailable(available);
      if (!available) {
        setIsAutoplaySpeechSynced(false);
      }
    });
  }, []);

  // Find active event details
  const activeEvent = useMemo(() => {
    return events.find(e => e.id === activeEventId) || null;
  }, [events, activeEventId]);

  // Clean stop of any pending speech, inter-segment pauses, and timeouts
  const stopAllSpeechAndTransitions = () => {
    speechSessionRef.current += 1;
    speechUtteranceRef.current = null;
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeechPhase('idle');
    setSpeechSource(null);
  };

  const startSpeechSegments = (
    segments: SpeechSegment[],
    source: 'summary' | 'biblicalText' | 'guided' | 'sample',
    onComplete?: () => void
  ) => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !ttsAvailable) return;
    if (segments.length === 0) return;

    stopAllSpeechAndTransitions();
    setSpeechError(null);

    const sessionId = ++speechSessionRef.current;
    setSpeechPhase('speaking');
    setSpeechSource(source);

    const speakSegment = (index: number) => {
      if (speechSessionRef.current !== sessionId) return;
      if (index >= segments.length) {
        speechUtteranceRef.current = null;
        if (onComplete) {
          onComplete();
        } else {
          setSpeechPhase('idle');
          setSpeechSource(null);
        }
        return;
      }

      const segment = segments[index];
      const utterance = new SpeechSynthesisUtterance(segment.text);
      utterance.lang = 'pl-PL';
      utterance.rate = DIGNIFIED_SPEECH_RATE;
      utterance.pitch = DIGNIFIED_SPEECH_PITCH;
      if (activePolishVoiceRef.current) {
        utterance.voice = activePolishVoiceRef.current;
      }

      utterance.onend = () => {
        if (speechUtteranceRef.current !== utterance || speechSessionRef.current !== sessionId) return;
        const delayMs = index < segments.length - 1 ? segment.pauseAfterMs : 0;
        if (delayMs > 0) {
          pauseTimeoutRef.current = setTimeout(() => {
            pauseTimeoutRef.current = null;
            speakSegment(index + 1);
          }, delayMs);
        } else {
          speakSegment(index + 1);
        }
      };

      utterance.onerror = (event) => {
        if (speechUtteranceRef.current !== utterance || speechSessionRef.current !== sessionId) return;
        if (event.error === 'interrupted' || event.error === 'canceled') {
          return;
        }
        speechUtteranceRef.current = null;
        setSpeechPhase('idle');
        setSpeechSource(null);
        if (isAutoplaySpeechSyncedRef.current) {
          setIsPlaying(false);
        }
        setSpeechError('Nie udało się odczytać tekstu przez lektora.');
      };

      speechUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };

    speakSegment(0);
  };

  const handleToggleSectionSpeech = (source: 'summary' | 'biblicalText') => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !ttsAvailable || !activeEvent) return;

    if (speechPhase === 'speaking' && speechSource === source) {
      stopAllSpeechAndTransitions();
      if (isAutoplaySpeechSynced) {
        setIsPlaying(false);
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
    }

    const resolvedBiblicalText = getOptionalBiblicalText(
      activeJourney.id,
      activeEvent.id,
      activeEvent.biblicalText
    );
    const segments =
      source === 'biblicalText'
        ? buildBiblicalSpeechSegments(activeEvent.bibleRef, resolvedBiblicalText)
        : buildSummarySpeechSegments(activeEvent.name, activeEvent.desc, activeEvent.fullDesc);

    startSpeechSegments(segments, source);
  };

  const handleToggleSampleSpeech = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !ttsAvailable) return;

    if (speechPhase === 'speaking' && speechSource === 'sample') {
      stopAllSpeechAndTransitions();
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
    }

    const sampleSegments: SpeechSegment[] = [
      {
        text: 'Krainy Pisma Świętego.',
        pauseAfterMs: 900,
      },
      {
        text: 'Oto spokojny głos lektora do rozważania stacji oraz Słowa Bożego.',
        pauseAfterMs: 0,
      },
    ];
    startSpeechSegments(sampleSegments, 'sample');
  };

  const handleSelectVoiceURI = (voiceURI: string) => {
    setSelectedVoiceURI(voiceURI);
    if (voiceURI.trim()) {
      safeStorage.set(VOICE_STORAGE_KEY, voiceURI);
    } else {
      safeStorage.remove(VOICE_STORAGE_KEY);
    }
    if (speechPhase !== 'idle') {
      setIsPlaying(false);
      stopAllSpeechAndTransitions();
    }
  };

  const handleAdvanceFromContemplation = () => {
    if (!activeEvent) {
      setIsPlaying(false);
      stopAllSpeechAndTransitions();
      return;
    }
    const currentIndex = events.findIndex(e => e.id === activeEvent.id);
    if (currentIndex !== -1 && currentIndex < events.length - 1) {
      stopAllSpeechAndTransitions();
      setActiveEventId(events[currentIndex + 1].id);
    } else {
      setIsPlaying(false);
      stopAllSpeechAndTransitions();
    }
  };

  // Synchronized Autoplay + Speech Synthesis Orchestration Effect:
  // Always reads station description followed by the full BT5 passage, then holds in contemplation until user clicks Dalej.
  useEffect(() => {
    if (!isPlaying) {
      if (isAutoplaySpeechSynced) {
        stopAllSpeechAndTransitions();
      }
      return;
    }

    // Nie czytaj danych starej trasy, dopóki nowa trasa nie zostanie wczytana
    if (activeJourney.id !== activeJourneyId) {
      return;
    }

    if (isAutoplaySpeechSynced && ttsAvailable && activeEvent) {
      const resolvedBiblicalText = getOptionalBiblicalText(
        activeJourney.id,
        activeEvent.id,
        activeEvent.biblicalText
      );
      const segments = buildGuidedStationSegments({
        ...activeEvent,
        biblicalText: resolvedBiblicalText,
      });
      startSpeechSegments(segments, 'guided', () => {
        setSpeechPhase('contemplating');
        setSpeechSource('guided');
      });
    }

    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = null;
      }
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
        transitionTimeoutRef.current = null;
      }
    };
  }, [isPlaying, isAutoplaySpeechSynced, ttsAvailable, activeEventId, activeJourneyId, activeJourney.id, events, activeEvent]);

  // Handle global unmount or journey change cleans
  useEffect(() => {
    return () => {
      stopAllSpeechAndTransitions();
    };
  }, []);

  const handleSelectEvent = (id: number | null) => {
    setActiveEventId(id);
    if (!isPlaying) {
      // If user manually clicks around while NOT autoplaying, stop current voice
      stopAllSpeechAndTransitions();
    }
  };

  const handleSelectJourney = (journeyId: string) => {
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    revertingFromErrorRef.current = false;
    setJourneyError(null);
    setActiveJourneyId(journeyId);
    setMobileView('map'); // switch back to map so they view the new journey maps instantly
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-parchment-100 font-sans overflow-hidden">
      
      {/* 1. Global Navigation Top Header */}
      <header className="flex-none bg-parchment-900 text-[#fdfbf7] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-md border-b border-parchment-300/35 z-30">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 bg-[#5a5a40] rounded-lg flex items-center justify-center border border-[#e5e5d1] shadow-md">
            <Map className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="flex items-center gap-1.5 text-xs font-mono tracking-wide text-[#e8a890] font-semibold truncate">
              Studium Biblijne online
            </span>
            <h1 className="font-serif text-sm md:text-base lg:text-lg font-bold uppercase tracking-wide text-white truncate">
              Krainy Pisma Świętego
            </h1>
          </div>
        </div>

        {/* Global info controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {isOffline && (
            <div
              className="flex items-center gap-1.5 px-2 py-1 bg-[#a64d32]/25 border border-[#e8a890]/50 rounded-lg text-white text-xs font-semibold shadow-xs"
              title="Brak połączenia — dostępne tylko wcześniej wczytane fragmenty mapy"
              role="status"
            >
              <CloudOff className="w-3.5 h-3.5 text-[#e8a890] shrink-0" aria-hidden="true" />
              <span className="text-xs font-sans font-semibold hidden xl:inline">
                Brak połączenia — dostępne tylko wcześniej wczytane fragmenty mapy
              </span>
              <span className="text-xs font-sans font-semibold hidden sm:inline xl:hidden">
                Brak połączenia
              </span>
            </div>
          )}

          <button
            onClick={() => setIsTutorialOpen(true)}
            className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-xs text-parchment-100 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer font-serif"
            id="header-tutorial-btn"
            aria-label="Samouczek"
          >
            <HelpCircle className="w-4 h-4 text-[#e8a890] shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">Samouczek</span>
          </button>

          <button
            onClick={() => setIsAboutOpen(true)}
            className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-xs text-parchment-100 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer font-serif"
            id="header-about-btn"
            aria-label="O programie"
          >
            <Award className="w-4 h-4 text-[#e8a890] shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">O programie</span>
          </button>
          
          <div className="hidden md:flex items-center gap-1 bg-white/10 h-6 w-px" aria-hidden="true"></div>
          
          {/* Subtle display signature */}
          <div className="hidden md:flex flex-col text-right">
            <span className="text-xs font-mono text-[#dcdcd0]">Atlas Pisma Świętego</span>
            <span className="text-xs font-serif text-[#e8a890] font-semibold">{activeJourney.era}</span>
          </div>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden bg-[#f5f2e9] border-b border-[#e5e5d1] p-1.5 gap-1.5 flex-none justify-center z-20">
        <button
          onClick={() => setMobileView('map')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg font-serif text-xs font-bold tracking-wider uppercase transition-all border cursor-pointer ${
            mobileView === 'map'
              ? 'bg-[#5a5a40] text-white border-transparent shadow-xs'
              : 'bg-white text-[#6b6b52] border-[#e5e5d1] hover:bg-white/80'
          }`}
        >
          <Map className="w-4 h-4 text-current" aria-hidden="true" />
          Mapa i Trasa
        </button>
        <button
          onClick={() => setMobileView('info')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg font-serif text-xs font-bold tracking-wider uppercase transition-all border cursor-pointer ${
            mobileView === 'info'
              ? 'bg-[#5a5a40] text-white border-transparent shadow-xs'
              : 'bg-white text-[#6b6b52] border-[#e5e5d1] hover:bg-white/80'
          }`}
        >
          <BookOpen className="w-4 h-4 text-current" aria-hidden="true" />
          {(quizQuestions[activeJourney.id]?.length ?? 0) > 0 ? 'Opis i Miniquiz' : 'Opis stacji'}
        </button>
      </div>

      {/* Mobile Route Selector on Map view (C-5) */}
      {mobileView === 'map' && (
        <div className="lg:hidden bg-[#faf8f3] border-b border-[#e5e5d1] px-2.5 py-1.5 flex items-center gap-2 flex-none z-20">
          <label
            htmlFor="mobile-journey-selector"
            className="text-xs font-bold text-[#6b6b52] font-mono shrink-0 flex items-center gap-1"
          >
            <Compass className="w-3.5 h-3.5 text-[#a64d32]" aria-hidden="true" />
            <span>Trasa:</span>
          </label>
          <div className="relative flex-1 min-w-0">
            <select
              id="mobile-journey-selector"
              value={activeJourney.id}
              onChange={(e) => handleSelectJourney(e.target.value)}
              className="w-full bg-white border border-[#e5e5d1] rounded-md px-2.5 py-1 pr-7 text-xs font-semibold text-[#2a2a1e] focus:outline-none focus:ring-1 focus:ring-[#5a5a40] appearance-none font-serif truncate"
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
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-[#6b6b52]">
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      {/* Non-blocking Journey Load / Speech Error Banner */}
      {(journeyError || speechError) && (
        <div
          role="alert"
          className="flex-none bg-[#a64d32] text-white px-4 py-2 text-xs font-semibold flex items-center justify-between gap-3 z-30 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{journeyError || speechError}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setJourneyError(null);
              setSpeechError(null);
            }}
            className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Zamknij komunikat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Main Workstation Area (Sidebar + Map) */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Core Detail & Narrative Sidebar Wrapper */}
        <div className={`w-full lg:w-[420px] h-full flex-none overflow-hidden ${mobileView === 'info' ? 'block' : 'hidden lg:block'}`}>
          <Sidebar
            events={events}
            activeEventId={activeEventId}
            onSelectEvent={handleSelectEvent}
            filterPeriod={filterPeriod}
            setFilterPeriod={setFilterPeriod}
            showFullRoute={showFullRoute}
            setShowFullRoute={setShowFullRoute}
            activeJourney={activeJourney}
            onChangeJourney={handleSelectJourney}
            isPlayingSpeech={isPlayingSpeech}
            speechSource={speechSource}
            ttsAvailable={ttsAvailable}
            onToggleSectionSpeech={handleToggleSectionSpeech}
            onOpenTutorial={() => setIsTutorialOpen(true)}
          />
        </div>

        {/* Visual Map Interface Division */}
        <section className={`flex-1 h-full p-4 relative flex flex-col overflow-hidden ${mobileView === 'map' ? 'flex' : 'hidden lg:flex'}`}>
          <MapContainer
            events={events}
            activeEventId={activeEventId}
            onSelectEvent={handleSelectEvent}
            mapTheme={mapTheme}
            setMapTheme={setMapTheme}
            showFullRoute={showFullRoute}
            activeJourney={activeJourney}
          />

          {/* Floating Compact Card for selected event (Mobile only, shown when on mobileView === 'map' and stop selected) */}
          {activeEvent && (
            <div className="lg:hidden absolute bottom-3 left-3 right-3 z-25 bg-[#faf8f3]/95 backdrop-blur-md rounded-xl border-2 border-[#a64d32] p-3 shadow-xl flex flex-col gap-1.5 transition-all duration-300 animate-fade-in max-h-[38vh] overflow-y-auto">
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className={`w-6 h-6 shrink-0 rounded-full ${
                    activeJourney.periods[activeEvent.period]?.markerBg || 'bg-[#6b6b52]'
                  } text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm`}>
                    {activeEvent.id}
                  </span>
                  <span className="text-xs uppercase font-bold text-[#a64d32] font-mono tracking-wide truncate">
                    {activeEvent.periodLabel}
                  </span>
                </div>
                <button
                  onClick={() => handleSelectEvent(null)}
                  className="p-1 text-[#6b6b52] hover:text-[#2a2a1e] rounded-full border border-[#e5e5d1] bg-white shadow-xs cursor-pointer shrink-0"
                  title="Zamknij podgląd"
                  aria-label="Zamknij podgląd stacji"
                >
                  <span className="text-xs font-bold font-sans block w-4 h-4 leading-4 text-center">✕</span>
                </button>
              </div>

              {/* Card Title */}
              <div>
                <h3 className="font-serif text-sm font-bold text-[#2a2a1e] leading-snug">
                  {activeEvent.name}
                </h3>
                <div className="flex items-center gap-1 text-xs text-[#6b6b52] mt-0.5 font-sans font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#6b6b52] shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeEvent.locationName}</span>
                </div>
              </div>

              {/* Clamped Summary & Biblical Reference */}
              <div className="bg-[#fcfbf7] border-l-3 border-[#5a5a40] pl-2 py-1 pr-1.5 rounded-r-md space-y-0.5">
                <div className="text-xs font-bold text-[#5a5a40] font-mono">
                  Streszczenie · Odniesienie biblijne: {activeEvent.bibleRef}
                </div>
                <p className="text-xs italic text-[#2a2a1e] font-serif leading-relaxed line-clamp-2">
                  {activeEvent.desc}
                </p>
              </div>

              {/* Card Controls */}
              <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#e5e5d1] mt-0.5">
                {/* Next/Prev Navigation */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      if (activeEventId === null) return;
                      const idx = events.findIndex(e => e.id === activeEventId);
                      if (idx > 0) handleSelectEvent(events[idx - 1].id);
                    }}
                    disabled={activeEventId === events[0].id}
                    className="p-1 px-2 text-xs rounded-lg border border-[#e5e5d1] bg-white text-[#5a5a40] disabled:opacity-45 disabled:cursor-not-allowed hover:bg-[#f2f0e9]/50 font-bold cursor-pointer"
                    title="Poprzednie"
                    aria-label="Poprzednia stacja"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => {
                      if (activeEventId === null) return;
                      const idx = events.findIndex(e => e.id === activeEventId);
                      if (idx < events.length - 1) handleSelectEvent(events[idx + 1].id);
                    }}
                    disabled={activeEventId === events[events.length - 1].id}
                    className="p-1 px-2 text-xs rounded-lg border border-[#e5e5d1] bg-white text-[#5a5a40] disabled:opacity-45 disabled:cursor-not-allowed hover:bg-[#f2f0e9]/50 font-bold cursor-pointer"
                    title="Następne"
                    aria-label="Następna stacja"
                  >
                    →
                  </button>
                  
                  {/* Voice Reader Button */}
                  <button
                    onClick={() => handleToggleSectionSpeech('summary')}
                    disabled={!ttsAvailable}
                    className={`p-1.5 rounded-lg border ml-1 transition-colors ${
                      !ttsAvailable
                        ? 'bg-[#f2f0e9] text-[#6b6b52] border-[#e5e5d1] opacity-75 cursor-not-allowed'
                        : isPlayingSpeech && speechSource === 'summary'
                        ? 'bg-[#a64d32] text-white border-transparent cursor-pointer'
                        : 'bg-white text-[#5a5a40] border-[#e5e5d1] hover:bg-[#f2f0e9]/50 cursor-pointer'
                    }`}
                    title={
                      !ttsAvailable
                        ? "Brak polskiego głosu na tym urządzeniu"
                        : isPlayingSpeech && speechSource === 'summary'
                        ? "Zatrzymaj lektora"
                        : "Odtwórz lektora"
                    }
                    aria-label={
                      !ttsAvailable
                        ? "Brak polskiego głosu na tym urządzeniu"
                        : isPlayingSpeech && speechSource === 'summary'
                        ? "Zatrzymaj lektora"
                        : "Odtwórz lektora"
                    }
                  >
                    {isPlayingSpeech && speechSource === 'summary' ? (
                      <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Show Full Context Redirect to 'info' view */}
                <button
                  onClick={() => setMobileView('info')}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-serif font-extrabold bg-[#5a5a40] hover:bg-[#484833] text-white transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {(quizQuestions[activeJourney.id]?.length ?? 0) > 0 ? 'Pełny opis i Miniquiz' : 'Pełny opis'}
                </button>
              </div>

            </div>
          )}
        </section>

      </main>

      {/* 3. Bottom Timeline Progression Block */}
      <TimelineControl
        events={events}
        activeEventId={activeEventId}
        onSelectEvent={handleSelectEvent}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        isAutoplaySpeechSynced={isAutoplaySpeechSynced}
        setIsAutoplaySpeechSynced={setIsAutoplaySpeechSynced}
        isPlayingSpeech={isPlayingSpeech}
        speechSource={speechSource}
        isContemplating={isContemplating}
        onAdvanceFromContemplation={handleAdvanceFromContemplation}
        ttsAvailable={ttsAvailable}
        polishVoices={polishVoices}
        selectedVoiceURI={activePolishVoice?.voiceURI || selectedVoiceURI}
        onSelectVoiceURI={handleSelectVoiceURI}
        onToggleSampleSpeech={handleToggleSampleSpeech}
        stopAllSpeechAndTransitions={stopAllSpeechAndTransitions}
      />

      {/* About App & License dialog */}
      {isAboutOpen && (
        <AboutDialog onClose={() => setIsAboutOpen(false)} />
      )}

      {/* Interactive Walkthrough Tutorial dialog */}
      {isTutorialOpen && (
        <TutorialDialog onClose={() => setIsTutorialOpen(false)} />
      )}

    </div>
  );
}
