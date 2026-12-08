/**
 * Słownik wymowy nazw własnych dla polskiego syntezatora mowy.
 * Zaczynamy od pustego słownika — wpisy należy dodawać wyłącznie
 * po realnym odsłuchu na docelowym polskim głosie TTS.
 */
export const ttsPronunciations: Record<string, string> = {};

export function applyPronunciations(
  text: string,
  dictionary: Record<string, string> = ttsPronunciations
): string {
  const entries = Object.entries(dictionary);
  if (!text || entries.length === 0) return text;

  let result = text;
  for (const [term, phonetic] of entries) {
    if (!term) continue;
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![\\p{L}\\d])${escaped}(?![\\p{L}\\d])`, 'gu');
    result = result.replace(re, phonetic);
  }
  return result;
}
