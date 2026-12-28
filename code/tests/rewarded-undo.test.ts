import {test,type TestContext} from 'node:test';
import assert from 'node:assert/strict';
import {ZeroGame} from '../apps/wechat/src/main';
import {LocalStore,levels,decodeSave} from '../apps/wechat/src/store';
import {scoreFor} from '../packages/core/catalog';
import {replayLevel,solveLevel} from '../packages/core/adventure';

const level=levels[4],path=level.solution!.slice(0,12),wrong={from:21,to:16};
const flush=()=>new Promise<void>(resolve=>setImmediate(resolve));
function setup(t:TestContext){
  t.mock.timers.enable({apis:['setTimeout']});
  const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
  const disk=new Map<string,unknown>();
  const storage={get:(k:string)=>structuredClone(disk.get(k)),set:(k:string,v:unknown)=>disk.set(k,structuredClone(v))};
  let hide!:()=>void,show!:()=>void,loaded!:(result?:{useFallbackSharePage:boolean})=>void,
    close!:(result?:{isEnded:boolean})=>void,error!:()=>void;
  const video={
    onLoad(fn:typeof loaded){loaded=fn;},onError(fn:typeof error){error=fn;},onClose(fn:typeof close){close=fn;},
    show:t.mock.fn(async()=>{}),load:t.mock.fn(async()=>{})
  };
  const create=t.mock.fn((_opts:unknown)=>video);
  const labels:string[]=[];
  const ctx=new Proxy({fillText:(value:string)=>labels.push(value),measureText:()=>({width:90}),createLinearGradient:()=>({addColorStop(){}})},{get:(o:any,k)=>o[k]??(()=>{})});
  const runtime={
    createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),createRewardedVideoAd:create,
    getStorageSync:storage.get,setStorageSync:storage.set,
    getWindowInfo:()=>({windowWidth:320,windowHeight:568,pixelRatio:1}),
    onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},
    onHide(fn:typeof hide){hide=fn;},onShow(fn:typeof show){show=fn;}
  };
  Object.assign(globalThis,{wx:runtime,requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{}});
  t.after(()=>{Object.assign(globalThis,{wx:saved.wx,requestAnimationFrame:saved.raf,cancelAnimationFrame:saved.caf});});
  const g=new ZeroGame(),s=g.store;
  s.data.settings={motion:false,sound:false,vibration:false};
  s.data.progress=Object.fromEntries(levels.slice(0,4).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
  s.data.tutorials={stone:'learned',ice:'learned',bridge:'learned'};
  const button=(id:string)=>{g.draw();return g.buttons.find(b=>b.id===id);};
  const click=(id:string)=>{
    const b=button(id);assert(b,id);const x=g.left+(b.x+b.w/2)*g.scale,y=(b.y+b.h/2)*g.scale;
    g.down(1,x,y);g.up(1,x,y);
  };
  function dead(undos=3,extra=false){
    g.start(5,true);while(g.modal==='mechanic')click('try-mechanic');
    for(let i=0;i<undos;i++){g.commit(path[0]);g.undo();}
    for(const m of path)g.commit(m);
    g.commit(wrong);
    if(extra)g.commit({from:20,to:21});
    t.mock.timers.tick(190);
    assert.equal(g.modal,'dead');
  }
  const screenText=()=>{labels.length=0;g.draw();return labels.join('\n');};
  return {g,s,storage,video,create,button,click,dead,hide,show,screenText,loaded:()=>loaded(),error:()=>error(),
    fallback:()=>loaded({useFallbackSharePage:true}),close:(ended?:boolean)=>close(ended===undefined?undefined:{isEnded:ended})};
}

test('第5关真实死局：加载后主动观看，完成只加次数，手动撤一步，计分、冷启动与重开正确',async t=>{
  const {g,s,storage,video,create,button,click,dead,loaded,close,hide,show}=setup(t);
  dead();
  assert.equal(solveLevel(level,s.position()).status,'unsolvable');
  assert.deepEqual(create.mock.calls[0].arguments[0],{adUnitId:'adunit-3a807c6cbe229bb8',disableFallbackSharePage:true});
  const restart=button('confirm-secondary')!;
  assert(!button('rewarded-undo'));loaded();
  assert.equal(restart.y,button('confirm-secondary')!.y);
  assert(restart.h*g.scale>=44&&button('rewarded-undo')!.h*g.scale>=44);
  assert.equal(video.show.mock.callCount(),0);
  const oldButton=button('rewarded-undo')!;click('rewarded-undo');oldButton.fn();click('confirm-secondary');
  await flush();hide();show();
  assert.equal(video.show.mock.callCount(),1);assert.equal(s.moves().length,13);
  close(true);close(true);
  assert.equal(g.modal,'');assert(g.dead);assert.equal(s.undosRemaining,1);
  assert.equal(s.moves().length,13);assert(!button('undo')?.offersVideo);
  click('undo');assert(!g.dead);assert.equal(s.undosRemaining,0);
  assert.deepEqual(s.position(),replayLevel(level,path));
  const restored=new LocalStore(storage);
  assert.equal(restored.moves().length,12);assert.equal(restored.data.runs[5].undosUsed,3);
  assert(restored.rewardedUndoRun);
  for(const m of level.solution!.slice(12))restored.move(m);
  assert.equal(restored.data.progress[5].stars,3);
  g.commit(wrong);t.mock.timers.tick(190);loaded();assert(button('rewarded-undo'));
  click('confirm-secondary');assert.equal(s.undosRemaining,3);assert(!s.data.runs[5].rewardedUndoAvailable);
  dead();assert.equal(create.mock.callCount(),1);assert(button('rewarded-undo'));
});

test('提前关闭、无凭证、重复通知、重开后的迟到回调均不发奖',t=>{
  const {s,dead,click,loaded,close,button}=setup(t);
  dead();
  for(const end of [false,undefined]){
    loaded();click('rewarded-undo');close(end);close(true);
    assert(s.rewardedUndoRun);assert.equal(s.moves().length,13);assert(!button('confirm-secondary')!.disabled);
  }
  loaded();click('rewarded-undo');
  // Simulate an external run replacement while the ad owns touch input.
  s.start(5,true);s.data.runs[5].undosUsed=3;for(const move of path)s.move(move);s.move(wrong);
  close(true);
  assert.equal(s.moves().length,13);assert(s.rewardedUndoRun);
});

test('还有免费撤销、退回仍无解或无法确定时不请求撤销视频',t=>{
  const {g,s,dead,create,click}=setup(t);
  dead(2);click('confirm-primary');assert.equal(s.moves().length,12);
  dead(3,true);assert.equal(solveLevel(level,replayLevel(level,s.moves().slice(0,-1))).status,'unsolvable');
  const request=g.hints.request.bind(g.hints);
  g.hints.request=(l,pos,done)=>request(l,pos,r=>done(r.status==='solved'?{status:'unknown',visited:0}:r));
  dead();assert.equal(create.mock.callCount(),0);
});

test('广告缺失、无库存或返回兜底分享页时仍可免费重开',t=>{
  const {s,dead,create,button,click,error,fallback}=setup(t);
  wx.createRewardedVideoAd=undefined;dead();assert(!button('rewarded-undo'));
  wx.createRewardedVideoAd=create;dead();error();assert(!button('rewarded-undo'));
  fallback();assert(!button('rewarded-undo'));click('confirm-secondary');assert.equal(s.moves().length,0);
});

test('首次展示失败后重载一次，展示成功仍须收到完整关闭通知',async t=>{
  const {dead,video,click,loaded,close,s}=setup(t);
  dead();loaded();video.show.mock.mockImplementationOnce(async()=>{throw Error('show');});
  click('rewarded-undo');await flush();assert.equal(video.show.mock.callCount(),2);
  assert.equal(video.load.mock.callCount(),1);assert.equal(s.moves().length,13);
  close(true);assert.equal(s.moves().length,13);assert.equal(s.undosRemaining,1);
});

test('重载失败或切后台不自动重播，不消耗奖励',async t=>{
  const {dead,video,loaded,click,s,hide,show,button}=setup(t);
  dead();loaded();video.show.mock.mockImplementation(async()=>{throw Error('show');});
  video.load.mock.mockImplementationOnce(async()=>{throw Error('load');});
  click('rewarded-undo');await flush();assert(s.rewardedUndoRun);assert(!button('confirm-secondary')!.disabled);
  loaded();click('rewarded-undo');hide();await flush();show();
  assert.equal(video.show.mock.callCount(),2);assert.equal(video.load.mock.callCount(),1);assert(s.rewardedUndoRun);
});

test('展示超时后恢复操作，忽略迟到的完播通知',t=>{
  const {dead,video,loaded,click,close,s,button}=setup(t);
  dead();loaded();video.show.mock.mockImplementation(()=>new Promise<void>(()=>{}));
  click('rewarded-undo');t.mock.timers.tick(12500);close(true);
  assert(s.rewardedUndoRun);assert(!button('confirm-secondary')!.disabled);assert(!button('rewarded-undo'));
});

test('旧档可继续使用，广告次数字段拒绝非法类型',t=>{
  const {dead,s}=setup(t);dead();
  const legacy=decodeSave({...s.data,runs:{5:{...s.data.runs[5],rewardedUndoUsed:true}}});
  assert(!legacy.runs[5].rewardedUndoAvailable);assert(!('rewardedUndoUsed' in legacy.runs[5]));
  for(const rewardedUndoAvailable of [1,-1,'true'])assert.throws(()=>decodeSave({...s.data,runs:{5:{...s.data.runs[5],rewardedUndoAvailable}}}),/额外撤销/);
  assert.throws(()=>decodeSave({...s.data,runs:{5:{...s.data.runs[5],undosUsed:2,rewardedUndoAvailable:true}}}),/额外撤销/);
  assert.throws(()=>decodeSave({...s.data,runs:{5:{...s.data.runs[5],rewardedUndoUsed:1}}}),/额外撤销/);
});

test('初始化异常不阻断免费重开',t=>{
  const {dead,create,click,button,s}=setup(t);
  create.mock.mockImplementationOnce(()=>{throw Error('unavailable');});
  dead();assert(!button('rewarded-undo'));click('confirm-secondary');
  assert.equal(s.moves().length,0);assert.equal(s.undosRemaining,3);
});

test('后台收到完播通知，存盘失败可重试，回前台不覆盖奖励',async t=>{
  const {dead,loaded,click,close,hide,show,g,s,storage,screenText}=setup(t);
  dead();loaded();click('rewarded-undo');await flush();hide();
  const write=storage.set;
  wx.setStorageSync=()=>{throw Error('disk full');};
  close(true);show();close(true);
  t.mock.timers.tick(250);assert(s.saveFailed);assert.equal(s.moves().length,13);assert.equal(g.modal,'');
  assert(!s.rewardedUndoRun);assert.match(screenText(),/撤销\n1(?:\n|$)/);
  wx.setStorageSync=write;s.retrySave();
  const cold=new LocalStore(storage);assert.equal(cold.moves().length,13);assert(!cold.rewardedUndoRun);assert.equal(cold.undosRemaining,1);
});

function normalBoard(ui:ReturnType<typeof setup>){
  const {g,s,click,button}=ui;
  g.start(3,true);
  while(g.modal==='mechanic')click('try-mechanic');
  // Match the reported board: bottom-row 9 moves up onto 8.
  const move={from:21,to:16};
  for(let i=0;i<3;i++){
    assert(!button('undo')!.disabled);assert(!button('undo')?.offersVideo);
    g.commit(move);click('undo');
    assert.equal(s.undosRemaining,2-i);
  }
  assert.equal(s.moves().length,0);assert(button('undo')?.offersVideo);
  g.commit(move);
  assert.equal(s.moves().length,1);assert.equal(s.board()[16],1);
  assert.equal(g.dead,false);assert(button('undo')?.offersVideo);
  return move;
}

test('第3关点撤销直接加载，连点只播放一次，提前关闭后可直接重试',t=>{
  const ui=setup(t),{s,g,create,video,click,button,loaded,close,screenText}=ui;
  const move=normalBoard(ui);t.mock.timers.tick(200);
  assert.equal(g.modal,'');assert.equal(create.mock.callCount(),0);
  assert.match(screenText(),/\+1/);
  click('undo');click('undo');click('undo');
  assert.equal(g.modal,'');assert.equal(create.mock.callCount(),1);
  assert.equal(video.show.mock.callCount(),0);assert(!button('cancel-ad'));
  loaded();loaded();click('undo');assert.equal(video.show.mock.callCount(),1);
  close(false);assert.equal(s.moves().length,1);assert(s.rewardedUndoRun);
  assert.match(screenText(),/未看完视频/);
  loaded();assert.equal(video.show.mock.callCount(),1);
  click('undo');assert.equal(video.show.mock.callCount(),2);close(true);close(true);
  assert.match(screenText(),/撤销\n1(?:\n|$)/);assert.doesNotMatch(screenText(),/未看完视频/);
  assert.equal(s.moves().length,1);assert.equal(g.modal,'');assert.equal(s.board()[16],1);
  assert.equal(s.undosRemaining,1);assert(!button('undo')?.offersVideo);
  click('undo');assert.equal(s.undosRemaining,0);assert.deepEqual(s.board(),levels[2].board);
  assert(!button('undo')!.disabled);assert(button('undo')?.offersVideo);
  g.commit(move);click('undo');loaded();close(true);
  assert.equal(s.moves().length,1);assert.equal(s.undosRemaining,1);assert.equal(video.show.mock.callCount(),3);
  assert.equal(create.mock.callCount(),1);
});

for(const action of ['取消','切后台','换局'])test(`慢加载延迟提示，${action}后迟到的加载通知不会播放`,t=>{
  const ui=setup(t),{g,s,click,button,loaded,video,screenText,hide,show,close}=ui;
  normalBoard(ui);click('undo');
  t.mock.timers.tick(299);assert.doesNotMatch(screenText(),/正在加载视频/);
  t.mock.timers.tick(1);assert.match(screenText(),/正在加载视频/);
  assert(button('cancel-ad'));assert.equal(g.modal,'');
  if(action==='取消')click('cancel-ad');
  if(action==='切后台'){hide();show();}
  if(action==='换局')g.start(3,true);
  loaded();close(true);assert.equal(video.show.mock.callCount(),0);
  assert.doesNotMatch(screenText(),/正在加载视频/);assert(!button('cancel-ad'));
  if(action==='换局'){assert.equal(s.undosRemaining,3);return;}
  assert.equal(s.undosRemaining,0);click('undo');assert.equal(video.show.mock.callCount(),1);
  close(true);assert.equal(s.undosRemaining,1);
});

test('重试加载时可以取消，迟到的重试结果不会播放',async t=>{
  const ui=setup(t),{click,video,loaded,screenText,s}=ui;
  normalBoard(ui);
  let resolveLoad!:()=>void;
  video.show.mock.mockImplementationOnce(async()=>{throw Error('show');});
  video.load.mock.mockImplementationOnce(()=>new Promise<void>(resolve=>{resolveLoad=resolve;}));
  click('undo');loaded();await flush();t.mock.timers.tick(350);
  assert.match(screenText(),/正在加载视频/);
  click('cancel-ad');loaded();resolveLoad();await flush();
  assert.equal(video.show.mock.callCount(),1);assert.equal(s.undosRemaining,0);
  assert.doesNotMatch(screenText(),/正在加载视频/);
});

test('第3关完播仍为5步，存档可续用，点击撤销才回到4步',async t=>{
  const ui=setup(t),{g,s,click,loaded,close,hide,show,screenText,storage,button}=ui;
  normalBoard(ui);
  g.commit({from:23,to:24,kind:'magnet'});g.commit({from:9,to:4});g.commit({from:19,to:14});
  const before=s.position(),last={from:3,to:2};
  g.commit(last);const fifth=s.position();assert.deepEqual(s.board().slice(0,5),[4,0,5,0,1]);
  click('undo');loaded();await flush();hide();close(true);
  t.mock.timers.tick(5000);show();t.mock.timers.tick(200);
  assert.deepEqual(s.position(),fifth);assert.equal(s.moves().length,5);assert.doesNotMatch(screenText(),/欢迎回来/);
  assert.match(screenText(),/撤销\n1(?:\n|$)/);assert(!button('undo')?.offersVideo);
  const restored=new LocalStore(storage);
  assert.equal(restored.moves().length,5);assert(!restored.rewardedUndoRun);assert(restored.canUndo);
  assert(restored.undo());assert.deepEqual(restored.position(),before);assert(!restored.undo());
  assert.equal(new LocalStore(storage).undosRemaining,0);
  click('undo');assert.deepEqual(s.position(),before);assert.equal(s.moves().length,4);
  assert.match(screenText(),/撤销\n\+1/);assert(button('undo')?.offersVideo);
  g.start(3,true);assert.match(screenText(),/撤销\n3(?:\n|$)/);
});

test('没有步数也能点撤销，余额为正时不能看广告或空扣次数',t=>{
  const ui=setup(t),{g,s,button,click,loaded,close,video,screenText}=ui;
  const move=normalBoard(ui);g.start(3,true);
  click('undo');assert.equal(s.undosRemaining,3);assert.match(screenText(),/还没有可撤销/);
  for(let i=0;i<3;i++){g.commit(move);click('undo');}
  assert.equal(s.moves().length,0);assert(!button('undo')!.disabled);assert(button('undo')?.offersVideo);
  const stale=button('undo')!;click('undo');loaded();close(true);
  loaded();stale.fn();click('undo');assert.equal(s.undosRemaining,1);
  assert.equal(video.show.mock.callCount(),1);assert(!button('undo')?.offersVideo);assert.equal(g.modal,'');
  g.commit(move);click('undo');assert.equal(s.undosRemaining,0);assert.equal(s.moves().length,0);
});

test('完播关闭和错误回调相邻时，无论先后都只增加一次',async t=>{
  const ui=setup(t),{click,loaded,close,error,s}=ui;
  for(const errorFirst of [true,false]){
    normalBoard(ui);click('undo');loaded();await flush();
    if(errorFirst){error();t.mock.timers.tick(500);}
    close(true);error();close(true);t.mock.timers.tick(3000);
    assert.equal(s.moves().length,1);assert.equal(s.undosRemaining,1);assert(s.data.runs[3].rewardedUndoAvailable);
  }
});

test('播放中仅报错或提前关闭不发奖，恢复操作后允许重试',async t=>{
  const ui=setup(t),{click,loaded,close,error,s,screenText}=ui;
  normalBoard(ui);click('undo');loaded();await flush();
  error();error();t.mock.timers.tick(2100);
  assert(s.rewardedUndoRun);assert.match(screenText(),/视频暂不可用/);
  click('undo');loaded();await flush();error();close(false);
  assert(s.rewardedUndoRun);assert.equal(s.moves().length,1);
  loaded();click('undo');await flush();t.mock.timers.tick(2100);close(true);
  assert.equal(s.moves().length,1);assert.equal(s.undosRemaining,1);
});

test('无接口、加载失败、超时均恢复输入，不会自行重播，点击撤销可再次加载',t=>{
  const ui=setup(t),{s,g,create,click,button,video,loaded,screenText,error,close}=ui;
  normalBoard(ui);
  wx.createRewardedVideoAd=undefined;click('undo');
  assert.equal(g.modal,'');assert.match(screenText(),/视频暂不可用/);
  wx.createRewardedVideoAd=create;click('undo');error();
  assert.match(screenText(),/视频暂不可用/);assert(!button('cancel-ad'));
  click('undo');t.mock.timers.tick(8100);
  assert.match(screenText(),/视频暂不可用/);assert(!button('cancel-ad'));
  loaded();assert.equal(video.show.mock.callCount(),0);
  g.commit({from:16,to:17});assert.equal(s.moves().length,2);
  click('undo');assert.equal(video.show.mock.callCount(),1);close(true);assert.equal(s.undosRemaining,1);
});

test('关闭死局提示后点撤销直接播放，不再次弹出死局提示',t=>{
  const {dead,click,loaded,video,g,close,s}=setup(t);
  dead();loaded();click('close-modal');click('undo');
  assert.equal(g.modal,'');assert.equal(video.show.mock.callCount(),1);
  close(true);assert.equal(s.undosRemaining,1);assert.equal(s.moves().length,13);
});

test('普通局面领取后可以留到死局手动使用，余额为正不提供广告',t=>{
  const ui=setup(t),{g,s,button,click,loaded,close,video}=ui;
  g.start(5,true);while(g.modal==='mechanic')click('try-mechanic');
  for(let i=0;i<3;i++){g.commit(path[0]);g.undo();}
  g.commit(path[0]);click('undo');loaded();close(true);
  for(const move of path.slice(1))g.commit(move);
  g.commit(wrong);t.mock.timers.tick(200);loaded();
  assert.equal(g.modal,'dead');assert(!s.rewardedUndoRun);assert(!button('rewarded-undo'));
  click('confirm-primary');assert.equal(s.moves().length,12);assert.equal(s.undosRemaining,0);
  g.commit(wrong);t.mock.timers.tick(200);assert(button('rewarded-undo'));
  click('rewarded-undo');close(true);assert.equal(video.show.mock.callCount(),2);assert.equal(s.undosRemaining,1);
  g.start(5,true);assert.equal(s.undosRemaining,3);assert(!s.data.runs[5].rewardedUndoAvailable);
});

for(const daily of [false,true])test(`${daily?'每日':'第1关'}完播只增加对应次数，跨重开、冷启动保留，三个按钮不串奖`,t=>{
  const {g,s,click,button,video,create,loaded,close,storage,hide,show,screenText}=setup(t);
  if(daily)g.startDaily();else g.start(1);
  while(g.modal==='mechanic')click('try-mechanic');
  const first=s.level().solution![0];
  g.commit(first);
  click('guide');assert.equal(g.screen,'guide');click('guide-return');
  assert(button('guide')?.offersVideo);assert.equal(create.mock.callCount(),0);
  click('guide');click('restart');loaded();click('guide');assert.equal(video.show.mock.callCount(),1);
  close(false);close(true);assert.equal(s.credits.guide,0);assert.equal(g.screen,'game');
  click('guide');loaded();hide();close(true);show();close(true);
  assert.equal(g.screen,'game');assert.equal(s.moves().length,1);assert(!button('guide')?.offersVideo);
  assert.deepEqual(s.credits,{guide:1,restart:2});
  click('restart');click('confirm-secondary');assert.equal(s.credits.restart,2);
  for(let i=0;i<2;i++){click('restart');click('confirm-primary');assert.equal(s.credits.restart,1-i);}
  assert.equal(s.credits.guide,1);click('guide');click('back');assert.equal(g.screen,'game');
  g.commit(first);const before=s.position();
  assert(button('restart')?.offersVideo);assert(button('guide')?.offersVideo);assert(!button('undo')?.offersVideo);
  click('restart');loaded();close();assert.deepEqual(s.credits,{guide:0,restart:0});
  click('restart');loaded();close(true);close(true);
  assert.equal(create.mock.callCount(),1);assert.equal(video.show.mock.callCount(),4);
  assert.deepEqual(s.credits,{guide:0,restart:1});assert.deepEqual(s.position(),before);
  assert.equal(s.undosRemaining,3);assert.match(screenText(),/重开\n1(?:\n|$)/);assert(!button('restart')?.offersVideo);
  const cold=new LocalStore(storage);if(daily)cold.startDaily();else cold.start(1);
  assert.deepEqual(cold.credits,s.credits);assert.deepEqual(cold.position(),before);
  click('restart');click('confirm-primary');assert.equal(s.moves().length,0);assert.equal(s.credits.restart,0);
  assert(button('restart')?.offersVideo);assert(button('guide')?.offersVideo);
});

test('死局无库存、取消和提前关闭不重开，完播保留原棋盘，再点重开才消耗',t=>{
  const {g,s,click,loaded,close,dead,button,error,screenText,video}=setup(t);
  g.start(5);g.start(5,true);dead();
  assert.deepEqual(s.credits,{guide:1,restart:0});
  click('confirm-secondary');t.mock.timers.tick(350);assert(button('cancel-ad'));click('cancel-ad');
  loaded();assert.equal(video.show.mock.callCount(),0);
  click('confirm-secondary');close(false);assert.equal(s.credits.restart,0);
  click('confirm-secondary');error();assert.match(screenText(),/视频暂不可用/);assert(button('dead-exit'));
  assert.equal(s.moves().length,13);assert.equal(s.credits.restart,0);
  click('confirm-secondary');loaded();close(true);
  assert.equal(g.modal,'dead');assert.equal(s.moves().length,13);assert.equal(s.undosRemaining,0);
  assert.equal(s.credits.restart,1);assert.match(screenText(),/重开本关（剩 1 次）/);
  click('confirm-secondary');assert.equal(s.moves().length,0);assert.equal(s.undosRemaining,3);assert.equal(s.credits.restart,0);
});

test('同一广告实例连续领取攻略、撤销和重开，旧回调不能跨局发奖',t=>{
  const ui=setup(t),{g,s,click,close,loaded,button,create}=ui;
  normalBoard(ui);click('guide');click('back');click('guide');loaded();close(true);
  assert.equal(s.credits.guide,1);assert.equal(s.undosRemaining,0);
  click('undo');loaded();close(true);assert.equal(s.undosRemaining,1);
  for(let i=0;i<2;i++){click('restart');click('confirm-primary');}
  click('restart');loaded();close(true);assert.equal(s.credits.restart,1);
  click('guide');click('back');click('guide');loaded();g.start(3,true);close(true);
  assert.equal(s.credits.guide,0);assert(button('guide')?.offersVideo);assert.equal(create.mock.callCount(),1);
});

test('每日重开广告跨午夜不能重开往日棋局，今日挑战有独立额度',t=>{
  const {g,s,click,loaded,close,button,screenText}=setup(t);
  let now=Date.parse('2026-12-06T15:59:55Z');(s as any).now=()=>now;
  g.startDaily();while(g.modal==='mechanic')click('try-mechanic');
  g.startDaily(true);g.startDaily(true);g.commit(s.level().solution![0]);
  const before=s.position();click('restart');loaded();now+=10000;close(true);
  assert.deepEqual(s.position(),before);assert.equal(s.credits.restart,0);assert(!button('restart')?.offersVideo);
  assert.match(screenText(),/往日棋局不能重开/);click('restart');assert.equal(g.screen,'daily');
  click('daily-start');assert.deepEqual(s.credits,{guide:1,restart:2});assert.equal(s.moves().length,0);
  assert.equal(s.dailyEntry('2026-12-06')!.credits!.restart,0);
});

test('攻略完播时写入失败，重试后仍保留资格，使用一次后冷启动不补发',t=>{
  const {g,s,storage,click,loaded,close}=setup(t);
  g.start(2);click('guide');click('back');click('guide');loaded();
  wx.setStorageSync=()=>{throw Error('full');};close(true);
  assert(s.saveFailed);assert.equal(s.credits.guide,1);assert.equal(g.screen,'game');
  wx.setStorageSync=storage.set;s.retrySave();
  const restored=new LocalStore(storage);assert.equal(restored.credits.guide,1);assert(restored.useGuide());
  assert.equal(new LocalStore(storage).credits.guide,0);
});

for(const mode of [1,2,'每日'] as const)test(`${mode}：第三次撤销回到零步也能补次数，跳过、完播、续玩、使用和重开`,t=>{
  const {g,s,button,click,screenText,loaded,close,storage,create,video}=setup(t);
  if(mode==='每日')g.startDaily();else g.start(mode);
  while(g.modal==='mechanic')click('try-mechanic');
  const first=s.level().solution![0];
  for(let remaining=3;remaining>0;remaining--){
    click('undo');assert.equal(s.undosRemaining,remaining);
    assert(!button('undo')?.offersVideo);
    g.commit(first);click('undo');
  }
  assert.equal(s.moves().length,0);assert.equal(s.undosRemaining,0);
  assert.equal(create.mock.callCount(),0);assert(button('undo')?.offersVideo);
  assert.match(screenText(),/撤销\n\+1/);assert.doesNotMatch(screenText(),/广告/);
  click('undo');loaded();close(false);assert.equal(s.undosRemaining,0);
  assert(button('undo')?.offersVideo);click('undo');loaded();close(true);close(true);
  assert.equal(video.show.mock.callCount(),2);assert.equal(s.undosRemaining,1);
  assert.equal(s.moves().length,0);assert(!button('undo')?.offersVideo);
  const cold=new LocalStore(storage);
  if(mode==='每日')cold.startDaily();else cold.start(mode);
  assert.equal(cold.undosRemaining,1);assert(!cold.undo());assert.equal(cold.undosRemaining,1);
  cold.move(first);assert(cold.undo());assert.equal(cold.undosRemaining,0);
  g.commit(first);click('undo');assert(button('undo')?.offersVideo);
  click('undo');loaded();close(true);click('restart');click('confirm-primary');
  assert.equal(s.undosRemaining,3);assert(!button('undo')?.offersVideo);
  assert(!s.dailyEntry()?.rewardedUndoAvailable);assert(!s.data.runs[s.data.current]?.rewardedUndoAvailable);
});

test('每日额外撤销随开局日期保存，拒绝异常余额，通关不遗留',t=>{
  const {s,storage}=setup(t);
  let now=Date.parse('2026-12-06T04:00:00Z');(s as any).now=()=>now;
  s.startDaily();const date=s.today,entry=s.dailyEntry()!;
  entry.rewardedUndoAvailable=true;assert.throws(()=>decodeSave(s.data),/额外撤销/);
  entry.undosUsed=3;s.persist();now+=86400000;
  const restored=new LocalStore(storage,()=>now);restored.startDaily();assert.equal(restored.undosRemaining,3);
  restored.startDaily(false,date);assert.equal(restored.undosRemaining,1);
  for(const move of restored.level().solution!)restored.move(move);
  assert(!restored.dailyEntry(date)?.rewardedUndoAvailable);assert.doesNotThrow(()=>decodeSave(restored.data));
});
