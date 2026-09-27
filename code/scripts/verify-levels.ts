import {readFile} from 'node:fs/promises';
import {cleared,type Level,type Move} from '../packages/core/index';
import {initialPosition,replayLevel,solveLevel,applyAction} from '../packages/core/adventure';
import specs from '../config/adventure-levels.json';
const levels:(Level&{solution:Move[]})[]=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));
if(levels.length!==200)throw Error('必须包含 200 关');
let steps=0;
for(const [i,l] of levels.entries()){
  const spec=specs[i];
  if(l.id!==i+1||l.rows!==spec.size||l.board.filter(Boolean).length!==spec.count||l.ice?.length!==spec.ice||l.magnets?.length!==spec.magnets||l.stones?.length!==spec.stones||l.portals?.length!==spec.portals||l.portals.flat().some(i=>l.board[i])||(l.gates?.length??0)!==spec.gates||(l.arrows?.length??0)!==spec.arrows||(l.bridges?.length??0)!==spec.bridges)throw Error(`第${l.id}关配置不符`);
  if(!cleared(replayLevel(l,l.solution).board)||l.optimalSteps!==l.solution.length||l.twoStarMax!==l.optimalSteps+2||l.solution.length<spec.budget[0]||l.solution.length>spec.budget[1])throw Error(`第${l.id}关参考路径/评分失败`);
  let result=solveLevel(l,initialPosition(l),{useReference:false,maxStates:30000,timeoutMs:2000});
  if(result.status==='unknown')result=solveLevel(l,initialPosition(l),{useReference:false,maxStates:250000,timeoutMs:8000});
  if(result.status!=='solved'||!cleared(replayLevel(l,result.moves).board))throw Error(`第${l.id}关独立搜索异常：${result.status}`);
  let p=initialPosition(l);
  for(const m of l.solution){const hint=solveLevel(l,p);if(hint.status!=='solved'||!cleared(hint.moves.reduce((s,m)=>applyAction(l,s,m),p).board))throw Error(`第${l.id}关提示路径失败`);p=applyAction(l,p,m);}
  steps+=l.solution.length;console.log(`✓ ${l.id} ${l.title}：参考 ${l.solution.length} 步，另解 ${result.moves.length} 步（不宣称最优）`);
}
console.log(`200 关完成参考路径和中途提示验证，共 ${steps} 步；关闭参考答案后的独立搜索也全部通过。`);
