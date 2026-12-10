import test from 'node:test';
import assert from 'node:assert/strict';
import { ASSESSMENT_QUESTIONS } from './assessments';
import { CURRICULUM_MODULES } from './curriculum';
import { MODULE_ANIMATIONS } from './moduleAnimations';
import { EXTRA_ASSESSMENTS, EXTRA_CHECKPOINTS } from './practiceQuestions';
import { gradeAssessment } from '../engine/gamification';

test('all 13 modules gain one prediction, 2 checkpoints and 4 assessed items', () => {
 assert.equal(EXTRA_ASSESSMENTS.length,52);
 assert.equal(new Set(ASSESSMENT_QUESTIONS.map(q=>q.id)).size,ASSESSMENT_QUESTIONS.length);
 for(const m of CURRICULUM_MODULES){
  assert.equal(EXTRA_CHECKPOINTS[m.id].length,2);
  const q=ASSESSMENT_QUESTIONS.filter(q=>q.moduleId===m.id);
  assert.equal(q.length,6);
  assert.equal(m.checkpoints.length,4);
  const scene=MODULE_ANIMATIONS[m.id].filter(s=>s.prediction);
  assert.equal(scene.length,1);
  const pred=scene[0].prediction!;
  assert.equal(pred.options[pred.answer],scene[0].steps.at(-1)?.output?.join(' lalu '));
  for(const item of [...q,...m.checkpoints]){
   assert.equal(new Set(item.options).size,item.options.length);
   assert.ok(item.options[item.correctIndex] && item.explanation);
  }
  const answer=Object.fromEntries(q.map(item=>[item.id,item.correctIndex]));
  const attempt=gradeAssessment({id:'test-'+m.id,mode:'modul',title:m.title,questions:q,selectedIndices:answer,durationSeconds:15,completedAt:'2026-12-10T00:00:00Z'});
  assert.equal(attempt.score,100);
  assert.equal(attempt.totalQuestions,6);
 }
});
