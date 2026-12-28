import {test,type TestContext} from 'node:test';
import assert from 'node:assert/strict';
import {ZeroGame} from '../apps/wechat/src/main';
import {levels} from '../apps/wechat/src/store';
import {scoreFor} from '../packages/core/catalog';

function setup(t:TestContext){
  t.mock.timers.enable({apis:['setTimeout']});
  const saved={wx:(globalThis as any).wx,requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame};
  const ctx=new Proxy({measureText:()=>({width:100}),createLinearGradient:()=>({addColorStop(){}})},{get:(o:any,k)=>o[k]??(()=>{})});
  let viewport={windowWidth:390,windowHeight:844,pixelRatio:3,safeArea:{top:55,bottom:810}};
  let hide!:()=>void,show!:()=>void;
  class MockBanner{
    loaded!:()=>void;error!:()=>void;close!:()=>void;resize!:(size:{width:number;height:number})=>void;
    show=t.mock.fn(async()=>{});hide=t.mock.fn(async()=>{});destroy=t.mock.fn(()=>{});
    constructor(public style:{left:number;top:number;width:number}){}
    onLoad(fn:()=>void){this.loaded=fn;}
    onError(fn:()=>void){this.error=fn;}
    onClose(fn:()=>void){this.close=fn;}
    onResize(fn:typeof this.resize){this.resize=fn;}
  }
  const ads:MockBanner[]=[];
  const create=t.mock.fn(({adUnitId,style}:{adUnitId:string;style:MockBanner['style']})=>{
    const ad=new MockBanner(style);ads.push(ad);return ad;
  });
  Object.assign(globalThis,{wx:{
    createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync(){},setStorageSync(){},
    getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+41}),
    onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(fn:typeof hide){hide=fn;},onShow(fn:typeof show){show=fn;},
    createCustomAd:create
  },requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{}});
  const g=new ZeroGame();g.store.data.settings={motion:false,sound:false,vibration:false};
  t.after(()=>{Object.assign(globalThis,saved);});
  t.mock.timers.tick(3000);
  const click=(id:string)=>{g.draw();const b=g.buttons.find(b=>b.id===id);assert(b,id);b.fn();g.draw();};
  const resize=(width:number,height:number,top:number,bottom:number)=>{
    viewport={windowWidth:width,windowHeight:height,pixelRatio:2,safeArea:{top,bottom}};g.resize();g.draw();
  };
  return {g,ads,create,click,resize,hide,show};
}

test('选关底部独立区域，滚到100关，重绘、主动关闭和离开后不误展示',t=>{
  const {g,ads,click,create}=setup(t);g.draw();assert.equal(ads.length,0);
  click('levels');const ad=ads[0];assert.equal(create.mock.calls[0].arguments[0].adUnitId,'adunit-9907b10293233416');
  assert.deepEqual(ad.style,{left:0,top:663,width:390});
  ad.resize({width:320,height:112});ad.loaded();ad.loaded();g.draw();
  assert.equal(ad.show.mock.callCount(),1);assert.equal(ads.length,1);
  assert.deepEqual(ad.style,{left:35,top:688,width:390});
  const visible=g.buttons.filter(b=>b.id.startsWith('level-'));
  assert.equal(visible.length%4,0);assert(visible.length>=12);
  g.scroll=10000;g.draw();assert(g.buttons.some(b=>b.id==='level-100'));
  assert(g.buttons.every(b=>(b.y+b.h)*g.scale<=ad.style.top-20));
  ad.close();g.draw();assert.equal(ad.destroy.mock.callCount(),1);assert.equal(ads.length,1);
  click('back');click('levels');assert.equal(ads.length,2);click('level-1');
  ads[1].loaded();assert.equal(ads[1].show.mock.callCount(),0);assert.equal(ads[1].destroy.mock.callCount(),1);
  click('guide');assert.equal(ads.length,2);
});

test('设置、后台和异常尺寸均清除横幅，忽略旧回调，加载失败不循环请求',t=>{
  const {g,ads,click,hide,show}=setup(t);
  click('levels');ads[0].loaded();click('settings');assert.equal(ads[0].destroy.mock.callCount(),1);
  click('close-modal');hide();ads[1].loaded();assert.equal(ads[1].show.mock.callCount(),0);
  show();g.draw();ads[0].error();ads[2].resize({width:390,height:250});ads[2].loaded();
  assert.equal(ads[2].show.mock.callCount(),0);assert.equal(ads[2].destroy.mock.callCount(),1);
  g.draw();assert.equal(ads.length,3);click('back');click('levels');
  ads[3].error();g.draw();assert.equal(ads.length,4);click('back');click('levels');
  t.mock.timers.tick(11000);ads[4].loaded();assert.equal(ads[4].show.mock.callCount(),0);
  assert.equal(ads[4].destroy.mock.callCount(),1);
});

for(const daily of [false,true])test(`${daily?'每日':'主线普通'}结算间距、缩屏、保存异常和下一步导航`,t=>{
  const {g,ads,click,resize}=setup(t);
  if(daily)g.startDaily();else g.start(1);
  while(g.modal==='mechanic')click('try-mechanic');
  if(!daily){g.commit({from:0,to:2});g.commit({from:2,to:0});}
  for(const m of g.store.level().solution!)g.commit(m);
  assert.equal(g.screen,'win');g.draw();assert.equal(ads.length,1);
  const buttons=g.buttons.map(b=>b.y);
  ads[0].loaded();g.draw();assert.deepEqual(g.buttons.map(b=>b.y),buttons);
  assert(g.buttons.every(b=>(b.y+b.h)*g.scale<=ads[0].style.top-20));
  resize(320,568,47,568);assert.equal(ads.length,1);assert.equal(ads[0].destroy.mock.callCount(),1);
  resize(430,932,59,898);assert.equal(ads.length,2);
  assert(g.buttons.every(b=>(b.y+b.h)*g.scale<=ads[1].style.top-20));
  g.store.saveFailed=true;g.draw();assert.equal(ads[1].destroy.mock.callCount(),1);assert(g.buttons.some(b=>b.id==='save-status'));
  g.store.saveFailed=false;g.draw();ads[2].loaded();click(daily?'daily-home':'next');
  assert.equal(ads[2].destroy.mock.callCount(),1);assert.equal(ads.length,3);
});

test('最优庆祝、每日入口、首页和无接口设备不展示；展示失败不阻塞选关',async t=>{
  const {g,ads,click,create}=setup(t);g.openDaily();g.draw();click('back');click('continue');
  for(const m of levels[0].solution!)g.commit(m);g.draw();
  assert.deepEqual(g.result,scoreFor(levels[0],2));assert.equal(ads.length,0);click('back');
  wx.createCustomAd=undefined;click('levels');assert.equal(ads.length,0);click('back');
  wx.createCustomAd=create;click('levels');ads[0].show.mock.mockImplementationOnce(async()=>{throw Error('no fill');});
  ads[0].loaded();await new Promise<void>(r=>setImmediate(r));g.draw();
  assert.equal(ads[0].destroy.mock.callCount(),1);assert.equal(ads.length,1);click('level-1');assert.equal(g.screen,'game');
});

test('选关页改变窗口大小后仍从同一行开始，小屏可操作完整的三排关卡',t=>{
  const {g,click,resize}=setup(t);
  g.store.data.progress=Object.fromEntries(levels.slice(0,8).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
  click('levels');const rows=()=>g.buttons.filter(b=>b.id.startsWith('level-'));
  assert.equal(rows()[0].id,'level-9');
  resize(320,568,47,568);assert.equal(rows().length,12);assert.equal(rows()[0].id,'level-9');
  resize(390,844,47,810);assert.equal(rows()[0].id,'level-9');assert.equal(rows().length,20);
});
