import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {levels,CAMPAIGN_REVISION} from '../packages/core/catalog';
import {cleared,type Move} from '../packages/core/index';
import {initialPosition,replayLevel,solveLevel,applyAction,validateLevel,legalActions} from '../packages/core/adventure';
import proof from '../config/campaign-100-proof.json';

export function auditCampaign(){
 const source=readFileSync(new URL('../../level-design/hard-100-design-2026-12-05/design-data.json',import.meta.url),'utf8'),design=JSON.parse(source);
 assert.equal(createHash('sha256').update(source).digest('hex'),proof.designSha256,'设计来源校验');
 assert.equal(design.version,proof.designVersion);assert.equal(levels.length,100);
 let steps=0,stoneChecks=0,states=0;
 for(const [i,l] of levels.entries()){
  const stage=design.levels[i].stages[0],e=proof.levels[i];
  assert.equal(design.levels[i].stages.length,1);assert.equal(l.id,i+1);assert.equal(l.revision,CAMPAIGN_REVISION);validateLevel(l);
  for(const key of ['board','rows','cols','stones','ice','magnets','portals','gates','arrows','bridges','solution','optimalSteps','optimalProven'] as const)assert.deepEqual(l[key],stage[key],`${l.id} ${key} 与v5一致`);
  assert.equal(e.optimalSteps,l.optimalSteps);assert(l.optimalProven);assert.equal(l.solution!.length,l.optimalSteps);assert.equal(l.twoStarMax,l.optimalSteps+2);
  let p=initialPosition(l);
  for(const m of l.solution!){
   assert(legalActions(l,p).some(a=>a.kind===m.kind&&(a.from===m.from&&a.to===m.to||m.kind==='magnet'&&a.from===m.to&&a.to===m.from)));
   const hint=solveLevel(l,p);assert.equal(hint.status,'solved');if(hint.status==='solved')assert(cleared(hint.moves.reduce((p,m)=>applyAction(l,p,m),p).board));
   p=applyAction(l,p,m);states++;
  }
  assert(cleared(p.board));steps+=l.solution!.length;
  if(l.id<=2){assert.equal(e.stoneTests.length,0);assert.equal(l.optimalSteps,l.id===1?2:7);continue;}
  assert.equal(l.rows,5);assert.equal(l.cols,5);assert.equal(l.stones!.length,1);assert.equal(e.stoneTests.length,1);assert(l.optimalSteps>=14&&l.optimalSteps<=18);
  for(let j=0;j<5;j++){assert(l.board.slice(j*5,j*5+5).some(Boolean));assert(l.board.some((v,k)=>v&&k%5===j));}
  for(const edge of [l.board.slice(0,5),l.board.slice(20),l.board.filter((_,k)=>k%5===0),l.board.filter((_,k)=>k%5===4)])assert(edge.filter(Boolean).length>=2);
  for(const test of e.stoneTests){
   assert(l.stones!.includes(test.cell));assert(test.cell%5>0&&test.cell%5<4&&test.cell>=5&&test.cell<20);
   const noStone={...l,stones:l.stones!.filter(c=>c!==test.cell)};validateLevel(noStone);
   assert.equal(test.solution.length,test.routeLength);assert(test.routeLength<l.optimalSteps);assert(cleared(replayLevel(noStone,test.solution as Move[]).board));stoneChecks++;
  }
 }
 assert.equal(steps,1558);assert.equal(stoneChecks,98);
 return {levels:levels.length,steps,states,stoneChecks,designVersion:proof.designVersion};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(JSON.stringify(auditCampaign(),null,2)+'\n最优步数沿用v5离线证明；本次验证设计一致性、全状态合法回放及逐石移除的更短路线。');
