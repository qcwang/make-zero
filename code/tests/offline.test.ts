import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,decodeSave,fresh,SAVE_KEY,CONTROL_KEY,JOURNAL_KEY,type Storage} from '../apps/wechat/src/store';
import {levels} from '../packages/core/catalog';
import {ZeroGame} from '../apps/wechat/src/main';
const disk=()=>{
 const values=new Map<string,any>();
 return {values,keys:()=>[...values.keys()],get:(k:string)=>structuredClone(values.get(k)),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));},remove:(k:string)=>{values.delete(k);}};
};
function progress(storage:Storage){
 const store=new LocalStore(storage);store.ensureProfile();store.setting('sound');
 for(const l of levels.slice(0,3)){store.start(l.id);for(const move of l.solution!)store.move(move);}
 store.start(4);store.move(levels[3].solution![0]);store.tutorial('stone','learned');return store;
}
test('云存档离线迁移保留成绩、棋局、偏好和教学，主备份不再保存云身份',()=>{
 const storage=disk(),original=structuredClone(progress(storage).data);
 const old={...original,version:1,cloud:{owner:'old-owner',dirty:{4:{token:'pending'}},conflicts:{4:{version:1,run:null}}}};
 storage.set(SAVE_KEY,JSON.stringify(old));storage.set(`${SAVE_KEY}-backup`,old);storage.set('zero-account-old-owner',old);storage.set('other','keep');
 const store=new LocalStore(storage);assert(!store.locked);assert(!store.saveFailed);assert.deepEqual(store.data,decodeSave(original));
 for(const key of [SAVE_KEY,`${SAVE_KEY}-backup`]){assert.equal(storage.get(key).version,2);assert(!('cloud' in storage.get(key)));}
 assert.equal(storage.get('zero-account-old-owner'),undefined);assert.equal(storage.get('other'),'keep');assert.equal(storage.get(JOURNAL_KEY),undefined);
 assert.deepEqual(new LocalStore(storage).position(),store.position());
});
test('旧版未完成创建保留进度；已确认的重置或注销意图在本机完成',()=>{
 for(const action of ['create','reset','delete']){
  const storage=disk(),before=progress(storage).data;storage.set(CONTROL_KEY,{pending:{action,owner:'old',epoch:'epoch',operationId:'pending'}});
  const store=new LocalStore(storage);assert(!store.locked);assert(!store.saveFailed);
  assert.equal(store.completed,action==='create'?3:0);assert.equal(store.data.settings.sound,action==='delete');
  if(action!=='delete')assert.deepEqual(store.data.profile,before.profile);
  assert.equal(storage.get(CONTROL_KEY),undefined);assert.equal(new LocalStore(storage).completed,store.completed);
 }
});
test('已注销或替换日志优先于旧主备份，不复活已删除的成绩',()=>{
 for(const control of [{deleted:true},{replacement:{data:fresh(),deleted:true}},{replacement:{data:fresh(),deleted:false}}]){
  const storage=disk();progress(storage);storage.set(CONTROL_KEY,control);
  const store=new LocalStore(storage);assert(!store.locked);assert.equal(store.completed,0);assert.equal(new LocalStore(storage).completed,0);assert.equal(storage.get(CONTROL_KEY),undefined);
 }
});
test('本机重置清空成绩、棋局、教学、旧归档；保留偏好和本机编号',()=>{
 const storage=disk(),store=progress(storage),profile=store.data.profile;storage.set(`${SAVE_KEY}-classic-archive`,{old:true});storage.set('zero-account-old',{old:true});storage.set('other','keep');
 store.reset();store.persist();assert(!store.locked);assert.equal(store.completed,0);assert.equal(store.unlocked,1);assert.deepEqual(store.data.runs,{});assert.deepEqual(store.data.tutorials,{});assert.equal(store.data.settings.sound,false);assert.deepEqual(store.data.profile,profile);
 assert.equal(storage.get(`${SAVE_KEY}-classic-archive`),undefined);assert.equal(storage.get('zero-account-old'),undefined);assert.equal(storage.get('other'),'keep');
 storage.set(SAVE_KEY,'broken');assert.equal(new LocalStore(storage).completed,0,'备份也是重置后的存档');
});
test('重置每个写入/删除阶段失败均可原地重试或重启继续',()=>{
 for(const failAt of [1,2,3,4,5,6,7])for(const reboot of [false,true]){
  const storage=disk();progress(storage);storage.set('zero-account-old',{old:true});storage.set(`${SAVE_KEY}-classic-archive`,{old:true});
  let count=0,enabled=false;const check=()=>{if(enabled&&++count===failAt)throw Error('disk full');};
  const failing={...storage,set:(k:string,v:unknown)=>{check();storage.set(k,v);},remove:(k:string)=>{check();storage.remove(k);}};
  const store=new LocalStore(failing);enabled=true;assert.throws(()=>store.reset());assert(store.locked);assert(store.saveFailed);assert.throws(()=>store.start(1));store.persist();
  enabled=false;const recovered=reboot?new LocalStore(failing):store;
  if(!reboot)recovered.retrySave();
  if(reboot&&failAt===1){assert.equal(recovered.completed,3,'日志未落盘，不应声称重置成功');recovered.reset();}
  assert(!recovered.locked);assert(!recovered.saveFailed);assert.equal(recovered.completed,0);assert.equal(new LocalStore(storage).completed,0);
  assert.equal(storage.get(JOURNAL_KEY),undefined);assert.equal(storage.get(CONTROL_KEY),undefined);
 }
});
test('迁移各阶段失败均可重启继续，备份回退仍保留已有进度',()=>{
 for(const failAt of [1,2,3,4,5,6]){
  const storage=disk(),original=progress(storage).data;
  storage.set(SAVE_KEY,{...original,version:1,cloud:{owner:'old'}});storage.set(`${SAVE_KEY}-backup`,storage.get(SAVE_KEY));storage.set('zero-account-old',storage.get(SAVE_KEY));
  let count=0;const check=()=>{if(++count===failAt)throw Error('disk full');};
  const failed=new LocalStore({...storage,set:(k,v)=>{check();storage.set(k,v);},remove:k=>{check();storage.remove(k);}});
  assert(failed.locked);assert(failed.saveFailed);failed.persist();
  const recovered=new LocalStore(storage);assert(!recovered.locked);assert.deepEqual(recovered.data,decodeSave(original));
  storage.set(SAVE_KEY,'broken');assert.deepEqual(new LocalStore(storage).data,decodeSave(original));
 }
});
test('读取暂时失败可原地重试；损坏的恢复日志不能覆盖已有存档',()=>{
 const storage=disk(),before=decodeSave(progress(storage).data);storage.set(SAVE_KEY,before);let failing=true;
 const store=new LocalStore({...storage,get:k=>{if(failing&&k===SAVE_KEY)throw Error('unavailable');return storage.get(k);}});
 assert(store.locked);store.persist();assert.deepEqual(storage.get(SAVE_KEY),before);failing=false;store.retrySave();assert(!store.locked);assert.equal(store.completed,3);
 storage.set(JOURNAL_KEY,{bad:'record'});const invalid=new LocalStore(storage);assert(invalid.locked);invalid.persist();assert.deepEqual(storage.get(SAVE_KEY),before);
});
test('无网络能力可取消或确认重置，前后台及冷启动不恢复旧进度',()=>{
 const storage=disk();progress(storage);
 const old={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};let game:ZeroGame|undefined;
 const handlers:Record<string,()=>void>={},painted:string[]=[],networkReads:string[]=[];
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}}),fillText:(s:string)=>painted.push(s)},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 const wx:any={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getWindowInfo:()=>({windowWidth:320,windowHeight:568,pixelRatio:1}),getStorageSync:(key:string)=>storage.get(key)??'',setStorageSync:storage.set,removeStorageSync:storage.remove,getStorageInfoSync:()=>({keys:storage.keys()}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide:(fn:()=>void)=>handlers.hide=fn,onShow:(fn:()=>void)=>handlers.show=fn};
 for(const api of ['cloud','request','login','getNetworkType','onNetworkStatusChange'])Object.defineProperty(wx,api,{get(){networkReads.push(api);throw Error(`访问网络 API ${api}`);}});
 try{
  (globalThis as any).wx=wx;globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};game=new ZeroGame();
  const click=(id:string)=>{game!.draw();const b=game!.buttons.find(b=>b.id===id);assert(b,id);assert(!b.disabled);b.fn();};
  game.modal='settings';click('reset-all');click('cancel-reset');assert.equal(game.store.completed,3);assert.equal(game.modal,'settings');
  click('reset-all');click('confirm-reset');assert.equal(game.screen,'home');assert.equal(game.store.completed,0);handlers.hide();handlers.show();assert.equal(new LocalStore(storage).completed,0);
  game.modal='settings';painted.length=0;game.draw();assert(!painted.some(s=>/注销|同步|云端|账号/.test(s)));assert(!game.buttons.some(b=>b.id==='delete-account'));assert.deepEqual(networkReads,[]);
 }finally{if(game){(game as any).cancelAnalysis();clearTimeout((game as any).toastTimer);}(globalThis as any).wx=old.wx;globalThis.requestAnimationFrame=old.raf;globalThis.cancelAnimationFrame=old.caf;}
});

test('旧经典战役的替换记录先归档，归档失败不覆盖原记录',()=>{
 const storage=disk(),old:any={...fresh(),progress:{1:{steps:1,stars:3}}};delete old.campaign;
 storage.set(CONTROL_KEY,{replacement:{data:old,deleted:false,clearLegacy:false}});
 let blocked=true;const store=new LocalStore({...storage,set:(k,v)=>{if(blocked&&k.endsWith('classic-archive'))throw Error('full');storage.set(k,v);}});
 assert(store.locked);assert(storage.get(CONTROL_KEY));blocked=false;store.retrySave();assert(!store.locked);assert.equal(store.completed,0);assert.deepEqual(storage.get(`${SAVE_KEY}-classic-archive`).primary,old);
});

test('微信空键返回空字符串：首次启动、旧档迁移和重置后重启均不锁住',()=>{
 for(const initial of ['new','legacy','local'] as const){
  const storage=disk();let before:ReturnType<typeof decodeSave>|undefined;
  if(initial!=='new'){
   before=decodeSave(progress(storage).data);
   storage.set(SAVE_KEY,{...before,version:initial==='legacy'?1:2,...(initial==='legacy'?{cloud:{owner:'old'}}:{})});
  }
  const wxStorage={...storage,get:(key:string)=>storage.get(key)??''};
  const store=new LocalStore(wxStorage);assert(!store.locked,initial);assert(!store.saveFailed,initial);
  if(before)assert.deepEqual(store.data,before);
  store.ensureProfile();store.start(store.unlocked);store.persist();
  const reopened=new LocalStore(wxStorage);assert(!reopened.locked);assert.deepEqual(reopened.data,decodeSave(store.data));
  reopened.reset();const reset=new LocalStore(wxStorage);assert(!reset.locked);assert(!reset.saveFailed);assert.equal(reset.completed,0);
 }
});
test('非空损坏控制记录仍阻止覆盖，不能当作不存在直接丢弃',()=>{
 const storage=disk(),before=structuredClone(progress(storage).data);storage.set(CONTROL_KEY,'{broken');
 const store=new LocalStore({...storage,get:key=>storage.get(key)??''});assert(store.locked);store.persist();store.retrySave();
 assert.deepEqual(storage.get(SAVE_KEY),before);assert.equal(storage.get(CONTROL_KEY),'{broken');
});
