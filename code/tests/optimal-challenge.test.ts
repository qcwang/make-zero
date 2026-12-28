import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ZeroGame} from '../apps/wechat/src/main';
import {LocalStore} from '../apps/wechat/src/store';
import {levels,scoreFor} from '../packages/core/catalog';
import {dailyLevel} from '../packages/core/daily';
import {isOptimal,targetLabel} from '../apps/wechat/src/challenge';
import {Audio} from '../apps/wechat/src/audio';
function harness(run:(g:ZeroGame,ui:{painted:string[];click:(id:string)=>void;handlers:Record<string,()=>void>;setViewport:(w:number,h:number,t:number,b:number)=>void})=>void){
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};const disk=new Map<string,unknown>(),painted:string[]=[],handlers:Record<string,()=>void>={};let game:ZeroGame|undefined;
 let viewport={windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};
 const ctx=new Proxy({measureText:(s:string)=>({width:s.length*8}),fillText:(s:string)=>painted.push(s),createLinearGradient:()=>({addColorStop(){}})},{get:(o:any,k)=>k in o?o[k]:()=>{}});
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({width:512,height:512}),getStorageSync:(k:string)=>disk.get(k),setStorageSync:(k:string,v:unknown)=>disk.set(k,structuredClone(v)),getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide:(fn:()=>void)=>handlers.hide=fn,onShow:(fn:()=>void)=>handlers.show=fn};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};game=new ZeroGame();game.store.data.settings={sound:false,motion:false,vibration:false};
  const click=(id:string)=>{game!.draw();const b=game!.buttons.find(b=>b.id===id)!;assert(b,id);const x=game!.left+(b.x+b.w/2)*game!.scale,y=(b.y+b.h/2)*game!.scale;game!.down(7,x,y);game!.up(7,x,y);};
  run(game,{painted,click,handlers,setViewport:(w,h,t,b)=>{viewport={windowWidth:w,windowHeight:h,pixelRatio:1,safeArea:{top:t,bottom:b}};game!.resize();}});
 }finally{if(game){(game as any).cancelAnalysis();(game as any).cancelDailyRefresh();clearTimeout((game as any).toastTimer);}(globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;}
}
test('开局、续玩、重开和下一关均可直接操作，最优步数常驻棋盘上方',()=>harness((g,{click,painted})=>{
 click('continue');assert.equal(g.screen,'game');assert.equal(g.modal,'');
 g.draw();assert(painted.includes('最优 2 步'));assert(painted.includes('已走 0 步'));
 g.commit(levels[0].solution![0]);g.start(1);assert.equal(g.modal,'');assert.equal(g.store.moves().length,1);
 g.start(1,true);assert.equal(g.modal,'');assert.equal(g.store.moves().length,0);
 for(const m of levels[0].solution!)g.commit(m);click('next');assert.equal(g.store.level().id,2);assert.equal(g.modal,'');
 g.commit(levels[1].solution![0]);assert.equal(g.store.moves(2).length,1);
}));
test('第4关棋盘只显示最优和已走步数，移动及撤销同步更新，保留个人纪录',()=>harness((g,{painted,setViewport})=>{
 const level=levels[3],best=scoreFor(level,16);
 g.store.data.progress=Object.fromEntries(levels.slice(0,3).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
 g.store.data.progress[4]=best;
 g.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',arrow:'learned',bridge:'learned'};
 g.start(4);
 const check=(steps:number)=>{
  painted.length=0;g.draw();
  assert(painted.includes('最优 14 步'));assert(painted.includes(`已走 ${steps} 步`));
  assert(!painted.some(s=>s.includes('个人最佳')||s.includes('本关最优')));
 };
 for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
  setViewport(w,h,t,b);check(0);
 }
 g.commit(level.solution![0]);check(1);g.undo();check(0);
 assert.deepEqual(g.store.data.progress[4],best);
}));
test('撤销后达到最优仍获勋章；普通通关及旧每日目标不得冒充最优',()=>harness((g,{painted})=>{
 g.start(1);g.commit({from:0,to:2});g.undo();assert.equal(g.store.undosRemaining,2);
 for(const m of levels[0].solution!)g.commit(m);painted.length=0;g.draw();assert(painted.includes('最优解达成！'));assert(painted.includes('分享最优战绩'));assert.equal((g as any).celebrationStart,0,'关闭动画仍显示静态勋章');
 assert.equal((g as any).shareInfo().title,'归零第1关，2步达成最优！你也来挑战。');
 g.start(1,true);for(const m of [{from:0,to:2},{from:2,to:0},{from:0,to:2},{from:2,to:0}])g.commit(m);painted.length=0;g.draw();assert(painted.includes('已超最优 2 步，仍可继续通关'));
 for(const m of levels[0].solution!)g.commit(m);painted.length=0;g.draw();assert(!painted.includes('最优解达成！'));assert(painted.includes('比最优多 4 步，再试一次？'));assert.equal(g.store.data.progress[1].steps,2);
 const old=dailyLevel('2026-12-06');assert(!isOptimal(old,scoreFor(old,old.optimalSteps)));assert.equal(targetLabel(old),'挑战目标');assert(!isOptimal(levels[0],{steps:2,stars:3,revision:1}));assert(!isOptimal(levels[0],{steps:1,stars:3,revision:4}));
}));
test('庆祝首达1.8秒、重复精简、空白可跳过、切后台停止且按钮可立即操作',()=>harness((g,{click,handlers})=>{
 g.start(1);g.commit(levels[0].solution![0]);g.store.data.settings.motion=true;g.commit(levels[0].solution![1]);
 assert((g as any).celebrationStart>0);assert.equal((g as any).celebrationDuration,1800);g.draw();g.down(9,g.left+195*g.scale,(g.top+55)*g.scale);assert.equal((g as any).celebrationStart,0);
 click('replay');g.store.data.settings.motion=false;g.commit(levels[0].solution![0]);g.store.data.settings.motion=true;g.commit(levels[0].solution![1]);assert.equal((g as any).celebrationDuration,700);
 handlers.hide();assert.equal((g as any).celebrationStart,0);handlers.show();assert.equal((g as any).celebrationStart,0);
 click('next');assert.equal(g.modal,'');assert.equal(g.store.data.current,2);
}));
test('新用户零主线进度可从首页进入并完成每日，重置后仍直接开放',()=>harness((g,{click,painted})=>{
 assert.equal(g.store.completed,0);click('daily');assert.equal(g.screen,'daily');assert(!painted.some(s=>s.includes('前 5 关')));click('daily-start');
 while(g.modal==='mechanic')click('try-mechanic');assert.equal(g.screen,'game');const l=g.store.level();
 painted.length=0;g.draw();assert(painted.includes(`目标 ${l.optimalSteps} 步`));assert(!painted.some(s=>s.includes('最优')));
 for(const m of l.solution!)g.commit(m);
 assert.equal(g.screen,'win');assert.equal(g.store.completed,0);assert.equal(g.store.totalStars,0);painted.length=0;g.draw();assert(!painted.includes('最优解达成！'));assert(painted.includes(`挑战目标 ${l.optimalSteps} 步 · 已达成`));
 g.store.reset();assert(g.store.dailyUnlocked);assert.doesNotThrow(()=>g.store.startDaily());
}));
test('各屏最优结算的触区和保存重试可见且不重叠',()=>harness((g,{setViewport})=>{
 for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
  setViewport(w,h,t,b);delete g.store.data.runs[1];g.start(1);assert.equal(g.modal,'');for(const m of levels[0].solution!)g.commit(m);
  for(const failed of [false,true]){g.store.saveFailed=failed;g.draw();const controls=g.buttons.filter(b=>['next','share','replay','save-status'].includes(b.id));
   for(const c of controls){assert(c.y>=g.top);assert(c.y+c.h<=g.bottom,`${w} ${c.id}`);if(c.id!=='save-status')assert(c.h*g.scale>=44);}
   for(let i=0;i<controls.length;i++)for(let j=i+1;j<controls.length;j++){const a=controls[i],b=controls[j];assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,`${w} ${a.id}/${b.id} 不重叠`);}
  }g.store.saveFailed=false;
 }
}));
test('最优音效和震动遵循各自设置，停止会结束音频',()=>{
 const original=(globalThis as any).wx;let plays=0,vibrates=0,stops=0;const paths:string[]=[];
 try{(globalThis as any).wx={vibrateShort:()=>vibrates++,createInnerAudioContext:()=>({set src(v:string){paths.push(v);},onError(){},stop(){stops++;},play(){plays++;}})};
 const audio=new Audio();audio.play('optimal',false,false);assert.equal(plays,0);assert.equal(vibrates,0);audio.play('optimal',true,false);assert.equal(plays,1);assert.equal(vibrates,0);assert.deepEqual(paths,['assets/optimal.wav']);audio.play('optimal',false,true);assert.equal(vibrates,1);assert.equal(plays,1);audio.stop();assert(stops>=2);
 }finally{(globalThis as any).wx=original;}
});

test('图鉴/撤销/重开同排触控，普通及死局入口共享2次，断网无广告可返回选关',()=>harness((g,{click,painted,setViewport})=>{
 g.store.data.progress=Object.fromEntries(levels.slice(0,2).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));g.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',arrow:'learned'};g.start(3);assert.equal(g.modal,'');g.draw();assert(painted.includes('最优 15 步'));
 for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
  setViewport(w,h,t,b);g.draw();const buttons=['mechanic-help','undo','restart'].map(id=>g.buttons.find(b=>b.id===id)!);
  assert.equal(new Set(buttons.map(b=>b.y)).size,1);assert.equal(new Set(buttons.map(b=>b.w)).size,1);
  for(const b of buttons){assert(b.h*g.scale>=44);assert(b.y+b.h<=g.bottom);}
  const before=g.store.position();click('mechanic-help');assert.equal(g.modal,'mechanic');click('try-mechanic');assert.deepEqual(g.store.position(),before);assert(g.store.canRestart);
 }
 g.commit(levels[2].solution![0]);click('restart');assert.equal(g.modal,'restart');click('confirm-secondary');assert(g.store.canRestart);assert.equal(g.store.moves().length,1);
 click('restart');click('confirm-primary');assert(g.store.canRestart);assert.equal(g.store.moves().length,0);
 g.commit(levels[2].solution![0]);(g as any).applyAnalysis({status:'unsolvable',visited:1},false);assert.equal(g.modal,'dead');click('confirm-secondary');assert(!g.store.canRestart);
 g.commit(levels[2].solution![0]);g.draw();assert(g.buttons.find(b=>b.id==='restart')?.offersVideo);
 click('restart');assert.equal(g.store.moves().length,1);assert.equal(g.modal,'');
 g.store.data.runs[3].undosUsed=3;(g as any).applyAnalysis({status:'unsolvable',visited:1},false);
 painted.length=0;g.draw();assert(g.buttons.find(b=>b.id==='confirm-primary')!.disabled);
 assert(painted.includes('看视频补 1 次重开'));click('confirm-secondary');assert.equal(g.store.moves().length,1);
 click('dead-exit');assert.equal(g.screen,'levels');click('level-3');assert.equal(g.store.credits.restart,0);
}));

test('攻略逐步演示完整解法，暂停、重播和返回不改变原棋局与成绩',()=>harness((g,{click,handlers,painted,setViewport})=>{
 g.store.data.progress=Object.fromEntries(levels.slice(0,3).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
 g.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',arrow:'learned',bridge:'learned'};
 g.start(4,true);const moves=levels[3].solution!;
 g.commit(moves[0]);g.commit(moves[1]);g.undo();
 const position=g.store.position();
 for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
  setViewport(w,h,t,b);g.draw();
  const bar=g.buttons.filter(button=>['mechanic-help','guide','undo','restart'].includes(button.id));
  assert.equal(bar.length,4);assert.equal(new Set(bar.map(button=>button.y)).size,1);
  assert.equal(new Set(bar.map(button=>button.w)).size,1);
  click('guide');assert.equal(g.screen,'guide');g.draw();
  for(const group of [bar,g.buttons]){
   for(const [i,button] of group.entries()){
    assert(button.h*g.scale>=44&&button.w*g.scale>=44,button.id);
    assert(button.y+button.h<=g.bottom+.01,button.id);
    for(const a of group.slice(i+1))assert(a.x+a.w<=button.x||button.x+button.w<=a.x||a.y+a.h<=button.y||button.y+button.h<=a.y);
   }
  }
  click('back');assert.equal(g.screen,'game');assert.equal(g.store.credits.guide,0);
  const path=g.store.moves();assert(g.store.grantCredit('guide',path,path.at(-1)));
 }
 click('guide');const save=structuredClone(g.store.data);g.commit(moves[1]);click('guide-toggle');
 const shows=(s:string)=>{painted.length=0;g.draw();assert(painted.includes(s),s);};
 shows('已暂停');shows('把 4 向下移到冰晶 8');click('guide-next');shows('依次点击两个磁铁 6');
 click('guide-prev');shows('第 1 / 14 步');click('guide-speed');shows('2×');click('guide-speed');shows('0.5×');
 click('guide-toggle');shows('暂停');assert.deepEqual(g.store.data,save);
 handlers.hide();handlers.show();shows('已暂停');
 // Hiding the game triggers its normal save, which refreshes the timestamp.
 save.updatedAt=g.store.data.updatedAt;
 for(let i=0;i<moves.length;i++)click('guide-next');
 shows('演示完成');shows('14 步，全部归零！');click('guide-toggle');shows('第 1 / 14 步');
 click('guide-return');assert.equal(g.screen,'game');assert.deepEqual(g.store.position(),position);assert.deepEqual(g.store.data,save);
 g.commit(moves[1]);assert.equal(g.store.moves().length,2);
}));

test('每日攻略保留开局日期、棋盘与独立进度，不标注最优解',()=>harness((g,{click,painted})=>{
 let now=Date.parse('2026-12-06T04:00:00Z');(g.store as any).now=()=>now;
 g.startDaily();while(g.modal==='mechanic')click('try-mechanic');
 const l=g.store.level();g.commit(l.solution![0]);
 click('guide');assert.equal(g.store.credits.guide,0);const save=structuredClone(g.store.data);now+=86400000;painted.length=0;g.draw();
 assert(painted.includes('通关演示'));assert(!painted.includes('最优解演示'));
 for(const move of l.solution!)click('guide-next');
 click('back');assert.equal(g.store.level(),l);assert.equal(g.store.activeDailyDate,'2026-12-06');
 assert.deepEqual(g.store.data,save);
}));
