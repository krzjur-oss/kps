import { stripMarkdown } from './stripMarkdown';
import { expandScriptureRefs } from './scriptureRefs';
import { applyPronunciations } from './ttsPronunciations';
import { splitIntoChunks } from './chunker';

export interface SpeechSegment {
  text: string;
  pauseAfterMs: number;
}

export const DIGNIFIED_SPEECH_RATE = 0.88;
export const DIGNIFIED_SPEECH_PITCH = 0.97;

export const DIGNIFIED_PAUSES_MS = {
  clause: 180,
  title: 1100,
  sentence: 650,
  paragraph: 1000,
  scriptureLeadIn: 1400,
  refAnnouncement: 1100,
  verseSentence: 750,
  scriptureBlock: 1400,
} as const;

const ROMAN_CENTURY_GENITIVE: Record<string, string> = {
  I: 'pierwszego',
  II: 'drugiego',
  III: 'trzeciego',
  IV: 'czwartego',
  V: 'piątego',
  VI: 'szóstego',
  VII: 'siódmego',
  VIII: 'ósmego',
  IX: 'dziewiątego',
  X: 'dziesiątego',
  XI: 'jedenastego',
  XII: 'dwunastego',
  XIII: 'trzynastego',
  XIV: 'czternastego',
  XV: 'piętnastego',
  XVI: 'szesnastego',
  XVII: 'siedemnastego',
  XVIII: 'osiemnastego',
  XIX: 'dziewiętnastego',
  XX: 'dwudziestego',
  XXI: 'dwudziestego pierwszego',
};

const MASCULINE_NOMINATIVE_SAINTS =
  /^(Paweł|Piotr|Jan|Marek|Mateusz|Łukasz|Jakub|Tomasz|Bartłomiej|Barnaba|Szymon|Hieronim|Augustyn|Józef|Szczepan)$/;
const MASCULINE_INSTRUMENTAL_SAINTS =
  /^(Pawłem|Piotrem|Janem|Markiem|Mateuszem|Łukaszem|Jakubem|Tomaszem|Bartłomiejem|Józefem)$/;
const FEMININE_GENITIVE_SAINTS =
  /^(Rodziny|Heleny|Marii|Anny|Elżbiety|Tekli|Katarzyny)$/;

export function expandPolishAbbreviations(text: string): string {
  if (!text) return '';

  let result = text;

  // Usuń redakcyjne odsyłacze przypisów typu "(patrz: przyp. do w. 3)"
  result = result.replace(/\(\s*patrz:\s*przyp\.\s*do\s*w\.\s*\d+[a-z]?\s*\)/gi, '');

  // Rozwinięcie skrótów epok i skrótów redakcyjnych
  result = result.replace(/(?<![\p{L}\d])p\.n\.e\./giu, 'przed naszą erą');
  result = result.replace(/(?<![\p{L}\d])n\.e\./giu, 'naszej ery');
  result = result.replace(/(?<![\p{L}\d])m\.in\./giu, 'między innymi');
  result = result.replace(/(?<![\p{L}\d])tzn\./giu, 'to znaczy');
  result = result.replace(/(?<![\p{L}\d])tj\./giu, 'to jest');
  result = result.replace(/(?<![\p{L}\d])np\./giu, 'na przykład');
  result = result.replace(/(?<![\p{L}\d])ok\./giu, 'około');
  result = result.replace(/(?<![\p{L}\d])por\./giu, 'porównaj');

  // Lata i wieki (np. "586 r.", "VIII w.")
  result = result.replace(/(\d+)\s+r\.(?![\p{L}\d])/gu, '$1 roku');
  result = result.replace(
    /(?<![\p{L}\d])([IVX]+)\s+w\.(?![\p{L}\d])/gu,
    (_m, roman: string) => {
      const ord = ROMAN_CENTURY_GENITIVE[roman];
      return ord ? `${ord} wieku` : `${roman} wieku`;
    }
  );

  // Tytuł "św." z dopasowaniem formy do kolejnego słowa
  result = result.replace(
    /(?<![\p{L}\d])(św|Św)\.\s+([\p{L}]+)/gu,
    (_m, prefix: string, nextWord: string) => {
      const capitalized = prefix.startsWith('Ś');
      let expanded = 'świętego';
      if (MASCULINE_NOMINATIVE_SAINTS.test(nextWord)) {
        expanded = 'święty';
      } else if (MASCULINE_INSTRUMENTAL_SAINTS.test(nextWord)) {
        expanded = 'świętym';
      } else if (FEMININE_GENITIVE_SAINTS.test(nextWord)) {
        expanded = 'świętej';
      }
      if (capitalized) {
        expanded = expanded.charAt(0).toUpperCase() + expanded.slice(1);
      }
      return `${expanded} ${nextWord}`;
    }
  );

  return result.replace(/\s+/g, ' ').trim();
}

function cleanTextForDignifiedSpeech(raw: string): string {
  if (!raw) return '';
  const stripped = stripMarkdown(raw);
  const expandedRefs = expandScriptureRefs(stripped);
  const expandedAbbr = expandPolishAbbreviations(expandedRefs);
  return applyPronunciations(expandedAbbr);
}

function splitSentencesPreservingEnd(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  return normalized.split(/(?<=[.!?…])\s+/).filter(Boolean);
}

function pushSentenceWithPauses(
  segments: SpeechSegment[],
  sentence: string,
  endPauseMs: number
): void {
  const subChunks = splitIntoChunks(sentence, 180);
  if (subChunks.length === 0) return;

  for (let i = 0; i < subChunks.length; i++) {
    const isLast = i === subChunks.length - 1;
    segments.push({
      text: subChunks[i],
      pauseAfterMs: isLast ? endPauseMs : DIGNIFIED_PAUSES_MS.clause,
    });
  }
}

export function buildSummarySpeechSegments(
  name: string,
  desc: string,
  fullDesc: string
): SpeechSegment[] {
  const segments: SpeechSegment[] = [];

  const titleClean = cleanTextForDignifiedSpeech(name);
  if (titleClean) {
    pushSentenceWithPauses(segments, titleClean, DIGNIFIED_PAUSES_MS.title);
  }

  const descClean = cleanTextForDignifiedSpeech(desc);
  if (descClean) {
    const descSentences = splitSentencesPreservingEnd(descClean);
    for (let i = 0; i < descSentences.length; i++) {
      const isLast = i === descSentences.length - 1;
      pushSentenceWithPauses(
        segments,
        descSentences[i],
        isLast ? DIGNIFIED_PAUSES_MS.paragraph : DIGNIFIED_PAUSES_MS.sentence
      );
    }
  }

  const paragraphs = fullDesc
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  for (const para of paragraphs) {
    const lines = para
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
      const cleanLine = cleanTextForDignifiedSpeech(lines[lineIdx]);
      if (!cleanLine) continue;

      const sentences = splitSentencesPreservingEnd(cleanLine);
      const isLastLineInPara = lineIdx === lines.length - 1;

      for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
        const isLastSentenceInLine = sIdx === sentences.length - 1;
        const pause =
          isLastLineInPara && isLastSentenceInLine
            ? DIGNIFIED_PAUSES_MS.paragraph
            : DIGNIFIED_PAUSES_MS.sentence;
        pushSentenceWithPauses(segments, sentences[sIdx], pause);
      }
    }
  }

  return segments;
}

function formatScriptureAnnouncement(ref: string): string {
  const cleanedRef = ref.replace(/^por\.\s*/i, '').trim();
  const expanded = applyPronunciations(
    expandPolishAbbreviations(expandScriptureRefs(cleanedRef))
  );
  if (!expanded) return '';
  return /[.!?]$/.test(expanded) ? `Czytanie: ${expanded}` : `Czytanie: ${expanded}.`;
}

function stripVerseMarkers(passageText: string): string {
  return passageText.replace(/\*\*\d+[a-z]?\*\*\s*/g, '').trim();
}

export function buildBiblicalSpeechSegments(
  bibleRef: string,
  biblicalText: string
): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  if (!biblicalText.trim()) return segments;

  const blocks = biblicalText
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  for (let bIdx = 0; bIdx < blocks.length; bIdx++) {
    const block = blocks[bIdx];
    const isLastBlock = bIdx === blocks.length - 1;

    // Sprawdź, czy blok zaczyna się od nagłówka rozdziału/siglum, np. "**Rdz 12, 1**\n**1** ..." lub "**1 Mch 1, 1-10**\n**1** ..."
    const headerMatch = block.match(/^\*\*([^*\n]+)\*\*\s*\n([\s\S]+)$/);
    let blockRef = bIdx === 0 && blocks.length === 1 ? bibleRef : '';
    let bodyRaw = block;

    if (headerMatch && !/^\d+[a-z]?$/.test(headerMatch[1].trim())) {
      blockRef = headerMatch[1].trim();
      bodyRaw = headerMatch[2].trim();
    }

    if (blockRef) {
      const announcement = formatScriptureAnnouncement(blockRef);
      if (announcement) {
        pushSentenceWithPauses(
          segments,
          announcement,
          DIGNIFIED_PAUSES_MS.refAnnouncement
        );
      }
    }

    const withoutVerses = stripVerseMarkers(bodyRaw);
    const cleanBody = cleanTextForDignifiedSpeech(withoutVerses);
    if (!cleanBody) continue;

    const sentences = splitSentencesPreservingEnd(cleanBody);
    for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
      const isLastSentence = sIdx === sentences.length - 1;
      const pause =
        isLastSentence && !isLastBlock
          ? DIGNIFIED_PAUSES_MS.scriptureBlock
          : isLastSentence
            ? DIGNIFIED_PAUSES_MS.paragraph
            : DIGNIFIED_PAUSES_MS.verseSentence;
      pushSentenceWithPauses(segments, sentences[sIdx], pause);
    }
  }

  return segments;
}

export function buildGuidedStationSegments(event: {
  name: string;
  desc: string;
  fullDesc: string;
  bibleRef: string;
  biblicalText: string;
}): SpeechSegment[] {
  const summarySegments = buildSummarySpeechSegments(
    event.name,
    event.desc,
    event.fullDesc
  );
  const biblicalSegments = buildBiblicalSpeechSegments(
    event.bibleRef,
    event.biblicalText
  );

  if (summarySegments.length > 0 && biblicalSegments.length > 0) {
    summarySegments[summarySegments.length - 1] = {
      ...summarySegments[summarySegments.length - 1],
      pauseAfterMs: DIGNIFIED_PAUSES_MS.scriptureLeadIn,
    };
  }

  return [...summarySegments, ...biblicalSegments];
}
