import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ASSESSMENT_QUESTIONS } from '../data/assessments';
import { gradeAssessment } from './gamification';
import { prepareAssessment } from './assessmentShuffle';

test('a new attempt shuffles questions and options independently without changing the bank', () => {
  const questions = ASSESSMENT_QUESTIONS.slice(0, 6);
  const before = structuredClone(questions);
  const shuffled = prepareAssessment(questions, () => 0);
  const another = prepareAssessment(questions, () => 0.99);
  assert.notDeepEqual(shuffled.map(q => q.id), another.map(q => q.id));
  assert.deepEqual(shuffled.map(q => q.id).sort(), questions.map(q => q.id).sort());
  for (const q of shuffled) {
    assert.notDeepEqual(q.optionOrder, q.options.map((_, i) => i));
    assert.deepEqual([...q.optionOrder].sort((a, b) => a - b), q.options.map((_, i) => i));
  }
  assert.deepEqual(questions, before);
});

test('grading and review retain original answer indexes even after their display positions change', () => {
  const questions = prepareAssessment(ASSESSMENT_QUESTIONS.slice(0, 6), () => 0);
  const selectedIndices = Object.fromEntries(questions.map(q => {
    const displayIndex = q.optionOrder.indexOf(q.correctIndex);
    assert.notEqual(displayIndex, q.correctIndex);
    return [q.id, q.optionOrder[displayIndex]];
  }));
  delete selectedIndices[questions[0].id];
  const attempt = gradeAssessment({
    id: 'test', mode: 'cepat', title: 'Tes', questions, selectedIndices,
    durationSeconds: 5, completedAt: '2026-12-11T00:00:00Z',
  });
  assert.equal(attempt.correctCount, 5);
  assert.equal(attempt.answers[0].selectedIndex, -1);
  for (const answer of attempt.answers.slice(1)) {
    const original = ASSESSMENT_QUESTIONS.find(q => q.id === answer.questionId)!;
    assert.equal(original.options[answer.selectedIndex], original.options[original.correctIndex]);
    assert.equal(answer.isCorrect, true);
  }
});
