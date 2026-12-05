import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,decodeSave} from '../apps/wechat/src/store';
import {levels} from '../packages/core/catalog';

function disk(){const data=new Map<string,unknown>();return {get:(k:string)=>structuredClone(data.get(k)),set:(k:string,v:unknown)=>{data.set(k,structuredClone(v));}};}
const now=()=>Date.parse('2026-12-06T04:00:00Z');

for(const daily of [false,true])test(`${daily?'每日':'主线'}每局仅三次撤销，续玩持久化，重开重置`,()=>{
 const storage=disk();let store=new LocalStore(storage,now);
 if(daily){for(const l of levels.slice(0,5)){store.start(l.id);for(const m of l.solution!)store.move(m);}store.startDaily();}
 else store.start(1);
 const move=store.level().solution![0];
 assert.equal(store.undo(),false);assert.equal(store.undosRemaining,3);
 for(let i=0;i<3;i++){
  store.move(move);assert.equal(store.undo(),true);assert.equal(store.undosRemaining,2-i);
  store=new LocalStore(storage,now);if(daily)store.startDaily();else store.start(1);
  assert.equal(store.undosRemaining,2-i);
 }
 store.move(move);const before=store.position();assert.equal(store.canUndo,false);
 assert.equal(store.undo(),false);assert.deepEqual(store.position(),before);assert.equal(store.moves().length,1);
 if(daily){store.start(6);assert.equal(store.undosRemaining,3);store.startDaily();assert.equal(store.undosRemaining,0);store.startDaily(true);}
 else store.start(1,true);
 assert.equal(store.undosRemaining,3);assert.equal(store.moves().length,0);
 if(!daily){for(const m of levels[0].solution!)store.move(m);store.start(2);assert.equal(store.undosRemaining,3);}
});

test('兼容旧存档缺少次数，拒绝非法撤销次数',()=>{
 const store=new LocalStore(disk(),now);store.start(1);delete store.data.runs[1].undosUsed;
 assert.doesNotThrow(()=>decodeSave(store.data));assert.equal(store.undosRemaining,3);
 for(const value of [-1,4,1.5,NaN]){store.data.runs[1].undosUsed=value;assert.throws(()=>decodeSave(store.data),/撤销次数/);}
 store.data.runs[1].undosUsed=0;
 for(const l of levels.slice(0,5)){store.start(l.id);for(const m of l.solution!)store.move(m);}store.startDaily();
 delete store.dailyEntry()!.undosUsed;assert.equal(decodeSave(store.data).daily![store.today].undosUsed,0);
 for(const value of [-1,4,1.5,NaN]){store.dailyEntry()!.undosUsed=value;assert.throws(()=>decodeSave(store.data),/撤销次数/);}
});
