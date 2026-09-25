import { useState, useEffect, useMemo, useRef } from 'react';
import { Journey, introJourney, loadJourney } from './data/journeysData';
import MapContainer from './components/MapContainer';
import Sidebar from './components/Sidebar';
import TimelineControl from './components/TimelineControl';
import AboutDialog from './components/AboutDialog';
import TutorialDialog from './components/TutorialDialog';
import { BookOpen, HelpCircle, Map, CloudOff, Award, MapPin, Play, Pause } from 'lucide-react';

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

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Show Walkthrough Tutorial on first load if never seen
    const hasSeenTutorial = localStorage.getItem('gospel_map_tutorial_seen');
    const hasSeenAbout = localStorage.getItem('gospel_map_about_seen');
    if (!hasSeenTutorial) {
      setIsTutorialOpen(true);
      localStorage.setItem('gospel_map_tutorial_seen', 'true');
      // Also mark about as seen so they are not bombarded with two overlays at once
      localStorage.setItem('gospel_map_about_seen', 'true');
    } else if (!hasSeenAbout) {
      setIsAboutOpen(true);
      localStorage.setItem('gospel_map_about_seen', 'true');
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
    loadJourney(activeJourneyId).then(journey => {
      if (!isCancelled) {
        setActiveJourney(journey);
      }
    });
    return () => {
      isCancelled = true;
    };
  }, [activeJourneyId]);

  const events = activeJourney.events;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [isAutoplaySpeechSynced, setIsAutoplaySpeechSynced] = useState(false);

  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Find active event details
  const activeEvent = useMemo(() => {
    return events.find(e => e.id === activeEventId) || null;
  }, [events, activeEventId]);

  // Clean stop of any pending speech and timeouts
  const stopAllSpeechAndTransitions = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingSpeech(false);
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
  };

  const handleToggleSpeech = (textToRead: string, onSpeechEndCallback?: () => void) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (isPlayingSpeech) {
      stopAllSpeechAndTransitions();
      if (isAutoplaySpeechSynced) {
        setIsPlaying(false);
      }
    } else {
      stopAllSpeechAndTransitions();
      const cleanText = textToRead.replace(/\*\*|__|\*|_/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'pl-PL';
      
      utterance.onend = () => {
        setIsPlayingSpeech(false);
        if (onSpeechEndCallback) {
          onSpeechEndCallback();
        }
      };
      utterance.onerror = () => {
        setIsPlayingSpeech(false);
      };

      speechUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsPlayingSpeech(true);
    }
  };

  // Synchronized Autoplay + Speech Synthesis Orchestration Effect
  useEffect(() => {
    if (!isPlaying) {
      // In case we paused autoplay, make sure we cancel any running voice reading too
      if (isAutoplaySpeechSynced) {
        stopAllSpeechAndTransitions();
      }
      return;
    }

    if (isAutoplaySpeechSynced && activeEvent) {
      const textToRead = `${activeEvent.name}. Słowa Pisma Świętego. ${activeEvent.desc}. Kontekst: ${activeEvent.fullDesc}`;

      const onSpeechEnd = () => {
        transitionTimeoutRef.current = setTimeout(() => {
          const currentIndex = events.findIndex(e => e.id === activeEventId);
          if (currentIndex < events.length - 1) {
            setActiveEventId(events[currentIndex + 1].id);
          } else {
            setActiveEventId(events[0].id); // Loop back
          }
        }, 1500); // 1.5 second pause for natural breeding room between stations
      };

      handleToggleSpeech(textToRead, onSpeechEnd);
    }

    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, [isPlaying, isAutoplaySpeechSynced, activeEventId, activeJourneyId]);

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
    setActiveJourneyId(journeyId);
    setActiveEventId(1); // auto-reset to first stacja of new journey
    setFilterPeriod('all'); // auto-reset period filters
    setMobileView('map'); // switch back to map so they view the new journey maps instantly
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-parchment-100 font-sans overflow-hidden">
      
      {/* 1. Global Navigation Top Header */}
      <header className="flex-none bg-parchment-900 text-[#fdfbf7] px-4 py-2.5 flex items-center justify-between shadow-md border-b border-parchment-300/35 z-30">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 bg-[#5a5a40] rounded-lg flex items-center justify-center border border-[#e5e5d1] shadow-md">
            <Map className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#a64d32] font-semibold uppercase">
              Studium Biblijne online
            </span>
            <h1 className="font-serif text-sm md:text-md lg:text-lg font-bold uppercase tracking-wider text-white">
              Krainy Pisma Świętego
            </h1>
          </div>
        </div>

        {/* Global info controls */}
        <div className="flex items-center gap-3">
          {isOffline && (
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#a64d32]/20 border border-[#a64d32]/40 rounded-lg text-white text-xs font-semibold shadow-xs animate-pulse" title="Aplikacja działa w trybie offline za sprawą cache PWA">
              <CloudOff className="w-3.5 h-3.5 text-[#a64d32]" />
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold">Tryb Offline</span>
            </div>
          )}

          <button
            onClick={() => setIsTutorialOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-parchment-100 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer font-serif"
            id="header-tutorial-btn"
          >
            <HelpCircle className="w-4 h-4 text-[#a64d32]" />
            <span>Samouczek</span>
          </button>

          <button
            onClick={() => setIsAboutOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-parchment-100 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer font-serif"
            id="header-about-btn"
          >
            <Award className="w-4 h-4 text-[#a64d32]" />
            <span>O programie</span>
          </button>
          
          <div className="hidden md:flex items-center gap-1 bg-white/10 h-6 w-px"></div>
          
          {/* Subtle display clock or signature */}
          <div className="hidden md:flex flex-col text-right">
            <span className="text-[9px] font-mono text-parchment-400 uppercase tracking-wider">Atlas Pisma Świętego</span>
            <span className="text-[10px] font-serif text-[#a64d32] font-semibold">{activeJourney.era}</span>
          </div>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden bg-[#f5f2e9] border-b border-[#e5e5d1] p-1.5 gap-1.5 flex-none justify-center z-20">
        <button
          onClick={() => setMobileView('map')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-serif text-xs font-bold tracking-wider uppercase transition-all border ${
            mobileView === 'map'
              ? 'bg-[#5a5a40] text-white border-transparent shadow-xs'
              : 'bg-white text-[#8a8a70] border-[#e5e5d1] hover:bg-white/80'
          }`}
        >
          <Map className="w-4 h-4 text-[#a64d32]" />
          Mapa i Trasa
        </button>
        <button
          onClick={() => setMobileView('info')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-serif text-xs font-bold tracking-wider uppercase transition-all border ${
            mobileView === 'info'
              ? 'bg-[#5a5a40] text-white border-transparent shadow-xs'
              : 'bg-white text-[#8a8a70] border-[#e5e5d1] hover:bg-white/80'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[#a64d32]" />
          Opis i Quiz
        </button>
      </div>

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
            handleToggleSpeech={handleToggleSpeech}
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
            <div className="lg:hidden absolute bottom-6 left-6 right-6 z-25 bg-[#faf8f3]/95 backdrop-blur-md rounded-xl border-2 border-[#a64d32] p-3 shadow-xl flex flex-col gap-2 transition-all duration-300 animate-fade-in max-h-[42vh] overflow-y-auto">
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-1.5">
                  <span className={`w-5 h-5 rounded-full ${
                    activeJourney.periods[activeEvent.period]?.markerBg || 'bg-[#8a8a70]'
                  } text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-sm`}>
                    {activeEvent.id}
                  </span>
                  <span className="text-[9px] uppercase font-bold text-[#a64d32] font-mono tracking-wider">
                    {activeEvent.periodLabel}
                  </span>
                </div>
                <button
                  onClick={() => handleSelectEvent(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full border border-[#e5e5d1] bg-white shadow-xs cursor-pointer"
                  title="Zamknij podgląd"
                >
                  <span className="text-xs font-bold font-sans block w-3.5 h-3.5 leading-none text-center">✕</span>
                </button>
              </div>

              {/* Card Title */}
              <div>
                <h3 className="font-serif text-sm font-bold text-[#2a2a1e] leading-snug">
                  {activeEvent.name}
                </h3>
                <div className="flex items-center gap-1 text-[10px] text-[#8a8a70] mt-0.5 font-sans font-semibold">
                  <MapPin className="w-3 h-3 text-[#8a8a70]/70" />
                  <span>{activeEvent.locationName}</span>
                </div>
              </div>

              {/* Clamped Scripture Description */}
              <div className="bg-[#fcfbf7] border-l-3 border-[#5a5a40] pl-2 py-1 pr-1.5 rounded-r-md">
                <p className="text-[11px] italic text-[#2a2a1e] font-serif leading-relaxed line-clamp-2">
                  „{activeEvent.desc}”
                </p>
              </div>

              {/* Card Controls */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#e5e5d1] mt-1">
                {/* Next/Prev Navigation */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      if (activeEventId === null) return;
                      const idx = events.findIndex(e => e.id === activeEventId);
                      if (idx > 0) handleSelectEvent(events[idx - 1].id);
                    }}
                    disabled={activeEventId === events[0].id}
                    className="p-1 px-2 text-xs rounded-lg border border-[#e5e5d1] bg-white text-[#5a5a40] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f2f0e9]/50 font-bold"
                    title="Poprzednie"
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
                    className="p-1 px-2 text-xs rounded-lg border border-[#e5e5d1] bg-white text-[#5a5a40] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f2f0e9]/50 font-bold"
                    title="Następne"
                  >
                    →
                  </button>
                  
                  {/* Voice Reader Button */}
                  <button
                    onClick={() => handleToggleSpeech(`${activeEvent.name}. Słowa Pisma Świętego. ${activeEvent.desc}. Kontekst: ${activeEvent.fullDesc}`)}
                    className={`p-1.5 rounded-lg border ml-1 transition-colors ${
                      isPlayingSpeech
                        ? 'bg-[#a64d32] text-white border-transparent'
                        : 'bg-white text-[#5a5a40] border-[#e5e5d1] hover:bg-[#f2f0e9]/50'
                    }`}
                    title={isPlayingSpeech ? "Wstrzymaj lektora" : "Słuchaj lektora"}
                  >
                    {isPlayingSpeech ? (
                      <Pause className="w-3.5 h-3.5 animate-pulse fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>
                </div>

                {/* Show Full Context Redirect to 'info' view */}
                <button
                  onClick={() => setMobileView('info')}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-serif font-extrabold bg-[#5a5a40] hover:bg-[#484833] text-white transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Pełny opis & Quiz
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
