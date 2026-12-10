import { describe, it, expect } from 'vitest';
import { createSeededRng, shuffleQuizOptions, shuffleQuizQuestions } from './quizUtils';
import { quizQuestions } from '../data/quizData';

describe('quizUtils — jawne tasowanie pytań quizu', () => {
  it('zachowuje tekst poprawnej odpowiedzi i nie mutuje danych źródłowych', () => {
    const source = quizQuestions.abraham;
    const snapshot = structuredClone(source);

    const shuffled = shuffleQuizQuestions(source, createSeededRng(42));

    expect(source).toEqual(snapshot);
    expect(shuffled).toHaveLength(source.length);

    shuffled.forEach((shuffledQ, idx) => {
      const originalQ = source[idx];
      const expectedCorrectText = originalQ.options[originalQ.correctAnswerIndex];

      expect(shuffledQ.options[shuffledQ.correctAnswerIndex]).toBe(expectedCorrectText);
      expect([...shuffledQ.options].sort()).toEqual([...originalQ.options].sort());
    });
  });

  it('jest powtarzalne dla tego samego ziarna RNG', () => {
    const sample = quizQuestions.gospel[0];
    const runA = shuffleQuizOptions(sample, createSeededRng(12345));
    const runB = shuffleQuizOptions(sample, createSeededRng(12345));

    expect(runA).toEqual(runB);
  });

  it('potrafi wygenerować inną kolejność opcji dla różnych ziaren i obsługuje zduplikowane teksty przez originalIndex', () => {
    const sample = quizQuestions.gospel[0];
    const orders = new Set<string>();
    for (let seed = 1; seed <= 10; seed++) {
      orders.add(shuffleQuizOptions(sample, createSeededRng(seed)).options.join('|'));
    }
    expect(orders.size).toBeGreaterThan(1);

    const customQuestion = {
      id: 999,
      question: 'Pytanie testowe',
      options: ['Opcja A', 'Opcja B', 'Opcja C', 'Opcja D'],
      correctAnswerIndex: 2,
      explanation: 'Wyjaśnienie',
      biblicalContext: 'Rdz 1, 1',
    };
    const shuffledCustom = shuffleQuizOptions(customQuestion, createSeededRng(7));
    expect(shuffledCustom.options[shuffledCustom.correctAnswerIndex]).toBe('Opcja C');
  });
});
