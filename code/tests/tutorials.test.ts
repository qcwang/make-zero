import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,levels,decodeSave,fresh,SAVE_KEY} from '../apps/wechat/src/store';
import {mechanicsFor,lessonMove,experienced,campaignGuide,mechanics} from '../apps/wechat/src/tutorials';
import {initialPosition,applyAction} from '../packages/core/adventure';

test('首次机关按实际关卡识别；引导只跟随匹配的数字及属性状态',()=>{
 const first=new Map<string,number>();for(const l of levels)for(const k of mechanicsFor(l))if(!first.has(k))first.set(k,l.id);
 for(const k of ['stone','ice','magnet','arrow'])assert.equal(first.get(k),3);assert.equal(first.size,7);
 for(const l of levels){let p=initialPosition(l);for(const m of l.solution!){assert.deepEqual(lessonMove(l,p),m);p=applyAction(l,p,m);}assert.equal(lessonMove(l,p),undefined);}
 const l=levels[2],p=initialPosition(l);assert.equal(lessonMove(l,{...p,kinds:p.kinds.map(()=> 'normal')}),undefined);
});
test('教学状态兼容旧存档，持久化介绍/掌握状态，不随重开和撤销丢失',()=>{
 const disk=new Map<string,unknown>();const storage={get:(k:string)=>disk.get(k),set:(k:string,v:unknown)=>disk.set(k,structuredClone(v))};
 assert.deepEqual(decodeSave(fresh()).tutorials,{});
 const data={...fresh(),tutorials:{ice:'oops',magnet:'learned',surprise:'learned'}};assert.deepEqual(decodeSave(data).tutorials,{magnet:'learned'});
 const store=new LocalStore(storage);store.tutorial('ice','introduced');store.start(1);store.start(1,true);store.undo();
 assert.equal(new LocalStore(storage).data.tutorials?.ice,'introduced');store.tutorial('ice','learned');store.tutorial('ice','introduced');assert.equal(new LocalStore(storage).data.tutorials?.ice,'learned');
 store.reset();assert.deepEqual(decodeSave(disk.get(SAVE_KEY)).tutorials,{});
});
test('学会机关来自实际操作，普通移动不提前完成冰晶/磁铁/星门教学',()=>{
 for(const kind of mechanics){
  const l=levels.find(l=>mechanicsFor(l).includes(kind))!,id=l.id;let p=initialPosition(l),seen=false;
  for(const [i,m] of l.solution!.entries()){if(experienced(l,p,m,i===l.solution!.length-1).includes(kind))seen=true;p=applyAction(l,p,m);}
  assert(seen,`${id} 关亲手完成 ${kind}`);
 }
 const l=levels[0],p=initialPosition(l);assert.deepEqual(experienced(l,p,l.solution![0],false),[]);
});

test('仅前两关在完整参考状态上引导；第3关起和每日挑战不泄漏答案',()=>{
 for(const l of levels){let p=initialPosition(l);for(const m of l.solution!){assert.deepEqual(campaignGuide(l,p),l.id<=2?m:undefined);assert.equal(campaignGuide(l,p,true),undefined);p=applyAction(l,p,m);}assert.equal(campaignGuide(l,p),undefined);}
});
