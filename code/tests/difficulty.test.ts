import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels,originalLevels,scoreFor,levelRevision,betterScore,CATALOG_VERSION} from '../packages/core/catalog';
import {cleared} from '../packages/core/index';
import {CAMPAIGN,replayLevel,applyAction,initialPosition} from '../packages/core/adventure';
import {LocalStore,systemNickname,SAVE_KEY,decodeSave,fresh} from '../apps/wechat/src/store';
import {CloudSync,type Transport} from '../apps/wechat/src/cloud';
import {accountRequest,emptyState,type CloudState} from '../apps/wechat/cloud-src/service';
import {lessons} from '../scripts/difficulty-design';
import {experienced} from '../apps/wechat/src/tutorials';
const memory=()=>{const data=new Map<string,any>();return {get:(k:string)=>data.get(k),set:(k:string,v:unknown)=>data.set(k,structuredClone(v)),remove:(k:string)=>data.delete(k)};};

test('难度曲线：教学不变，中后期不回到两三步；机关保留实际作用，禁止长搬运',()=>{
 for(const l of levels){
  const old=originalLevels[l.id-1];
  if(lessons.has(l.id)){assert.deepEqual(l.board,old.board);assert.deepEqual(l.solution,old.solution);assert.equal(l.revision,old.revision);continue;}
  assert.equal(l.revision,old.revision+1);assert(l.solution!.length>=old.solution!.length||l.board.filter(Boolean).length>old.board.filter(Boolean).length,`第 ${l.id} 关增加顺序规划`);
  if(l.id>60)assert(l.solution!.length>=6);if(l.id>140)assert(l.solution!.length>=10);
  const uses=(level:typeof l)=>{let p=initialPosition(level),consecutive=0,pure=0;const kinds=new Set<string>();for(const m of level.solution!){const effect=experienced(level,p,m,false);effect.forEach(k=>kinds.add(k));if(m.kind==='magnet'||p.board[m.to]||effect.some(k=>['portal','gate','bridge'].includes(k)))consecutive=0;else{pure++;consecutive++;}if(level===l&&l.id>60)assert(consecutive<=3);p=applyAction(level,p,m);}if(level===l&&l.id>60)assert(pure/level.solution!.length<=.4);return kinds;};
  const before=uses(old),after=uses(l);for(const kind of before)assert(after.has(kind),`${l.id} ${kind} 仍参与参考解法`);
 }
 for(const [start,end,floor] of [[21,60,1.35],[61,100,1.6],[101,140,1.6],[141,200,1.8]]){
  const total=(ls:typeof levels)=>ls.slice(start-1,end).reduce((s,l)=>s+l.solution!.length,0);
  assert(total(levels)/total(originalLevels)>=floor,`${start}–${end} 关的挑战提升`);
 }
});

test('升级保留每个旧棋局、成绩、星星、昵称；重开才使用新版布局',()=>{
 for(const old of originalLevels){
  const disk=memory(),save=fresh();save.progress=Object.fromEntries(originalLevels.slice(0,old.id-1).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));save.current=old.id;save.profile={nickname:'小岛',updatedAt:1};
  const prefix=old.solution!.slice(0,Math.max(0,old.solution!.length-1));save.runs[old.id]={levelId:old.id,revision:old.revision,moves:prefix};disk.set(SAVE_KEY,save);
  const store=new LocalStore(disk);assert.equal(store.completed,old.id-1);assert.equal(store.totalStars,(old.id-1)*3);assert.equal(store.data.profile!.nickname,systemNickname('小岛'));
  assert.equal(store.level().revision,old.revision);assert.deepEqual(store.position(),replayLevel(old,prefix));
  const result=store.move(old.solution!.at(-1)!);assert(result.complete);assert.equal(result.score?.stars,3);decodeSave(store.data);
  store.start(old.id,true);assert.equal(store.level().revision,levels[old.id-1].revision);assert.deepEqual(store.board(),levels[old.id-1].board);assert.equal(store.totalStars,old.id*3);
 }
});

test('旧星级按旧门槛验证，新旧步数不直接比较；未知版本与伪造分数被拒绝',()=>{
 const old=originalLevels[179],now=levels[179],legacy=scoreFor(old,old.optimalSteps),modern=scoreFor(now,now.optimalSteps);
 assert(betterScore(now.id,modern,legacy));assert(!betterScore(now.id,legacy,modern));assert(!betterScore(now.id,scoreFor(now,now.twoStarMax+2),legacy));
 assert.equal(levelRevision(now.id,999),undefined);assert.equal(levelRevision(now.id)?.revision,old.revision);
 const save=fresh();save.progress=Object.fromEntries(originalLevels.slice(0,180).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));decodeSave(save);
 save.progress[180]={...modern,revision:999};assert.throws(()=>decodeSave(save));save.progress[180]={...modern,steps:1};assert.throws(()=>decodeSave(save));
});

test('云端兼容离线旧证明及新版证明，升级后跨设备同步不降星、不丢昵称',async()=>{
 const disk=memory(),old=originalLevels[149],now=levels[149],save=fresh();save.profile={nickname:'星河',updatedAt:1};save.progress=Object.fromEntries(originalLevels.slice(0,150).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
 save.cloud={versions:{},dirty:{},conflicts:{},proofs:{150:old.solution!}};disk.set(SAVE_KEY,save);
 let state:CloudState={...emptyState(),epoch:'stable',allowLegacyImport:true};
 const call:Transport=async request=>{const result=accountRequest(state,request,()=>{throw Error('must preserve epoch');});if(result.write)state=structuredClone(result.state);return {ok:true,protocol:4,catalogVersion:CATALOG_VERSION,owner:'a'.repeat(64),state:result.state,exists:result.exists,conflicts:result.conflicts};};
 const store=new LocalStore(disk),sync=new CloudSync(store,call);let other:CloudSync|undefined;
 try{
  await sync.sync();assert(sync.fullySynced);assert.deepEqual(state.verified[150],scoreFor(old,old.optimalSteps));assert.equal(state.profile!.nickname,systemNickname('星河'));
  store.start(150,true);for(const move of now.solution!)store.move(move);await sync.sync();assert(sync.fullySynced);assert.deepEqual(state.verified[150],scoreFor(now,now.optimalSteps));assert.equal(state.epoch,'stable');
  const next=new LocalStore(memory());other=new CloudSync(next,call);await other.sync();assert.equal(next.totalStars,450);assert.equal(next.data.profile!.nickname,systemNickname('星河'));assert.equal(next.data.progress[150].revision,now.revision);
  // Delayed old proof is still verifiable, but cannot replace a newer three-star record.
  const late=accountRequest(state,{action:'sync',protocol:4,catalogVersion:2,campaign:CAMPAIGN,epoch:'stable',progress:save.progress,proofs:{150:old.solution!}},()=> 'unused');assert.equal(late.state.verified[150].revision,now.revision);
 }finally{sync.pause();other?.pause();}
});

test('云端尚未更新关卡校验时，客户端保留待传新棋局而不报已同步',async()=>{
 const store=new LocalStore(memory());store.data.progress=Object.fromEntries(levels.slice(0,19).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));store.start(20);
 const sync=new CloudSync(store,async()=>({ok:true,protocol:4,owner:'a'.repeat(64),state:{...emptyState(),epoch:'old'},exists:true,conflicts:[]} as any));
 try{await sync.sync();assert.equal(sync.error,'SERVER_UPDATE_REQUIRED');assert(!sync.fullySynced);assert(store.data.runs[20]);assert.equal(store.totalStars,57);}finally{sync.pause();}
});
