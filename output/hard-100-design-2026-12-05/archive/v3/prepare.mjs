import fs from 'node:fs';import assert from 'node:assert/strict';
const dir=new URL('./',import.meta.url),old=JSON.parse(fs.readFileSync(new URL('../hard-200-design-2026-12-05/design-data.json',dir),'utf8'));
const measurements=fs.readFileSync(new URL('ranking-measurements.jsonl',dir),'utf8').trim().split('\n').map(JSON.parse);assert.equal(measurements.length,196);
const candidates=old.levels.slice(4).map(l=>({...l,measurement:measurements.find(m=>m.sourceId===l.id),constraintCount:l.ice.length+l.arrows.length+l.gates.length+l.bridges.length}));
function percentile(value,values){return (values.filter(x=>x<value).length+(values.filter(x=>x===value).length-1)/2)/(values.length-1);}
const metrics=[candidates.map(l=>l.measurement.nodes),candidates.map(l=>-l.measurement.greedyWins),candidates.map(l=>l.optimalSteps),candidates.map(l=>l.constraintCount)];
for(const l of candidates){l.components=[l.measurement.nodes,-l.measurement.greedyWins,l.optimalSteps,l.constraintCount].map((v,i)=>percentile(v,metrics[i]));l.selectionScore=l.components.reduce((s,v,i)=>s+v*[40,30,20,10][i],0);}
candidates.sort((a,b)=>b.selectionScore-a.selectionScore||b.measurement.nodes-a.measurement.nodes||a.id-b.id);candidates.forEach((l,i)=>l.rank=i+1);
const selected=candidates.slice(0,98).reverse();
const levels=[
 {id:1,title:'先减后消',kind:'tutorial',sourceIds:[2],optimalSteps:2,stages:[old.levels[1]],guidance:'先用5减2得到3，再让两个3归零；提供下一步起点和目标提示。'},
 {id:2,title:'九数顺序引导',kind:'tutorial',sourceIds:[3],optimalSteps:7,stages:[old.levels[2]],guidance:'保留原第3关九数棋盘，逐步提示落点与差值，练习完整的运算顺序。'},
 ...selected.map((l,i)=>({id:i+3,title:l.title.replace(/\s\d{3}$/,''),kind:'challenge',sourceIds:[l.id],optimalSteps:l.optimalSteps,stages:[l],selectionScore:l.selectionScore,rank:l.rank,measurement:l.measurement,constraintCount:l.constraintCount,components:l.components,guidance:'独立挑战；默认隐藏路线，可在设计表中主动展开秘籍。'}))
];
assert.equal(levels.length,100);assert.equal(new Set(levels.flatMap(l=>l.sourceIds)).size,100);
assert(Math.min(...selected.map(l=>l.selectionScore))>=Math.max(...candidates.slice(98).map(l=>l.selectionScore)));
for(let i=3;i<100;i++)assert(levels[i].selectionScore>=levels[i-1].selectionScore);
const ranking=candidates.map(l=>({sourceId:l.id,rank:l.rank,score:l.selectionScore,selected:l.rank<=98,newId:levels.find(n=>n.sourceIds.includes(l.id))?.id??null,...l.measurement,optimalSteps:l.optimalSteps,constraintCount:l.constraintCount,components:l.components}));
const stats={levels:100,stages:100,candidates:196,selected:98,excluded:98,minimum:Math.min(...selected.map(l=>l.optimalSteps)),maximum:Math.max(...selected.map(l=>l.optimalSteps)),greedyWins:selected.reduce((s,l)=>s+l.measurement.greedyWins,0),greedyTrials:98*128,cutoff:Math.min(...selected.map(l=>l.selectionScore)),highest:Math.max(...selected.map(l=>l.selectionScore))};
fs.writeFileSync(new URL('design-data.json',dir),JSON.stringify({version:'hard-100-proposal-v3',date:'2026-12-05',stats,levels,ranking,method:{weights:{search:40,greedyFailure:30,optimalSteps:20,constraints:10},normalization:'候选196关中的平均秩百分位，分数是相对排序，非真人难度或通关概率',order:'选取综合分最高98关，再按综合分从低到高排列为新3–100关',tutorial:'每关只保留一张棋盘。新1保留原2、移除原1；新2保留原3、移除原4。每局撤销3次。'}},null,2));
console.log(JSON.stringify(stats,null,2));console.log('新第3关源于原第'+levels[2].sourceIds[0]+'关；新第100关源于原第'+levels[99].sourceIds[0]+'关');
