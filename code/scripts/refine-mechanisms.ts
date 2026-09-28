import {writeFile} from 'node:fs/promises';
import originals from '../packages/core/levels-original.json';
import source from '../config/difficulty-recipes.json';
import {strengthen,lessons,target,type Puzzle} from './difficulty-design';
import {initialPosition,applyAction,solveLevel} from '../packages/core/adventure';
import {experienced} from '../apps/wechat/src/tutorials';
import type {Move} from '../packages/core/index';
const recipes=source as Record<string,{seed:number;solution:Move[];independent:boolean}>;
function metrics(l:Puzzle){let p=initialPosition(l),pure=0,consecutive=0,maxRun=0;const used=new Set<string>();for(const m of l.solution){const n=applyAction(l,p,m),kinds=experienced(l,p,m,false);kinds.forEach(k=>used.add(k));const effect=m.kind==='magnet'||p.board[m.to]||kinds.some(k=>['portal','gate','bridge'].includes(k));if(effect)consecutive=0;else{pure++;maxRun=Math.max(maxRun,++consecutive);}p=n;}return {used,pure:pure/l.solution.length,maxRun};}
for(const raw of originals){
 if(lessons.has(raw.id))continue;const original=raw as Puzzle,recipe=recipes[raw.id],current=strengthen(original,recipe.seed);current.solution=recipe.solution;
 const expected=metrics(original).used,actual=metrics(current);
 if([...expected].every(k=>actual.used.has(k)))continue;
 let best:Puzzle|undefined,rank=-Infinity;
 for(let attempt=1;attempt<=80;attempt++){
  const l=strengthen(original,raw.id*1009+attempt*7919),result=solveLevel(l,undefined,{useReference:false,maxStates:12000,timeoutMs:700});
  if(result.status!=='solved')continue;if(result.moves.length<l.solution.length)l.solution=result.moves;
  const m=metrics(l);if(m.pure>.4||m.maxRun>3||[...expected].some(k=>!m.used.has(k)))continue;
  const score=Math.min(l.solution.length,target(l.id).floor+4)-m.pure*2;
  if(score>rank){best=l;rank=score;}
 }
 if(!best)throw Error(`${raw.id} has no accepted mechanism recipe`);
 recipes[raw.id]={seed:best.seed,solution:best.solution,independent:true};console.log(`${raw.id}: mechanisms restored, ${best.solution.length} steps`);
 await writeFile(new URL('../config/difficulty-recipes.json',import.meta.url),JSON.stringify(recipes,null,2)+'\n');
}
