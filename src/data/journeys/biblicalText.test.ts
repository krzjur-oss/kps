import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { journeyLoaders } from './index';
import { quizQuestions } from '../quizData';

const BT5_PATH = path.resolve(
  process.cwd(),
  'public/assets/aistudio/Biblia_Tysiaclecia_16210d26.md'
);

interface ChapterData {
  orderedKeys: string[];
  verses: Map<string, string>;
}

function parseBt5Chapters(md: string): Map<string, ChapterData> {
  const chapters = new Map<string, ChapterData>();
  const lines = md.split(/\r?\n/);
  let cur: string | null = null;
  let buf: string[] = [];

  function flush() {
    if (!cur) return;
    let raw = buf.join('\n').trim();
    if (cur !== 'Wstęp') {
      if (!/\*\*1\*\*/.test(raw) && /\*\*2\*\*/.test(raw)) {
        raw = `**1** ${raw}`;
      }
      for (let n = 1; n <= 176; n++) {
        const hasBold = new RegExp(`\\*\\*${n}\\*\\*`).test(raw);
        if (!hasBold) {
          const prevExists = new RegExp(`\\*\\*${n - 1}\\*\\*`).test(raw);
          const nextExists = new RegExp(`\\*\\*${n + 1}\\*\\*`).test(raw);
          if (prevExists && (nextExists || cur.startsWith('1 Mch'))) {
            const prevRe = new RegExp(
              `\\*\\*${n - 1}\\*\\*([\\s\\S]*?)(?=\\*\\*\\d+[a-z]?\\*\\*|$)`
            );
            const pm = raw.match(prevRe);
            if (pm && pm.index !== undefined) {
              const sub = pm[1];
              const splitRe = new RegExp(
                `(^|[.!?»"]\\s+)(${n})\\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ\\["„«])`
              );
              const sm = sub.match(splitRe);
              if (sm && sm.index !== undefined) {
                const absIdx = pm.index + `**${n - 1}**`.length + sm.index + sm[1].length;
                raw = `${raw.slice(0, absIdx)}**${n}**${raw.slice(absIdx + String(n).length)}`;
              }
            }
          }
        }
      }
    }

    const re = /\*\*(\d+[a-z]?)\*\*\s*/g;
    const ms = [...raw.matchAll(re)];
    const verses = new Map<string, string>();
    const orderedKeys: string[] = [];
    for (let i = 0; i < ms.length; i++) {
      const k = ms[i][1];
      const idx = ms[i].index ?? 0;
      const end = i + 1 < ms.length ? (ms[i + 1].index ?? raw.length) : raw.length;
      const t = raw
        .slice(idx + ms[i][0].length, end)
        .replace(/\s+/g, ' ')
        .trim();
      if (verses.has(k)) {
        verses.set(k, `${verses.get(k)} ${t}`);
      } else {
        orderedKeys.push(k);
        verses.set(k, t);
      }
    }
    chapters.set(cur, { orderedKeys, verses });
  }

  for (const l of lines) {
    const m = l.match(/^###\s+(.+?)\s*$/);
    if (m) {
      flush();
      cur = m[1].trim();
      buf = [];
    } else if (l.startsWith('## ') || l.startsWith('# ')) {
      flush();
      cur = null;
      buf = [];
    } else if (cur) {
      buf.push(l);
    }
  }
  flush();

  return chapters;
}

const BOOK_TO_BT5: Record<string, string> = {
  Rdz: 'Rdz', Wj: 'Wj', Kpł: 'Kpł', Lb: 'Lb', Pwt: 'Pwt', Joz: 'Joz', Sdz: 'Sdz',
  Rt: 'Rut', Rut: 'Rut', '1 Sm': '1Sm', '1Sm': '1Sm', '1 Sam': '1Sm', '2 Sm': '2Sm', '2Sm': '2Sm', '2 Sam': '2Sm',
  '1 Krl': '1Krl', '1Krl': '1Krl', '1 Król': '1Krl', '2 Krl': '2Krl', '2Krl': '2Krl', '2 Król': '2Krl',
  '1 Krn': '1Krn', '2 Krn': '2Krn', Ezd: 'Ezd', Ne: 'Ne', Tb: 'Tb', Jdt: 'Jdt', Est: 'Est',
  '1 Mch': '1 Mch', '2 Mch': '2 Mch', Hi: 'Hi', Ps: 'Ps', Prz: 'Prz', Koh: 'Koh', Pnp: 'Pnp',
  Mdr: 'Mdr', Syr: 'Syr', Iz: 'Iz', Jr: 'Jr', Lm: 'Lm', Ba: 'Ba', Ez: 'Ez', Dn: 'Dn',
  Oz: 'Oz', Jl: 'Jl', Am: 'Am', Ab: 'Ab', Jon: 'Jon', Mi: 'Mi', Na: 'Na', Ha: 'Ha',
  So: 'So', Ag: 'Ag', Za: 'Za', Ml: 'Ml', Mt: 'Mt', Mk: 'Mk', Łk: 'Łk', J: 'J',
  Dz: 'Dz', Rz: 'Rz', '1 Kor': '1Kor', '1Kor': '1Kor', '2 Kor': '2Kor', '2Kor': '2Kor',
  Ga: 'Ga', Ef: 'Ef', Flp: 'Flp', Kol: 'Kol', '1 Tes': '1Tes', '2 Tes': '2Tes',
  '1 Tm': '1Tm', '2 Tm': '2Tm', Tt: 'Tt', Flm: 'Flm', Hbr: 'Hbr', Jk: 'Jk',
  '1 P': '1P', '1P': '1P', '1 Pt': '1P', '2 P': '2P', '2P': '2P', '1 J': '1J', '2 J': '2J', '3 J': '3J',
  Jud: 'Jud', Ap: 'Ap',
};

const bookKeys = Object.keys(BOOK_TO_BT5).sort((a, b) => b.length - a.length);

function cleanText(t: string): string {
  return t
    .replace(/\bSydonus\b/g, 'Sydonu')
    .replace(/\bNegebus\b/g, 'Negebu')
    .replace(/\bHebronus\b/g, 'Hebronu')
    .replace(/\btalentys\b/g, 'talenty')
    .replace(/\bArabys\b/g, 'Araby')
    .replace(/([a-ząćęłńóśźż])\.([A-ZĄĆĘŁŃÓŚŹŻ])/g, '$1. $2');
}

function buildPassageFromBt5(chapters: Map<string, ChapterData>, refStr: string): string {
  function getVerses(book: string, c: number, vStart?: string, vEnd?: string): string[] {
    const ch = chapters.get(`${book} ${c}`);
    if (!ch) throw new Error(`Missing chapter ${book} ${c}`);
    const keys = ch.orderedKeys;
    if (!vStart) return keys.map((k) => `**${k}** ${ch.verses.get(k)}`);
    const i1 = keys.findIndex(
      (k) => k === vStart || k.replace(/[a-z]/g, '') === vStart.replace(/[a-z]/g, '')
    );
    if (i1 === -1) throw new Error(`Missing start verse ${book} ${c},${vStart}`);
    if (!vEnd) return [`**${keys[i1]}** ${ch.verses.get(keys[i1])}`];
    let i2 = -1;
    for (let i = i1; i < keys.length; i++) {
      if (keys[i] === vEnd || keys[i].replace(/[a-z]/g, '') === vEnd.replace(/[a-z]/g, '')) {
        i2 = i;
      }
    }
    if (i2 === -1) throw new Error(`Missing end verse ${book} ${c},${vEnd}`);
    return keys.slice(i1, i2 + 1).map((k) => `**${k}** ${ch.verses.get(k)}`);
  }

  const parts = refStr.split(';').map((s) => s.trim()).filter(Boolean);
  let lastBook: string | null = null;
  let lastDispBook = '';
  const blocks: { header: string; text: string }[] = [];

  for (const part of parts) {
    const cleanPart = part.replace(/^por\.\s*/i, '').trim();
    let book: string | null = null;
    let dispBook = '';
    let rest = cleanPart;
    for (const bk of bookKeys) {
      const m = cleanPart.match(new RegExp(`^${bk.replace(/\s+/g, '\\s+')}(?=\\s+\\d|$)`, 'i'));
      if (m) {
        book = BOOK_TO_BT5[bk];
        dispBook = m[0];
        rest = cleanPart.slice(m[0].length).trim();
        break;
      }
    }
    if (!book) {
      book = lastBook;
      dispBook = lastDispBook;
    }
    lastBook = book;
    lastDispBook = dispBook;
    if (!book) throw new Error(`Unknown book in "${refStr}"`);

    let m = rest.match(/^(\d+)\s*,\s*(\d+[a-z]?)\s*[-–]\s*(\d+)\s*,\s*(\d+[a-z]?)$/);
    if (m) {
      const c1 = +m[1];
      const v1 = m[2];
      const c2 = +m[3];
      const v2 = m[4];
      for (let c = c1; c <= c2; c++) {
        const ch = chapters.get(`${book} ${c}`);
        if (!ch) throw new Error(`Missing chapter ${book} ${c}`);
        const start = c === c1 ? v1 : ch.orderedKeys[0];
        const end = c === c2 ? v2 : ch.orderedKeys[ch.orderedKeys.length - 1];
        const vs = getVerses(book, c, start, end);
        const hdr =
          c === c1 && c === c2
            ? `${dispBook} ${c}, ${v1}-${v2}`
            : c === c1
              ? `${dispBook} ${c}, ${v1}-${end}`
              : c === c2
                ? `${dispBook} ${c}, ${start}-${v2}`
                : `${dispBook} ${c}`;
        blocks.push({ header: hdr, text: cleanText(vs.join(' ')) });
      }
      continue;
    }

    m = rest.match(/^(\d+)\s*,\s*(.+)$/);
    if (m) {
      const c = +m[1];
      const vs: string[] = [];
      for (const sp of m[2].split('.').map((s) => s.trim()).filter(Boolean)) {
        const rm = sp.match(/^(\d+[a-z]?)\s*[-–]\s*(\d+[a-z]?)$/);
        if (rm) vs.push(...getVerses(book, c, rm[1], rm[2]));
        else vs.push(...getVerses(book, c, sp));
      }
      blocks.push({
        header: cleanPart.startsWith(dispBook) ? cleanPart : `${dispBook} ${cleanPart}`,
        text: cleanText(vs.join(' ')),
      });
      continue;
    }

    m = rest.match(/^(\d+)\s*[-–]\s*(\d+)$/);
    if (m) {
      const c1 = +m[1];
      const c2 = +m[2];
      for (let c = c1; c <= c2; c++) {
        blocks.push({ header: `${dispBook} ${c}`, text: cleanText(getVerses(book, c).join(' ')) });
      }
      continue;
    }

    m = rest.match(/^(\d+)$/);
    if (m) {
      blocks.push({
        header: `${dispBook} ${m[1]}`,
        text: cleanText(getVerses(book, +m[1]).join(' ')),
      });
      continue;
    }

    throw new Error(`Unparsed "${refStr}" -> "${part}"`);
  }

  if (blocks.length === 1) return blocks[0].text;
  return blocks.map((b) => `**${b.header}**\n${b.text}`).join('\n\n');
}

describe('Pełny tekst biblijny (BT wyd. V) dla wszystkich 216 stacji', () => {
  it('każda z 216 stacji w 23 trasach ma niepusty biblicalText z numeracją wersetów i bez artefaktów', async () => {
    const ids = Object.keys(journeyLoaders);
    expect(ids.length).toBe(23);

    let totalEvents = 0;
    const badTokens = /\b(Sydonus|Negebus|Hebronus|talentys|Arabys)\b/;

    for (const id of ids) {
      const mod = await journeyLoaders[id]();
      for (const event of mod.default.events) {
        totalEvents++;
        expect(
          event.biblicalText.trim().length,
          `Pusty biblicalText w ${id}#${event.id}`
        ).toBeGreaterThan(20);
        expect(
          event.biblicalText,
          `Brak znaczników wersetów **n** w ${id}#${event.id}`
        ).toMatch(/\*\*\d+[a-z]?\*\*/);
        expect(
          event.biblicalText,
          `Niepoprawny token po indeksie górnym w ${id}#${event.id}`
        ).not.toMatch(badTokens);
      }
    }

    expect(totalEvents).toBe(216);

    for (const [journeyId, questions] of Object.entries(quizQuestions)) {
      for (const q of questions) {
        const joined = `${q.question} ${q.options.join(' ')} ${q.explanation}`;
        expect(joined, `Angielski fragment w quizData (${journeyId})`).not.toMatch(
          /under the assault/i
        );
      }
    }
  });

  it('biblicalText w każdej z 216 stacji jest zgodny z załączonym plikiem Biblii Tysiąclecia wyd. V', async () => {
    expect(fs.existsSync(BT5_PATH)).toBe(true);
    const md = fs.readFileSync(BT5_PATH, 'utf8');
    const chapters = parseBt5Chapters(md);

    for (const id of Object.keys(journeyLoaders)) {
      const mod = await journeyLoaders[id]();
      for (const event of mod.default.events) {
        const expected = buildPassageFromBt5(chapters, event.bibleRef);
        expect(
          event.biblicalText,
          `Niezgodność biblicalText z BT5 w ${id}#${event.id} (${event.bibleRef})`
        ).toBe(expected);
      }
    }

    const israelMod = await journeyLoaders['israel_conquests']();
    const maccabeesStart = israelMod.default.events.find((e) => e.id === 11);
    expect(maccabeesStart).toBeDefined();
    expect(maccabeesStart!.biblicalText).toContain('**10**');
    expect(maccabeesStart!.biblicalText).not.toContain('**11**');
  }, 15000);
});
