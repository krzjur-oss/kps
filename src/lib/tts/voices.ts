function isPolishVoice(voice: SpeechSynthesisVoice): boolean {
  return voice.lang.toLowerCase().startsWith('pl');
}

function sortPolishVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  return [...voices].sort((a, b) => {
    const aLocal = a.localService ? 1 : 0;
    const bLocal = b.localService ? 1 : 0;
    if (aLocal !== bLocal) return bLocal - aLocal;

    const aExact = a.lang.toLowerCase().replace('_', '-') === 'pl-pl' ? 1 : 0;
    const bExact = b.lang.toLowerCase().replace('_', '-') === 'pl-pl' ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;

    return a.name.localeCompare(b.name, 'pl');
  });
}

export function listPolishVoices(voices?: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const list =
    voices ??
    (typeof window !== 'undefined' && window.speechSynthesis
      ? window.speechSynthesis.getVoices()
      : []);

  return sortPolishVoices(list.filter(isPolishVoice));
}

export function pickPolishVoice(
  voices?: SpeechSynthesisVoice[],
  preferredVoiceURI?: string | null
): SpeechSynthesisVoice | null {
  const sorted = listPolishVoices(voices);
  if (sorted.length === 0) {
    return null;
  }

  if (preferredVoiceURI) {
    const preferred = sorted.find(
      (v) => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI
    );
    if (preferred) {
      return preferred;
    }
  }

  return sorted[0] ?? null;
}

export function subscribePolishVoice(
  onChange: (voice: SpeechSynthesisVoice | null, ttsAvailable: boolean) => void
): () => void {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onChange(null, false);
    return () => {};
  }

  const update = () => {
    const voice = pickPolishVoice();
    onChange(voice, voice !== null);
  };

  update();
  window.speechSynthesis.addEventListener?.('voiceschanged', update);

  return () => {
    window.speechSynthesis.removeEventListener?.('voiceschanged', update);
  };
}

export function subscribePolishVoices(
  onChange: (voices: SpeechSynthesisVoice[], ttsAvailable: boolean) => void
): () => void {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onChange([], false);
    return () => {};
  }

  const update = () => {
    const voices = listPolishVoices();
    onChange(voices, voices.length > 0);
  };

  update();
  window.speechSynthesis.addEventListener?.('voiceschanged', update);

  return () => {
    window.speechSynthesis.removeEventListener?.('voiceschanged', update);
  };
}
