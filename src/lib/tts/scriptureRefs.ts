import { ordinalPl } from './ordinalPl';

export const BT_BOOK_NAMES: Record<string, string> = {
  // Pięcioksiąg i księgi historyczne
  Rdz: 'Księga Rodzaju',
  Wj: 'Księga Wyjścia',
  Kpł: 'Księga Kapłańska',
  Lb: 'Księga Liczb',
  Pwt: 'Księga Powtórzonego Prawa',
  Joz: 'Księga Jozuego',
  Sdz: 'Księga Sędziów',
  Rt: 'Księga Rut',
  '1 Sm': 'Pierwsza Księga Samuela',
  '2 Sm': 'Druga Księga Samuela',
  '1 Sam': 'Pierwsza Księga Samuela',
  '2 Sam': 'Druga Księga Samuela',
  '1 Krl': 'Pierwsza Księga Królewska',
  '2 Krl': 'Druga Księga Królewska',
  '1 Król': 'Pierwsza Księga Królewska',
  '2 Król': 'Druga Księga Królewska',
  '1 Krn': 'Pierwsza Księga Kronik',
  '2 Krn': 'Druga Księga Kronik',
  Ezd: 'Księga Ezdrasza',
  Ne: 'Księga Nehemiasza',
  Tb: 'Księga Tobiasza',
  Jdt: 'Księga Judyty',
  Est: 'Księga Estery',
  '1 Mch': 'Pierwsza Księga Machabejska',
  '2 Mch': 'Druga Księga Machabejska',

  // Księgi mądrościowe i poetyckie
  Hi: 'Księga Hioba',
  Ps: 'Księga Psalmów',
  Prz: 'Księga Przysłów',
  Koh: 'Księga Koheleta',
  Pnp: 'Pieśń nad Pieśniami',
  Mdr: 'Księga Mądrości',
  Syr: 'Mądrość Syracha',

  // Księgi prorockie
  Iz: 'Księga Izajasza',
  Jr: 'Księga Jeremiasza',
  Lm: 'Lamentacje',
  Ba: 'Księga Barucha',
  Ez: 'Księga Ezechiela',
  Dn: 'Księga Daniela',
  Oz: 'Księga Ozeasza',
  Jl: 'Księga Joela',
  Am: 'Księga Amosa',
  Ab: 'Księga Abdiasza',
  Jon: 'Księga Jonasza',
  Mi: 'Księga Micheasza',
  Na: 'Księga Nahuma',
  Ha: 'Księga Habakuka',
  So: 'Księga Sofoniasza',
  Ag: 'Księga Aggeusza',
  Za: 'Księga Zachariasza',
  Ml: 'Księga Malachiasza',

  // Nowy Testament
  Mt: 'Ewangelia według świętego Mateusza',
  Mk: 'Ewangelia według świętego Marka',
  Łk: 'Ewangelia według świętego Łukasza',
  J: 'Ewangelia według świętego Jana',
  Dz: 'Dzieje Apostolskie',
  Rz: 'List do Rzymian',
  '1 Kor': 'Pierwszy List do Koryntian',
  '2 Kor': 'Drugi List do Koryntian',
  Ga: 'List do Galatów',
  Ef: 'List do Efezjan',
  Flp: 'List do Filipian',
  Kol: 'List do Kolosan',
  '1 Tes': 'Pierwszy List do Tesaloniczan',
  '2 Tes': 'Drugi List do Tesaloniczan',
  '1 Tm': 'Pierwszy List do Tymoteusza',
  '2 Tm': 'Drugi List do Tymoteusza',
  Tt: 'List do Tytusa',
  Flm: 'List do Filemona',
  Hbr: 'List do Hebrajczyków',
  Jk: 'List świętego Jakuba',
  '1 P': 'Pierwszy List świętego Piotra',
  '2 P': 'Drugi List świętego Piotra',
  '1 Pt': 'Pierwszy List świętego Piotra',
  '2 Pt': 'Drugi List świętego Piotra',
  '1 J': 'Pierwszy List świętego Jana',
  '2 J': 'Drugi List świętego Jana',
  '3 J': 'Trzeci List świętego Jana',
  Jud: 'List świętego Judy',
  Ap: 'Apokalipsa świętego Jana',
};

const BOOK_KEYS_SORTED = Object.keys(BT_BOOK_NAMES).sort((a, b) => b.length - a.length);
const BOOK_PATTERN = BOOK_KEYS_SORTED.map((k) =>
  k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
).join('|');

// Dopasowanie pojedynczego segmentu sigli po nazwie księgi (obsługuje też kontynuacje po średniku)
const SEGMENT_RE =
  /^\s*(?:(\d+)\s*,\s*(\d+[a-z]?)\s*-\s*(\d+)\s*,\s*(\d+[a-z]?)|(\d+)\s*,\s*([^;]+)|(\d+)\s*-\s*(\d+)|(\d+))/;

function parseVerseNum(raw: string): { num: number; suffix: string } {
  const m = raw.trim().match(/^(\d+)([a-z]?)$/i);
  if (!m) return { num: NaN, suffix: '' };
  return { num: Number(m[1]), suffix: m[2] || '' };
}

function formatSingleVerse(raw: string): string {
  const { num } = parseVerseNum(raw);
  if (Number.isNaN(num)) return raw.trim();
  return ordinalPl(num, 'm');
}

function formatVerseList(verseSpec: string): string {
  const trimmed = verseSpec.trim();

  // Zakres wierszy: 27-29
  const rangeMatch = trimmed.match(/^(\d+[a-z]?)\s*-\s*(\d+[a-z]?)$/i);
  if (rangeMatch) {
    const start = parseVerseNum(rangeMatch[1]);
    const end = parseVerseNum(rangeMatch[2]);
    if (!Number.isNaN(start.num) && !Number.isNaN(end.num)) {
      return `wiersze od ${ordinalPl(start.num, 'gen')} do ${ordinalPl(end.num, 'gen')}`;
    }
  }

  // Lista wierszy oddzielona kropką: np. 14. 46 lub 23. 25
  if (trimmed.includes('.')) {
    const parts = trimmed
      .split('.')
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length > 1) {
      const formatted = parts.map((p) => formatSingleVerse(p));
      if (formatted.length === 2) {
        return `wiersze ${formatted[0]} i ${formatted[1]}`;
      }
      return `wiersze ${formatted.slice(0, -1).join(', ')} i ${formatted[formatted.length - 1]}`;
    }
  }

  // Pojedynczy wiersz
  const single = parseVerseNum(trimmed);
  if (!Number.isNaN(single.num)) {
    return `wiersz ${ordinalPl(single.num, 'm')}`;
  }

  return `wiersz ${trimmed}`;
}

function formatSingleSegment(seg: string): string | null {
  const m = seg.match(SEGMENT_RE);
  if (!m) return null;

  // 1) Zakres międzyrozdziałowy: ch1, v1 - ch2, v2 (np. Dn 10, 1 - 12, 13)
  if (m[1] && m[2] && m[3] && m[4]) {
    const ch1 = Number(m[1]);
    const v1 = parseVerseNum(m[2]);
    const ch2 = Number(m[3]);
    const v2 = parseVerseNum(m[4]);
    return `od rozdziału ${ordinalPl(ch1, 'gen')}, wiersz ${ordinalPl(v1.num, 'm')}, do rozdziału ${ordinalPl(ch2, 'gen')}, wiersz ${ordinalPl(v2.num, 'm')}`;
  }

  // 2) Rozdział i wiersze: ch, v... (np. 2, 11 lub 35, 27-29 lub 13, 14. 46)
  if (m[5] && m[6]) {
    const ch = Number(m[5]);
    const versePart = m[6].trim();
    return `rozdział ${ordinalPl(ch, 'm')}, ${formatVerseList(versePart)}`;
  }

  // 3) Zakres rozdziałów: ch1-ch2 (np. 29-31)
  if (m[7] && m[8]) {
    const ch1 = Number(m[7]);
    const ch2 = Number(m[8]);
    return `rozdziały od ${ordinalPl(ch1, 'gen')} do ${ordinalPl(ch2, 'gen')}`;
  }

  // 4) Pojedynczy rozdział: ch (np. 1 Mch 8)
  if (m[9]) {
    const ch = Number(m[9]);
    return `rozdział ${ordinalPl(ch, 'm')}`;
  }

  return null;
}

const FULL_REF_RE = new RegExp(
  `(?<![\\p{L}\\d])(${BOOK_PATTERN})\\s+(?!w\\.|r\\.|p\\.n\\.e\\.|n\\.e\\.)((?:\\d+\\s*,\\s*\\d+[a-z]?\\s*-\\s*\\d+\\s*,\\s*\\d+[a-z]?|\\d+\\s*,\\s*\\d+[a-z]?(?:\\s*[.-]\\s*\\d+[a-z]?)*|\\d+\\s*-\\s*\\d+|\\d+)(?:\\s*;\\s*(?!${BOOK_PATTERN}\\b)(?:por\\.\\s*)?(?:\\d+\\s*,\\s*\\d+[a-z]?\\s*-\\s*\\d+\\s*,\\s*\\d+[a-z]?|\\d+\\s*,\\s*\\d+[a-z]?(?:\\s*[.-]\\s*\\d+[a-z]?)*|\\d+\\s*-\\s*\\d+|\\d+))*)`,
  'gu'
);

export function expandScriptureRefs(text: string): string {
  if (!text) return '';

  return text.replace(FULL_REF_RE, (fullMatch, rawBook: string, rawRest: string) => {
    const normalizedBookKey = rawBook.replace(/\s+/g, ' ').trim();
    const bookName = BT_BOOK_NAMES[normalizedBookKey];
    if (!bookName) {
      return fullMatch;
    }

    const segments = rawRest.split(';');
    const expandedSegments: string[] = [];

    for (const seg of segments) {
      const cleanedSeg = seg.replace(/^\s*por\.\s*/i, '').trim();
      const formatted = formatSingleSegment(cleanedSeg);
      if (!formatted) {
        return fullMatch;
      }
      expandedSegments.push(formatted);
    }

    return `${bookName}, ${expandedSegments.join('; ')}`;
  });
}
