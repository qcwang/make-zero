import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {validateLevel,replayLevel,ADVENTURE_RULES} from '../packages/core/adventure';
import {cleared,type Level} from '../packages/core/index';
const source=new URL('../../level-design/hard-100-design-2026-12-05/design-data.json',import.meta.url);
const text=readFileSync(source,'utf8'),design=JSON.parse(text);
assert.equal(design.version,'hard-100-proposal-v5');assert.equal(design.levels.length,100);
const keys=['board','rows','cols','stones','ice','magnets','portals','gates','arrows','bridges','solution'] as const;
const levels:Level[]=design.levels.map((entry:any,i:number)=>{
 assert.equal(entry.id,i+1);assert.equal(entry.stages.length,1);const s=entry.stages[0];assert(s.optimalProven);
 const level:Level={id:entry.id,revision:4,rulesVersion:ADVENTURE_RULES,orderNo:entry.id,title:entry.title,chapter:s.chapter,optimalSteps:s.optimalSteps,twoStarMax:s.optimalSteps+2,optimalProven:true,...Object.fromEntries(keys.map(k=>[k,s[k]]))} as Level;
 level.lesson=entry.id<=2?'先算差值，再让相同数字归零':'观察差值、落点和内部障碍';
 validateLevel(level);assert(cleared(replayLevel(level,level.solution!).board));assert.equal(level.solution!.length,level.optimalSteps);
 if(entry.id>2){assert.equal(level.stones!.length,1);assert(level.stones!.every(c=>c%5>0&&c%5<4&&Math.floor(c/5)>0&&Math.floor(c/5)<4));}
 return level;
});
writeFileSync(new URL('../packages/core/levels.json',import.meta.url),JSON.stringify(levels,null,2)+'\n');
writeFileSync(new URL('../config/campaign-100-proof.json',import.meta.url),JSON.stringify({designVersion:design.version,designSha256:createHash('sha256').update(text).digest('hex'),revision:4,levels:design.levels.map((l:any)=>({id:l.id,sourceIds:l.sourceIds,optimalSteps:l.optimalSteps,previousOptimalSteps:l.baseline?.optimalSteps,stoneTests:l.stages[0].stoneAudit?.individual??[]}))},null,2)+'\n');
console.log('已导入 v5 的100张单棋盘；保留98条逐石去除验证路线。');
