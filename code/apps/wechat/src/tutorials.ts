import {CAMPAIGN_REVISION} from '../../../packages/core/catalog';
import type {Level,Move} from '../../../packages/core/index';
import {initialPosition,applyAction,positionKey,type Position} from '../../../packages/core/adventure';
export type Mechanic='stone'|'ice'|'magnet'|'portal'|'gate'|'arrow'|'bridge';
export type TutorialProgress=Partial<Record<Mechanic,'introduced'|'learned'>>;
export const mechanics:Mechanic[]=['stone','ice','magnet','portal','gate','arrow','bridge'];
export const lessons:Record<Mechanic,{name:string;title:string;rule:string;detail:string;try:string;success:string;accent:string;wash:string}>={
 stone:{name:'苔石',title:'小石头，绕个路',rule:'石头占着格子，不能进入或推动。',detail:'换条路让数字相遇；石头不用消除。',try:'沿箭头绕开苔石，让数字相遇',success:'学会绕路了！苔石留在棋盘也能通关',accent:'#627f66',wash:'#edf3e8'},
 ice:{name:'冰晶',title:'它不动，你过来',rule:'冰里的数字不能移动。',detail:'把相邻数字送过去；相减后仍然冻结。',try:'把标记的数字送进冰晶',success:'学会碰冰晶了！有余数时，它仍然不能移动',accent:'#377da3',wash:'#eaf8ff'},
 magnet:{name:'磁铁',title:'隔着棋盘，也能相遇',rule:'依次点两个同数磁铁，隔空归零。',detail:'不用拖动；普通数字不参与远程配对。',try:'按 1、2 顺序点同数磁铁，不用拖动',success:'隔空归零！同数磁铁，一点就相连',accent:'#aa665c',wash:'#fff1eb'},
 gate:{name:'花门',title:'踩下花朵，打开新路',rule:'数字停在开关上，同标记的门就打开。',detail:'开门永久生效；开关上归零不算压住。',try:'沿箭头踩开关，再穿过打开的门',success:'门打开了！离开开关也不会关上',accent:'#6b9574',wash:'#edf5e8'},
 arrow:{name:'风向格',title:'从哪边进，沿箭头出',rule:'任意方向可进入，只能顺箭头离开。',detail:'不会自动移动；磁铁仍能隔空配对。',try:'先走上风向格，再沿箭头移出',success:'顺风而行！记住，箭头只管离开方向',accent:'#a48746',wash:'#faf2db'},
 bridge:{name:'薄桥',title:'过了这次，路就消失',rule:'桥上数字离开或归零，薄桥就会塌。',detail:'留下非零数字就不塌；撤销能恢复桥。',try:'沿箭头过桥，留意身后消失的路',success:'桥变成缺口了；别担心，撤销可以恢复',accent:'#8e795f',wash:'#f5eddf'},
 portal:{name:'星门',title:'走进这里，出现在那里',rule:'走进星门，传到同字母的另一端。',detail:'先在入口相减；有余数且出口空才传送。',try:'沿箭头进入星门，留意同字母出口',success:'传送成功！记得给另一端留出空位',accent:'#7865af',wash:'#f1edfc'}
};
export function mechanicsFor(level:Level):Mechanic[]{return mechanics.filter(k=>!!(k==='stone'?level.stones:k==='ice'?level.ice:k==='magnet'?level.magnets:k==='portal'?level.portals:k==='gate'?level.gates:k==='arrow'?level.arrows:level.bridges)?.length);}
// Only suggest authored actions when the full board AND attributes match. Exploration stays free.
export function lessonMove(level:Level,position:Position):Move|undefined{
 let p=initialPosition(level);const key=positionKey(position);
 for(const move of level.solution||[]){if(positionKey(p)===key)return move;p=applyAction(level,p,move);}
}
export function experienced(level:Level,before:Position,move:Move,complete:boolean):Mechanic[]{
 const result:Mechanic[]=[],after=applyAction(level,before,move);
 if((after.openGates?.length??0)>(before.openGates?.length??0))result.push('gate');
 if((after.collapsedBridges?.length??0)>(before.collapsedBridges?.length??0))result.push('bridge');
 if(move.kind!=='magnet'&&level.arrows?.some(a=>a.cell===move.from))result.push('arrow');
 if(level.stones?.length&&complete)result.push('stone');
 if(before.kinds[move.to]==='ice')result.push('ice');
 if(move.kind==='magnet')result.push('magnet');
 // A valid action entering a gate teleports exactly when its result is nonzero.
 if(move.kind!=='magnet'&&level.portals?.some(pair=>pair.includes(move.to))&&before.board[move.from]!==before.board[move.to])result.push('portal');
 return result;
}

export function isGuidedTutorial(level:Level){return level.revision===CAMPAIGN_REVISION&&level.id<=2;}
export function campaignGuide(level:Level,position:Position,daily=false){return !daily&&isGuidedTutorial(level)?lessonMove(level,position):undefined;}
