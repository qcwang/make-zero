import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyAction,initialPosition,legalActions,replayLevel,solveLevel,positionKey,CAMPAIGN,type Position} from '../packages/core/adventure';
import {cleared,type Level} from '../packages/core/index';
import {LocalStore,levels,SAVE_KEY,CONTROL_KEY,fresh,decodeSave} from '../apps/wechat/src/store';
import {legacyLevels} from '../packages/core/catalog';
const memory=()=>{const data=new Map<string,any>();return {data,get:(k:string)=>data.get(k),set:(k:string,v:unknown)=>data.set(k,structuredClone(v)),remove:(k:string)=>data.delete(k)};};
const fixture=(board:number[],extra:Partial<Level>={}):Level=>({id:1,revision:2,rulesVersion:'adventure-v1',rows:3,cols:3,board,title:'test',orderNo:1,optimalSteps:1,twoStarMax:3,...extra});

test('石块不可进入；冰块不能作起点，连续相减保持冻结直至归零',()=>{
 const l=fixture([2,0,0,0,5,3,0,0,0],{ice:[4],stones:[1]}),p=initialPosition(l);
 assert.throws(()=>applyAction(l,p,{from:0,to:1}),/石块/);assert.throws(()=>applyAction(l,p,{from:4,to:3}),/冰块/);
 const walked=applyAction(l,p,{from:0,to:3}),hit=applyAction(l,walked,{from:3,to:4});
 assert.equal(hit.board[4],3);assert.equal(hit.kinds[4],'ice');assert.equal(p.board[4],5);
 const end=applyAction(l,hit,{from:5,to:4});assert(cleared(end.board));assert.equal(end.kinds[4],'normal');
});
test('磁铁远程配对要同值且双方为磁铁；非零运算仅继承目标属性',()=>{
 const l=fixture([2,5,0,0,0,0,0,0,3],{magnets:[1,8]}),p=initialPosition(l);
 assert.throws(()=>applyAction(l,p,{from:1,to:8,kind:'magnet'}),/同/);assert.throws(()=>applyAction(l,p,{from:0,to:8,kind:'magnet'}),/磁铁/);
 const hit=applyAction(l,p,{from:0,to:1});assert.equal(hit.board[1],3);assert.equal(hit.kinds[1],'magnet');
 assert(cleared(applyAction(l,hit,{from:1,to:8,kind:'magnet'}).board));assert.equal(applyAction(l,p,{from:1,to:0}).kinds[0],'normal');
 const ice=fixture([2,5,0,0,0,0,0,0,0],{magnets:[0],ice:[1]});assert.equal(applyAction(ice,initialPosition(ice),{from:0,to:1}).kinds[1],'ice');
});
test('磁铁不自动消除，三个同数只消点选两块；搬运保留磁性',()=>{
 const l=fixture([3,0,3,0,3,0,0,0,0],{magnets:[0,2,4]}),p=initialPosition(l);assert.equal(p.board.filter(Boolean).length,3);
 const moved=applyAction(l,p,{from:0,to:3});assert.equal(moved.kinds[3],'magnet');
 const next=applyAction(l,moved,{from:3,to:2,kind:'magnet'});assert.equal(next.board[4],3);assert.equal(next.board.filter(Boolean).length,1);
});
test('传送双向、一次一跳；出口阻塞整步失败，零结果不检查出口',()=>{
 const l=fixture([2,0,0,0,0,0,0,0,3],{portals:[[1,7]],magnets:[0]}),p=initialPosition(l);
 const moved=applyAction(l,p,{from:0,to:1});assert.equal(moved.board[7],2);assert.equal(moved.board[1],0);assert.equal(moved.kinds[7],'magnet');
 const reversed=applyAction(l,moved,{from:8,to:7});assert.equal(reversed.board[1],1);assert.equal(reversed.board[7],0);assert.equal(reversed.kinds[1],'magnet');
 const blocked:Position={board:[2,2,0,0,0,0,0,4,0],kinds:Array(9).fill('normal')};
 const zero=applyAction(l,blocked,{from:0,to:1});assert.equal(zero.board[1],0);assert.equal(zero.board[7],4);
 blocked.board[1]=3;assert.throws(()=>applyAction(l,blocked,{from:0,to:1}),/出口/);assert.equal(blocked.board[0],2);assert.equal(blocked.board[1],3);
});
test('100关参考路径和每个完整机关状态的中途提示均可回放',()=>{
 assert.equal(levels.length,100);
 for(const [i,l] of levels.entries()){
  assert.equal(l.id,i+1);assert.equal(l.solution!.length,l.optimalSteps);assert(l.portals!.flat().every(i=>!l.board[i]));
  let p=initialPosition(l);for(const m of l.solution!){assert(legalActions(l,p).some(a=>a.kind===m.kind&&(a.from===m.from&&a.to===m.to||m.kind==='magnet'&&a.from===m.to&&a.to===m.from)),`level ${l.id}: ${JSON.stringify(m)}`);const hint=solveLevel(l,p);assert.equal(hint.status,'solved');if(hint.status==='solved')assert(cleared(hint.moves.reduce((p,m)=>applyAction(l,p,m),p).board));p=applyAction(l,p,m);}assert(cleared(p.board));
 }
});
test('新求解器覆盖机关状态、绕路后的局面、未知预算及真实死局',()=>{
 const l=legacyLevels[32],p=applyAction(l,initialPosition(l),{from:0,to:3});
 const r=solveLevel(l,p,{useReference:false,maxStates:20000,timeoutMs:1500});assert.equal(r.status,'solved');if(r.status==='solved')assert(cleared(r.moves.reduce((p,m)=>applyAction(l,p,m),p).board));
 assert.equal(solveLevel(l,p,{useReference:false,maxStates:1}).status,'unknown');
 const frozen=fixture([2,0,0,0,0,0,0,0,2],{ice:[0,8]});assert.equal(solveLevel(frozen).status,'unsolvable');
 const trapped=fixture([2,0,2,0,0,0,0,0,0],{stones:[1,3,4,5,6,7,8]});assert.equal(solveLevel(trapped).status,'unsolvable');
 assert.notEqual(positionKey(p),positionKey({...p,kinds:p.kinds.map(()=> 'normal')}));
});
test('磁铁远程动作的属性、撤销及重启完整回放',()=>{
 const l=levels.find(l=>l.solution!.slice(0,-1).some(m=>m.kind==='magnet'))!,index=l.solution!.findIndex(m=>m.kind==='magnet');
 const disk=memory(),store=new LocalStore(disk);for(const prev of levels.slice(0,l.id-1)){store.start(prev.id);for(const m of prev.solution!)store.move(m);}
 store.start(l.id);for(const m of l.solution!.slice(0,index))store.move(m);const before=store.position();store.move(l.solution![index]);const after=store.position();
 const restored=new LocalStore(disk);assert.deepEqual(restored.position(),after);assert.equal(restored.moves().at(-1)!.kind,'magnet');restored.undo();assert.deepEqual(restored.position(),before);
 restored.move(l.solution![index]);assert.deepEqual(new LocalStore(disk).position(),after);
});

test('旧本机成绩完整备份后新版从一关开始；备份失败不得覆盖旧记录',()=>{
 const disk=memory(),legacy:any={...fresh(),current:2,progress:{1:{steps:1,stars:3}},runs:{},settings:{sound:false,motion:true,vibration:false}};delete legacy.campaign;
 disk.set(SAVE_KEY,legacy);disk.set(`${SAVE_KEY}-backup`,legacy);
 const store=new LocalStore(disk);assert.equal(store.completed,0);assert.equal(store.data.current,1);assert.equal(store.data.campaign,CAMPAIGN);assert.equal(store.data.settings.sound,false);
 assert.deepEqual(disk.get(`${SAVE_KEY}-classic-archive`).primary,legacy);assert.throws(()=>decodeSave(legacy));
 const failed=memory();failed.set(SAVE_KEY,legacy);const blocked=new LocalStore({...failed,set:(k,v)=>{if(k.endsWith('classic-archive'))throw Error('full');failed.set(k,v);}});
 assert(blocked.locked);assert.throws(()=>blocked.start(1));assert.deepEqual(failed.get(SAVE_KEY),legacy);
 const unreadable=new LocalStore({...failed,get:k=>{if(k.endsWith('-backup'))throw Error('read failed');return failed.get(k);}});
 assert(unreadable.locked);assert.throws(()=>unreadable.start(1));assert.deepEqual(failed.get(SAVE_KEY),legacy);
});
test('升级时主存档损坏仍归档旧备份；新战役备份不混入旧成绩',()=>{
 const disk=memory(),legacy:any={...fresh(),progress:{1:{steps:1,stars:3}}};delete legacy.campaign;
 disk.set(SAVE_KEY,'broken');disk.set(`${SAVE_KEY}-backup`,legacy);const store=new LocalStore(disk);
 assert.equal(store.data.campaign,CAMPAIGN);assert.equal(store.completed,0);assert.deepEqual(disk.get(`${SAVE_KEY}-classic-archive`).backup,legacy);
 store.start(1);for(const m of levels[0].solution!)store.move(m);assert.equal(new LocalStore(disk).completed,1);
});
test('旧客户端已确认的重置/注销及未完成本机替换能在升级后继续完成',()=>{
 const disk=memory(),oldSave:any=fresh();delete oldSave.campaign;disk.set(CONTROL_KEY,{replacement:{data:oldSave,deleted:false}});
 const restored=new LocalStore(disk);assert(!restored.locked);assert.equal(restored.data.campaign,CAMPAIGN);decodeSave(restored.data);
});
