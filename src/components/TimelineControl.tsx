import { useEffect, useState, useRef } from 'react';
import { JourneyEvent } from '../data/journeysData';
import { BT_FULL_TEXT_ENABLED } from '../lib/contentCompliance';
import { 
  Play, 
  Pause,
  ChevronLeft, 
  ChevronRight, 
  Timer, 
  RotateCcw, 
  Sparkles,
  Volume2,
  VolumeX,
  Settings
} from 'lucide-react';

interface TimelineControlProps {
  events: JourneyEvent[];
  activeEventId: number | null;
  onSelectEvent: (id: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  isAutoplaySpeechSynced: boolean;
  setIsAutoplaySpeechSynced: (synced: boolean) => void;
  isPlayingSpeech: boolean;
  speechSource: 'summary' | 'biblicalText' | 'guided' | 'sample' | null;
  isContemplating: boolean;
  onAdvanceFromContemplation: () => void;
  ttsAvailable: boolean;
  polishVoices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onSelectVoiceURI: (voiceURI: string) => void;
  onToggleSampleSpeech: () => void;
  stopAllSpeechAndTransitions: () => void;
}

export default function TimelineControl({
  events,
  activeEventId,
  onSelectEvent,
  isPlaying,
  setIsPlaying,
  isAutoplaySpeechSynced,
  setIsAutoplaySpeechSynced,
  isPlayingSpeech,
  speechSource,
  isContemplating,
  onAdvanceFromContemplation,
  ttsAvailable,
  polishVoices,
  selectedVoiceURI,
  onSelectVoiceURI,
  onToggleSampleSpeech,
  stopAllSpeechAndTransitions
}: TimelineControlProps) {
  const [speedMs, setSpeedMs] = useState(4000);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const playTimerRef = useRef<NodeJS.Timeout | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const settingsMenuRef = useRef<HTMLDivElement | null>(null);
  const settingsButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, []);

  // Close settings popover on outside click or Escape
  useEffect(() => {
    if (!isSettingsOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSettingsOpen(false);
        settingsButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSettingsOpen]);

  // Sync isPlaying timer with activeEventId (only runs if speech is NOT synced)
  useEffect(() => {
    if (playTimerRef.current) {
      clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }

    if (isPlaying && activeEventId !== null && !isAutoplaySpeechSynced) {
      playTimerRef.current = setInterval(() => {
        const currentIndex = events.findIndex(e => e.id === activeEventId);
        if (currentIndex < events.length - 1) {
          onSelectEvent(events[currentIndex + 1].id);
        } else {
          onSelectEvent(events[0].id);
        }
      }, speedMs);
    }

    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, activeEventId, speedMs, events, onSelectEvent, isAutoplaySpeechSynced]);

  // Horizontally center active node inside the scrollable timeline track
  useEffect(() => {
    if (activeEventId === null) return;
    const container = scrollContainerRef.current;
    const activeNode = nodeRefs.current[activeEventId];
    if (!container || !activeNode) return;
    if (container.scrollWidth <= container.clientWidth) return;

    const targetLeft =
      activeNode.offsetLeft - container.clientWidth / 2 + activeNode.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeEventId, events.length]);

  const handlePrev = () => {
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    if (events.length === 0) return;
    if (activeEventId === null) {
      onSelectEvent(events[0].id);
      return;
    }
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex > 0) {
      onSelectEvent(events[currentIndex - 1].id);
    } else {
      onSelectEvent(events[events.length - 1].id);
    }
  };

  const handleNext = () => {
    if (isContemplating) {
      onAdvanceFromContemplation();
      return;
    }
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    if (events.length === 0) return;
    if (activeEventId === null) {
      onSelectEvent(events[0].id);
      return;
    }
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex < events.length - 1) {
      onSelectEvent(events[currentIndex + 1].id);
    } else {
      onSelectEvent(events[0].id);
    }
  };

  const handleTogglePlay = () => {
    if (events.length === 0) return;
    if (activeEventId === null) {
      onSelectEvent(events[0].id);
    }
    if (isPlaying) {
      setIsPlaying(false);
      stopAllSpeechAndTransitions();
    } else {
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    if (events.length === 0) return;
    onSelectEvent(events[0].id);
  };

  const activeEvent = events.find(e => e.id === activeEventId) || null;
  const activeEventIndex = activeEventId !== null ? events.findIndex(e => e.id === activeEventId) : -1;
  const isLastStation = activeEventIndex !== -1 && activeEventIndex >= events.length - 1;
  const progressRatio =
    activeEventIndex > 0 && events.length > 1
      ? activeEventIndex / (events.length - 1)
      : 0;
  const isOverflowScroll = events.length > 12;

  return (
    <div className="w-full bg-parchment-50 border-t border-parchment-300 px-3 py-1.5 md:px-4 md:py-1 flex flex-col md:flex-row md:items-center gap-1.5 md:gap-4 shadow-[0_-5px_20px_rgba(0,0,0,0.04)] z-20 flex-none relative">
      
      {/* 1. Left side controls (and mobile step counter + settings trigger) */}
      <div className="flex items-center justify-between md:justify-start gap-1.5 flex-none">
        <div className="flex items-center gap-1.5">
          {/* Step Previous */}
          <button
            type="button"
            onClick={handlePrev}
            className="w-8 h-8 rounded-lg border border-parchment-350 bg-white flex items-center justify-center text-[#5a5a40] hover:text-[#2a2a1e] hover:bg-parchment-100 active:scale-95 transition-all cursor-pointer shadow-xs"
            title="Poprzednia stacja"
            aria-label="Poprzednia stacja"
            id="timeline-prev-click"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Toggle Play / Stop */}
          <button
            type="button"
            onClick={handleTogglePlay}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all shadow-sm cursor-pointer active:scale-95 ${
              isPlaying 
                ? 'bg-[#a64d32] text-white hover:bg-[#8f3e27]' 
                : 'bg-[#5a5a40] text-white hover:bg-[#4a4a35]'
            }`}
            title={isPlaying ? "Zatrzymaj" : "Odtwórz automatycznie"}
            aria-label={isPlaying ? "Zatrzymaj" : "Odtwórz automatycznie"}
            aria-pressed={isPlaying}
            id="timeline-play-toggle"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 text-white fill-current" aria-hidden="true" />
            )}
          </button>

          {/* Step Next */}
          <button
            type="button"
            onClick={handleNext}
            className="w-8 h-8 rounded-lg border border-parchment-350 bg-white flex items-center justify-center text-[#5a5a40] hover:text-[#2a2a1e] hover:bg-parchment-100 active:scale-95 transition-all cursor-pointer shadow-xs"
            title="Następna stacja"
            aria-label="Następna stacja"
            id="timeline-next-click"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Reset journey */}
          <button
            type="button"
            onClick={handleReset}
            className="w-8 h-8 rounded-lg border border-parchment-300 bg-white flex items-center justify-center text-[#6b6b52] hover:text-[#2a2a1e] hover:bg-parchment-100 transition-colors cursor-pointer"
            title="Zresetuj do stacji 1"
            aria-label="Zresetuj do stacji 1"
            id="timeline-reset-click"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile inline counter or contemplation prompt */}
        <div className="flex items-center gap-2 pr-10 md:hidden">
          {isContemplating ? (
            <button
              type="button"
              onClick={onAdvanceFromContemplation}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#a64d32] hover:bg-[#8f3e27] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer shadow-xs transition-colors"
              id="timeline-contemplation-next-mobile"
            >
              <span>{isLastStation ? 'Zakończ' : 'Kontemplacja · Dalej'}</span>
              {!isLastStation && <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>
          ) : (
            <span className="text-xs font-mono text-[#6b6b52] font-semibold">
              Krok {activeEventIndex !== -1 ? activeEventIndex + 1 : 0} z {events.length}
            </span>
          )}
        </div>
      </div>

      {/* 2. Middle side: Timeline Progress Bar and Step Bubbles */}
      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2 text-xs leading-tight">
          <div className="flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-[#a64d32] shrink-0" aria-hidden="true" />
            <span className="font-serif font-bold text-[#2a2a1e] tracking-tight text-xs md:text-sm truncate">
              {activeEvent ? `${activeEvent.id}. ${activeEvent.name}` : 'Wybierz stację aby rozpocząć chronologię'}
            </span>
            {activeEvent && (
              <span className="text-xs text-[#6b6b52] font-mono hidden lg:inline truncate">
                ({activeEvent.locationName})
              </span>
            )}
          </div>
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {isContemplating && (
              <div className="flex items-center gap-2" role="status">
                <span className="text-xs font-serif italic text-[#a64d32] whitespace-nowrap">
                  Czas na kontemplację
                </span>
                <button
                  type="button"
                  onClick={onAdvanceFromContemplation}
                  className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#a64d32] hover:bg-[#8f3e27] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer shadow-xs transition-colors"
                  id="timeline-contemplation-next"
                >
                  <span>{isLastStation ? 'Zakończ' : 'Dalej'}</span>
                  {!isLastStation && <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
              </div>
            )}
            <span className="text-xs font-mono text-[#6b6b52]">
              Krok {activeEventIndex !== -1 ? activeEventIndex + 1 : 0} z {events.length}
            </span>
          </div>
        </div>

        {/* Scrollable horizontal timeline points */}
        <div
          ref={scrollContainerRef}
          className="w-full overflow-x-auto py-0.5 scrollbar-none"
        >
          <div
            className={`relative flex items-center z-10 select-none ${
              isOverflowScroll ? 'w-max min-w-full gap-2 px-1' : 'w-full justify-between px-1'
            }`}
          >
            {/* Background track line */}
            <div className="absolute top-1/2 -translate-y-1/2 left-3.5 right-3.5 h-1 bg-[#e5e5d1] rounded-full z-0 pointer-events-none" />
            {/* Active progress line */}
            <div
              className="absolute top-1/2 -translate-y-1/2 left-3.5 h-1 bg-[#a64d32] rounded-full z-0 transition-all duration-500 ease-out pointer-events-none"
              style={{ width: `calc((100% - 28px) * ${progressRatio})` }}
            />

            {events.map((event, index) => {
              const isSelected = event.id === activeEventId;
              const isPassed = activeEventIndex !== -1 && index < activeEventIndex;
              
              let bubbleBg = 'bg-white border-[#dcdcd0] text-[#6b6b52]';
              if (isSelected) {
                bubbleBg = 'bg-[#a64d32] border-[#a64d32] text-white scale-110 ring-2 ring-[#a64d32]/25';
              } else if (isPassed) {
                bubbleBg = 'bg-[#f2f0e9] border-[#e5e5d1] text-[#a64d32]';
              }

              return (
                <button
                  key={event.id}
                  type="button"
                  ref={(el) => {
                    nodeRefs.current[event.id] = el;
                  }}
                  onClick={() => {
                    setIsPlaying(false);
                    stopAllSpeechAndTransitions();
                    onSelectEvent(event.id);
                  }}
                  className={`relative z-10 w-6 h-6 md:w-7 md:h-7 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-all hover:scale-110 cursor-pointer ${bubbleBg}`}
                  title={`${event.id}. ${event.name} (${event.locationName})`}
                  aria-label={`Stacja ${event.id}: ${event.name}`}
                  aria-current={isSelected ? 'step' : undefined}
                  id={`timeline-node-${event.id}`}
                >
                  {event.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Right side: Popover menu ⚙ for Speed & Speech Sync */}
      <div
        ref={settingsMenuRef}
        className="absolute top-1.5 right-3 md:static flex-none"
      >
        <button
          ref={settingsButtonRef}
          type="button"
          onClick={() => setIsSettingsOpen(prev => !prev)}
          className={`relative w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
            isSettingsOpen
              ? 'bg-[#5a5a40] text-white border-[#5a5a40]'
              : 'bg-white text-[#5a5a40] border-parchment-350 hover:bg-parchment-100 hover:text-[#2a2a1e]'
          }`}
          aria-expanded={isSettingsOpen}
          aria-controls="timeline-settings-popover"
          aria-label="Ustawienia odtwarzania"
          title="Ustawienia odtwarzania"
          id="timeline-settings-toggle"
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
          {isAutoplaySpeechSynced && ttsAvailable && (
            <span
              className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#a64d32] border border-white"
              aria-hidden="true"
            />
          )}
        </button>

        {isSettingsOpen && (
          <div
            id="timeline-settings-popover"
            role="region"
            aria-label="Ustawienia odtwarzania"
            className="absolute bottom-full right-0 mb-2 w-72 bg-[#fdfbf7] border border-[#e5e5d1] rounded-xl shadow-xl p-3 space-y-2.5 z-50"
          >
            <div className="text-xs font-bold font-mono uppercase tracking-wider text-[#5a5a40] border-b border-[#e5e5d1] pb-1.5">
              Ustawienia odtwarzania
            </div>

            {/* Toggle Speech Sync */}
            <div
              className={`flex items-start gap-2 p-2 rounded-lg border transition-colors ${
                ttsAvailable
                  ? 'bg-white hover:bg-[#f2f0e9]/50 border-[#e5e5d1]'
                  : 'bg-[#f2f0e9]/60 border-[#e5e5d1]/60 opacity-75'
              }`}
              title={!ttsAvailable ? 'Brak polskiego głosu na tym urządzeniu' : undefined}
            >
              <input
                type="checkbox"
                id="sync-speech-autoplay"
                checked={ttsAvailable && isAutoplaySpeechSynced}
                disabled={!ttsAvailable}
                onChange={(e) => {
                  if (!ttsAvailable) return;
                  setIsAutoplaySpeechSynced(e.target.checked);
                  stopAllSpeechAndTransitions();
                }}
                className="w-4 h-4 mt-0.5 text-[#a64d32] border-[#e5e5d1] rounded focus:ring-[#a64d32] accent-[#a64d32] cursor-pointer disabled:cursor-not-allowed"
              />
              <label
                htmlFor="sync-speech-autoplay"
                className={`text-xs font-semibold text-[#2a2a1e] font-sans select-none flex flex-col gap-0.5 leading-snug ${
                  ttsAvailable ? 'cursor-pointer' : 'cursor-not-allowed text-[#6b6b52]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {isPlayingSpeech ? (
                    <VolumeX className="w-4 h-4 text-[#a64d32] shrink-0" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#5a5a40] shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {ttsAvailable ? 'Czytaj automatycznie (lektor)' : 'Brak polskiego głosu na tym urządzeniu'}
                  </span>
                </span>
                {ttsAvailable && (
                  <span className="text-[11px] font-normal text-[#6b6b52]">
                    {BT_FULL_TEXT_ENABLED
                      ? 'Czyta stację i pełny tekst biblijny, po czym czeka na Dalej.'
                      : 'Czyta opis stacji oraz kontekst historyczny, po czym czeka na Dalej.'}
                  </span>
                )}
              </label>
            </div>

            {/* Voice Selection (Polish system voices) */}
            {ttsAvailable && polishVoices.length > 0 && (
              <div className="p-2 rounded-lg border border-[#e5e5d1] bg-white space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="timeline-voice-select"
                    className="text-xs font-bold text-[#6b6b52] font-mono"
                  >
                    Głos lektora:
                  </label>
                  <button
                    type="button"
                    onClick={onToggleSampleSpeech}
                    className={`px-2 py-0.5 rounded border text-xs font-bold font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isPlayingSpeech && speechSource === 'sample'
                        ? 'bg-[#a64d32] text-white border-transparent'
                        : 'bg-[#fcfbf7] text-[#5a5a40] border-[#e5e5d1] hover:bg-[#f2f0e9]'
                    }`}
                    id="timeline-voice-sample-btn"
                  >
                    {isPlayingSpeech && speechSource === 'sample' ? 'Zatrzymaj' : 'Próbka'}
                  </button>
                </div>
                <select
                  id="timeline-voice-select"
                  value={selectedVoiceURI}
                  onChange={(e) => onSelectVoiceURI(e.target.value)}
                  className="w-full bg-white border border-[#e5e5d1] rounded px-2 py-1 text-xs font-semibold text-[#2a2a1e] focus:outline-none focus:ring-1 focus:ring-[#5a5a40] cursor-pointer truncate"
                >
                  {polishVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>
                      {voice.name} {voice.localService ? '(lokalny)' : '(sieciowy)'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Speed selection */}
            <div
              className={`flex items-center justify-between gap-2 p-2 rounded-lg border transition-all ${
                isAutoplaySpeechSynced
                  ? 'bg-[#f2f0e9]/60 border-[#e5e5d1]/50'
                  : 'bg-white border-[#e5e5d1]'
              }`}
            >
              <label
                htmlFor="timeline-speed-select"
                className="flex items-center gap-1.5 text-xs font-bold text-[#6b6b52] font-mono shrink-0"
              >
                <Timer className="w-3.5 h-3.5 text-[#5a5a40]" aria-hidden="true" />
                <span>{isAutoplaySpeechSynced ? 'Przejście:' : 'Pauza:'}</span>
              </label>
              {isAutoplaySpeechSynced ? (
                <span className="text-xs font-bold text-[#a64d32] font-serif text-right">
                  Po kliknięciu Dalej
                </span>
              ) : (
                <select
                  value={speedMs}
                  onChange={(e) => {
                    setSpeedMs(Number(e.target.value));
                  }}
                  className="bg-white border border-[#e5e5d1] rounded px-2 py-1 text-xs font-bold text-[#2a2a1e] focus:outline-none focus:ring-1 focus:ring-[#5a5a40] cursor-pointer"
                  id="timeline-speed-select"
                >
                  <option value="3000" className="bg-white text-[#2a2a1e]">Szybko (3s)</option>
                  <option value="4000" className="bg-white text-[#2a2a1e]">Standard (4s)</option>
                  <option value="6000" className="bg-white text-[#2a2a1e]">Wolno (6s)</option>
                  <option value="8000" className="bg-white text-[#2a2a1e]">Kontemplacja (8s)</option>
                </select>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
