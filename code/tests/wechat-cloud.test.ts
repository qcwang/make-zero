import {CAMPAIGN,initialPosition,solveLevel} from '../packages/core/adventure';
import type {Level,Move} from '../packages/core/index';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,SAVE_KEY,decodeSave} from '../apps/wechat/src/store';
import {CloudSync,type Transport} from '../apps/wechat/src/cloud';
import {emptyState,mergeRequest,type CloudState,type SyncRequest} from '../apps/wechat/cloud-src/service';
import rawSource from '../packages/core/levels.json';
const source=rawSource as (Level&{solution:Move[]})[];
const owner='a'.repeat(64);
const memory=()=>{const data=new Map<string,unknown>();return {data,get:(k:string)=>data.get(k),set:(k:string,v:unknown)=>data.set(k,structuredClone(v))};};
function backend(){let state={...emptyState(),epoch:'test-generation-1',allowLegacyImport:true};const calls:SyncRequest[]=[];const call:Transport=async e=>{calls.push(structuredClone(e));if(e.action==='sync'&&e.owner!==owner)return {ok:false,code:'ACCOUNT_CHANGED'};const r=mergeRequest(state,e);state={...r.state,epoch:r.state.epoch!,allowLegacyImport:!!r.state.allowLegacyImport};return structuredClone({ok:true,protocol:4,catalogVersion:2,campaign:CAMPAIGN,exists:true,owner,...r});};return {call,calls,get state(){return state;}};}
function client(call:Transport,storage=memory(),canApply=(_id:number)=>true){const store=new LocalStore(storage),sync=new CloudSync(store,call,()=>{},canApply);return {store,sync,storage};}
async function flush(c:ReturnType<typeof client>){await c.sync.sync();c.sync.pause();}
const settle=async()=>{for(let i=0;i<20;i++)await Promise.resolve();};

test('自动同步合并30秒内连续操作，重复唤醒和无变化不会追加请求',async t=>{
 t.mock.timers.enable({apis:['Date','setTimeout'],now:1000000});
 const b=backend(),c=client(b.call);
 try{
  c.sync.resume();c.sync.resume();await settle();assert.equal(b.calls.length,1);assert.equal(b.calls[0].action,'load');
  c.store.start(1);c.store.move({from:0,to:2});assert.equal(c.sync.status,'idle');
  assert.equal((c.storage.get(SAVE_KEY) as any).runs[1].moves.length,1);
  t.mock.timers.tick(10000);c.store.move({from:2,to:0});c.sync.resume();await settle();assert.equal(b.calls.length,1);
  t.mock.timers.tick(19999);await settle();assert.equal(b.calls.length,1);
  t.mock.timers.tick(1);await settle();assert.equal(b.calls.length,2);assert.equal(b.state.runs[1].run?.moves.length,2);
  c.sync.resume();await settle();assert.equal(b.calls.length,2);
  t.mock.timers.tick(120000);await settle();assert.equal(b.calls.length,2);
 }finally{c.sync.pause();t.mock.timers.reset();}
});

test('通关优先安排同步，连续通关受冷却限制，手动同步立即执行',async t=>{
 t.mock.timers.enable({apis:['Date','setTimeout'],now:1000000});
 const b=backend(),c=client(b.call);
 try{
  c.sync.resume();await settle();t.mock.timers.tick(60000);
  c.store.start(1);c.store.move(source[0].solution[0]);
  t.mock.timers.tick(7999);await settle();assert.equal(b.calls.length,1);
  t.mock.timers.tick(1);await settle();assert.equal(b.state.verified[1].steps,1);assert.equal(b.calls.length,2);
  c.store.start(2);for(const move of source[1].solution)c.store.move(move);
  t.mock.timers.tick(8000);await settle();assert.equal(b.calls.length,2);
  await c.sync.sync(true);assert.equal(b.state.verified[2].steps,2);assert.equal(c.sync.status,'synced');
  const calls=b.calls.length;t.mock.timers.tick(60000);await settle();assert.equal(b.calls.length,calls);
 }finally{c.sync.pause();t.mock.timers.reset();}
});

test('退后台尽力提交待同步操作，暂停期间不再轮询，重新启动可恢复',async t=>{
 t.mock.timers.enable({apis:['Date','setTimeout'],now:1000000});
 const b=backend(),c=client(b.call);
 try{
  c.sync.resume();await settle();c.store.start(1);c.store.move({from:0,to:2});
  c.sync.pause(true);await settle();assert.equal(b.state.runs[1].run?.moves.length,1);
  const calls=b.calls.length;t.mock.timers.tick(120000);await settle();assert.equal(b.calls.length,calls);
  c.sync.resume();await settle();assert.equal(c.sync.status,'synced');assert.equal(b.calls.length,calls+1);
 }finally{c.sync.pause();t.mock.timers.reset();}
});

test('断网重试按30秒、60秒退避，新操作和网络唤醒不会缩短等待',async t=>{
 t.mock.timers.enable({apis:['Date','setTimeout'],now:1000000});
 let calls=0;const c=client(async()=>{calls++;throw Error('offline');});
 try{
  c.sync.resume();await settle();assert.equal(calls,1);
  c.store.start(1);c.store.move({from:0,to:2});
  t.mock.timers.tick(5000);c.sync.resume();await settle();assert.equal(calls,1);
  t.mock.timers.tick(25000);await settle();assert.equal(calls,2);
  c.store.move({from:2,to:0});c.sync.resume();t.mock.timers.tick(59999);await settle();assert.equal(calls,2);
  t.mock.timers.tick(1);await settle();assert.equal(calls,3);assert.equal((c.storage.get(SAVE_KEY) as any).runs[1].moves.length,2);
 }finally{c.sync.pause();t.mock.timers.reset();}
});

test('请求等待期间新增操作的定时器不能绕过失败后的退避时间',async t=>{
 t.mock.timers.enable({apis:['Date','setTimeout'],now:1000000});
 let calls=0,rejectRequest:(reason:Error)=>void=()=>{};
 const c=client(()=>{calls++;return new Promise((_resolve,reject)=>rejectRequest=reject);});
 try{
  c.sync.resume();t.mock.timers.tick(1000);c.store.start(1);
  t.mock.timers.tick(11000);rejectRequest(Error('timeout'));await settle();
  t.mock.timers.tick(19000);await settle();assert.equal(calls,1);
  t.mock.timers.tick(11000);await settle();assert.equal(calls,2);
  rejectRequest(Error('offline'));await settle();
 }finally{c.sync.pause();t.mock.timers.reset();}
});

test('云存档：200关操作在服务端验证，星级、进度可在第二台设备恢复',async()=>{
 const b=backend(),a=client(b.call);try{
  for(const level of source){a.store.start(level.id);for(const move of level.solution)a.store.move(move);}
  await flush(a);assert.equal(Object.keys(b.state.verified).length,200);assert.equal(a.sync.status,'synced');
  const second=client(b.call);await flush(second);assert.equal(second.store.totalStars,600);assert.equal(second.store.unlocked,200);decodeSave(second.store.data);
 }finally{a.sync.pause();}
});
test('旧本机存档导入个人进度，不冒充已验证成绩',async()=>{
 const b=backend(),storage=memory(),old=new LocalStore(storage);old.start(1);old.move({from:0,to:1});
 const c=client(b.call,storage);await flush(c);assert.equal(b.state.progress[1].stars,3);assert.deepEqual(b.state.verified,{});
});
test('拒绝跳关、伪造操作、错误修订号、超长token；事务输入失败不改变旧数据',()=>{
 const state=emptyState();
 for(const e of [
  {progress:{2:{steps:1,stars:3}}},
  {progress:{1:{steps:1,stars:3}},proofs:{1:[{from:0,to:8}]}},
  {changes:{1:{base:0,token:'12345678',run:{levelId:1,revision:999,moves:[]}}}},
  {changes:{1:{base:0,token:'x',run:null}}}
 ])assert.throws(()=>mergeRequest(state,{action:'sync',...e} as SyncRequest));
 assert.deepEqual(state,emptyState());
});
test('两个设备的同关棋局冲突必须明确选择，旧写入不能覆盖新棋局',async()=>{
 const b=backend(),a=client(b.call),c=client(b.call);
 await a.sync.sync();await c.sync.sync();
 a.store.start(1);a.store.move({from:0,to:2});await a.sync.sync();
 c.store.start(1);c.store.move({from:1,to:3});await c.sync.sync();
 assert.equal(c.sync.status,'conflict');assert.equal(b.state.runs[1].run?.moves[0].to,2);assert.equal(c.store.moves()[0].to,3);
 c.sync.pause();c.sync.resolve(1,'cloud');assert.equal(c.store.moves()[0].to,2);a.sync.pause();
});
test('选择本机棋局以最新版本提交，同时保留合并后的最佳成绩',async()=>{
 const b=backend(),a=client(b.call),c=client(b.call);
 await a.sync.sync();await c.sync.sync();a.store.start(1);a.store.move({from:0,to:2});await a.sync.sync();
 c.store.start(1);c.store.move({from:1,to:3});await c.sync.sync();c.sync.pause();c.sync.resolve(1,'local');c.sync.resume();
 await new Promise(r=>setTimeout(r,0));assert.equal(b.state.runs[1].run?.moves[0].to,3);a.sync.pause();c.sync.pause();
});
test('断网重启仍保留待上传队列、通关证明；恢复联网后同步',async()=>{
 const b=backend(),storage=memory(),a=client(async()=>{throw Error('offline');},storage);
 a.store.start(1);a.store.move({from:0,to:1});await flush(a);assert.equal(a.sync.status,'offline');
 const c=client(b.call,storage);await flush(c);assert.equal(c.sync.status,'synced');assert.equal(b.state.verified[1].steps,1);assert.equal(c.store.data.cloud?.dirty[1],undefined);
});
test('响应丢失后的重试是幂等的，不产生冲突或增加棋局版本',async()=>{
 const b=backend();let fail=true;const c=client(async e=>{const reply=await b.call(e);if(e.action==='sync'&&fail){fail=false;throw Error('response lost');}return reply;});
 c.store.start(1);c.store.move({from:0,to:2});await c.sync.sync();const version=b.state.runs[1].version;
 await flush(c);assert.equal(b.state.runs[1].version,version);assert.equal(c.sync.status,'synced');
});
test('请求飞行中继续操作：新路径不被回包覆盖，下一批正确续写',async()=>{
 const b=backend();let release:(()=>void)|undefined;let block=false;
 const c=client(async e=>{const r=await b.call(e);if(block&&e.action==='sync'){block=false;await new Promise<void>(resolve=>release=resolve);}return r;});
 await c.sync.sync();c.store.start(1);c.store.move({from:0,to:2});block=true;const pending=c.sync.sync();
 await new Promise(r=>setTimeout(r,0));c.store.move({from:2,to:0});release!();await pending;
 assert.equal(c.store.moves().length,2);await flush(c);assert.equal(b.state.runs[1].run?.moves.length,2);assert.equal(c.sync.status,'synced');
});
test('云端棋局不会突然替换正在操作的棋盘',async()=>{
 const b=backend(),a=client(b.call);a.store.start(1);a.store.move({from:0,to:2});await flush(a);
 const c=client(b.call,memory(),()=>false);await flush(c);assert.equal(c.store.moves().length,0);assert.equal(c.sync.status,'conflict');
});
test('微信账号变化时阻断自动合并；用户切换前必须成功备份',async()=>{
 const b=backend(),a=client(b.call);a.store.start(1);a.store.move({from:0,to:1});await flush(a);
 const next='b'.repeat(64);const calls:SyncRequest[]=[];
 const c=client(async e=>{calls.push(e);return {ok:true,protocol:4,catalogVersion:2,campaign:CAMPAIGN,exists:true,owner:next,state:{...emptyState(),epoch:'next-generation'},conflicts:[]};},a.storage);
 await flush(c);assert.equal(c.sync.status,'account');assert.equal(calls.length,1);assert.equal(c.store.completed,1);
 assert.throws(()=>c.sync.switchAccount(()=>{throw Error('disk full');}));assert.equal(c.store.completed,1);
 let archive:any;c.sync.switchAccount((_owner,data)=>archive=data);assert.equal(archive.progress[1].stars,3);assert.equal(c.store.completed,0);assert.equal(c.sync.meta.owner,next);
});

test('云函数入口：只接受正确AppID的微信/工具身份，拒绝HTTP、伪造用户及无身份调用',async()=>{
 const {readFile}=await import('node:fs/promises');const {runInNewContext}=await import('node:vm');const crypto=await import('node:crypto');
 const bundle=await readFile(new URL('../apps/wechat/cloudfunctions/zeroSave/index.js',import.meta.url),'utf8');
 let context:any={APPID:'wx9410c9ad299faea3',OPENID:'user-A',SOURCE:'wx_devtools'};const docs=new Map<string,CloudState>();
 const db={runTransaction:async(fn:Function)=>({result:await fn({collection:()=>({doc:(id:string)=>({get:async()=>{if(!docs.has(id))throw Error('document not exist');return {data:{...docs.get(id),_id:id}};},set:async({data}:any)=>{assert.equal(data._id,undefined);docs.set(id,data);},remove:async()=>{docs.delete(id);}})})})})};
 const sdk={init:()=>{},getWXContext:()=>context,database:()=>db,DYNAMIC_CURRENT_ENV:'dynamic'};
 const module={exports:{} as any};runInNewContext(bundle,{module,exports:module.exports,require:(id:string)=>id==='wx-server-sdk'?sdk:crypto,console});
 const main=(event:any)=>module.exports.main({protocol:4,catalogVersion:2,campaign:CAMPAIGN,...event});let r=await main({action:'load'});assert.equal(r.ok,true);const first=r.owner;r=await main({action:'create',owner:first,operationId:'create-first'});const epoch=r.state.epoch;
 r=await main({action:'sync',owner:first,epoch,progress:{1:{steps:1,stars:3}},proofs:{1:[{from:0,to:1}]}});assert.equal(r.ok,true);assert.equal(docs.size,1);r=await main({action:'sync',owner:first,epoch,progress:{1:{steps:1,stars:3}}});assert.equal(r.ok,true);
 for(const source of ['wx_http','wx_trigger','wx_unknown','scf','wx_client,scf',undefined]){context.SOURCE=source;assert.equal((await main({action:'load'})).code,'UNAUTHORIZED');}
 context={APPID:'another-app',OPENID:'user-A',SOURCE:'wx_client'};assert.equal((await main({action:'load'})).code,'UNAUTHORIZED');
 context={APPID:'wx9410c9ad299faea3',OPENID:'user-B',SOURCE:'wx_client'};assert.equal((await main({action:'sync',owner:first})).code,'ACCOUNT_CHANGED');r=await main({action:'load',OPENID:'user-A'});assert.notEqual(r.owner,first);assert.equal(Object.keys(r.state.progress).length,0);
 context.OPENID='';assert.equal((await main({action:'load'})).code,'UNAUTHORIZED');
 context={APPID:'wx9410c9ad299faea3',OPENID:'user-A',SOURCE:'wx_client'};
 assert.equal((await main({action:'sync',owner:first,protocol:1})).code,'CLIENT_UPDATE_REQUIRED');
 const reset=await main({action:'reset',owner:first,epoch,operationId:'real-entry-reset'});assert.equal(reset.ok,true);assert.equal(Object.keys(docs.get(first)!.progress).length,0);assert.notEqual(reset.state.epoch,epoch);
 const removed=await main({action:'delete',owner:first,epoch:reset.state.epoch,operationId:'real-entry-delete'});assert.equal(removed.exists,false);assert.equal(docs.has(first),false);
 const stale=await main({action:'sync',owner:first,epoch,progress:{1:{steps:1,stars:3}}});assert.equal(stale.exists,false);assert.equal(docs.has(first),false);

});
