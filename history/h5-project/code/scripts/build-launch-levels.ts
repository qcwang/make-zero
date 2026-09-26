import { readFile,writeFile } from 'node:fs/promises';
import { candidate,launchConfig,teachingLevels } from '../packages/core/generator';
import { solve,RULES_VERSION } from '../packages/core/index';
const file=new URL('../packages/core/levels.json',import.meta.url);
const existing=JSON.parse(await readFile(file,'utf8'));
if(existing.some((l:{id:number})=>l.id>30))throw Error('已有扩展关卡，禁止首发重建覆盖；请使用 levels:build-expansion 校验扩展内容');
const levels=teachingLevels(),seen=new Set(levels.map(l=>l.board.join()));
for(let seed=1;levels.length<30 && seed<50000;seed++) {
  const target=levels.length<5?3:levels.length<10?4:levels.length<15?5:levels.length<20?6:levels.length<25?7:8;
  const c=candidate(seed,launchConfig(target));
  if(seen.has(c.board.join()))continue;
  const result=solve(c.board,{maxStates:500000,timeoutMs:4000});
  if(result.status!=='solved'||result.moves.length!==target)continue;
  const id=levels.length+1;
  levels.push({id,revision:1,rulesVersion:RULES_VERSION,board:c.board,rows:3,cols:3,optimalSteps:target,twoStarMax:target+2,title:['轻轻相减','挪一步，再相遇','位置的秘密','换个顺序','慢慢推敲','零的尽头'][Math.min(5,Math.floor((id-1)/5))],orderNo:id,solution:result.moves,seed,generationRuleId:'launch',generationRuleVersion:target,generatorVersion:'reverse-v1'});
  seen.add(c.board.join());console.log(`关卡${id}：${target}步 / seed ${seed}`);
}
if(levels.length!==30)throw Error('生成预算不足');
await writeFile(new URL('../packages/core/levels.json',import.meta.url),JSON.stringify(levels,null,2)+'\n');
