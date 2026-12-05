import fs from 'node:fs';import assert from 'node:assert/strict';
import {applyAction,legalActions,initialPosition,positionKey} from '../../code/packages/core/adventure';
const {levels}=JSON.parse(fs.readFileSync(new URL('design-data.json',import.meta.url),'utf8'));
for(const l of levels.filter((x:any)=>x.id===3||x.id===4)){
 let visited=0;const seen=new Map<string,number>();
 function shorter(p:any,left:number):boolean{visited++;const count=p.board.filter(Boolean).length;if(!count)return true;if(Math.ceil(count/2)>left||count===1)return false;const key=positionKey(p);if((seen.get(key)??-1)>=left)return false;seen.set(key,left);for(const m of legalActions(l,p))if(shorter(applyAction(l,p,m),left-1))return true;return false;}
 assert(!shorter(initialPosition(l),l.optimalSteps-1));console.log(`第 ${l.id} 关：以原游戏引擎和独立简单下界穷举排除 ${l.optimalSteps-1} 步以内通关，访问 ${visited} 节点。`);
}
