import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('design-data.json',import.meta.url),'utf8'));
const co=(i,n)=>String.fromCharCode(65+i%n)+(Math.floor(i/n)+1);
let text='《归零》200关高难度重设计 · 完整文字版\n2026-12-05 · 设计提案，未替换游戏\n\n前两关上手；第三关起高难；第五关开始使用现有棋盘机关。每局撤销3次。\n道具指现有石块、冰晶、磁铁、传送、开关门、单向格和薄桥，不新增消耗型道具。\n\n坐标：A–D列从左到右，1–4行从上到下。棋盘0为空格；机关标记以位置清单为准。\n每个→为相邻移动，⇢为磁铁隔空配对，自动传送/开门/塌桥不额外计步。\n最优路线可能不唯一。前2关达到数值消除下界，其他关经完整状态IDA*深度迭代证明。\n超时棋盘均淘汰；所列路线已由原游戏规则引擎逐步回放。\n难度经过简单贪心策略筛选，尚未做真人盲测。\n\n';
text+='最优步数总表\n'+data.levels.map(l=>String(l.id).padStart(3,'0')+'关：'+l.optimalSteps+'步').join('  |  ')+'\n\n';
for(const l of data.levels){text+='='.repeat(56)+'\n';text+=`第 ${String(l.id).padStart(3,'0')} 关｜${l.title}\n定位：${l.difficulty}｜棋盘：${l.rows}×${l.cols}｜最优：${l.optimalSteps} 步\n`;text+='初始棋盘（数字按行排列）：\n    '+Array.from({length:l.cols},(_,i)=>String.fromCharCode(65+i)).join('  ')+'\n';for(let r=0;r<l.rows;r++)text+=(r+1)+'   '+l.board.slice(r*l.cols,(r+1)*l.cols).join('  ')+'\n';
for(const [k,label] of [['stones','石块'],['ice','冰晶'],['magnets','磁铁'],['bridges','薄桥']])text+=label+'：'+(l[k].map(i=>co(i,l.cols)).join('、')||'无')+'\n';
text+='传送：'+(l.portals.map(p=>p.map(i=>co(i,l.cols)).join('↔')).join('；')||'无')+'\n';
text+='开关→门：'+(l.gates.map(g=>co(g.switch,l.cols)+'→'+co(g.door,l.cols)).join('；')||'无')+'\n';
text+='单向格：'+(l.arrows.map(a=>co(a.cell,l.cols)+({up:'↑',down:'↓',left:'←',right:'→'})[a.direction]).join('、')||'无')+'\n';
text+='闯关秘籍：'+l.tactic+'\n关键提醒：'+l.trap+'\n逐步最优路线：\n'+l.steps.map(s=>`${s.number}. ${s.from}${s.remote?'⇢':'→'}${s.to}：${s.detail}`).join('\n')+'\n\n';}
fs.writeFileSync(new URL('归零-200关完整设计与秘籍.txt',import.meta.url),text);
console.log('完整文字版生成：'+data.levels.length+'关');
