import {CAMPAIGN,initialPosition,solveLevel} from '../packages/core/adventure';
import type {Level,Move} from '../packages/core/index';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {LocalStore,levels,SAVE_KEY,decodeSave,type Storage} from '../apps/wechat/src/store';
import rawSource from '../packages/core/levels.json';
const source=rawSource as (Level&{solution:Move[]})[];
import {solve} from '../packages/core/index';
const memory=()=>{const data=new Map<string,unknown>();return {data,get:(k:string)=>data.get(k),set:(k:string,v:unknown)=>{data.set(k,JSON.parse(JSON.stringify(v)));}};};

test('微信本机版：全部200关合法通关、600星、顺序解锁与最后一关',()=>{
 const storage=memory(),store=new LocalStore(storage);
 assert.throws(()=>store.start(2),/先完成/);
 for(const level of source){store.start(level.id);let result;for(const move of level.solution)result=store.move(move);assert.equal(result?.complete,true);assert.equal(store.data.progress[level.id].stars,3);assert.equal(store.unlocked,Math.min(200,level.id+1));}
 assert.equal(store.completed,200);assert.equal(store.totalStars,600);assert.throws(()=>store.start(201),/不存在/);assert.equal(new LocalStore(storage).totalStars,600);
});
test('移动、撤销、重开和重启保持有效路径；非法拖动不能写入',()=>{
 const storage=memory(),store=new LocalStore(storage);store.start(1);assert.throws(()=>store.move({from:0,to:8}));assert.equal(store.moves().length,0);
 store.move({from:0,to:2});const restored=new LocalStore(storage);assert.equal(restored.board()[2],1);assert.equal(restored.moves().length,1);restored.undo();assert.equal(restored.board()[0],1);assert.equal(restored.moves().length,0);
 restored.move({from:0,to:2});restored.start(1,true);assert.equal(restored.moves().length,0);
});
test('重玩较差成绩不降星，设置持久保存，保留其他关卡未完成对局',()=>{
 const storage=memory(),store=new LocalStore(storage);store.start(1);store.move({from:0,to:1});store.start(2);store.move({from:0,to:2});store.start(1,true);
 for(const move of [{from:0,to:2},{from:2,to:0},{from:0,to:1}])store.move(move);
 assert.deepEqual(store.data.progress[1],{steps:1,stars:3});store.start(2);assert.equal(store.moves().length,1);store.setting('sound');assert.equal(new LocalStore(storage).data.settings.sound,false);
});
test('主存档损坏恢复备份，写入失败仍可玩且可重试',()=>{
 const storage=memory(),store=new LocalStore(storage);store.start(1);store.move({from:0,to:2});store.move({from:2,to:0});storage.data.set(SAVE_KEY,'broken');
 const restored=new LocalStore(storage);assert.equal(restored.moves().length,1);assert.match(restored.notice,/找回.*进度/);
 let broken=true;const failing:Storage={get:()=>undefined,set:()=>{if(broken)throw Error('full');}};const playable=new LocalStore(failing);playable.start(1);playable.move({from:0,to:1});assert.equal(playable.completed,1);assert.equal(playable.saveFailed,true);broken=false;playable.persist();assert.equal(playable.saveFailed,false);
});
test('拒绝非法成绩、跳关以及非法存档路径；求解器无需浏览器计时对象',()=>{
 const storage=memory(),store=new LocalStore(storage);store.start(1);
 const value=JSON.parse(JSON.stringify(store.data));value.progress[60]={steps:1,stars:3};assert.throws(()=>decodeSave(value));
 value.progress={};value.runs[1].moves=[{from:0,to:8}];assert.throws(()=>decodeSave(value));
 assert.equal(solve([2,2,0,0,0,0,0,0,0],{now:()=>0}).status,'solved');let time=0;assert.equal(solveLevel(source[59],initialPosition(source[59]),{useReference:false,timeoutMs:1,now:()=>time+=5}).status,'unknown');
});

test('微信构建包在无DOM运行环境启动，点击通关、取消触摸和存档恢复',async()=>{
 const code=await readFile(new URL('../apps/wechat/game.js',import.meta.url),'utf8');
 const storage=new Map(),handlers:Record<string,Function>={},frames:Function[]=[];let id=0;
 let shareMenu:Function=()=>({}),shared:any,exportFails=false;
 const calls:unknown[][]=[];const gradient={addColorStop:()=>{}};
 const context=new Proxy({createLinearGradient:()=>gradient,measureText:(s:string)=>({width:s.length*8}),fillText:(...args:unknown[])=>calls.push(args)}, {get:(target:any,key)=>key in target?target[key]:()=>{}});
 const wx:any={createCanvas:()=>({getContext:()=>context,toTempFilePathSync:(options:any)=>{if(exportFails)throw Error('export failed');assert.equal(options.destWidth/options.destHeight,5/4);return 'http://tmp/share.png';}}),createImage:()=>({}),getStorageSync:(k:string)=>storage.get(k),setStorageSync:(k:string,v:unknown)=>storage.set(k,JSON.parse(JSON.stringify(v))),getWindowInfo:()=>({windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:44,bottom:810}}),getMenuButtonBoundingClientRect:()=>({bottom:88}),createWorker:()=>({onMessage:()=>{},postMessage:()=>{},terminate:()=>{}}),createInnerAudioContext:()=>({onError:()=>{},stop:()=>{},play:()=>{}}),vibrateShort:()=>{},showShareMenu:()=>{},onShareAppMessage:(fn:Function)=>shareMenu=fn,shareAppMessage:(info:any)=>shared=info,getUpdateManager:()=>({onUpdateReady:()=>{}})};
 for(const name of ['TouchStart','TouchMove','TouchEnd','TouchCancel','WindowResize','Hide','Show','MemoryWarning'])wx[`on${name}`]=(fn:Function)=>handlers[name]=fn;
 const timers=new Set<ReturnType<typeof setTimeout>>();
 const sandbox={wx,requestAnimationFrame:(fn:Function)=>{frames.push(fn);return ++id;},cancelAnimationFrame:()=>{},setTimeout:(fn:()=>void,ms:number)=>{const t=setTimeout(fn,ms);timers.add(t);return t;},clearTimeout:(t:ReturnType<typeof setTimeout>)=>{clearTimeout(t);timers.delete(t);},console};
 const flush=()=>{const pending=frames.splice(0);for(const fn of pending)fn();};
 const touch=(type:string,x:number,y:number)=>handlers[type]({touches:type==='TouchEnd'?[]:[{identifier:1,clientX:x,clientY:y}],changedTouches:[{identifier:1,clientX:x,clientY:y}]});
 const click=(x:number,y:number)=>{touch('TouchStart',x,y);flush();touch('TouchEnd',x,y);flush();};
 try{
  runInNewContext(code,sandbox);flush();assert(calls.some(v=>v[0]==='开始归零'));
  const homeShare=shareMenu();assert.equal(homeShare.imageUrl,'http://tmp/share.png');assert(!homeShare.title.includes('undefined'));
  click(195,552+28); // actual home start: bottom(790)-242 = 548
  // Use the painted button label position, avoiding assumptions about screen spacing.
  if(!calls.some(v=>v[0]==='第 01 关')){const label=calls.find(v=>v[0]==='开始归零')!;click(label[1] as number,label[2] as number);}
  assert(calls.some(v=>v[0]==='第 01 关'));
  touch('TouchStart',118,292);touch('TouchMove',272,292);handlers.TouchCancel();flush();assert.equal((storage.get(SAVE_KEY) as any).progress['1'],undefined);
  click(118,292);click(272,292);assert.equal((storage.get(SAVE_KEY) as any).progress['1'].stars,3);assert(calls.some(v=>v[0]==='归零成功'));
  const shareButton=calls.find(v=>v[0]==='分享成绩')!;click(shareButton[1] as number,shareButton[2] as number);
  assert.equal(shared.imageUrl,'http://tmp/share.png');assert.equal(shared.title,'归零第1关，我用了1步。你呢？');assert.equal(shared.query,'level=1');
  assert(calls.some(v=>v[0]==='第 1 关 · 1 步归零'));assert.equal(shareMenu().title,shared.title);
  exportFails=true;assert.equal('imageUrl' in shareMenu(),false);click(shareButton[1] as number,shareButton[2] as number);assert.equal('imageUrl' in shared,false);
  exportFails=false;assert.equal(shareMenu().imageUrl,'http://tmp/share.png');
  handlers.Hide();handlers.Show();flush();assert.equal((storage.get(SAVE_KEY) as any).progress['1'].steps,1);
 }finally{for(const timer of timers)clearTimeout(timer);}
});

test('微信提示拒绝旧局面回调，未知结果不会变成死局',async()=>{
 const {Hints}=await import('../apps/wechat/src/hints');const original=(globalThis as any).wx;const threads:any[]=[];const results:string[]=[];
 (globalThis as any).wx={createWorker:()=>{const thread:any={onMessage:(fn:Function)=>thread.receive=fn,postMessage:(value:any)=>thread.request=value,terminate:()=>thread.terminated=true};threads.push(thread);return thread;}};
 const hints=new Hints();try{
  hints.request(source[0],initialPosition(source[0]),result=>results.push(result.status));hints.request(source[1],initialPosition(source[1]),result=>results.push(result.status));
  threads[0].receive({requestId:threads[0].request.requestId,result:{status:'unsolvable',visited:10}});assert.equal(results.length,0);assert.equal(threads[0].terminated,true);
  threads[1].receive({requestId:threads[1].request.requestId,result:{status:'unknown',visited:100000}});assert.deepEqual(results,['unknown']);
 }finally{hints.cancel();(globalThis as any).wx=original;}
});

test('小屏和iPad：主要按钮与弹窗落在可用画布内',async()=>{
 const {ZeroGame}=await import('../apps/wechat/src/main');const original={wx:(globalThis as any).wx,raf:(globalThis as any).requestAnimationFrame,caf:(globalThis as any).cancelAnimationFrame};
 const gradient={addColorStop:()=>{}};const painted:string[]=[];const ctx=new Proxy({createLinearGradient:()=>gradient,fillText:(value:string)=>painted.push(value)},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  for(const [width,height,safeTop,safeBottom] of [[320,568,20,568],[320,568,49,568],[375,667,20,667],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
   (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync:()=>{},getWindowInfo:()=>({windowWidth:width,windowHeight:height,pixelRatio:2,safeArea:{top:safeTop,bottom:safeBottom}}),getMenuButtonBoundingClientRect:()=>({bottom:safeTop+38}),onTouchStart:()=>{},onTouchMove:()=>{},onTouchEnd:()=>{},onTouchCancel:()=>{},onHide:()=>{},onShow:()=>{}};
   (globalThis as any).requestAnimationFrame=()=>1;(globalThis as any).cancelAnimationFrame=()=>{};
   const game=new ZeroGame();
   for(const screen of ['home','levels','game','win','finish'] as const){
    game.store.start(1);game.result={steps:1,stars:3};game.screen=screen;game.draw();
    for(const b of game.buttons){assert(b.y>=game.top-1,`${width}x${height} ${screen} ${b.id} top`);assert(b.y+b.h<=game.H,`${width}x${height} ${screen} ${b.id} bottom`);assert(b.x>=0&&b.x+b.w<=390);}
   }
   for(const status of ['idle','syncing','synced','offline'] as const){
    game.cloud.status=status;game.modal='';
    for(const screen of ['game','win'] as const){game.screen=screen;game.draw();assert(!game.buttons.some(b=>b.id==='save-status'));}
    game.screen='home';painted.length=0;game.draw();assert(painted.includes('数字归零挑战'));assert(!painted.includes('存档与同步'));assert(!painted.includes('随时停下，回来接着想。'));
    for(const id of ['save-status','settings']){const b=game.buttons.find(b=>b.id===id)!;assert(b);assert(b.w*game.scale>=44&&b.h*game.scale>=44);if(id==='settings'){b.fn();assert.equal(game.modal,'settings');game.modal='';}else{assert.equal(b.x+b.w/2,195);assert(b.y>=game.buttons.find(b=>b.id==='levels')!.y+game.buttons.find(b=>b.id==='levels')!.h+15);}}
   }
   game.modal='storage';game.cloud.status='offline';game.cloud.error='SERVER_UPDATE_REQUIRED';game.store.saveFailed=true;painted.length=0;game.draw();
   assert(painted.includes('这次进度还没保存好。'));assert(!painted.some(line=>line.includes('已保存')));assert(game.buttons.some(b=>b.id==='retry-save'));
   game.store.saveFailed=false;painted.length=0;game.draw();assert(painted.includes('进度已保存在这台设备上'));assert(!painted.some(line=>/zeroSave|云函数|SERVER_UPDATE_REQUIRED/.test(line)));
   game.modal='';game.cloud.error='';
   game.screen='game';game.store.saveFailed=true;game.draw();assert(game.buttons.some(b=>b.id==='save-status'));game.store.saveFailed=false;
   game.cloud.status='account';game.draw();assert(game.buttons.some(b=>b.id==='save-status'));game.cloud.status='synced';
   game.cloud.meta.conflicts[1]={version:1,run:null};game.draw();assert(game.buttons.some(b=>b.id==='save-status'));delete game.cloud.meta.conflicts[1];
   for(const modal of ['settings','rules','restart','storage','dead','account-data','reset-all','delete-account','account-result'] as const){game.modal=modal;game.draw();for(const b of game.buttons){assert(b.y+b.h<=game.H,`${width} ${modal} bottom`);if(['account-data','reset-all','delete-account','account-result'].includes(game.modal)||['reset-all','delete-account'].includes(b.id))assert(b.h*game.scale>=44,`${width} ${modal} ${b.id} hit height`);}}
  }
 }finally{(globalThis as any).wx=original.wx;(globalThis as any).requestAnimationFrame=original.raf;(globalThis as any).cancelAnimationFrame=original.caf;}
});
