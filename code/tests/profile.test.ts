import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,decodeSave,systemNickname,sanitizeNicknames,SAVE_KEY,fresh} from '../apps/wechat/src/store';
import {CAMPAIGN} from '../packages/core/adventure';
import {ZeroGame} from '../apps/wechat/src/main';
const disk=()=>{const values=new Map();return {keys:()=>[...values.keys()],get:(k:string)=>values.get(k),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));},remove:(k:string)=>{values.delete(k);}};};
test('首次欢迎、热启动与冷启动欢迎回来；设置不再提供自由昵称入口',async()=>{
 const original={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};const storage=disk(),games:ZeroGame[]=[];
 let hide=()=>{},show=()=>{},modal:any;
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}})},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getWindowInfo:()=>({windowWidth:320,windowHeight:568,pixelRatio:1}),getStorageInfoSync:()=>({keys:storage.keys()}),getStorageSync:storage.get,setStorageSync:storage.set,removeStorageSync:storage.remove,onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide:(fn:any)=>hide=fn,onShow:(fn:any)=>show=fn,showModal:(options:any)=>modal=options};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  const game=new ZeroGame();;games.push(game);assert.match((game as any).toastText,/^欢迎游客\d{6}$/);show();assert.match((game as any).toastText,/^欢迎游客/,'启动的首次 onShow 不覆盖欢迎语');
  const initial=game.store.data.profile!.nickname;
  game.modal='settings';game.draw();assert(!game.buttons.some(b=>b.id==='nickname'));
  hide();show();assert.equal((game as any).toastText,`欢迎回来，${initial}`);
  const reopened=new ZeroGame();games.push(reopened);assert.equal((reopened as any).toastText,`欢迎回来，${initial}`);
  game.modal='settings';game.draw();for(const b of game.buttons)assert(b.y+b.h<=game.H);
 }finally{for(const game of games){game.hints.cancel();clearTimeout((game as any).toastTimer);}(globalThis as any).wx=original.wx;globalThis.requestAnimationFrame=original.raf;globalThis.cancelAnimationFrame=original.caf;}
});

test('旧版昵称迁移为本机编号，进度不变且不保存云身份',()=>{
 const storage=disk(),save={...fresh(),version:1,profile:{nickname:'待清理旧文本',updatedAt:123},cloud:{owner:'old-owner'}};
 storage.set(SAVE_KEY,save);storage.set(`${SAVE_KEY}-backup`,JSON.stringify(save));storage.set('zero-account-old',save);
 const store=new LocalStore(storage);assert.match(store.data.profile!.nickname,/^游客[1-9][0-9]{5}$/);
 for(const key of storage.keys()){assert(!JSON.stringify(storage.get(key)).includes('待清理旧文本'));assert(!JSON.stringify(storage.get(key)).includes('old-owner'));}
 assert.deepEqual(store.data.progress,save.progress);assert.deepEqual(store.data.runs,save.runs);assert.deepEqual(store.data.settings,save.settings);
 assert.equal(new LocalStore(storage).data.profile!.nickname,store.data.profile!.nickname);
 assert.equal(decodeSave(save).profile!.nickname,systemNickname('待清理旧文本'));
});
