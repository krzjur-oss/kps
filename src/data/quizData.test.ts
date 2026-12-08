import { describe, it, expect } from 'vitest';
import { quizQuestions } from './quizData';
import { JOURNEY_OPTION_GROUPS } from './journeyOptions';

describe('quizData — walidacja puli pytań', () => {
  const allNonIntroIds = JOURNEY_OPTION_GROUPS.flatMap((g) => g.options.map((o) => o.id));
  const validJourneyIds = new Set(allNonIntroIds);

  it('wszystkie trasy (poza wprowadzeniem) posiadają miniquiz i nie ma nieznanych kluczy', () => {
    for (const journeyId of Object.keys(quizQuestions)) {
      expect(validJourneyIds.has(journeyId), `Nieznana trasa w quizQuestions: ${journeyId}`).toBe(true);
    }
    for (const journeyId of allNonIntroIds) {
      expect(quizQuestions[journeyId], `Brak pytań quizu dla trasy: ${journeyId}`).toBeDefined();
    }
  });

  it('każda trasa z quizem ma co najmniej 5 pytań o poprawnym formacie i 4 unikalnych opcjach', () => {
    const entries = Object.entries(quizQuestions);
    expect(entries.length).toBeGreaterThanOrEqual(22);

    for (const [journeyId, questions] of entries) {
      expect(questions.length, `Trasa ${journeyId} ma za mało pytań (${questions.length})`).toBeGreaterThanOrEqual(5);

      const seenIds = new Set<number>();
      for (const q of questions) {
        expect(seenIds.has(q.id), `Duplikat ID ${q.id} w trasie ${journeyId}`).toBe(false);
        seenIds.add(q.id);

        expect(q.question.trim().length, `Puste pytanie w ${journeyId}#${q.id}`).toBeGreaterThan(0);
        expect(q.explanation.trim().length, `Puste wyjaśnienie w ${journeyId}#${q.id}`).toBeGreaterThan(0);
        expect(q.biblicalContext.trim().length, `Pusty kontekst biblijny w ${journeyId}#${q.id}`).toBeGreaterThan(0);

        expect(q.options.length, `Pytanie ${journeyId}#${q.id} nie ma dokładnie 4 opcji`).toBe(4);
        const normalizedOptions = q.options.map((opt) => opt.trim());
        for (const opt of normalizedOptions) {
          expect(opt.length, `Pusta opcja w ${journeyId}#${q.id}`).toBeGreaterThan(0);
        }
        expect(
          new Set(normalizedOptions).size,
          `Zduplikowane opcje w ${journeyId}#${q.id}`
        ).toBe(4);

        expect(
          Number.isInteger(q.correctAnswerIndex) &&
            q.correctAnswerIndex >= 0 &&
            q.correctAnswerIndex < q.options.length,
          `Niepoprawny correctAnswerIndex w ${journeyId}#${q.id}: ${q.correctAnswerIndex}`
        ).toBe(true);
      }
    }
  });

  it('poprawne odpowiedzi (correctAnswerIndex) są rozłożone równomiernie w źródle', () => {
    const counts = [0, 0, 0, 0];
    let total = 0;

    for (const questions of Object.values(quizQuestions)) {
      for (const q of questions) {
        counts[q.correctAnswerIndex] += 1;
        total += 1;
      }
    }

    expect(total).toBeGreaterThanOrEqual(110);
    for (let i = 0; i < counts.length; i++) {
      const share = counts[i] / total;
      expect(share, `Indeks ${i} ma udział ${(share * 100).toFixed(1)}%`).toBeGreaterThanOrEqual(0.2);
      expect(share, `Indeks ${i} ma udział ${(share * 100).toFixed(1)}%`).toBeLessThanOrEqual(0.3);
    }
  });
});
