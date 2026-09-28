import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initialPosition,applyAction,replayLevel,positionKey,solveLevel,validateLevel,CAMPAIGN} from '../packages/core/adventure';
import {cleared,type Level} from '../packages/core/index';
import {LocalStore,levels,fresh,decodeSave,SAVE_KEY} from '../apps/wechat/src/store';
import {accountRequest,mergeRequest,type CloudState} from '../apps/wechat/cloud-src/service';
import {mechanicsFor} from '../apps/wechat/src/tutorials';
import {originalLevels} from '../packages/core/catalog';
const fixture=(board:number[],extra:Partial<Level>={}):Level=>({id:1,revision:1,rulesVersion:'adventure-v1',rows:3,cols:3,board,title:'test',orderNo:1,optimalSteps:1,twoStarMax:3,...extra});
const memory=()=>{const data=new Map<string,unknown>();return {get:(k:string)=>data.get(k),set:(k:string,v:unknown)=>data.set(k,structuredClone(v)),remove:(k:string)=>data.delete(k)};};

test('门阻挡进入；非零开关永久开门，通关不需要保留压板数字',()=>{
 const l=fixture([2,0,0,0,0,2,0,0,0],{gates:[{switch:1,door:2}]}),start=initialPosition(l);
 assert.throws(()=>applyAction(l,start,{from:5,to:2}),/门还没开/);assert.deepEqual(start.openGates,[]);
 const pressed=applyAction(l,start,{from:0,to:1});assert.deepEqual(pressed.openGates,[0]);
 const left=applyAction(l,pressed,{from:1,to:2});assert.equal(left.board[1],0);assert.deepEqual(left.openGates,[0]);
 const won=applyAction(l,left,{from:2,to:5});assert(cleared(won.board));assert.deepEqual(won.openGates,[0]);
 // Settling a zero on an unpressed plate cannot open a gate.
 const zero=applyAction(l,{...start,board:[2,2,0,0,0,0,0,0,0]},{from:0,to:1});assert.deepEqual(zero.openGates,[]);
});
test('多组门按标记独立开启，已开的门不随开关归零关闭',()=>{
 const l=fixture([3,0,0,0,0,0,3,0,0],{gates:[{switch:1,door:2},{switch:7,door:8}]}),p=initialPosition(l);
 const one=applyAction(l,p,{from:0,to:1});assert.deepEqual(one.openGates,[0]);assert.throws(()=>applyAction(l,one,{from:6,to:8}));
 const two=applyAction(l,one,{from:6,to:7});assert.deepEqual(two.openGates,[0,1]);
 const gathered=applyAction(l,two,{from:7,to:4}),zero=applyAction(l,gathered,{from:4,to:1});assert(cleared(zero.board));assert.deepEqual(zero.openGates,[0,1]);
});
test('单向格允许四面进入，仅限制普通移动离开；磁铁仍可远程配对',()=>{
 const l=fixture([0,0,0,0,0,0,0,0,0],{arrows:[{cell:4,direction:'right'}]});
 for(const from of [1,3,5,7]){const p=initialPosition(l);p.board[from]=3;const arrived=applyAction(l,p,{from,to:4});for(const to of [1,3,7])assert.throws(()=>applyAction(l,arrived,{from:4,to}),/箭头/);assert.equal(applyAction(l,arrived,{from:4,to:5}).board[5],3);}
 const magnetic=fixture([3,0,0,0,3,0,0,0,0],{magnets:[0,4],arrows:[{cell:4,direction:'right'}]});assert(cleared(applyAction(magnetic,initialPosition(magnetic),{from:4,to:0,kind:'magnet'}).board));
});
test('薄桥只在占据后变空时坍塌，桥上连续非零运算保留桥',()=>{
 const l=fixture([0,2,0,0,5,0,0,3,0],{bridges:[4,8]}),p=initialPosition(l);
 assert.deepEqual(p.collapsedBridges,[]);const hit=applyAction(l,p,{from:1,to:4});assert.equal(hit.board[4],3);assert.deepEqual(hit.collapsedBridges,[]);
 const end=applyAction(l,hit,{from:7,to:4});assert(cleared(end.board));assert.deepEqual(end.collapsedBridges,[4]);
 const moved=applyAction(l,hit,{from:4,to:5});assert.deepEqual(moved.collapsedBridges,[4]);assert.throws(()=>applyAction(l,moved,{from:5,to:4}),/薄桥/);
});
test('磁铁远程归零同时坍塌两端薄桥；失败传送不能提前塌桥或开门',()=>{
 const magnetic=fixture([3,0,0,0,0,0,0,0,3],{magnets:[0,8],bridges:[0,8]}),p=initialPosition(magnetic);
 assert.deepEqual(applyAction(magnetic,p,{from:0,to:8,kind:'magnet'}).collapsedBridges,[0,8]);assert.deepEqual(p.collapsedBridges,[]);
 const l=fixture([0,2,0,0,0,0,0,0,0],{bridges:[1],portals:[[2,7]],gates:[{switch:3,door:6}]});
 const blocked=initialPosition(l);blocked.board[7]=3;const before=structuredClone(blocked);
 assert.throws(()=>applyAction(l,blocked,{from:1,to:2}),/出口/);assert.deepEqual(blocked,before);
 const free=initialPosition(l),teleported=applyAction(l,free,{from:1,to:2});assert.equal(teleported.board[7],2);assert.deepEqual(teleported.collapsedBridges,[1]);
});
test('机关合法性检查阻止重叠、非法方向和初始占用开关/门/传送',()=>{
 for(const extra of [{bridges:[4],arrows:[{cell:4,direction:'right'}]},{gates:[{switch:1,door:1}]},{arrows:[{cell:4,direction:'diagonal'}]},{portals:[[1,2]],bridges:[1]}])assert.throws(()=>validateLevel(fixture(Array(9).fill(0),extra as Partial<Level>)));
 for(const extra of [{gates:[{switch:1,door:2}]},{portals:[[1,7]]}])assert.throws(()=>validateLevel(fixture([0,1,0,0,0,0,0,0,0],extra)));
 const p=initialPosition(levels[149]);assert.notEqual(positionKey(p),positionKey({...p,openGates:[0]}));assert.notEqual(positionKey(p),positionKey({...p,collapsedBridges:[8]}));
});
test('撤销与重启完整恢复同一步的开门和塌桥，云端按同样路径回放',()=>{
 const disk=memory(),store=new LocalStore(disk);store.data.progress=Object.fromEntries(levels.slice(0,149).map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:3}]));store.start(150);
 const l=levels[149];let before=store.position(),index=0;
 for(;index<l.solution!.length;index++){before=store.position();store.move(l.solution![index]);if(store.position().openGates?.length)break;}
 const opened=store.position();assert.deepEqual(opened.openGates,[0]);assert(opened.collapsedBridges?.includes(8));
 const restored=new LocalStore(disk);assert.deepEqual(restored.position(),opened);restored.undo();assert.deepEqual(restored.position(),before);restored.move(l.solution![index]);
 const cloud:CloudState={version:1,campaign:CAMPAIGN,progress:store.data.progress,verified:{},runs:{},updatedAt:0};
 const merged=mergeRequest(cloud,{action:'sync',campaign:CAMPAIGN,progress:store.data.progress,changes:{150:{base:0,token:'stateful-run-150',run:restored.data.runs[150]}}});
 assert.deepEqual(replayLevel(l,merged.state.runs[150].run!.moves),opened);
 restored.start(150,true);assert.deepEqual(restored.position(),initialPosition(l));
});
test('前60关进度和未完成对局原样续接，已通60关直接解锁61',()=>{
 const disk=memory(),old=fresh();old.progress=Object.fromEntries(originalLevels.slice(0,60).map(l=>[l.id,{steps:l.optimalSteps,stars:3}]));old.current=60;old.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned'};old.runs[58]={levelId:58,revision:2,moves:originalLevels[57].solution!.slice(0,2)};disk.set(SAVE_KEY,old);
 const store=new LocalStore(disk);assert.equal(store.unlocked,61);assert.equal(store.totalStars,180);assert.deepEqual(store.data,old);store.start(61);assert.equal(store.data.current,61);assert.deepEqual(store.data.runs[58],old.runs[58]);assert.equal(disk.get(`${SAVE_KEY}-classic-archive`),undefined);
 const cloud:CloudState={version:1,campaign:CAMPAIGN,epoch:'existing-60',progress:old.progress,verified:old.progress,runs:{},updatedAt:1};
 const loaded=accountRequest(cloud,{action:'load',protocol:4,catalogVersion:2,campaign:CAMPAIGN},()=>{throw Error('must preserve epoch');});assert.equal(loaded.state.epoch,'existing-60');assert.deepEqual(loaded.state.progress,old.progress);assert.equal(loaded.write,undefined);
 assert.throws(()=>accountRequest(cloud,{action:'load',protocol:3,campaign:CAMPAIGN},()=>''),/CLIENT_UPDATE_REQUIRED/);
});
test('200关遵守尺寸分布与机制上限，关键终局包含预定阶段',()=>{
 for(const l of levels){assert(mechanicsFor(l).length<=(l.id<=60?3:4));assert(l.board.filter(Boolean).length<=16);assert(l.optimalSteps<=24);if(l.id>=61&&![76,78,101,109,131,132,135].includes(l.id))assert(l.rows>=4);}
 const chapters=new Map<string,number>();for(const l of levels)chapters.set(l.chapter!,(chapters.get(l.chapter!)??0)+1);assert.equal(chapters.size,20);assert([...chapters.values()].every(n=>n===10));
 for(const l of levels.slice(60)){
  let state=initialPosition(l),pure=0,consecutive=0;
  for(const m of l.solution!){const next=applyAction(l,state,m),effect=m.kind==='magnet'||state.board[m.to]||l.portals!.some(pair=>pair.includes(m.to))||(next.openGates?.length??0)!==(state.openGates?.length??0)||(next.collapsedBridges?.length??0)!==(state.collapsedBridges?.length??0);
   if(effect)consecutive=0;else{pure++;consecutive++;}assert(consecutive<=3,`${l.id} 不连续长搬运`);state=next;
  }
  if(l.solution!.length>5)assert(pure/l.solution!.length<=.4,`${l.id} 纯搬运不超过40%`);
 }

 for(const id of [70,80,83,113,133,134,136,140,147,150,172,176,186,196]){
  const l=levels[id-1],barrier=new Set([...(l.stones??[]),...(l.gates??[]).map(g=>g.door),...(l.bridges??[])]);
  assert(Array.from({length:l.cols},(_,col)=>Array.from({length:l.rows},(_,row)=>row*l.cols+col).every(i=>barrier.has(i))).some(Boolean),`${id} 完整隔断`);
 }
 const bridgeLesson=levels[130],visibleCollapse=replayLevel(bridgeLesson,bridgeLesson.solution!.slice(0,-1));assert.deepEqual(visibleCollapse.collapsedBridges,[4]);assert(!cleared(visibleCollapse.board),'首次离桥后要能看见坍塌再完成最后一碰');
 const l=levels[199];let p=initialPosition(l);for(const m of l.solution!)p=applyAction(l,p,m);assert.deepEqual(p.openGates,[0]);assert(l.solution!.some(m=>m.kind==='magnet'));assert(l.solution!.some(m=>l.portals!.some(pair=>pair.includes(m.to))));assert(cleared(p.board));
});
test('状态机关独立搜索可求解，真实封路会判无解',()=>{
 for(const id of [76,101,131,132,135,146]){const l=levels[id-1],solved=solveLevel(l,undefined,{useReference:false,maxStates:30000,timeoutMs:1000});assert.equal(solved.status,'solved');if(solved.status==='solved')assert(cleared(replayLevel(l,solved.moves).board));}
 const l=fixture([2,0,2,0,0,0,0,0,0],{bridges:[1],stones:[3,4,5,6,7,8]}),p=initialPosition(l);assert.equal(solveLevel(l,{...p,collapsedBridges:[1]}).status,'unsolvable');
});
