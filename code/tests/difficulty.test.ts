import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels,originalLevels,legacyLevels,scoreFor,levelRevision,betterScore} from '../packages/core/catalog';
import {decodeSave,fresh} from '../apps/wechat/src/store';
import {auditCampaign} from '../scripts/verify-levels';

test('100关严格对应v5设计；1558步合法通关，98块内部石块均阻挡更短路线',()=>{
 assert.deepEqual(auditCampaign(),{levels:100,steps:1558,states:1558,stoneChecks:98,designVersion:'hard-100-proposal-v5'});
});
test('旧布局解析独立保留到200关；新主线拒绝旧分数和旧路径',()=>{
 for(const old of [...originalLevels,...legacyLevels])assert.deepEqual(levelRevision(old.id,old.revision),old);
 for(const l of levels)assert.deepEqual(levelRevision(l.id,4),l);
 assert.equal(levelRevision(101,4),undefined);assert.equal(levelRevision(1,999),undefined);
 const save=fresh();save.progress[1]=scoreFor(originalLevels[0],1);assert.throws(()=>decodeSave(save));
 save.progress={};save.runs[1]={levelId:1,revision:1,moves:[]};assert.throws(()=>decodeSave(save));
 save.runs={};save.progress[1]=scoreFor(levels[0],2);decodeSave(save);save.progress[1].steps=1;assert.throws(()=>decodeSave(save));
});
test('新关卡评分按新门槛，重玩较差成绩不覆盖最佳',()=>{
 for(const l of levels){const best=scoreFor(l,l.optimalSteps);assert.equal(best.stars,3);assert.equal(best.revision,4);assert.equal(scoreFor(l,l.optimalSteps+2).stars,2);assert.equal(scoreFor(l,l.optimalSteps+3).stars,1);assert(!betterScore(l.id,scoreFor(l,l.optimalSteps+3),best));}
});
