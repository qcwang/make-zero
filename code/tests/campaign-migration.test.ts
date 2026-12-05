import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,fresh,SAVE_KEY,LEGACY_ARCHIVE_KEY,JOURNAL_KEY,CONTROL_KEY,decodeSave,decodeLegacySave} from '../apps/wechat/src/store';
import {LEGACY_CAMPAIGN,CAMPAIGN,replayLevel} from '../packages/core/adventure';
import {originalLevels,legacyLevels,levels,scoreFor} from '../packages/core/catalog';
import {dailyLevel} from '../packages/core/daily';
const date='2026-12-06',now=()=>Date.parse(date+'T04:00:00Z');
function disk(){const values=new Map<string,any>();return {values,get:(k:string)=>structuredClone(values.get(k)),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));},remove:(k:string)=>{values.delete(k);},keys:()=>[...values.keys()]};}
function legacy(catalog=legacyLevels){
 const save=fresh();save.campaign=LEGACY_CAMPAIGN;save.current=200;save.progress=Object.fromEntries(catalog.map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
 save.runs[200]={levelId:200,revision:catalog[199].revision,moves:catalog[199].solution!.slice(0,2),undosUsed:2};
 save.settings={sound:false,motion:false,vibration:false};save.profile={nickname:'游客123456',updatedAt:1};save.tutorials={stone:'learned'};
 const daily=dailyLevel(date);save.daily={[date]:{version:1,levelId:daily.id,revision:daily.revision,run:daily.solution!.slice(0,2),undosUsed:2,best:scoreFor(daily,daily.optimalSteps)}};
 return save;
}
function assertUpgraded(store:LocalStore,old:ReturnType<typeof legacy>){
 assert(!store.locked);assert.equal(store.data.campaign,CAMPAIGN);assert.equal(store.data.current,1);assert.equal(store.completed,0);assert.equal(store.totalStars,0);assert.equal(store.unlocked,1);assert.deepEqual(store.data.runs,{});
 assert.deepEqual(store.data.settings,old.settings);assert.deepEqual(store.data.profile,old.profile);assert.deepEqual(store.data.daily,old.daily);assert.equal(store.dailyUnlocked,true);decodeSave(store.data);
}
for(const catalog of [originalLevels,legacyLevels])test(`迁移旧200关revision ${catalog[199].revision}：完整归档，独立新版主线，保留每日解锁及棋局`,()=>{
 const d=disk(),old=legacy(catalog);decodeLegacySave(old);d.set(SAVE_KEY,old);d.set(SAVE_KEY+'-backup',old);
 const store=new LocalStore(d,now);assertUpgraded(store,old);assert.deepEqual(d.get(LEGACY_ARCHIVE_KEY),{primary:old,backup:old});
 store.startDaily();assert.equal(store.undosRemaining,1);assert.deepEqual(store.position(),replayLevel(dailyLevel(date),old.daily![date].run!));for(const m of dailyLevel(date).solution!.slice(2))store.move(m);assert.equal(store.dailyEntry()!.best!.stars,3);assert.equal(store.completed,0);
 store.start(1);for(const m of levels[0].solution!)store.move(m);assert.equal(store.completed,1);assert.equal(store.totalStars,3);assert.equal(new LocalStore(d,now).completed,1);assert.deepEqual(d.get(LEGACY_ARCHIVE_KEY).primary,old);
 store.reset();assert.equal(d.get(LEGACY_ARCHIVE_KEY),undefined);assert.equal(store.data.daily,undefined);assert.equal(store.dailyUnlocked,true);
});
test('迁移归档失败不覆盖旧主备份；重试可以继续',()=>{
 const d=disk(),old=legacy();d.set(SAVE_KEY,old);d.set(SAVE_KEY+'-backup',old);let fail=true;
 const store=new LocalStore({...d,set:(k,v)=>{if(fail&&k===LEGACY_ARCHIVE_KEY)throw Error('full');d.set(k,v);}},now);
 assert(store.locked);assert.throws(()=>store.start(1));assert.deepEqual(d.get(SAVE_KEY),old);assert.deepEqual(d.get(SAVE_KEY+'-backup'),old);
 fail=false;store.retrySave();assertUpgraded(store,old);assert.deepEqual(d.get(LEGACY_ARCHIVE_KEY).primary,old);
});
test('迁移的每个持久化写入/清理中断后冷启动恢复，旧档和每日数据不丢失',()=>{
 // archive, journal, backup, primary, control cleanup, journal cleanup
 for(let failAt=1;failAt<=6;failAt++){
  const d=disk(),old=legacy();d.set(SAVE_KEY,old);d.set(SAVE_KEY+'-backup',old);let n=0;
  const broken=new LocalStore({...d,set:(k,v)=>{if(++n===failAt)throw Error('power loss');d.set(k,v);},remove:k=>{if(++n===failAt)throw Error('power loss');d.remove(k);}},now);assert(broken.locked,`中断 ${failAt}`);
  const restored=new LocalStore(d,now);assertUpgraded(restored,old);assert.deepEqual(d.get(LEGACY_ARCHIVE_KEY).primary,old);assert.equal(d.get(JOURNAL_KEY),undefined);
 }
});
test('损坏主档从旧备份迁移；旧恢复日志与替换意图也使用新主线',()=>{
 const old=legacy();
 for(const kind of ['backup','journal','replacement']){
  const d=disk();d.set(SAVE_KEY,'broken');d.set(SAVE_KEY+'-backup',old);
  if(kind==='journal')d.set(JOURNAL_KEY,{data:JSON.stringify(old),clearLegacy:false});
  if(kind==='replacement')d.set(CONTROL_KEY,{replacement:{data:old,clearLegacy:false}});
  const store=new LocalStore(d,now);assertUpgraded(store,old);assert(d.get(LEGACY_ARCHIVE_KEY));assert.equal(d.get(CONTROL_KEY),undefined);
 }
});
test('玩家已确认的重置/删除意图优先，不从旧备份恢复成绩',()=>{
 for(const control of [{deleted:true},{pending:{action:'delete'}},{pending:{action:'reset'}},{replacement:{data:{...fresh(),campaign:LEGACY_CAMPAIGN},clearLegacy:true}}]){
  const d=disk();d.set(SAVE_KEY,legacy());d.set(SAVE_KEY+'-backup',legacy());d.set(CONTROL_KEY,control);
  const store=new LocalStore(d,now);assert(!store.locked);assert.equal(store.completed,0);assert.equal(store.data.daily,undefined);assert.equal(store.dailyUnlocked,true);assert.equal(d.get(LEGACY_ARCHIVE_KEY),undefined);assert.equal(new LocalStore(d,now).completed,0);
 }
});
