import type {Level,Move} from '../packages/core/index';
import {applyAction,initialPosition,positionKey,replayLevel} from '../packages/core/adventure';
export type Puzzle=Level&{solution:Move[];intent:string;referenceSteps:number;seed:number};
// Short lessons remain deliberate breathers. Later revisits must stand on their own.
export const lessons=new Set([1,2,3,4,5,11,16,17,31,33,34,46,47,48,57,76,78,101,104,109,131,132,135,146]);
export function target(id:number){
 const chapter=Math.floor((id-1)/20),peak=id%10===0,breather=id%10===5;
 return {count:Math.min(16,6+chapter+(peak?2:0)-(breather?1:0)),floor:Math.min(16,3+chapter+(peak?2:0)-(breather?1:0)),splits:id<61?1:2,walls:id<21?1:id<61?2:id<111?4:6};
}
function resize(l:Puzzle,size:number){
 if(size===l.cols)return;
 const old=l.cols,barrier=new Set([...(l.stones??[]),...(l.gates??[]).map(g=>g.door),...(l.bridges??[])]);
 const dividingColumns=Array.from({length:old},(_,c)=>c).filter(c=>Array.from({length:old},(_,r)=>r*old+c).every(i=>barrier.has(i)));
 const map=(i:number)=>Math.floor(i/old)*size+i%old,board=Array(size*size).fill(0);l.board.forEach((v,i)=>board[map(i)]=v);
 l.board=board;l.rows=l.cols=size;
 for(const key of ['ice','magnets','stones','bridges'] as const)l[key]=l[key]?.map(map)??[];
 for(const c of dividingColumns)for(let r=old;r<size;r++)l.stones!.push(r*size+c);
 l.portals=l.portals?.map(p=>p.map(map))??[];l.gates=l.gates?.map(g=>({switch:map(g.switch),door:map(g.door)}))??[];
 l.arrows=l.arrows?.map(a=>({...a,cell:map(a.cell)}))??[];l.solution=l.solution.map(m=>({...m,from:map(m.from),to:map(m.to)}));
}
/** Reversible arithmetic decomposition: every added digit has a proven role in the
 * authored route. Empty relocation changes spatial decisions without inflating a path
 * with loops. A seeded recipe produces identical content on every build. */
export function strengthen(original:Puzzle,seed:number):Puzzle{
 const l=structuredClone(original);if(lessons.has(l.id))return l;
 let rng=seed>>>0;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296;};
 const t=target(l.id);resize(l,Math.max(l.cols,l.id>=161&&l.id%10!==5?5:l.id>=61?4:l.id>=21?3:2));
 const neighbors=(i:number)=>[i-l.cols,i+1,i+l.cols,i-1].filter(j=>j>=0&&j<l.board.length&&Math.abs(i%l.cols-j%l.cols)+Math.abs(Math.floor(i/l.cols)-Math.floor(j/l.cols))===1);
 const ground=new Set([...(l.portals??[]).flat(),...(l.gates??[]).flatMap(g=>[g.switch,g.door]),...(l.bridges??[]),...(l.arrows??[]).map(a=>a.cell)]);
 const forbidden=new Set([...(l.stones??[]),...ground]);
 // Preserve all mechanisms and avoid an initial equal-magnet shortcut by preferring their decomposition.
 let count=l.board.filter(Boolean).length;const maxCount=Math.min(Math.max(t.count,Math.min(16,count+(l.id>60?1:0))),l.board.length-forbidden.size-1);
 const seen=new Set([positionKey(initialPosition(l))]);
 for(let round=0;round<70&&count<maxCount;round++){
  const candidates:{from:number;to:number;source:number;dest:number;rank:number}[]=[];
  for(let to=0;to<l.board.length;to++)if(l.board[to]&&l.board[to]<9&&!ground.has(to))for(const from of neighbors(to))if(!l.board[from]&&!forbidden.has(from)){
   const value=l.board[to],small=1+Math.floor(random()*(9-value));
   const source=random()<.5?small:small+value,dest=source===small?small+value:small;
   const duplicates=neighbors(from).filter(i=>l.board[i]===source).length+neighbors(to).filter(i=>l.board[i]===dest).length;
   candidates.push({from,to,source,dest,rank:random()*3+(l.magnets?.includes(to)?2:0)-duplicates*2});
  }
  candidates.sort((a,b)=>b.rank-a.rank);const pick=candidates[0];if(!pick)break;
  l.board[pick.from]=pick.source;l.board[pick.to]=pick.dest;l.solution.unshift({from:pick.from,to:pick.to});count++;seen.add(positionKey(initialPosition(l)));
 }
 // Scatter a few feeders away from their destinations. The proof is checked against
 // the whole state, so ice, magnets and irreversible terrain cannot be mis-inverted.
 for(let round=0;round<t.splits;round++){
  const candidates:{from:number;to:number;rank:number}[]=[];
  for(let to=0;to<l.board.length;to++)if(l.board[to]&&!l.ice?.includes(to)&&!ground.has(to))for(const from of neighbors(to))if(!l.board[from]&&!forbidden.has(from)){
   candidates.push({from,to,rank:random()+neighbors(from).filter(j=>l.board[j]).length*.2});
  }
  candidates.sort((a,b)=>b.rank-a.rank);
  for(const move of candidates){
   const before=initialPosition(l),copy=structuredClone(l);copy.board[move.from]=copy.board[move.to];copy.board[move.to]=0;
   copy.magnets=copy.magnets?.map(i=>i===move.to?move.from:i);
   const p=initialPosition(copy);if(seen.has(positionKey(p)))continue;
   const result=applyAction(copy,p,{from:move.from,to:move.to});if(positionKey(result)!==positionKey(before))continue;
   l.board=copy.board;l.magnets=copy.magnets;l.solution.unshift({from:move.from,to:move.to});seen.add(positionKey(p));break;
  }
 }
 // Rocks close unused bypasses; never cover a proof route or introduce a mechanic early.
 if(l.id>=12){
  const used=new Set(l.solution.flatMap(m=>[m.from,m.to]));for(const i of ground)used.add(i);
  const options=l.board.flatMap((v,i)=>!v&&!used.has(i)&&!l.stones?.includes(i)?[i]:[]);
  options.sort((a,b)=>neighbors(b).filter(i=>used.has(i)).length-neighbors(a).filter(i=>used.has(i)).length||a-b);
  const add=Math.min(t.walls,Math.max(0,Math.floor(l.board.length*.28)-(l.stones?.length??0)));
  l.stones=[...(l.stones??[]),...options.slice(0,add)].sort((a,b)=>a-b);
 }
 l.revision=original.revision+1;l.seed=seed;l.difficulty=Math.min(10,2+Math.floor((l.id-1)/25)+(l.id%10===0?1:0));
 l.lesson=l.id<21?'先看清差值，再决定相碰顺序':l.ice?.length?'先给冰晶配好差值，留意最后一组数字':l.magnets?.length?'磁铁先调数，再判断何时配对':l.bridges?.length?'先安排两岸的数字，再决定何时离桥':l.gates?.length?'留出开门的数字，再规划归零顺序':l.portals?.length?'留出传送出口，规划两端的差值':'先算两三步，再选择从哪一组开始';
 l.intent=`${l.id%10===0?'章末挑战':l.id%10===5?'巩固关':'递进关'}：${l.lesson}。数字拆分与错位摆放增加顺序选择，关闭闲置绕行口。`;
 const titles:Record<number,string>={25:'错落成对',69:'方寸回旋',121:'连环接力',124:'差值接力',161:'回望初心',174:'磁力协奏',179:'方寸之间',191:'回望起点'};
 if(titles[l.id])l.title=titles[l.id];
 if(l.id>=161&&l.id<=170)l.chapter='差值迷阵';
 replayLevel(l,l.solution);return l;
}
