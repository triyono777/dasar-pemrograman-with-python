import type { AssessmentQuestion } from '../types';

export type PresentedAssessmentQuestion = AssessmentQuestion & { optionOrder: number[] };

function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const shuffled = [...values];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function prepareAssessment(
  questions: readonly AssessmentQuestion[],
  random: () => number = Math.random,
): PresentedAssessmentQuestion[] {
  return shuffle(questions, random).map(question => ({
    ...question,
    // Keep original indexes in saved answers so scoring and old reviews have the same meaning.
    optionOrder: shuffle(question.options.map((_, index) => index), random),
  }));
}
