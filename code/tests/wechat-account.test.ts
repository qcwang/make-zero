import {CAMPAIGN,initialPosition,solveLevel} from '../packages/core/adventure';
import type {Level,Move} from '../packages/core/index';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,SAVE_KEY,CONTROL_KEY,type Storage} from '../apps/wechat/src/store';
import {CloudSync,type Transport,type CloudReply} from '../apps/wechat/src/cloud';
import {accountRequest,emptyState,type CloudState,type SyncRequest} from '../apps/wechat/cloud-src/service';
const owner='a'.repeat(64);
const memory=()=>{const data=new Map<string,any>();return {data,get:(key:string)=>data.get(key),set:(key:string,value:unknown)=>{data.set(key,structuredClone(value));},remove:(key:string)=>{data.delete(key);}};};
function backend(initial:CloudState|undefined={...emptyState(),epoch:'epoch-1',allowLegacyImport:true}){
 let state:CloudState|undefined=initial;let serial=1;const calls:SyncRequest[]=[];
 const call:Transport=async e=>{calls.push(structuredClone(e));if(e.action!=='load'&&e.owner!==owner)return {ok:false,code:'ACCOUNT_CHANGED'};
  try{const r=accountRequest(state,e,()=>`epoch-${++serial}`);if(r.write)state=structuredClone(r.state);if(r.remove)state=undefined;return structuredClone({ok:true,protocol:4,catalogVersion:2,campaign:CAMPAIGN,owner,exists:r.exists,state:r.state,conflicts:r.conflicts});}catch(e){return {ok:false,code:(e as Error).message};}
 };return {call,calls,snapshot:()=>state,get state(){return state;}};
}
function client(call:Transport,storage:Storage=memory()) {const store=new LocalStore(storage),sync=new CloudSync(store,call);return {store,sync};}
async function seed(c:ReturnType<typeof client>){c.store.setting('sound');c.store.start(1);c.store.move({from:0,to:1});c.store.start(2);await c.sync.sync();c.sync.pause();}

test('重置清空成绩/证明/棋局/队列/备份，保留账号与设置；旧设备不得恢复成绩',async()=>{
 const b=backend(),disk=memory(),a=client(b.call,disk),other=client(b.call);await seed(a);await other.sync.sync();other.sync.pause();
 const oldEpoch=b.state!.epoch;disk.set(`zero-account-${owner}`,a.store.data);disk.set(`zero-account-${'b'.repeat(64)}`,{keep:true});
 await a.sync.manage('reset');assert.notEqual(b.state!.epoch,oldEpoch);assert.deepEqual(b.state!.progress,{});assert.deepEqual(b.state!.verified,{});assert.deepEqual(b.state!.runs,{});
 assert.equal(a.store.completed,0);assert.equal(a.store.totalStars,0);assert.equal(a.store.data.current,1);assert.equal(a.store.unlocked,1);assert.equal(a.store.data.settings.sound,false);assert.equal(a.sync.meta.owner,owner);assert.deepEqual(a.sync.meta.dirty,{});assert.deepEqual(a.sync.meta.proofs,{});
 assert.equal(disk.get(`zero-account-${owner}`),undefined);assert.deepEqual(disk.get(`zero-account-${'b'.repeat(64)}`),{keep:true});assert.deepEqual(disk.get(`${SAVE_KEY}-backup`).progress,{});
 // Other device has an unsent better score and the previous epoch. Server refuses that entire generation.
 other.store.start(2);other.sync.resume();await other.sync.sync();await new Promise(r=>setTimeout(r,0));other.sync.pause();assert.equal(other.store.completed,0);assert.deepEqual(b.state!.progress,{});
 disk.set(SAVE_KEY,'broken');assert.equal(new LocalStore(disk).completed,0);
});

test('注销物理删除云文档/本机备份，重启不自动建号；显式重新开始为新账号',async()=>{
 const b=backend(),disk=memory(),a=client(b.call,disk);await seed(a);const stale=client(b.call);await stale.sync.sync();stale.sync.pause();
 disk.set(`zero-account-${owner}`,a.store.data);await a.sync.manage('delete');assert.equal(b.state,undefined);assert.equal(a.sync.status,'deleted');assert.equal(a.store.completed,0);
 for(const key of [SAVE_KEY,`${SAVE_KEY}-backup`,`zero-account-${owner}`])assert.equal(disk.get(key),undefined);
 assert.deepEqual(disk.get(CONTROL_KEY),{deleted:true});a.store.persist();assert.equal(disk.get(SAVE_KEY),undefined);
 const next=client(b.call,disk);const calls=b.calls.length;next.sync.resume();assert.equal(b.calls.length,calls);assert.throws(()=>next.store.start(1));
 stale.sync.resume();await new Promise(r=>setTimeout(r,0));stale.sync.pause();assert.equal(stale.sync.status,'deleted');assert.equal(stale.store.completed,0);assert.equal(b.state,undefined);
 await next.sync.manage('create');next.sync.pause();assert(b.snapshot());assert.deepEqual(b.snapshot()!.progress,{});assert.equal(next.store.completed,0);assert.equal(next.store.locked,false);assert.equal(next.store.data.settings.sound,true);
 a.sync.pause();
});

test('云端缺失不会被加载/旧同步创建；未启用用户可显式导入本机进度',async()=>{
 const b=backend(undefined); // explicit missing below, since default argument creates an existing fixture
 const removed=await b.call({action:'delete',protocol:4,catalogVersion:2,campaign:CAMPAIGN,owner,epoch:'epoch-1',operationId:'initial-delete'});assert(removed.ok&&!removed.exists);
 const a=client(b.call);a.store.start(1);a.store.move({from:0,to:1});await a.sync.sync();assert.equal(a.sync.status,'new');assert.equal(b.state,undefined);assert.equal(a.store.completed,1);
 await a.sync.manage('create');await a.sync.sync();a.sync.pause();assert.equal(b.snapshot()!.progress[1].stars,3);
});

for(const action of ['reset','delete'] as const)test(`${action} 回包丢失后重启：持久意图阻止旧存档上传，幂等恢复`,async()=>{
 const b=backend(),disk=memory();let lose=true;const call:Transport=async e=>{const r=await b.call(e);if(e.action===action&&lose){lose=false;throw Error('TIMEOUT');}return r;};
 const a=client(call,disk);await seed(a);await assert.rejects(a.sync.manage(action));assert.equal(a.sync.status,'pending');assert.throws(()=>a.store.start(1));assert.throws(()=>a.store.move({from:0,to:1}));
 const after=b.state?.epoch,next=client(b.call,disk);assert(next.store.pendingOperation);await next.sync.retryOperation();assert.equal(next.store.pendingOperation,undefined);assert.equal(next.store.completed,0);assert.equal(b.state?.epoch,after);assert.equal(next.sync.status,action==='delete'?'deleted':'synced');next.sync.pause();
});

test('注销回包丢失期间另一设备已重新建号，旧注销重试不能删除新账号',async()=>{
 const b=backend(),a=client(async e=>{const r=await b.call(e);if(e.action==='delete')throw Error('TIMEOUT');return r;});await seed(a);await assert.rejects(a.sync.manage('delete'));
 const created=await b.call({action:'create',protocol:4,catalogVersion:2,campaign:CAMPAIGN,owner,operationId:'fresh-account'});assert(created.ok);const epoch=b.state!.epoch;
 // Swap transport by recreating the controller over the same store, as after reconnect.
 const next=new CloudSync(a.store,b.call);await next.retryOperation();assert.equal(b.state!.epoch,epoch);assert(next.error);assert.equal(a.store.pendingOperation,undefined);next.pause();
});

test('持久意图写入失败时不提交破坏性请求；旧服务端不支持时保留全部进度',async()=>{
 const b=backend(),disk=memory(),a=client(b.call,{...disk,set:(k,v)=>{if(k===CONTROL_KEY)throw Error('disk full');disk.set(k,v);}});await seed(a);
 await assert.rejects(a.sync.manage('reset'));assert.equal(b.calls.filter(e=>e.action==='reset').length,0);assert.equal(a.store.completed,1);assert.equal(a.store.locked,false);
 const old=client(async()=>({ok:true,owner,state:emptyState(),conflicts:[]} as unknown as CloudReply));old.store.start(1);old.store.move({from:0,to:1});await assert.rejects(old.sync.manage('delete'),/SERVER_UPDATE_REQUIRED/);assert.equal(old.store.completed,1);assert.equal(old.store.pendingOperation,undefined);old.sync.pause();
});

for(const action of ['reset','delete'] as const)test(`${action} 云端完成后本机清理失败：重启优先完成清理，不读取旧备份`,async()=>{
 const b=backend(),disk=memory();let failing=false;
 const faulty:Storage={...disk,set:(k,v)=>{if(failing&&k===`${SAVE_KEY}-backup`)throw Error('disk full');disk.set(k,v);},remove:k=>{if(failing&&k===SAVE_KEY)throw Error('disk full');disk.remove(k);}};
 const a=client(b.call,faulty);await seed(a);failing=true;await assert.rejects(a.sync.manage(action));assert(a.store.control.replacement);assert.equal(a.store.completed,0);assert(a.store.locked);
 const pending=new LocalStore(faulty);assert.equal(pending.completed,0);assert(pending.locked);failing=false;const recovered=client(b.call,disk);assert.equal(recovered.store.completed,0);assert.equal(recovered.store.pendingOperation,undefined);assert.equal(recovered.store.control.deleted,action==='delete'?true:undefined);recovered.sync.pause();
});

test('预检离线不清空进度；同步未完成时拒绝重置；重复点击只有一个提交',async()=>{
 const b=backend();let offline=false,hold=false,release:()=>void=()=>{};
 const a=client(async e=>{if(offline)throw Error('NETWORK_ERROR');if(hold){hold=false;await new Promise<void>(r=>release=r);}return b.call(e);});await seed(a);
 offline=true;await assert.rejects(a.sync.manage('delete'));assert.equal(a.store.completed,1);assert.equal(a.store.pendingOperation,undefined);offline=false;
 hold=true;const reset=a.sync.manage('reset');await assert.rejects(a.sync.manage('delete'),/BUSY/);release();await reset;assert.equal(b.calls.filter(e=>e.action==='reset').length,1);a.sync.pause();
});

test('旧协议/缺少身份/旧代际不能写入；迁移保留原成绩；重置不会波及其他账户',()=>{
 const legacy={...emptyState(),progress:{1:{steps:1,stars:3}}};assert.throws(()=>accountRequest(legacy,{action:'sync'},()=>''),/CLIENT_UPDATE_REQUIRED/);
 const migrated=accountRequest(legacy,{action:'load',protocol:4,catalogVersion:2,campaign:CAMPAIGN},()=>'migration-epoch');assert.equal(migrated.state.progress[1].stars,3);assert(migrated.write);
 const reset=accountRequest(migrated.state,{action:'reset',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'migration-epoch',operationId:'reset-id-1'},()=>'new-epoch');
 const stale=accountRequest(reset.state,{action:'sync',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'migration-epoch',progress:legacy.progress},()=>{throw Error('must not rotate');});assert.equal(stale.write,undefined);assert.deepEqual(stale.state.progress,{});assert.equal(legacy.progress[1].stars,3);
 assert.equal(accountRequest(undefined,{action:'sync',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'stale'},()=>'').exists,false);
});


test('旧客户端升级后缺少代际号，不能把注销或重置前的历史存档重新导入',async()=>{
 const b=backend(),disk=memory(),a=client(b.call,disk);await seed(a);
 const legacy=structuredClone(a.store.data);delete legacy.cloud!.epoch;
 await a.sync.manage('reset');disk.set(SAVE_KEY,legacy);
 const upgraded=client(b.call,disk);await upgraded.sync.sync();upgraded.sync.pause();assert.equal(upgraded.store.completed,0);assert.deepEqual(b.state!.progress,{});
 // Also discard never-bound stale local data when joining an already reset account.
 delete legacy.cloud;disk.set(SAVE_KEY,legacy);const unbound=client(b.call,disk);await unbound.sync.sync();unbound.sync.pause();assert.equal(unbound.store.completed,0);assert.deepEqual(b.state!.progress,{});
});

test('真实界面触摸流程：取消不改数据，重置返回首页，注销成功直接退出',async()=>{
 const original={wx:(globalThis as any).wx,raf:(globalThis as any).requestAnimationFrame,caf:(globalThis as any).cancelAnimationFrame};
 const disk=memory(),b=backend();const painted:string[]=[];const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),fillText:(s:string)=>painted.push(s),createLinearGradient:()=>({addColorStop(){}})} as any,{get:(t,k)=>t[k]??(()=>{})});
 (globalThis as any).wx={getWindowInfo:()=>({windowWidth:390,windowHeight:844,pixelRatio:1}),createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:disk.get,setStorageSync:disk.set,removeStorageSync:disk.remove,onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){},cloud:{init(){},callFunction({data,success,fail}:any){b.call(data).then(result=>success({result}),fail);}}};
 (globalThis as any).requestAnimationFrame=()=>1;(globalThis as any).cancelAnimationFrame=()=>{};
 let exits=0;(globalThis as any).wx.exitMiniProgram=()=>{exits++;};
 const {ZeroGame}=await import('../apps/wechat/src/main');const game=new ZeroGame();
 const settle=async()=>{for(let i=0;i<50;i++)await Promise.resolve();};
 const tap=(id:string)=>{game.draw();const button=game.buttons.find(b=>b.id===id);assert(button,id);const x=(button.x+button.w/2)*game.scale+game.left,y=(button.y+button.h/2)*game.scale;game.down(1,x,y);game.up(1,x,y);game.draw();};
 try{
  await settle();game.store.start(1);game.store.move({from:0,to:1});await game.cloud.sync();game.cloud.pause();const before=structuredClone(game.store.data);
  tap('settings');assert(game.buttons.some(button=>button.id==='reset-all'));assert(game.buttons.some(button=>button.id==='delete-account'));assert(!game.buttons.some(button=>button.id==='account-data'));
  tap('reset-all');await settle();assert.deepEqual(game.store.data,before);assert.equal(b.calls.filter(e=>e.action==='reset').length,0);
  tap('cancel-account');assert.equal(game.modal,'settings');assert.deepEqual(game.store.data,before);
  tap('delete-account');tap('close-modal');assert.equal(game.modal,'settings');assert.deepEqual(game.store.data,before);assert.equal(b.calls.filter(e=>e.action==='delete').length,0);
  tap('reset-all');tap('confirm-account');tap('confirm-account');await settle();assert.equal(game.modal,'');assert.equal(game.screen,'home');assert.equal(game.store.completed,0);assert.equal(b.calls.filter(e=>e.action==='reset').length,1);assert.equal(exits,0);game.draw();assert(painted.includes('全部进度已重置'));
  tap('settings');tap('delete-account');tap('confirm-account');await settle();assert.equal(game.modal,'');assert.equal(exits,1);assert.equal(b.state,undefined);assert.equal(game.store.control.deleted,true);game.draw();assert(painted.includes('游戏账号已注销'));
  (game as any).exitRequested=false;(globalThis as any).wx.exitMiniProgram=({fail}:any)=>fail();(game as any).exitGame();assert.equal(game.modal,'account-result');game.draw();assert(painted.includes('退出游戏'));
  (globalThis as any).wx.exitMiniProgram=()=>{exits++;};tap('account-done');assert.equal(exits,2);tap('close-modal');
  tap('settings');assert(!game.buttons.some(button=>button.id==='reset-all'));assert(game.buttons.find(button=>button.id==='sound')?.disabled);tap('sound');tap('close-modal');tap('continue');assert.equal(game.modal,'account-data');assert.equal(b.state,undefined);assert.equal(game.screen,'home');
 }finally{game.cloud.pause();game.hints.cancel();clearTimeout((game as any).toastTimer);(globalThis as any).wx=original.wx;(globalThis as any).requestAnimationFrame=original.raf;(globalThis as any).cancelAnimationFrame=original.caf;}
});

test('首页云朵：断网不阻断游玩，待保存可重试，成功变绿且点击无动作',async()=>{
 const original={wx:(globalThis as any).wx,raf:(globalThis as any).requestAnimationFrame,caf:(globalThis as any).cancelAnimationFrame};
 const disk=memory(),b=backend();let connected=true,failSave=false,requests=0;let networkChanged:(value:any)=>void=()=>{};
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}})} as any,{get:(t,k)=>t[k]??(()=>{})});
 (globalThis as any).wx={getWindowInfo:()=>({windowWidth:390,windowHeight:844,pixelRatio:1}),createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:disk.get,setStorageSync:disk.set,removeStorageSync:disk.remove,onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){},getNetworkType:({success}:any)=>success({networkType:connected?'wifi':'none'}),onNetworkStatusChange:(fn:any)=>{networkChanged=fn;},cloud:{init(){},callFunction({data,success,fail}:any){requests++;if(failSave){fail(Error('temporary failure'));return;}b.call(data).then(result=>success({result}),fail);}}};
 (globalThis as any).requestAnimationFrame=()=>1;(globalThis as any).cancelAnimationFrame=()=>{};
 const {ZeroGame}=await import('../apps/wechat/src/main');const game=new ZeroGame();
 const settle=async()=>{for(let i=0;i<80;i++)await Promise.resolve();};
 const tap=(id:string)=>{game.draw();const button=game.buttons.find(b=>b.id===id);assert(button,id);const x=(button.x+button.w/2)*game.scale+game.left,y=(button.y+button.h/2)*game.scale;game.down(1,x,y);game.up(1,x,y);game.draw();};
 try{
  await settle();assert.equal(game.homeSyncState,'synced');const initial=requests;tap('save-status');await settle();assert.equal(requests,initial);assert.equal(game.modal,'');
  connected=false;networkChanged({isConnected:false});assert.equal(game.homeSyncState,'offline');tap('save-status');await settle();assert.equal(requests,initial);assert.equal(game.modal,'');assert.match((game as any).toastText,/稍后再试.*继续玩/);
  tap('continue');assert.equal(game.screen,'game');game.store.move({from:0,to:1});game.screen='home';assert.equal(game.store.completed,1);
  connected=true;networkChanged({isConnected:true});assert.equal(game.homeSyncState,'pending');failSave=true;tap('save-status');await settle();assert.equal(game.homeSyncState,'pending');assert.equal(game.modal,'');assert.equal(game.store.completed,1);
  failSave=false;const before=requests;tap('save-status');tap('save-status');await settle();assert.equal(game.homeSyncState,'synced');assert.equal(b.state!.progress[1].stars,3);assert.equal(requests-before,2);assert.equal(game.modal,'');
  const saved=requests;tap('save-status');await settle();assert.equal(requests,saved);
  // A previously successful save must not mask fresh local changes or write failures.
  game.cloud.meta.dirty[1]={base:0,token:'new'};assert.equal(game.homeSyncState,'pending');delete game.cloud.meta.dirty[1];
  game.store.saveFailed=true;assert.equal(game.homeSyncState,'pending');game.store.saveFailed=false;
  // Late network-query callbacks cannot overwrite a more recent connectivity event.
  let reply:(value:any)=>void=()=>{};(globalThis as any).wx.getNetworkType=({success}:any)=>{reply=success;};
  const checking=(game as any).checkNetwork();connected=false;networkChanged({isConnected:false});reply({networkType:'wifi'});await checking;assert.equal(game.homeSyncState,'offline');
 }finally{game.cloud.pause();game.hints.cancel();clearTimeout((game as any).toastTimer);(globalThis as any).wx=original.wx;(globalThis as any).requestAnimationFrame=original.raf;(globalThis as any).cancelAnimationFrame=original.caf;}
});
