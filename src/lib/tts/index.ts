import { stripMarkdown } from './stripMarkdown';
import { expandScriptureRefs } from './scriptureRefs';
import { applyPronunciations } from './ttsPronunciations';

export { pickPolishVoice, subscribePolishVoice } from './voices';
export { stripMarkdown } from './stripMarkdown';
export { ordinalPl } from './ordinalPl';
export { BT_BOOK_NAMES, expandScriptureRefs } from './scriptureRefs';
export { splitIntoChunks } from './chunker';
export { ttsPronunciations, applyPronunciations } from './ttsPronunciations';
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
