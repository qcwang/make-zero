import {readFile,writeFile} from 'node:fs/promises';
import originals from '../packages/core/levels-original.json';
import {cleared,type Move} from '../packages/core/index';
import {initialPosition,applyAction,legalActions,solveLevel,positionKey} from '../packages/core/adventure';
import {strengthen,lessons,target,type Puzzle} from './difficulty-design';

function greedy(l:Puzzle){
 let wins=0;
 for(let seed=1;seed<=6;seed++){
  let p=initialPosition(l),rng=seed*997;const seen=new Set([positionKey(p)]);
  for(let turn=0;turn<Math.min(45,l.solution.length*2+8);turn++){
   const choices=legalActions(l,p).map(m=>{const next=applyAction(l,p,m);rng=(Math.imul(rng,1664525)+1013904223)>>>0;return {next,key:positionKey(next),rank:(p.board.filter(Boolean).length-next.board.filter(Boolean).length)*20+(p.board.reduce((a,b)=>a+b,0)-next.board.reduce((a,b)=>a+b,0))*.5+rng/4294967296};}).filter(x=>!seen.has(x.key)).sort((a,b)=>b.rank-a.rank);
   if(!choices.length)break;p=choices[0].next;seen.add(choices[0].key);if(cleared(p.board)){wins++;break;}if(p.board.filter(Boolean).length===1)break;
  }
 }
 return wins;
}
const only=process.argv[2]?.split(',').map(Number);
const recipes:Record<number,{seed:number;solution:Move[];independent:boolean}>=only?JSON.parse(await readFile(new URL('../config/difficulty-recipes.json',import.meta.url),'utf8')):{},report:any[]=only?JSON.parse(await readFile(new URL('../config/difficulty-audit.json',import.meta.url),'utf8')):[];
for(const raw of originals){
 if(only&&!only.includes(raw.id))continue;
 const original=raw as Puzzle;
 if(lessons.has(raw.id)){recipes[raw.id]={seed:0,solution:original.solution,independent:true};report.push({id:raw.id,lesson:true,before:original.solution.length,after:original.solution.length});continue;}
 let best:{l:Puzzle;rank:number;independent:boolean;greedy:number;visited:number}|undefined;
 for(let attempt=1;attempt<=14;attempt++){
  const l=strengthen(original,raw.id*1009+attempt*7919),found=solveLevel(l,undefined,{useReference:false,maxStates:4000,timeoutMs:250});
  if(found.status==='solved'&&found.moves.length<l.solution.length)l.solution=found.moves;
  const wins=greedy(l),t=target(l.id);let p=initialPosition(l),pure=0,consecutive=0,maxConsecutive=0;
  for(const m of l.solution){const next=applyAction(l,p,m),effect=m.kind==='magnet'||p.board[m.to]||l.portals?.some(pair=>pair.includes(m.to))||(next.openGates?.length??0)!==(p.openGates?.length??0)||(next.collapsedBridges?.length??0)!==(p.collapsedBridges?.length??0);if(effect)consecutive=0;else{pure++;consecutive++;maxConsecutive=Math.max(maxConsecutive,consecutive);}p=next;}
  // Prefer a measurable increase and fewer automatic equal-pair wins. Unknown search
  // is never treated as proof of difficulty, nor used to enlarge a three-star budget.
  const rank=Math.min(l.solution.length,t.floor+4)*3-wins*2-Math.max(0,l.solution.length-(t.floor+10))*2+(found.status==='solved'?12:0)-Math.max(0,pure/l.solution.length-.35)*60-Math.max(0,maxConsecutive-3)*8;
  if(!best||rank>best.rank)best={l,rank,independent:found.status==='solved',greedy:wins,visited:found.visited};
 }
 const chosen=best!,l=chosen.l;
 recipes[l.id]={seed:l.seed,solution:l.solution,independent:chosen.independent};
 const entry={id:l.id,before:original.solution.length,after:l.solution.length,count:l.board.filter(Boolean).length,size:l.cols,greedyWins:chosen.greedy,independent:chosen.independent,visited:chosen.visited};if(only)report[l.id-1]=entry;else report.push(entry);
 console.log(`${l.id}: ${original.solution.length} → ${l.solution.length}, greedy ${chosen.greedy}/6, independent ${chosen.independent}`);
 // Checkpoint makes authoring resumable and exposes measured results during long runs.
 if(l.id%10===0){await writeFile(new URL('../config/difficulty-recipes.json',import.meta.url),JSON.stringify(recipes,null,2)+'\n');await writeFile(new URL('../config/difficulty-audit.json',import.meta.url),JSON.stringify(report,null,2)+'\n');}
}
await writeFile(new URL('../config/difficulty-recipes.json',import.meta.url),JSON.stringify(recipes,null,2)+'\n');
await writeFile(new URL('../config/difficulty-audit.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
