import fs from 'node:fs';import {execFileSync} from 'node:child_process';import assert from 'node:assert/strict';
import {applyAction,legalActions,initialPosition} from '../../code/packages/core/adventure';
const dir=new URL('./',import.meta.url),data=JSON.parse(fs.readFileSync(new URL(process.argv.includes('--draft')?'design-data-v5-draft.json':'design-data.json',dir),'utf8'));
const levels=data.levels.flatMap((l:any)=>[{...l.stages[0],id:l.id},...(l.kind==='challenge'?[{...l.stages[0].stoneAudit.noStone,id:l.id+100}]:[])]);
const mask=(indices:number[])=>indices.reduce((bits,i)=>bits|(1<<i),0);
let input=levels.length+'\n';const expected=new Set<string>();
for(const l of levels){
 const codes=(p:any)=>p.board.map((v:number,i:number)=>v?v+(p.kinds[i]==='ice'?10:p.kinds[i]==='magnet'?20:0):0);
 input+=`${l.id} ${l.cols}\n${codes(initialPosition(l)).join(' ')}\n${mask(l.stones)} ${mask(l.bridges)}\n`;
 for(let i=0;i<l.board.length;i++){const pair=l.portals.find((a:number[])=>a.includes(i)),arrow=l.arrows.find((a:any)=>a.cell===i);input+=`${pair?pair.find((j:number)=>j!==i):-1} ${arrow?i+({up:-l.cols,down:l.cols,left:-1,right:1} as any)[arrow.direction]:-1}\n`;}
 input+=l.gates.length+'\n'+l.gates.map((g:any)=>`${g.switch} ${g.door}\n`).join('')+l.solution.length+'\n';
 for(let step=0;step<l.states.length;step++){const p=l.states[step];for(const m of legalActions(l,p)){const next=applyAction(l,p,m);expected.add(`${l.id}|${step}|${m.from},${m.to},${m.kind?1:0}:${codes(next).join(',')}/${mask(next.openGates??[])}/${mask(next.collapsedBridges??[])}`);}if(step<l.solution.length){const m=l.solution[step];input+=`${m.from} ${m.to} ${m.kind?1:0}\n`;}}
}
fs.writeFileSync(new URL('verification-input.txt',dir),input);
const actual=new Set(execFileSync(new URL('check-engine',dir).pathname,[],{input,encoding:'utf8',maxBuffer:40*1024*1024}).trim().split('\n'));
assert.deepEqual(actual,expected,'搜索引擎和游戏引擎的全部单步结果必须相同');
fs.writeFileSync(new URL(process.argv.includes('--draft')?'engine-validation-draft.json':'engine-validation.json',dir),JSON.stringify({version:data.version,levels:data.levels.length,comparisonLevels:levels.length-data.levels.length,states:levels.reduce((n:number,l:any)=>n+l.states.length,0),transitions:expected.size,result:'PASS',checks:['最优路线在原游戏引擎逐步回放归零','路线沿途的全部合法操作及其结果与搜索引擎逐一对照一致']},null,2));
console.log(`PASS ${data.levels.length} 关 + ${levels.length-data.levels.length} 条去石对照路线，${expected.size} 条单步转移与游戏引擎完全一致`);
