import { stripMarkdown } from './stripMarkdown';
import { expandScriptureRefs } from './scriptureRefs';
import { applyPronunciations } from './ttsPronunciations';

export {
  listPolishVoices,
  pickPolishVoice,
  subscribePolishVoice,
  subscribePolishVoices,
} from './voices';
export { stripMarkdown } from './stripMarkdown';
export { ordinalPl } from './ordinalPl';
export { BT_BOOK_NAMES, expandScriptureRefs } from './scriptureRefs';
export { splitIntoChunks } from './chunker';
export { ttsPronunciations, applyPronunciations } from './ttsPronunciations';
export {
  DIGNIFIED_SPEECH_RATE,
  DIGNIFIED_SPEECH_PITCH,
  DIGNIFIED_PAUSES_MS,
  expandPolishAbbreviations,
  buildSummarySpeechSegments,
  buildBiblicalSpeechSegments,
  buildGuidedStationSegments,
  type SpeechSegment,
} from './prosody';
export {
  buildNarrationAudioUrl,
  checkAudioAvailable,
  resolveNarrationSource,
  type NarrationMode,
  type NarrationSource,
} from './narrationSource';

export function prepareSpeechText(name: string, desc: string, fullDesc: string): string {
  const raw = `${name}. ${desc}. Kontekst: ${fullDesc}`;
  const clean = stripMarkdown(raw);
  const expanded = expandScriptureRefs(clean);
  return applyPronunciations(expanded);
}
