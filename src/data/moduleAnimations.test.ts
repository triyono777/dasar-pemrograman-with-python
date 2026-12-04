import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import { MODULE_ANIMATIONS } from './moduleAnimations';
import { CURRICULUM_MODULES } from './curriculum';

test('all modules have coherent, replayable scenarios',()=>{
  assert.equal(Object.keys(MODULE_ANIMATIONS).length,13);
  for(const module of CURRICULUM_MODULES){
    const scenarios=MODULE_ANIMATIONS[module.id];
    assert.ok(scenarios.length>=2,'module '+module.id);
    assert.equal(new Set(scenarios.map(s=>s.id)).size,scenarios.length);
    for(const scenario of scenarios){
      const lines=scenario.code.split('\n');
      let seen:string[]=[];
      assert.ok(scenario.steps.length>=4);
      assert.ok(scenario.check.answer>=0 && scenario.check.answer<scenario.check.options.length);
      for(const frame of scenario.steps){
        assert.ok(frame.line>=1 && frame.line<=lines.length && lines[frame.line-1].trim(),scenario.id+' '+frame.line);
        assert.ok(frame.lanes.length===3 && frame.lanes.every(l=>l.nodes.length));
        assert.ok(frame.activeLane===undefined || (frame.activeLane>=0 && frame.activeLane<frame.lanes.length));
        const output=frame.output ?? [];
        assert.deepEqual(output.slice(0,seen.length),seen,scenario.id+': output cannot disappear');
        seen=output;
      }
    }
  }
});

test('return, print, and the exception handler stay separate',()=>{
  const explicit=MODULE_ANIMATIONS[6][0].steps;
  assert.equal(explicit[4].line,3);
  assert.equal(explicit[4].lanes[2].nodes[0].value,'85000.0');
  assert.equal(explicit[4].output,undefined);
  assert.deepEqual(explicit[6].output,['Total bayar: 85000.0']);
  const implicit=MODULE_ANIMATIONS[6].find(s=>s.id==='print')!.steps;
  assert.equal(implicit[3].lanes[2].nodes[0].value,'None');
  assert.deepEqual(implicit[3].output,['85000']);
  const failure=MODULE_ANIMATIONS[13].find(s=>s.id==='except')!.steps;
  assert.equal(failure[1].line,3);
  assert.equal(failure[1].output,undefined);
  assert.equal(failure[2].line,5);
  assert.deepEqual(failure[2].output,['Pembagi nol']);
  assert.deepEqual(failure[3].output,['Pembagi nol','Selesai']);
});

test('final console snapshots agree with CPython', {skip: process.env.CHECK_PYTHON !== '1'}, ()=>{
  for (const scenarios of Object.values(MODULE_ANIMATIONS)) {
    for (const scenario of scenarios) {
      const python=spawnSync('python3',['-I','-S','-c',scenario.code],{encoding:'utf8',timeout:1500});
      assert.ifError(python.error);
      if(scenario.id==='interpreter'){
        assert.equal(python.status,1);
        assert.match(python.stderr,/ZeroDivisionError/);
      } else {
        assert.equal(python.status,0,scenario.id+': '+python.stderr);
      }
      const observed=python.stdout.trimEnd();
      assert.equal(observed, (scenario.steps.at(-1)?.output ?? []).join('\n'),scenario.id);
    }
  }
});
