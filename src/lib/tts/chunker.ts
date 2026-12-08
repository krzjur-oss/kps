export function splitIntoChunks(text: string, maxLen = 180): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  // Podział po granicach zdań
  const rawSentences = normalized.split(/(?<=[.!?])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let current = '';

  const pushCurrent = () => {
    if (current.trim()) {
      chunks.push(current.trim());
      current = '';
    }
  };

  for (const sentence of rawSentences) {
    if (sentence.length > maxLen) {
      pushCurrent();
      // Rozbij długie zdanie na klauzule po przecinkach / średnikach / spacjach
      const subParts = sentence.split(/(?<=[,;:])\s+/).filter(Boolean);
      for (const part of subParts) {
        if (part.length > maxLen) {
          pushCurrent();
          const words = part.split(/\s+/);
          for (const word of words) {
            if (!current) {
              current = word;
            } else if (current.length + 1 + word.length <= maxLen) {
              current += ` ${word}`;
            } else {
              pushCurrent();
              current = word;
            }
          }
        } else if (!current) {
          current = part;
        } else if (current.length + 1 + part.length <= maxLen) {
          current += ` ${part}`;
        } else {
          pushCurrent();
          current = part;
        }
      }
      pushCurrent();
    } else if (!current) {
      current = sentence;
    } else if (current.length + 1 + sentence.length <= maxLen) {
      current += ` ${sentence}`;
    } else {
      pushCurrent();
      current = sentence;
    }
  }

  pushCurrent();
  return chunks;
}
