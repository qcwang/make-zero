import fs from 'node:fs';import assert from 'node:assert/strict';
import {initialPosition,applyAction,positionKey} from '../../code/packages/core/adventure';
import {cleared} from '../../code/packages/core/index';
const data=JSON.parse(fs.readFileSync(new URL('design-data.json',import.meta.url),'utf8'));
assert.equal(data.levels.length,100);assert.deepEqual(data.levels[0].sourceIds,[2]);assert.deepEqual(data.levels[1].sourceIds,[3]);
const selected=data.ranking.filter((r:any)=>r.selected),excluded=data.ranking.filter((r:any)=>!r.selected);
assert.equal(selected.length,98);assert.equal(excluded.length,98);assert.equal(new Set(selected.map((x:any)=>x.sourceId)).size,98);
assert(Math.min(...selected.map((r:any)=>r.score))>=Math.max(...excluded.map((r:any)=>r.score)));
let moves=0,stages=0;
for(const [i,l] of data.levels.entries()){
 assert.equal(l.id,i+1);assert.equal(l.stages.length,1);assert.equal(l.optimalSteps,l.stages.reduce((n:number,s:any)=>n+s.optimalSteps,0));
 if(l.id>=3){assert.equal(l.kind,'challenge');assert.equal(l.stages.length,1);assert(l.optimalSteps>=10);assert(l.sourceIds[0]>=5);if(i>2)assert(l.selectionScore>=data.levels[i-1].selectionScore);}
 for(const s of l.stages){stages++;assert(s.optimalProven);let p=initialPosition(s);assert.equal(positionKey(p),positionKey(s.states[0]));for(const [j,m] of s.solution.entries()){p=applyAction(s,p,m);assert.equal(positionKey(p),positionKey(s.states[j+1]));moves++;}assert(cleared(p.board));assert.equal(s.solution.length,s.optimalSteps);}
}
assert.equal(stages,100);fs.writeFileSync(new URL('validation.json',import.meta.url),JSON.stringify({result:'PASS',levels:100,stages,moves,candidates:196,selected:98,excluded:98,checks:['单棋盘引导来源','98关精确取最高分','全部最优路线原引擎回放','100张棋盘状态逐步一致','挑战关按综合难度递进','原关来源无重复']},null,2));console.log(`PASS 100关 / ${stages}幕 / ${moves}步回放，最高分98关准确入选。`);
