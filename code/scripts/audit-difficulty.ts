import {writeFile} from 'node:fs/promises';
import {levels,originalLevels} from '../packages/core/catalog';
import {initialPosition,applyAction} from '../packages/core/adventure';
import {experienced} from '../apps/wechat/src/tutorials';
import {lessons} from './difficulty-design';
const rows=levels.map(l=>{
 let p=initialPosition(l),pure=0,consecutive=0,maxRun=0,collisions=0;const uses=new Set<string>();
 for(const m of l.solution!){const kinds=experienced(l,p,m,false);kinds.forEach(k=>uses.add(k));if(p.board[m.to])collisions++;
  if(m.kind==='magnet'||p.board[m.to]||kinds.some(k=>['portal','gate','bridge'].includes(k)))consecutive=0;else{pure++;maxRun=Math.max(maxRun,++consecutive);}p=applyAction(l,p,m);
 }
 return {id:l.id,lesson:lessons.has(l.id),before:originalLevels[l.id-1].solution!.length,after:l.solution!.length,size:l.cols,count:l.board.filter(Boolean).length,pureMoves:pure,maxConsecutiveWalk:maxRun,collisions,mechanicsUsed:[...uses]};
});
await writeFile(new URL('../config/difficulty-audit.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');
for(let start=0;start<200;start+=20){const part=rows.slice(start,start+20),sum=(key:'before'|'after')=>part.reduce((s,r)=>s+r[key],0);console.log(`${start+1}–${start+20}: ${(sum('before')/20).toFixed(1)} → ${(sum('after')/20).toFixed(1)} 步`);}
console.log(`改进 ${rows.filter(r=>!r.lesson).length} 关；保留 ${rows.filter(r=>r.lesson).length} 个基础/教学关；纯搬运 ${(100*rows.reduce((s,r)=>s+r.pureMoves,0)/rows.reduce((s,r)=>s+r.after,0)).toFixed(1)}%；参考总步数 ${rows.reduce((s,r)=>s+r.after,0)}。`);
