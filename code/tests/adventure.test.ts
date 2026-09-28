import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyAction,initialPosition,legalActions,replayLevel,solveLevel,positionKey,CAMPAIGN,type Position} from '../packages/core/adventure';
import {cleared,type Level} from '../packages/core/index';
import {LocalStore,levels,SAVE_KEY,CONTROL_KEY,fresh,decodeSave} from '../apps/wechat/src/store';
import {accountRequest,mergeRequest,type CloudState} from '../apps/wechat/cloud-src/service';
import specs from '../config/adventure-levels.json';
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
test('新版 200 关符合逐关尺寸与元素数量，参考路径和每个中途提示均可回放',()=>{
 assert.equal(levels.length,200);
 for(const [i,l] of levels.entries()){
  const s=specs[i];assert.equal(l.id,i+1);assert.equal(l.rows,s.size);assert.equal(l.cols,s.size);assert.equal(l.board.filter(Boolean).length,s.count);
  assert.equal(l.stones?.length,s.stones);assert.equal(l.ice?.length,s.ice);assert.equal(l.magnets?.length,s.magnets);assert.equal(l.portals?.length,s.portals);
  assert(l.portals!.flat().every(i=>!l.board[i]));assert(l.solution!.length>=s.budget[0]&&l.solution!.length<=s.budget[1]);
  let p=initialPosition(l);for(const m of l.solution!){assert(legalActions(l,p).some(a=>a.kind===m.kind&&(a.from===m.from&&a.to===m.to||m.kind==='magnet'&&a.from===m.to&&a.to===m.from)),`level ${l.id}: ${JSON.stringify(m)}`);const hint=solveLevel(l,p);assert.equal(hint.status,'solved');if(hint.status==='solved')assert(cleared(hint.moves.reduce((p,m)=>applyAction(l,p,m),p).board));p=applyAction(l,p,m);}assert(cleared(p.board));
 }
});
test('新求解器覆盖机关状态、绕路后的局面、未知预算及真实死局',()=>{
 const l=levels[32],p=applyAction(l,initialPosition(l),{from:0,to:3});
 const r=solveLevel(l,p,{useReference:false,maxStates:20000,timeoutMs:1500});assert.equal(r.status,'solved');if(r.status==='solved')assert(cleared(r.moves.reduce((p,m)=>applyAction(l,p,m),p).board));
 assert.equal(solveLevel(l,p,{useReference:false,maxStates:1}).status,'unknown');
 const frozen=fixture([2,0,0,0,0,0,0,0,2],{ice:[0,8]});assert.equal(solveLevel(frozen).status,'unsolvable');
 const trapped=fixture([2,0,2,0,0,0,0,0,0],{stones:[1,3,4,5,6,7,8]});assert.equal(solveLevel(trapped).status,'unsolvable');
 assert.notEqual(positionKey(p),positionKey({...p,kinds:p.kinds.map(()=> 'normal')}));
});
test('传送后移动属性随数字走，撤销、重启和云端路径保留远程动作类型',()=>{
 const disk=memory(),store=new LocalStore(disk);for(const l of levels.slice(0,56)){store.start(l.id);for(const m of l.solution!)store.move(m);}
 store.start(57);const l=levels[56],initial=store.position();store.move(l.solution![0]);const after=store.position();assert.equal(after.kinds[14],'magnet');
 const restored=new LocalStore(disk);assert.deepEqual(restored.position(),after);restored.undo();assert.deepEqual(restored.position(),initial);
 restored.move(l.solution![0]);restored.move(l.solution![1]);assert.equal(restored.moves()[1].kind,'magnet');
 const state:CloudState={version:1,campaign:CAMPAIGN,progress:restored.data.progress,verified:{},runs:{},updatedAt:0};
 const remote=mergeRequest(state,{action:'sync',campaign:CAMPAIGN,progress:restored.data.progress,changes:{57:{base:0,token:'magnet-run-57',run:restored.data.runs[57]}}});
 assert.equal(remote.state.runs[57].run?.moves[1].kind,'magnet');assert.deepEqual(replayLevel(l,remote.state.runs[57].run!.moves),restored.position());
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
test('云端旧关卡归档并换代际；拒绝旧协议或其他战役的写入',()=>{
 const legacy:CloudState={version:1,epoch:'classic',progress:{1:{steps:1,stars:3}},verified:{},runs:{},updatedAt:1};
 const result=accountRequest(legacy,{action:'load',protocol:4,catalogVersion:2,campaign:CAMPAIGN},()=> 'new-campaign');assert(result.write);assert.equal(result.state.campaign,CAMPAIGN);assert.deepEqual(result.state.legacy,legacy);assert.deepEqual(result.state.progress,{});
 assert.throws(()=>accountRequest(result.state,{action:'sync',protocol:2,epoch:'classic'},()=>''),/CLIENT_UPDATE_REQUIRED/);
 assert.throws(()=>accountRequest(result.state,{action:'sync',protocol:4,catalogVersion:2,campaign:'classic',epoch:'new-campaign'},()=>''),/CLIENT_UPDATE_REQUIRED/);
 const stale=accountRequest(result.state,{action:'sync',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'classic',progress:legacy.progress},()=> '');assert.deepEqual(stale.state.progress,{});assert.equal(stale.write,undefined);
});
test('升级时主存档损坏仍归档旧备份；新战役备份不混入旧成绩',()=>{
 const disk=memory(),legacy:any={...fresh(),progress:{1:{steps:1,stars:3}}};delete legacy.campaign;
 disk.set(SAVE_KEY,'broken');disk.set(`${SAVE_KEY}-backup`,legacy);const store=new LocalStore(disk);
 assert.equal(store.data.campaign,CAMPAIGN);assert.equal(store.completed,0);assert.deepEqual(disk.get(`${SAVE_KEY}-classic-archive`).backup,legacy);
 store.start(1);store.move({from:0,to:1});assert.equal(new LocalStore(disk).completed,1);
});
test('旧客户端已确认的重置/注销及未完成本机替换能在升级后继续完成',()=>{
 const legacy:CloudState={version:1,epoch:'classic',progress:{1:{steps:1,stars:3}},verified:{},runs:{},updatedAt:1};
 for(const action of ['reset','delete'] as const){
  const result=accountRequest(legacy,{action,protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'classic',operationId:'pending-classic'},()=> 'new');
  assert.equal(result.state.campaign,CAMPAIGN);assert.deepEqual(result.state.progress,{});assert.equal(action==='delete'?result.remove:result.write,true);
 }
 const completed={...legacy,progress:{},lastOperation:{action:'reset' as const,token:'pending-classic'}};
 const retried=accountRequest(completed,{action:'reset',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'classic',operationId:'pending-classic'},()=> 'new');assert.equal(retried.state.campaign,CAMPAIGN);assert.equal(retried.state.lastOperation?.token,'pending-classic');
 const created={...legacy,lastOperation:{action:'create' as const,token:'pending-create'}};
 const restoredCreate=accountRequest(created,{action:'create',protocol:4,catalogVersion:2,campaign:CAMPAIGN,operationId:'pending-create'},()=> 'new');assert.equal(restoredCreate.state.campaign,CAMPAIGN);assert.deepEqual(restoredCreate.state.legacy,created);assert(restoredCreate.write);
 const disk=memory(),oldSave:any=fresh();delete oldSave.campaign;disk.set(CONTROL_KEY,{replacement:{data:oldSave,deleted:false}});
 const restored=new LocalStore(disk);assert(!restored.locked);assert.equal(restored.data.campaign,CAMPAIGN);decodeSave(restored.data);
});
