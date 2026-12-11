import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { journeyLoaders } from './index';
import { quizQuestions } from '../quizData';
import { BT_FULL_TEXT_ENABLED, BT_LICENSE_STATUS } from '../../lib/contentCompliance';

const BT5_PATH = path.resolve(
  process.cwd(),
  'public/assets/aistudio/Biblia_Tysiaclecia_16210d26.md'
);
const AISTUDIO_PUBLIC_DIR = path.resolve(process.cwd(), 'public/assets/aistudio');

describe('Zgodność licencyjna tekstów biblijnych (BT wyd. V) dla 216 stacji i 23 tras', () => {
  it('tryb zgodności wyłącza pełny tekst BT i usuwa archiwalny plik z public/', () => {
    expect(BT_FULL_TEXT_ENABLED).toBe(false);
    expect(BT_LICENSE_STATUS).toBe('zgoda niepotwierdzona');
    expect(fs.existsSync(BT5_PATH)).toBe(false);
    expect(fs.existsSync(AISTUDIO_PUBLIC_DIR)).toBe(false);
  });

  it('wszystkie 216 stacji zachowują odniesienia biblijne (bibleRef), mają puste biblicalText i nie zawierają bloków **Czytanie (...)**', async () => {
    const ids = Object.keys(journeyLoaders);
    expect(ids.length).toBe(23);

    let totalEvents = 0;

    for (const id of ids) {
      const mod = await journeyLoaders[id]();
      for (const event of mod.default.events) {
        totalEvents++;
        expect(
          event.bibleRef.trim().length,
          `Brak odniesienia bibleRef w ${id}#${event.id}`
        ).toBeGreaterThan(0);
        expect(
          event.biblicalText,
          `Pole biblicalText powinno być puste przy braku zgody BT w ${id}#${event.id}`
        ).toBe('');
        expect(
          event.fullDesc,
          `Wykryto niedozwolony blok **Czytanie (...)** w ${id}#${event.id}`
        ).not.toMatch(/\*\*Czytanie\s*\(/i);
      }
    }

    expect(totalEvents).toBe(216);

    for (const [journeyId, questions] of Object.entries(quizQuestions)) {
      for (const q of questions) {
        const joined = `${q.question} ${q.options.join(' ')} ${q.explanation}`;
        expect(joined, `Angielski fragment w quizData (${journeyId})`).not.toMatch(
          /under the assault/i
        );
        expect(joined, `Niedozwolony blok **Czytanie (** w quizData (${journeyId})`).not.toMatch(
          /\*\*Czytanie\s*\(/i
        );
      }
    }
  });
});
