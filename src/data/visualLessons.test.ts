import assert from 'node:assert/strict';
import test from 'node:test';
import { VISUAL_LESSONS } from './visualLessons';
import { CURRICULUM_MODULES } from './curriculum';

test('all 13 lessons have readable illustrations and three-step examples',()=>{
  assert.equal(Object.keys(VISUAL_LESSONS).length,CURRICULUM_MODULES.length);
  let total=0;
  for(const {id} of CURRICULUM_MODULES){
    const v=VISUAL_LESSONS[id];
    assert.ok(v.title && v.question && v.terms.length>=2);
    assert.ok(v.quiz.correct>=0 && v.quiz.correct<v.quiz.options.length);
    for(const c of v.cases){
      total++;
      assert.equal(c.steps.length,3);
      for(const frame of c.steps){
        assert.ok(frame.explain.length>20 && frame.art.length>=1);
        if(frame.plot?.kind==='bars'){
          const max=frame.plot.max;
          assert.ok(max>0);
          for(const [,value] of frame.plot.bars){
            assert.ok(Number.isFinite(value) && value>=0 && value<=max);
          }
        }
      }
    }
  }
  assert.equal(total,29);
});

test('module 06 illustrates different inputs, the same rule, and different returned totals',()=>{
  const [plain,extra]=VISUAL_LESSONS[6].cases;
  assert.equal(plain.steps[1].title,extra.steps[1].title);
  assert.equal(plain.steps[2].art[1][2],'Rp10.000');
  assert.equal(extra.steps[2].art[1][2],'Rp14.000');
});
