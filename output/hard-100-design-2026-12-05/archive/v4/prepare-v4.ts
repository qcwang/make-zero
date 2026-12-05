import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {initialPosition,applyAction,legalActions,positionKey,validateLevel,ADVENTURE_RULES} from '../../code/packages/core/adventure';
import {cleared} from '../../code/packages/core/index';
import {experienced,mechanicsFor} from '../../code/apps/wechat/src/tutorials';
const dir=new URL('./',import.meta.url);
const names:any={stone:'石块',ice:'冰晶',magnet:'磁铁',portal:'传送',gate:'开关门',arrow:'单向格',bridge:'薄桥'};
const chapters=['骤入难局','隔空调数','传送筹算','门路取舍','断桥决策','双重约束','方向布局','腾空接力','机关联锁','归零终试'];
const baseline=JSON.parse(readFileSync(new URL('archive/v3/design-data.json',dir),'utf8'));
let all:any[]=readdirSync(dir).filter(f=>/^harder-\d+-\d+\.jsonl$/.test(f)).flatMap(f=>readFileSync(new URL(f,dir),'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s))).sort((a,b)=>a.id-b.id);
assert.equal(new Set(all.map(l=>l.id)).size,all.length);
const coord=(i:number,n:number)=>String.fromCharCode(65+i%n)+(Math.floor(i/n)+1);
function signature(l:any){const all=[];for(let mir=0;mir<2;mir++)for(let rot=0;rot<4;rot++){const n=l.cols,map=(i:number)=>{let r=Math.floor(i/n),c=i%n;if(mir)c=n-1-c;for(let j=0;j<rot;j++)[r,c]=[c,n-1-r];return r*n+c;};const b=Array(n*n).fill('');l.board.forEach((v:number,i:number)=>b[map(i)]=`${v}${l.ice.includes(i)?'i':''}${l.magnets.includes(i)?'m':''}`);const sorted=(a:number[])=>a.map(map).sort((a,b)=>a-b);all.push(JSON.stringify([b,sorted(l.stones),sorted(l.bridges),l.portals.map((p:number[])=>sorted(p)).sort(),l.gates.map((g:any)=>[map(g.switch),map(g.door)]).sort(),l.arrows.map((a:any)=>{let d=['up','right','down','left'].indexOf(a.direction);if(mir)d=(4-d)%4;d=(d+rot)%4;return [map(a.cell),d];}).sort()]));}return all.sort()[0];}
const seen=new Set<string>();let edgeCount=0;
for(const l of all){
 Object.assign(l,{revision:5,rulesVersion:ADVENTURE_RULES,orderNo:l.id,twoStarMax:l.optimalSteps+2});
 for(const k of ['stones','ice','magnets','portals','gates','arrows','bridges'])l[k]??=[];
 validateLevel(l);const sig=signature(l);assert(!seen.has(sig),`镜像重复 ${l.id}`);seen.add(sig);
 let p=initialPosition(l),steps:any[]=[],used=new Set<string>(),trap:string|undefined;
 const states=[p];l.initialChoices=legalActions(l,p).length;
 for(const [i,m] of l.solution.entries()){
  const legal=legalActions(l,p);assert(legal.some(x=>x.from===m.from&&x.to===m.to&&x.kind===m.kind));edgeCount+=legal.length;
  if(!trap&&l.id>2)for(const other of legal){if(other.from===m.from&&other.to===m.to&&other.kind===m.kind)continue;const alt=applyAction(l,p,other);const nums=alt.board.filter(Boolean),max=Math.max(...nums),sum=nums.reduce((a,b)=>a+b,0);if(max>sum-max){trap=`按秘籍走到第 ${i+1} 步前，若改为 ${coord(other.from,l.cols)}${other.kind?'⇢':'→'}${coord(other.to,l.cols)}，剩余最大数 ${max} 大于其他数总和 ${sum-max}，之后必定无法归零。`;break;}if(nums.length&&!legalActions(l,alt).length){trap=`第 ${i+1} 步前若改为 ${coord(other.from,l.cols)}→${coord(other.to,l.cols)}，数字未清空但已无合法操作。`;break;}}
  const next=applyAction(l,p,m),a=p.board[m.from],b=p.board[m.to],v=Math.abs(a-b);const effects=experienced(l,p,m,cleared(next.board));effects.forEach(x=>used.add(x));
  let detail=m.kind==='magnet'?`同值磁铁 ${a} 隔空配对归零`:b?`${a} 与 ${b} 取差，${v?`在目标留下 ${v}`:'两数归零'}`:`把 ${a} 移入空格`;
  if(effects.includes('portal')){const exit=l.portals.find((pair:number[])=>pair.includes(m.to)).find((x:number)=>x!==m.to);detail+=`，自动传至 ${coord(exit,l.cols)}`;}
  if(effects.includes('ice')&&v)detail+='，余数仍被冻结';
  if(effects.includes('gate'))detail+='，门永久开启';
  if(effects.includes('bridge'))detail+='，离开的薄桥塌陷';
  if(effects.includes('arrow'))detail+='，沿箭头离开';
  steps.push({number:i+1,from:coord(m.from,l.cols),to:coord(m.to,l.cols),remote:!!m.kind,detail,effects});states.push(next);p=next;
 }
 assert(cleared(p.board));assert.equal(steps.length,l.optimalSteps);
 l.mechanicKeys=mechanicsFor(l);l.mechanics=l.mechanicKeys.map((k:string)=>names[k]);for(const k of l.mechanicKeys)assert(used.has(k),`${l.id} ${k}未使用`);
 assert(l.id<5||l.mechanics.length>=2);assert(l.id>2||l.optimalSteps<=2);assert(l.id<3||l.optimalSteps>=7);
 const keySteps=steps.filter(s=>s.effects.some((x:string)=>['ice','magnet','portal','gate','arrow','bridge'].includes(x)));
 const first=steps[0],last=steps.at(-1);
 l.chapter=chapters[Math.floor((l.id-1)/10)];
 l.difficulty=l.id<=2?'上手':l.id<15?'高难·差值顺序':l.id<70?'高难·机关规划':'高难·复合约束';
 l.title=l.id===1?'同数归零':l.id===2?'先减后消':l.id<5?`九数错序 ${l.id-2}`:`${l.mechanics.filter((x:string)=>x!=='石块').join('·')} ${String(l.id).padStart(3,'0')}`;
 l.tactic=l.id===1?'把两个 2 相碰，一步清空。':l.id===2?'先用 5 减 2 得到 3，再与另一枚 3 相碰。':`先 ${first.from}→${first.to}：${first.detail}。${keySteps.slice(0,3).map(s=>`第 ${s.number} 步 ${s.from}${s.remote?'⇢':'→'}${s.to}：${s.detail}。`).join('')}最后 ${last.from}${last.remote?'⇢':'→'}${last.to} 清盘。`;
 l.trap=l.id===1?'相同数字相碰即可消失；本关无需绕路。':l.id===2?'第一次相减的结果留在目标格 B1；下一步把该处的 3 送到 B2。':trap??(keySteps.length?`重点检查第 ${keySteps[0].number} 步的落点与机关状态：${keySteps[0].detail}。其他走法不保证同样步数。`:'必须同时规划差值和落点；通关路线可能不唯一，以所列最短路线为准。');
 l.steps=steps;l.states=states;l.route=steps.map(s=>`${s.number}. ${s.from}${s.remote?'⇢':'→'}${s.to}`).join('；');
 l.proof='完整状态 IDA* 使用可采纳下界排除全部更短深度，证明最短；构造参考仅限定搜索深度上限，未用于跳过更短深度。';
}

const levels:any[]=[...structuredClone(baseline.levels.slice(0,2)),...all.map(s=>{
 const old=baseline.levels[s.id-1],increase=2;
 assert(s.optimalSteps>=old.optimalSteps+increase);assert.equal(s.greedyWins,0);assert.equal(s.greedyTrials,128);
 let pure=0,run=0,maxRun=0;
 for(const [i,m] of s.solution.entries()){const state=s.states[i],effects=s.steps[i].effects;const walk=!m.kind&&!state.board[m.to]&&!effects.some((k:string)=>['portal','gate','bridge'].includes(k));if(walk){pure++;maxRun=Math.max(maxRun,++run);}else run=0;}
 assert(pure/s.optimalSteps<=.25);assert(maxRun<=2);s.pureMoves=pure;s.maxConsecutiveWalk=maxRun;
 s.title=s.mechanics.filter((k:string)=>k!=='石块').join('·');
 return {id:s.id,title:s.title,kind:'challenge',sourceIds:old.sourceIds,optimalSteps:s.optimalSteps,stages:[s],tier:s.id<36?'进阶难题':s.id<71?'深度规划':'极限联锁',measurement:{nodes:s.searchNodes,greedyWins:0,greedyTrials:128},baseline:{version:baseline.version,id:old.id,optimalSteps:old.optimalSteps,nodes:old.measurement.nodes,greedyWins:old.measurement.greedyWins,greedyTrials:128,board:old.stages[0].board,rows:4,cols:4,arrows:old.stages[0].arrows.length,ice:old.stages[0].ice.length},changes:{minimumIncrease:increase,stepIncrease:s.optimalSteps-old.optimalSteps,numberIncrease:s.board.filter(Boolean).length-old.stages[0].board.filter(Boolean).length,addedArrows:s.arrows.length-old.stages[0].arrows.length,addedIce:s.ice.length-old.stages[0].ice.length},guidance:'独立挑战；默认隐藏路线，设计表可展开秘籍并逐步回放。'};
})];
const challenge=levels.slice(2),sum=(ls:any[],key:string)=>ls.reduce((n,l)=>n+l[key],0);
const stats={levels:levels.length,stages:levels.length,strengthened:challenge.length,minimum:Math.min(...challenge.map(l=>l.optimalSteps)),maximum:Math.max(...challenge.map(l=>l.optimalSteps)),totalSteps:sum(levels,'optimalSteps'),beforeChallengeSteps:challenge.reduce((n,l)=>n+l.baseline.optimalSteps,0),afterChallengeSteps:sum(challenge,'optimalSteps'),greedyWins:0,greedyTrials:challenge.length*128,beforeGreedyWins:challenge.reduce((n,l)=>n+l.baseline.greedyWins,0),pureMoves:challenge.reduce((n,l)=>n+l.stages[0].pureMoves,0),maxConsecutiveWalk:Math.max(...challenge.map(l=>l.stages[0].maxConsecutiveWalk)),traps:challenge.filter(l=>/必定|无合法/.test(l.stages[0].trap)).length};
const data={version:'hard-100-proposal-v4',date:'2026-12-05',stats,levels,method:{baseline:'archive/v3/design-data.json',order:'保持v3关号，在每关原型上加强；每个挑战关至少增加2步最优规划。',construction:'将数字逆向拆分为相连的差值供给链，扩展到5×5约束棋盘，添加与完整路线一致的单向出口或冻结终点。',acceptance:'完整状态搜索证明最短；每关128次固定种子贪心均未通过；纯空走不超过25%，连续空走最多2步。',boundary:'程序指标不是玩家通关率；仍需真人盲测。前两关保持单棋盘引导，每局3次撤销。'}};
if(process.argv.includes('--final')){assert.equal(levels.length,100);levels.forEach((l,i)=>assert.equal(l.id,i+1));writeFileSync(new URL('design-data.json',dir),JSON.stringify(data,null,2));}else writeFileSync(new URL('design-data-v4-draft.json',dir),JSON.stringify(data,null,2));
console.log(JSON.stringify(stats,null,2));
