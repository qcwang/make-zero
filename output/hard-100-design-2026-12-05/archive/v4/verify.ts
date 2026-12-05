import fs from 'node:fs';
import assert from 'node:assert/strict';
import {initialPosition,applyAction,legalActions,positionKey,validateLevel} from '../../code/packages/core/adventure';
import {cleared} from '../../code/packages/core/index';
import {experienced,mechanicsFor} from '../../code/apps/wechat/src/tutorials';
const dir=new URL('./',import.meta.url);
const data=JSON.parse(fs.readFileSync(new URL('design-data.json',dir),'utf8'));
const baseline=JSON.parse(fs.readFileSync(new URL('archive/v3/design-data.json',dir),'utf8'));
assert.equal(data.version,'hard-100-proposal-v4');
assert.equal(data.levels.length,100);
assert.deepEqual(data.levels.slice(0,2),baseline.levels.slice(0,2),'两关引导应保持不变');
assert.equal(new Set(data.levels.map((l:any)=>l.sourceIds[0])).size,100);
let moves=0,stages=0,pureMoves=0,greedyTrials=0;
for(const [i,l] of data.levels.entries()){
 assert.equal(l.id,i+1);assert.equal(l.stages.length,1);
 const s=l.stages[0];stages++;validateLevel(s);
 assert.equal(l.optimalSteps,s.optimalSteps);assert.equal(s.solution.length,s.optimalSteps);assert(s.optimalProven);
 assert.deepEqual(l.sourceIds,baseline.levels[i].sourceIds);
 if(l.id>=3){
  assert.equal(l.kind,'challenge');assert.equal(s.rows,5);assert.equal(s.cols,5);
  assert(l.optimalSteps>=baseline.levels[i].optimalSteps+2);
  assert.equal(l.changes.stepIncrease,l.optimalSteps-baseline.levels[i].optimalSteps);
  assert.equal(l.measurement.greedyWins,0);assert.equal(l.measurement.greedyTrials,128);greedyTrials+=128;
  assert.equal(s.greedyWins,0);assert.equal(s.greedyTrials,128);
 }
 let p=initialPosition(s),used=new Set<string>(),pure=0,run=0,maxRun=0;
 assert.equal(s.states.length,s.solution.length+1);assert.equal(positionKey(p),positionKey(s.states[0]));
 for(const [j,m] of s.solution.entries()){
  assert(legalActions(s,p).some(a=>a.from===m.from&&a.to===m.to&&a.kind===m.kind));
  const next=applyAction(s,p,m),effects=experienced(s,p,m,cleared(next.board));effects.forEach(k=>used.add(k));
  assert.deepEqual(s.steps[j].effects,effects);
  const walk=!m.kind&&!p.board[m.to]&&!effects.some(k=>['portal','gate','bridge'].includes(k));
  if(walk){pure++;maxRun=Math.max(maxRun,++run);}else run=0;
  p=next;assert.equal(positionKey(p),positionKey(s.states[j+1]));moves++;
 }
 assert(cleared(p.board));
 if(l.id>=3){
  assert.equal(pure,s.pureMoves);assert.equal(maxRun,s.maxConsecutiveWalk);assert(pure/s.optimalSteps<=.25);assert(maxRun<=2);
  for(const k of mechanicsFor(s))assert(used.has(k),`${l.id} ${k}未参与最优路线`);
  pureMoves+=pure;
 }
}
assert.equal(data.stats.totalSteps,moves);assert.equal(data.stats.greedyTrials,greedyTrials);assert.equal(data.stats.pureMoves,pureMoves);
fs.writeFileSync(new URL('validation.json',dir),JSON.stringify({result:'PASS',version:data.version,levels:100,stages,moves,strengthened:98,challengeSteps:[data.stats.beforeChallengeSteps,data.stats.afterChallengeSteps],greedyWins:0,greedyTrials,pureMoves,checks:['两关引导与v3完全一致','每关只有一张棋盘','98个挑战关最优步数至少增加2步','全部路线由游戏引擎合法回放归零','逐步状态和机关效果一致','所有机关类别参与路线','空走比例不超过25%且连续最多2步','来源关号保持且无重复']},null,2));
console.log(`PASS 100关 / ${moves}步回放 / 98个挑战关逐一加强。`);
