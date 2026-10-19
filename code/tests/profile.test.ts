import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,decodeSave} from '../apps/wechat/src/store';
import {CloudSync,type Transport} from '../apps/wechat/src/cloud';
import {accountRequest,emptyState,type CloudState} from '../apps/wechat/cloud-src/service';
import {ZeroGame} from '../apps/wechat/src/main';

const disk=()=>{const values=new Map();return {get:(k:string)=>values.get(k),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));},remove:(k:string)=>{values.delete(k);}};};
test('游客编号只生成一次，昵称校验与持久化不影响旧存档',()=>{
 const storage=disk(),store=new LocalStore(storage);assert(store.ensureProfile());assert.match(store.data.profile!.nickname,/^游客\d{6}$/);
 const restored=new LocalStore(storage);assert.equal(restored.ensureProfile(),false);assert.deepEqual(restored.data.profile,store.data.profile);
 restored.rename('  星河  ');assert.equal(new LocalStore(storage).data.profile!.nickname,'星河');
 for(const name of ['', ' '.repeat(4),'一'.repeat(13),'a\nb','\u200b'])assert.throws(()=>restored.rename(name));
 const old=structuredClone(store.data);delete old.profile;assert.equal(decodeSave(old).profile,undefined);
 const invalid={...old,profile:{nickname:'',updatedAt:0}};assert.equal(decodeSave(invalid).profile,undefined);
});

test('昵称离线修改、重启后上传、新设备获取；重置保留、注销清除，旧设备不能复活账号',async()=>{
 let state:CloudState|undefined={...emptyState(),epoch:'first'},epoch=0,offline=false;
 const owner='a'.repeat(64);
 const call:Transport=async e=>{if(offline)throw Error('NETWORK');try{const r=accountRequest(state,e,()=>`epoch-${++epoch}`);if(r.write)state=structuredClone(r.state);if(r.remove)state=undefined;return {ok:true,protocol:4,catalogVersion:2,owner,exists:r.exists,state:r.state,conflicts:r.conflicts};}catch(e){return {ok:false,code:(e as Error).message};}};
 const storage=disk(),a=new LocalStore(storage),b=new LocalStore(disk());a.ensureProfile();b.ensureProfile();
 const syncA=new CloudSync(a,call),syncB=new CloudSync(b,call);let resumed:CloudSync|undefined;
 try{
  await syncA.sync();assert(syncA.fullySynced);await syncB.sync();assert.equal(b.data.profile!.nickname,a.data.profile!.nickname);
  offline=true;a.rename('星河');await syncA.sync();assert(!syncA.fullySynced);syncA.pause();
  const restored=new LocalStore(storage);resumed=new CloudSync(restored,call);offline=false;await resumed.sync();assert(resumed.fullySynced);
  await syncB.sync(true);assert.equal(b.data.profile!.nickname,'星河');
  await resumed.manage('reset');assert.equal(restored.data.profile!.nickname,'星河');assert.equal(state!.profile!.nickname,'星河');
  await resumed.manage('delete');assert.equal(state,undefined);assert.equal(restored.data.profile,undefined);assert.equal(restored.ensureProfile(),false);
  b.rename('旧设备昵称');await syncB.sync(true);assert.equal(state,undefined);assert.equal(b.data.profile,undefined);
 }finally{syncA.pause();syncB.pause();resumed?.pause();}
});

test('昵称上传期间再次修改保留本机新值，下一次同步继续上传',async()=>{
 let state:CloudState={...emptyState(),epoch:'first'},release:()=>void=()=>{},hold=false;
 const call:Transport=async e=>{const r=accountRequest(state,e,()=> 'next');if(r.write)state=structuredClone(r.state);if(hold&&e.action==='sync')await new Promise<void>(r=>release=r);return {ok:true,protocol:4,catalogVersion:2,owner:'a'.repeat(64),exists:r.exists,state:r.state,conflicts:r.conflicts};};
 const store=new LocalStore(disk());store.ensureProfile();const sync=new CloudSync(store,call);
 try{await sync.sync();store.rename('第一次');hold=true;const flight=sync.sync();await Promise.resolve();store.rename('第二次');release();await flight;assert.equal(store.data.profile!.nickname,'第二次');assert(!sync.fullySynced);hold=false;await sync.sync();assert.equal(state.profile!.nickname,'第二次');assert(sync.fullySynced);}finally{sync.pause();}
});

test('首次欢迎、热启动与冷启动欢迎回来；昵称编辑取消/非法输入不保存',async()=>{
 const original={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};const storage=disk(),games:ZeroGame[]=[];
 let hide=()=>{},show=()=>{},modal:any;
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}})},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getWindowInfo:()=>({windowWidth:320,windowHeight:568,pixelRatio:1}),getStorageSync:storage.get,setStorageSync:storage.set,removeStorageSync:storage.remove,onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide:(fn:any)=>hide=fn,onShow:(fn:any)=>show=fn,showModal:(options:any)=>modal=options};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  const game=new ZeroGame();game.cloud.rename=async value=>{game.store.rename(value);};games.push(game);assert.match((game as any).toastText,/^欢迎游客\d{6}$/);show();assert.match((game as any).toastText,/^欢迎游客/,'启动的首次 onShow 不覆盖欢迎语');
  game.modal='settings';game.draw();game.buttons.find(b=>b.id==='nickname')!.fn();assert(modal.editable);const initial=game.store.data.profile!.nickname;
  modal.success({confirm:false,content:'不保存'});assert.equal(game.store.data.profile!.nickname,initial);
  game.buttons.find(b=>b.id==='nickname')!.fn();await modal.success({confirm:true,content:'   '});assert.equal(game.store.data.profile!.nickname,initial);
  game.buttons.find(b=>b.id==='nickname')!.fn();await modal.success({confirm:true,content:'星河'});assert.equal(game.store.data.profile!.nickname,'星河');hide();show();assert.equal((game as any).toastText,'欢迎回来，星河');
  const reopened=new ZeroGame();games.push(reopened);assert.equal((reopened as any).toastText,'欢迎回来，星河');
  game.modal='settings';game.draw();for(const b of game.buttons)assert(b.y+b.h<=game.H);
 }finally{for(const game of games){game.cloud.pause();game.hints.cancel();clearTimeout((game as any).toastTimer);}(globalThis as any).wx=original.wx;globalThis.requestAnimationFrame=original.raf;globalThis.cancelAnimationFrame=original.caf;}
});
