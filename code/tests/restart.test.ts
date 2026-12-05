import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,decodeSave,SAVE_KEY} from '../apps/wechat/src/store';
import {levels} from '../packages/core/catalog';
function disk(){const values=new Map<string,unknown>();return {get:(k:string)=>structuredClone(values.get(k)),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));}};}
const now=()=>Date.parse('2026-12-06T04:00:00Z');
for(const daily of [false,true])test(`${daily?'每日':'主线'}连续重开10次、空局重开与冷启动均不限次数，保留最佳成绩`,()=>{
 const d=disk();let store=new LocalStore(d,now);const start=(restart=false)=>daily?store.startDaily(restart):store.start(1,restart);start();
 assert(store.canRestart);start(true);
 for(let i=0;i<10;i++){
  store.move(store.level().solution![0]);store.undo();start(true);assert.equal(store.undosRemaining,3);assert.equal(store.moves().length,0);
  store=new LocalStore(d,now);start();assert(store.canRestart);
 }
 for(const m of store.level().solution!)store.move(m);const best=daily?store.dailyEntry()!.best:store.data.progress[1];assert.equal(best!.stars,3);
 start(true);assert.equal(store.moves().length,0);assert.deepEqual(daily?store.dailyEntry()!.best:store.data.progress[1],best);
});
test('旧档已用完2次重开不再限制；移除废弃字段，保持路径、撤销次数及每日日期规则',()=>{
 const d=disk(),s=new LocalStore(d,now);s.start(1);s.move(levels[0].solution![0]);s.undo();(s.data.runs[1] as any).restartsUsed=2;
 s.startDaily();s.move(s.level().solution![0]);(s.dailyEntry() as any).restartsUsed=2;s.persist();
 const decoded=decodeSave(s.data);assert(!('restartsUsed' in decoded.runs[1]));assert(!('restartsUsed' in decoded.daily![s.today]));assert.equal(decoded.runs[1].undosUsed,1);assert.equal(decoded.daily![s.today].run!.length,1);
 const restored=new LocalStore(d,now);restored.start(1);assert(restored.canRestart);restored.start(1,true);assert.equal(restored.undosRemaining,3);restored.startDaily();assert(restored.canRestart);restored.startDaily(true);
 const tomorrow=new LocalStore(d,()=>now()+86400000);tomorrow.startDaily();assert(tomorrow.canRestart);assert.throws(()=>tomorrow.startDaily(true,'2026-12-06'),/不能重开/);tomorrow.startDaily(false,'2026-12-06');assert(!tomorrow.canRestart);
});
test('重开保存失败可重试，备份恢复仍可继续重开',()=>{
 const d=disk();let fail=false;const s=new LocalStore({...d,set:(k,v)=>{if(fail)throw Error('full');d.set(k,v);}},now);s.start(1);s.move(levels[0].solution![0]);fail=true;s.start(1,true);assert(s.saveFailed);assert.equal(s.moves().length,0);
 fail=false;s.retrySave();const restored=new LocalStore(d,now);assert.equal(restored.moves().length,0);assert(restored.canRestart);s.persist();d.set(SAVE_KEY,'broken');assert.doesNotThrow(()=>new LocalStore(d,now).start(1,true));
});
