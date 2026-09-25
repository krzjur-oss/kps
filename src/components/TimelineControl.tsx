import { useEffect, useState, useRef } from 'react';
import { JourneyEvent } from '../data/journeysData';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Timer, 
  RotateCcw, 
  Sparkles,
  Volume2,
  VolumeX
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
  stopAllSpeechAndTransitions
}: TimelineControlProps) {
  const [speedMs, setSpeedMs] = useState(4000); // interval duration: default 4 seconds
  const playTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Stop playing if everything is unmounted
  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, []);

  // Sync isPlaying timer with activeEventId (only runs if speech is NOT synced)
  useEffect(() => {
    if (playTimerRef.current) {
      clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }

    if (isPlaying && activeEventId !== null && !isAutoplaySpeechSynced) {
      playTimerRef.current = setInterval(() => {
        // Find next event id
        const currentIndex = events.findIndex(e => e.id === activeEventId);
        if (currentIndex < events.length - 1) {
          // Go to next
          onSelectEvent(events[currentIndex + 1].id);
        } else {
          // End of journey reached – loop back to first event!
          onSelectEvent(events[0].id);
        }
      }, speedMs);
    }

    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, activeEventId, speedMs, events, onSelectEvent, isAutoplaySpeechSynced]);

  // Handle single-step changes
  const handlePrev = () => {
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    if (activeEventId === null) {
      onSelectEvent(events[0].id);
      return;
    }
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex > 0) {
      onSelectEvent(events[currentIndex - 1].id);
    } else {
      onSelectEvent(events[events.length - 1].id); // loop back
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    stopAllSpeechAndTransitions();
    if (activeEventId === null) {
      onSelectEvent(events[0].id);
      return;
    }
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    if (currentIndex < events.length - 1) {
      onSelectEvent(events[currentIndex + 1].id);
    } else {
      onSelectEvent(events[0].id); // loop back
    }
  };

  const handleTogglePlay = () => {
    if (activeEventId === null) {
      // Pick first event if none selected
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
    onSelectEvent(events[0].id);
  };

  const activeEvent = events.find(e => e.id === activeEventId) || null;
  const activeEventIndex = activeEventId !== null ? events.findIndex(e => e.id === activeEventId) : -1;
  const progressPercent = activeEventIndex !== -1 
    ? ((activeEventIndex + 1) / events.length) * 100 
    : 0;

  return (
    <div className="w-full bg-parchment-50 border-t border-parchment-300 p-4 md:p-5 flex flex-col md:flex-row items-center gap-4 md:gap-6 shadow-[0_-5px_20px_rgba(0,0,0,0.04)] z-20">
      
      {/* 1. Left side controls: Play / Pause, Next, Prev, Reset */}
      <div className="flex items-center gap-2 flex-none">
        
        {/* Step Previous */}
        <button
          onClick={handlePrev}
          className="w-9 h-9 rounded-lg border border-parchment-350 bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-parchment-100 active:scale-95 transition-all cursor-pointer shadow-xs"
          title="Poprzednia Stacja"
          id="timeline-prev-click"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Toggle Play / Pause */}
        <button
          onClick={handleTogglePlay}
          className={`h-11 px-5 rounded-lg flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer hover:shadow-lg hover:translate-y-[-1px] active:translate-y-[1px] ${
            isPlaying 
              ? 'bg-[#a64d32] text-white hover:bg-[#8f3e27]' 
              : 'bg-[#5a5a40] text-white hover:bg-[#4a4a35]'
          }`}
          title={isPlaying ? "Wstrzymaj autoodtwarzanie" : "Uruchom automatyczną pielgrzymkę"}
          id="timeline-play-toggle"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 text-white fill-current" />
              <span>Wstrzymaj</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-white fill-current" />
              <span>Autoodtwarzanie</span>
            </>
          )}
        </button>

        {/* Step Next */}
        <button
          onClick={handleNext}
          className="w-9 h-9 rounded-lg border border-parchment-350 bg-white flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-parchment-100 active:scale-95 transition-all cursor-pointer shadow-xs"
          title="Następna Stacja"
          id="timeline-next-click"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Reset journey */}
        <button
          onClick={handleReset}
          className="w-9 h-9 rounded-lg border border-parchment-300 bg-white flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          title="Zresetuj do Stacji 1"
          id="timeline-reset-click"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Middle side: Timeline Progress Bar and Step Bubbles */}
      <div className="flex-1 w-full space-y-2">
        <div className="flex items-center justify-between text-xs text-[#8a8a70] font-medium">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#a64d32]" />
            <span className="font-serif font-bold text-[#2a2a1e] tracking-tight text-sm">
              {activeEvent ? `${activeEvent.id}. ${activeEvent.name}` : 'Wybierz stację aby rozpocząć chronologię'}
            </span>
            {activeEvent && (
              <span className="text-[10px] text-[#8a8a70]/80 font-mono hidden md:inline">({activeEvent.locationName})</span>
            )}
          </div>
          <div className="text-[10px] font-mono shrink-0 text-[#8a8a70]">
            Krok {activeEventId !== null ? events.findIndex(e => e.id === activeEventId) + 1 : 0} z {events.length}
          </div>
        </div>

        {/* Custom Step Bullets and Segment Progress Line */}
        <div className="relative pt-1">
          {/* Background gray line */}
          <div className="absolute top-[18px] left-3 right-3 h-1 bg-[#e5e5d1] rounded-full z-0"></div>
          
          {/* Glowing active progress line */}
          <div 
            className="absolute top-[18px] left-3 h-1 bg-[#a64d32] rounded-full z-0 transition-all duration-500 ease-out"
            style={{ width: `calc(${progressPercent}% - 6px)` }}
          ></div>

          {/* Chronological points / bubbles */}
          <div className="relative flex justify-between items-center z-10 select-none">
            {events.map((event, index) => {
              const isSelected = event.id === activeEventId;
              const isPassed = activeEventIndex !== -1 && index < activeEventIndex;
              
              let bubbleBg = 'bg-white border-[#dcdcd0] text-[#8a8a70]';
              if (isSelected) {
                bubbleBg = 'bg-[#a64d32] border-[#a64d32] text-white scale-125 ring-2 ring-red-100';
              } else if (isPassed) {
                bubbleBg = 'bg-[#f2f0e9] border-[#e5e5d1] text-[#a64d32]';
              }

              return (
                <button
                  key={event.id}
                  onClick={() => {
                    setIsPlaying(false);
                    stopAllSpeechAndTransitions();
                    onSelectEvent(event.id);
                  }}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold transition-all hover:scale-110 cursor-pointer ${bubbleBg}`}
                  title={`${event.id}. ${event.name} (${event.locationName})`}
                  id={`timeline-node-${event.id}`}
                >
                  {event.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Right side: Time Interval / Autoplay Speed Controls & Speech Sync */}
      <div className="flex-none flex flex-wrap items-center gap-3">
        {/* Toggle Speech Sync */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#fcfbf7] hover:bg-[#f2f0e9]/50 rounded-lg border border-[#e5e5d1] shadow-2xs transition-colors">
          <input
            type="checkbox"
            id="sync-speech-autoplay"
            checked={isAutoplaySpeechSynced}
            onChange={(e) => {
              setIsAutoplaySpeechSynced(e.target.checked);
              // Stop speech and rebuild on toggle to prevent unexpected feedback loops
              stopAllSpeechAndTransitions();
            }}
            className="w-4 h-4 text-[#a64d32] border-[#e5e5d1] rounded focus:ring-[#a64d32] accent-[#a64d32] cursor-pointer"
          />
          <label 
            htmlFor="sync-speech-autoplay" 
            className="text-[10px] uppercase font-extrabold text-[#5a5a40] font-mono cursor-pointer select-none flex items-center gap-1.5"
          >
            {isPlayingSpeech ? (
              <VolumeX className="w-3.5 h-3.5 text-[#a64d32] animate-pulse shrink-0" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#5a5a40] shrink-0" />
            )}
            <span>Synchronizuj ze słuchaj</span>
          </label>
        </div>

        {/* Speed selection */}
        <div className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
          isAutoplaySpeechSynced 
            ? 'bg-[#f2f0e9]/60 border-[#e5e5d1]/50 opacity-60' 
            : 'bg-parchment-200/50 border-[#e5e5d1]'
        }`}>
          <Timer className="w-3.5 h-3.5 text-[#5a5a40]" />
          <span className="text-[10px] uppercase font-bold text-[#8a8a70] font-mono shrink-0">
            {isAutoplaySpeechSynced ? "Czas:" : "Pauza:"}
          </span>
          {isAutoplaySpeechSynced ? (
            <span className="text-xs font-bold text-[#a64d32] font-serif px-1">
              Długość lektora
            </span>
          ) : (
            <select
              value={speedMs}
              onChange={(e) => {
                setSpeedMs(Number(e.target.value));
              }}
              className="bg-transparent border-none text-xs font-bold text-[#2a2a1e] focus:outline-none cursor-pointer p-0"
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

    </div>
  );
}
