import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels} from '../apps/wechat/src/store';
import {mechanicsFor} from '../apps/wechat/src/tutorials';
import {ZeroGame} from '../apps/wechat/src/main';

for(const [width,height,safeTop,safeBottom] of [[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]])test(`${width}×${height} 真实坐标操作全部100关：点击/拖动、磁铁、冰晶及最终结算`,()=>{
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),measureText:(s:string)=>({width:s.length*8})},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 let game:ZeroGame|undefined;
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},getWindowInfo:()=>({windowWidth:width,windowHeight:height,pixelRatio:2,safeArea:{top:safeTop,bottom:safeBottom}}),getMenuButtonBoundingClientRect:()=>({bottom:safeTop+40}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  game=new ZeroGame();game.store.data.settings={sound:false,motion:false,vibration:false};game.start(1);
  const point=(i:number)=>{const l=game!.store.level(),size=(298-8*(l.cols-1))/l.cols,b=game!.boardRect;return {x:(b.x+(14+size/2+i%l.cols*(size+8))*b.size/326)*game!.scale+game!.left,y:(b.y+(14+size/2+Math.floor(i/l.cols)*(size+8))*b.size/326)*game!.scale};};
  const click=(i:number)=>{const p=point(i);game!.down(1,p.x,p.y);game!.up(1,p.x,p.y);};
  for(const level of levels){
   game.draw();assert.equal(game.store.level().id,level.id);
   if(game.modal==='challenge'){const b=game.buttons.find(b=>b.id==='begin-challenge')!;const x=game.left+(b.x+b.w/2)*game.scale,y=(b.y+b.h/2)*game.scale;game.down(8,x,y);game.up(8,x,y);game.draw();}
   while(String(game.modal)==='mechanic'){assert.equal(game.modal,'mechanic');const first=level.solution![0];game.commit(first);assert.equal(game.store.moves().length,0,'介绍期间不能操作棋盘');game.buttons.find(b=>b.id==='try-mechanic')!.fn();game.draw();}
   assert.equal(game.modal,'');
   if(level.ice?.length){click(level.ice![0]);assert.equal(game.selected,-1);assert.equal(game.store.moves().length,0);}
   for(const [i,m] of level.solution!.entries()){
    game.draw();const a=point(m.from),b=point(m.to);
    if(m.kind==='magnet'||i%2===0){click(m.from);click(m.to);}else{game.down(1,a.x,a.y);game.move(1,b.x,b.y);game.up(1,b.x,b.y);}
   }
   assert.equal(game.screen,'win',`第${level.id}关触控通关`);assert.equal(game.store.data.progress[level.id].stars,3);
   game.draw();game.buttons.find(b=>b.id==='next')!.fn();
  }
  assert.equal(game.screen,'finish');assert.equal(game.store.completed,100);assert.equal(game.store.totalStars,300);
  assert.deepEqual(game.store.data.tutorials,{stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'});
  game.start(levels.find(l=>l.portals?.length)!.id,true);assert.equal(game.modal,'');game.draw();const unchanged=game.store.position();game.buttons.find(b=>b.id==='mechanic-help')!.fn();game.draw();assert.equal(game.modal,'mechanic');
  for(const kind of ['stone','portal']){game.buttons.find(b=>b.id===`lesson-${kind}`)!.fn();game.draw();}
  game.buttons.find(b=>b.id==='try-mechanic')!.fn();assert.deepEqual(game.store.position(),unchanged);
 }finally{
  if(game){(game as any).cancelAnalysis();clearTimeout((game as any).toastTimer);}
  (globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;
 }
});

test('小屏首次多机关逐个介绍；退出重启继续引导，图鉴可复习且不消耗步数',()=>{
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
 const disk=new Map<string,unknown>(),games:ZeroGame[]=[];
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),measureText:(s:string)=>({width:s.length*8})},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:(k:string)=>disk.get(k),setStorageSync:(k:string,v:unknown)=>disk.set(k,structuredClone(v)),getWindowInfo:()=>({windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:49,bottom:568}}),getMenuButtonBoundingClientRect:()=>({bottom:89}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  const first=new ZeroGame();games.push(first);first.store.data.progress=Object.fromEntries(levels.slice(0,2).map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:3}]));first.start(3);first.draw();first.buttons.find(b=>b.id==='begin-challenge')!.fn();
  for(const kind of mechanicsFor(levels[2])){
   first.draw();assert.equal(first.modal,'mechanic');assert.equal((first as any).lessonKind,kind);
   for(const b of first.buttons){assert(b.y>=first.top);assert(b.y+b.h<=first.bottom);}
   const button=first.buttons.find(b=>b.id==='try-mechanic')!,x=first.left+(button.x+button.w/2)*first.scale,y=(button.y+button.h/2)*first.scale;
   first.down(7,x,y);first.up(7,x,y);
  }
  assert.equal(first.modal,'');assert.deepEqual(first.store.data.tutorials,Object.fromEntries(mechanicsFor(levels[2]).map(k=>[k,'introduced'])));
  const resumed=new ZeroGame();games.push(resumed);resumed.start(3);assert.equal(resumed.modal,'');resumed.draw();
  const before=resumed.store.position();resumed.buttons.find(b=>b.id==='mechanic-help')!.fn();resumed.draw();
  resumed.buttons.find(b=>b.id==='lesson-ice')!.fn();resumed.draw();resumed.buttons.find(b=>b.id==='close-lesson')!.fn();
  assert.deepEqual(resumed.store.position(),before);assert.equal(resumed.store.moves().length,0);assert.equal(resumed.store.data.tutorials?.ice,'introduced');
  resumed.store.data.progress=Object.fromEntries(levels.map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:3}]));resumed.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};resumed.store.data.settings={sound:false,vibration:false,motion:false};
  for(const id of levels.map(l=>l.id)){
   resumed.start(id,true);const l=resumed.store.level();
   const click=(i:number)=>{const cell=(298-8*(l.cols-1))/l.cols,b=resumed.boardRect,x=resumed.left+(b.x+(14+cell/2+i%l.cols*(cell+8))*b.size/326)*resumed.scale,y=(b.y+(14+cell/2+Math.floor(i/l.cols)*(cell+8))*b.size/326)*resumed.scale;resumed.down(9,x,y);resumed.up(9,x,y);};
   for(const m of l.solution!){resumed.draw();click(m.from);click(m.to);}assert.equal(resumed.screen,'win',`320像素小屏第${id}关完整点选通关`);
  }

 }finally{
  for(const game of games){(game as any).cancelAnalysis();clearTimeout((game as any).toastTimer);}
  (globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;
 }
});
