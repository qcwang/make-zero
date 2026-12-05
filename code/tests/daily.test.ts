import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LocalStore,SAVE_KEY,decodeSave,type Storage} from '../apps/wechat/src/store';
import {levels,scoreFor} from '../packages/core/catalog';
import {DAILY_LEVEL_IDS,DAILY_START_DATE,beijingDate,dailyLevel,dailyDateLabel,untilNextDaily} from '../packages/core/daily';
import {ZeroGame} from '../apps/wechat/src/main';
import {mechanicsFor} from '../apps/wechat/src/tutorials';

const DAY=86400000;
function disk(){const values=new Map<string,any>();return {values,keys:()=>[...values.keys()],get:(k:string)=>structuredClone(values.get(k)),set:(k:string,v:unknown)=>{values.set(k,structuredClone(v));},remove:(k:string)=>{values.delete(k);}};}
function unlock(store:LocalStore){for(const l of levels.slice(0,5)){store.start(l.id);for(const m of l.solution!)store.move(m);}}
const sampleTime=()=>Date.parse('2026-12-06T04:00:00Z'); // Fixed pool day 4: level 188.

test('首次每日挑战不显示解题箭头或磁铁配对标记，重开/撤销后仍隐藏，主线教学保留',()=>{
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
 const storage=disk(),strokes:string[]=[],painted:string[]=[];let game:ZeroGame|undefined,now=sampleTime();
 const ctx:any=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}}),fillText:(s:string)=>painted.push(s),stroke:()=>strokes.push(String(ctx.strokeStyle))},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:storage.get,setStorageSync:storage.set,getWindowInfo:()=>({windowWidth:390,windowHeight:844,pixelRatio:1}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  game=new ZeroGame();unlock(game.store);(game.store as any).now=()=>now;game.store.data.settings={sound:false,motion:false,vibration:false};
  const dismiss=()=>{while(['mechanic','challenge'].includes(game!.modal)){game!.draw();game!.buttons.find(b=>b.id===(game!.modal==='challenge'?'begin-challenge':'try-mechanic'))!.fn();}};
  const noGuidance=()=>{
   strokes.length=0;painted.length=0;game!.draw();
   assert(!strokes.some(s=>s==='#248c75'||s==='#ae7d9b'),'不能绘制下一步箭头或磁铁配对虚线');
   assert(!painted.some(s=>/跟着标记|先点标记|再点标记|沿箭头/.test(s)),'不能显示配套的解题引导文案');
   assert(game!.buttons.some(b=>b.id==='mechanic-help'),'保留机关图鉴');
  };
  for(const date of ['2026-12-03','2026-12-06','2027-01-01']){
   now=Date.parse(`${date}T04:00:00Z`);game.store.data.tutorials={};game.startDaily(true);dismiss();
   const level=game.store.level();assert(mechanicsFor(level).every(k=>game!.store.data.tutorials?.[k]==='introduced'));
   const initial=game.store.position();noGuidance();game.commit(level.solution![0]);noGuidance();game.undo();noGuidance();assert.deepEqual(game.store.position(),initial);
   game.startDaily(true);dismiss();
   for(const move of level.solution!){noGuidance();game.commit(move);}
   assert.equal(game.screen,'win');
  }
  game.store.data.progress=Object.fromEntries(levels.slice(0,10).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));game.store.data.tutorials={stone:'introduced'};
  game.start(3);dismiss();noGuidance();game.start(1);dismiss();strokes.length=0;game.draw();assert(strokes.includes('#248c75'),'前两关保留操作引导');
 }finally{if(game){(game as any).cancelAnalysis();(game as any).cancelDailyRefresh();clearTimeout((game as any).toastTimer);}(globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;}
});

test('北京时间跨午夜、月年边界及闰年；固定30题不重不漏且第31天重复',()=>{
 assert.equal(beijingDate(Date.parse('2026-12-02T15:59:59.999Z')),'2026-12-02');
 assert.equal(beijingDate(Date.parse('2026-12-02T16:00:00Z')),DAILY_START_DATE);
 assert.equal(beijingDate(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01');
 assert.equal(beijingDate(Date.parse('2028-02-28T16:00:00Z')),'2028-02-29');
 assert.equal(untilNextDaily(Date.parse('2026-12-02T15:59:59.999Z')),1);
 assert.equal(untilNextDaily(Date.parse('2026-12-02T16:00:00Z')),DAY);
 assert.equal(dailyDateLabel('2026-12-03'),'12月3日 · 周四');
 assert.throws(()=>dailyLevel('2026-02-30'));assert.throws(()=>dailyLevel('not-a-date'));
 const dates=Array.from({length:60},(_,i)=>beijingDate(Date.parse('2026-12-03T00:00:00Z')+i*DAY));
 const ids=dates.map(date=>dailyLevel(date).id);
 assert.equal(new Set(ids.slice(0,30)).size,30);assert.deepEqual(ids.slice(0,30),DAILY_LEVEL_IDS);assert.deepEqual(ids.slice(0,30),ids.slice(30));
 assert.equal(dailyLevel('2026-12-02').id,DAILY_LEVEL_IDS[29]);
});

test('30道每日题可独立通关、计星、重启恢复，不解锁或覆盖主线',()=>{
 const storage=disk();let now=Date.parse('2026-12-03T00:00:00Z');const store=new LocalStore(storage,()=>now);
 store.startDaily();assert.equal(store.completed,0);store.leaveDaily();unlock(store);store.start(6);store.move(levels[5].solution![0]);
 const main=structuredClone({current:store.data.current,progress:store.data.progress,runs:store.data.runs});
 for(let i=0;i<30;i++){
  now=Date.parse('2026-12-03T00:00:00Z')+i*DAY;store.startDaily();const l=store.level();
  for(const m of l.solution!)store.move(m);
  assert.equal(store.dailyEntry()?.best?.stars,3);assert.equal(store.dailyEntry()?.best?.steps,l.solution!.length);assert.equal(store.dailyEntry()?.run,undefined);
  assert.deepEqual({current:store.data.current,progress:store.data.progress,runs:store.data.runs},main);
 }
 const restored=new LocalStore(storage,()=>now);assert.deepEqual(restored.data.daily,store.data.daily);assert.equal(restored.activeDailyDate,undefined);assert.equal(restored.unlocked,6);assert.equal(restored.totalStars,15);
 restored.start(6);assert.equal(restored.moves().length,1);assert.throws(()=>restored.start(100),/先完成/);
});

test('每日棋局撤销、重开、冷启动续接；与新版主线棋局互不覆盖',()=>{
 const storage=disk(),store=new LocalStore(storage,sampleTime);unlock(store);
 store.data.progress=Object.fromEntries(levels.map(l=>[l.id,scoreFor(l,l.solution!.length)]));
 store.start(88);store.move(levels[87].solution![0]);const before=structuredClone(store.data.runs[88]);
 store.startDaily();store.move(store.level().solution![0]);const position=store.position();
 const restored=new LocalStore(storage,sampleTime);restored.startDaily();assert.deepEqual(restored.position(),position);assert.equal(restored.moves().length,1);
 restored.undo();assert.equal(restored.moves().length,0);restored.move(restored.level().solution![0]);restored.startDaily(true);assert.equal(restored.moves().length,0);
 assert.deepEqual(restored.data.runs[88],before);restored.start(88);assert.equal(restored.moves().length,1);
});

test('每日1/2/3星来自同一有效成绩；重玩保持已完成和最佳，较差成绩不覆盖',()=>{
 const storage=disk(),store=new LocalStore(storage,sampleTime);unlock(store);
 for(const [loops,stars,steps] of [[2,1,20],[1,2,18],[0,3,16],[2,1,20]]){
  store.startDaily(true);const bestBefore=store.dailyEntry()?.best;
  if(bestBefore)assert(store.dailyEntry()?.best,'重玩不清除已完成');
  for(let i=0;i<loops;i++){store.move({from:8,to:7});store.move({from:7,to:8});}
  let result;for(const m of store.level().solution!)result=store.move(m);
  assert.equal(result?.score?.stars,stars);assert.equal(result?.score?.steps,steps);
  assert.equal(store.dailyEntry()?.best?.steps,Math.min(bestBefore?.steps??Infinity,steps));
 }
 assert.deepEqual(store.dailyEntry()?.best,scoreFor(dailyLevel(store.today),16));
 assert.deepEqual(new LocalStore(storage,sampleTime).dailyEntry()?.best,store.dailyEntry()?.best);
});

test('跨日续玩归开局日期；禁止新开或重开旧题，新日及下轮成绩独立',()=>{
 const storage=disk();let now=sampleTime();const store=new LocalStore(storage,()=>now);unlock(store);store.startDaily();
 const date=store.today,l=store.level();store.move(l.solution![0]);now+=DAY;
 assert.equal(store.pendingDailyDate,date);assert.equal(store.dailyEntry(),undefined);
 store.leaveDaily();store.startDaily(false,date);for(const m of l.solution!.slice(1))store.move(m);
 assert.equal(store.dailyEntry(date)?.best?.stars,3);assert.equal(store.dailyEntry(),undefined);
 assert.throws(()=>store.startDaily(true,date),/不能重开/);assert.throws(()=>store.startDaily(false,date),/不能重开/);
 assert.throws(()=>store.startDaily(false,'2027-01-01'),/不能重开/);
 store.startDaily();assert.equal(store.moves().length,0);assert.notEqual(store.level().id,l.id);
 now=sampleTime()+30*DAY;store.startDaily();assert.equal(store.level().id,l.id);assert.equal(store.dailyEntry()?.best,undefined);
});

test('每日存档验证拒绝伪造日期/关卡/版本/成绩/路径；旧主线档可直接读取',()=>{
 const storage=disk(),store=new LocalStore(storage,sampleTime);unlock(store);const legacy=structuredClone(store.data);
 assert.equal(decodeSave(legacy).daily,undefined);store.startDaily();const date=store.today;
 const mutations=[(x:any)=>x.daily[date].levelId=200,(x:any)=>x.daily[date].revision=1,(x:any)=>x.daily[date].version=2,(x:any)=>x.daily[date].run=[{from:0,to:99}],(x:any)=>x.daily[date].run=dailyLevel(date).solution,(x:any)=>x.daily[date].best={steps:0,stars:3,revision:2},(x:any)=>x.daily[date].best={steps:16,stars:1,revision:2},(x:any)=>{x.daily['2026-02-30']=x.daily[date];},(x:any)=>x.daily=[]];
 for(const change of mutations){const value=structuredClone(store.data);change(value);assert.throws(()=>decodeSave(value));}
});

test('每日保存失败可继续并重试，备份恢复和重置日志也包含挑战数据',()=>{
 const storage=disk();let broken=false;const failing:Storage={...storage,set:(k,v)=>{if(broken)throw Error('full');storage.set(k,v);}};
 const store=new LocalStore(failing,sampleTime);unlock(store);store.startDaily();broken=true;
 for(const m of store.level().solution!)store.move(m);assert(store.saveFailed);assert.equal(store.dailyEntry()?.best?.stars,3);
 broken=false;store.retrySave();assert(!store.saveFailed);assert.equal(new LocalStore(storage,sampleTime).dailyEntry()?.best?.stars,3);
 store.startDaily(true);store.move(store.level().solution![0]);store.persist();storage.set(SAVE_KEY,'broken');
 const recovered=new LocalStore(storage,sampleTime);assert.equal(recovered.dailyEntry()?.run?.length,1);assert.equal(recovered.dailyEntry()?.best?.stars,3);
 recovered.reset();assert.equal(recovered.data.daily,undefined);assert.equal(recovered.activeDailyDate,undefined);
 storage.set(SAVE_KEY,'broken');assert.equal(new LocalStore(storage,sampleTime).data.daily,undefined);
 for(const failAt of [1,2,3,4,5]){
  const d=disk();const s=new LocalStore(d,sampleTime);unlock(s);s.startDaily();let n=0,fail=false;
  const f=new LocalStore({...d,set:(k,v)=>{if(fail&&++n===failAt)throw Error('full');d.set(k,v);},remove:k=>{if(fail&&++n===failAt)throw Error('full');d.remove(k);}},sampleTime);
  fail=true;assert.throws(()=>f.reset());assert(f.locked);fail=false;f.retrySave();assert(!f.locked);assert.equal(new LocalStore(d,sampleTime).data.daily,undefined);
 }
});

test('每日UI触控通关、双按钮、分享、跨日刷新、重玩及小屏布局，无联网调用',()=>{
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
 const storage=disk(),painted:string[]=[],network:string[]=[],games:ZeroGame[]=[];let shared:any,now=sampleTime(),viewport={windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};
 const handlers:Record<string,()=>void>={};
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),createLinearGradient:()=>({addColorStop(){}}),fillText:(s:string)=>painted.push(s)},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 const wx:any={createCanvas:()=>({getContext:()=>ctx,toTempFilePathSync:()=>'/tmp/daily-share.png'}),createImage:()=>({}),getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),getStorageSync:storage.get,setStorageSync:storage.set,removeStorageSync:storage.remove,getStorageInfoSync:()=>({keys:storage.keys()}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide:(fn:()=>void)=>handlers.hide=fn,onShow:(fn:()=>void)=>handlers.show=fn,showShareMenu(){},onShareAppMessage(){},shareAppMessage:(info:any)=>shared=info};
 for(const api of ['cloud','request','login','getNetworkType','onNetworkStatusChange'])Object.defineProperty(wx,api,{get(){network.push(api);throw Error('network disabled');}});
 try{
  (globalThis as any).wx=wx;globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  const game=new ZeroGame();games.push(game);(game.store as any).now=()=>now;game.toast('');
  game.draw();assert(!painted.includes('完成前 5 关后开启'));game.buttons.find(b=>b.id==='daily')!.fn();assert.equal(game.screen,'daily');assert.equal(game.store.completed,0);(game as any).navigate('home');
  unlock(game.store);game.store.data.settings={sound:false,motion:false,vibration:false};
  painted.length=0;game.draw();assert(!painted.includes('完成前 5 关后开启'),'完成第5关后移除解锁说明');
  const click=(id:string)=>{painted.length=0;game.draw();const b=game.buttons.find(b=>b.id===id)!;assert(b,id);game.down(1,game.left+(b.x+b.w/2)*game.scale,(b.y+b.h/2)*game.scale);game.up(1,game.left+(b.x+b.w/2)*game.scale,(b.y+b.h/2)*game.scale);};
  click('daily');assert.equal(game.screen,'daily');game.draw();assert(painted.includes('今日未完成'));assert(!painted.some(s=>/本轮|足迹|\/30|第.*轮/.test(s)));
  click('daily-start');while(String(game.modal)==='mechanic')click('try-mechanic');
  game.draw();assert(game.buttons.some(b=>b.id==='undo'));assert(game.buttons.some(b=>b.id==='restart'));assert(!game.buttons.some(b=>b.id==='hint'));
  const l=game.store.level();for(const m of l.solution!){game.draw();const cols=l.cols,cell=(298-8*(cols-1))/cols,b=game.boardRect;for(const i of [m.from,m.to]){const x=game.left+(b.x+(14+cell/2+i%cols*(cell+8))*b.size/326)*game.scale,y=(b.y+(14+cell/2+Math.floor(i/cols)*(cell+8))*b.size/326)*game.scale;game.down(2,x,y);game.up(2,x,y);}}
  assert.equal(game.screen,'win');assert.equal(game.result?.steps,16);assert.equal(game.store.completed,5);
  click('share');assert.match(shared.title,/每日挑战.*16步.*3星/);assert.match(shared.query,/mode=daily&date=2026-12-06&level=188/);
  click('daily-home');game.draw();assert(painted.includes('今日已完成'));assert(painted.includes('16 步归零'));click('daily-start');while(String(game.modal)==='mechanic')click('try-mechanic');click('back');game.draw();assert(painted.includes('今日已完成'));
  for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
   viewport={windowWidth:w,windowHeight:h,pixelRatio:1,safeArea:{top:t,bottom:b}};game.resize();
   for(const complete of [false,true]){
    const best=game.store.dailyEntry()!.best;if(!complete)delete game.store.dailyEntry()!.best;
    game.openDaily();game.draw();for(const button of game.buttons){assert(button.y>=game.top-1);assert(button.y+button.h<=game.bottom,`${w} daily ${button.id}`);if(button.id.startsWith('daily-'))assert(button.h*game.scale>=44);}
    game.store.dailyEntry()!.best=best;
   }
   (game as any).navigate('home');game.draw();const daily=game.buttons.find(b=>b.id==='daily')!,settings=game.buttons.find(b=>b.id==='settings')!;assert.equal(daily.h,settings.h);assert(daily.y+daily.h<settings.y);
   game.store.saveFailed=true;
   for(const screen of ['home','daily'] as const){
    (game as any).navigate(screen);game.draw();const retry=game.buttons.find(b=>b.id==='save-status')!;assert(retry);assert(retry.h*game.scale>=44);assert(retry.y+retry.h<=game.bottom);
    for(const b of game.buttons)assert(b.y+b.h<=game.bottom);
   }
   game.store.saveFailed=false;
  }
  game.openDaily();handlers.hide();now+=DAY;handlers.show();painted.length=0;game.draw();assert(painted.includes('今日未完成'));assert(!painted.includes('16 步归零'));assert(game.buttons.some(b=>b.id==='daily-resume'));
  click('daily-resume');assert.equal(game.store.activeDailyDate,'2026-12-06');while(String(game.modal)==='mechanic')click('try-mechanic');click('restart');assert.equal(game.screen,'daily','过期空棋局重开转到今日入口');
  assert.deepEqual(network,[]);
 }finally{for(const g of games){(g as any).cancelAnalysis();(g as any).cancelDailyRefresh();clearTimeout((g as any).toastTimer);}(globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;}
});
