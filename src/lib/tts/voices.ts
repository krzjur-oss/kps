export function pickPolishVoice(voices?: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const list =
    voices ??
    (typeof window !== 'undefined' && window.speechSynthesis
      ? window.speechSynthesis.getVoices()
      : []);

  const polishVoices = list.filter((v) => v.lang.toLowerCase().startsWith('pl'));
  if (polishVoices.length === 0) {
    return null;
  }

  // Preferuj głos lokalny (localService) i wariant pl-PL
  const sorted = [...polishVoices].sort((a, b) => {
    const aLocal = a.localService ? 1 : 0;
    const bLocal = b.localService ? 1 : 0;
    if (aLocal !== bLocal) return bLocal - aLocal;

    const aExact = a.lang.toLowerCase().replace('_', '-') === 'pl-pl' ? 1 : 0;
    const bExact = b.lang.toLowerCase().replace('_', '-') === 'pl-pl' ? 1 : 0;
    return bExact - aExact;
  });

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
