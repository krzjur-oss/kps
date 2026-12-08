export type NarrationMode = 'audio' | 'tts';

export interface NarrationSource {
  mode: NarrationMode;
  journeyId: string;
  eventId: number;
  audioUrl?: string;
  text: string;
}

export function buildNarrationAudioUrl(journeyId: string, eventId: number): string {
  return `/audio/${encodeURIComponent(journeyId)}/${encodeURIComponent(String(eventId))}.mp3`;
}

export async function checkAudioAvailable(
  audioUrl: string,
  manifest?: Record<string, boolean>
): Promise<boolean> {
  if (manifest) {
    return Boolean(manifest[audioUrl]);
  }
  if (typeof fetch === 'undefined') {
    return false;
  }
  try {
    const res = await fetch(audioUrl, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    return res.ok && contentType.startsWith('audio/');
  } catch {
    return false;
  }
}

export async function resolveNarrationSource(
  journeyId: string,
  eventId: number,
  text: string,
  manifest?: Record<string, boolean>
): Promise<NarrationSource> {
  const audioUrl = buildNarrationAudioUrl(journeyId, eventId);
  const hasAudio = await checkAudioAvailable(audioUrl, manifest);
  if (hasAudio) {
    return {
      mode: 'audio',
      journeyId,
      eventId,
      audioUrl,
      text,
    };
  }
  return {
    mode: 'tts',
    journeyId,
    eventId,
    text,
  };
}
