import type { QuizQuestion } from '../data/quizData';

/**
 * Deterministyczny generator liczb pseudolosowych (Mulberry32) do testów jednostkowych i integracyjnych.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Tasuje opcje odpowiedzi jednego pytania quizowego (Fisher-Yates),
 * zachowując dokładne przypisanie poprawnej odpowiedzi na podstawie pierwotnego indeksu.
 */
export function shuffleQuizOptions(
  question: QuizQuestion,
  rng: () => number = Math.random
): QuizQuestion {
  const indexed = question.options.map((text, originalIndex) => ({ text, originalIndex }));

  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const temp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = temp;
  }

  const newCorrectAnswerIndex = indexed.findIndex(
    (entry) => entry.originalIndex === question.correctAnswerIndex
  );

  return {
    ...question,
    options: indexed.map((entry) => entry.text),
    correctAnswerIndex: newCorrectAnswerIndex === -1 ? 0 : newCorrectAnswerIndex,
  };
}

/**
 * Zwraca nową tablicę pytań z przetasowanymi opcjami odpowiedzi.
 */
export function shuffleQuizQuestions(
  questions: readonly QuizQuestion[],
  rng: () => number = Math.random
): QuizQuestion[] {
  return questions.map((question) => shuffleQuizOptions(question, rng));
}
