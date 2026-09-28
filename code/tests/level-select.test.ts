import {test} from 'node:test';
import assert from 'node:assert/strict';
import {text,type Context} from '../apps/wechat/src/draw';
import {ZeroGame} from '../apps/wechat/src/main';
import {levels} from '../apps/wechat/src/store';

// Simulate the legacy Canvas parser: an unsupported font leaves the previous font unchanged.
function strictCanvas(){
 let font='10px sans-serif';const painted:{value:string;font:string}[]=[],rejected:string[]=[];
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),measureText:(s:string)=>({width:s.length*8}),fillText:(value:string)=>painted.push({value,font})},{
  get:(o:any,k)=>k==='font'?font:k in o?o[k]:()=>{},
  set:(o:any,k,v)=>{if(k==='font'){if(/^[1-9]00 \d+(\.\d+)?px sans-serif$/.test(v))font=v;else rejected.push(v);}else o[k]=v;return true;}
 }) as unknown as Context;
 return {ctx,painted,rejected};
}
test('中间字重在旧 Canvas 上仍使用指定字号，不继承前一个小字体',()=>{
 const {ctx,painted,rejected}=strictCanvas();
 text(ctx,'小字',0,0,10);text(ctx,'01',0,0,28,undefined,750);text(ctx,'选择关卡',0,0,19,undefined,650);
 assert.deepEqual(painted.map(p=>p.font),['500 10px sans-serif','800 28px sans-serif','700 19px sans-serif']);assert.deepEqual(rejected,[]);
});
test('选关三种状态的两位/三位数字同字号；全通关不显示开始按钮',()=>{
 const saved={wx:(globalThis as any).wx,raf:globalThis.requestAnimationFrame,caf:globalThis.cancelAnimationFrame};
 const {ctx,painted,rejected}=strictCanvas();let game:ZeroGame|undefined;
 try{
  (globalThis as any).wx={createCanvas:()=>({getContext:()=>ctx}),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},getWindowInfo:()=>({windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}}),getMenuButtonBoundingClientRect:()=>({bottom:87}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
  globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
  game=new ZeroGame();game.cloud.pause();game.screen='levels';
  for(const [completed,scroll,numbers] of [[1,0,['01','02','03']],[101,24*92,['100','101','102','103']],[200,Infinity,['198','199','200']]] as const){
   game.store.data.progress=Object.fromEntries(levels.slice(0,completed).map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:3 as const}]));
   game.scroll=Math.min(scroll,(game as any).maxScroll());painted.length=0;game.draw();
   for(const value of numbers)assert.equal(painted.find(p=>p.value===value)?.font,'700 28px sans-serif',value);
   assert.equal(painted.filter(p=>p.value==='开始').length,completed===200?0:1);
   for(const b of game.buttons.filter(b=>b.id.startsWith('level-')))assert(b.y>=game.top+92&&b.y+b.h<=game.bottom-35);
  }
  assert.deepEqual(rejected,[]);
 }finally{
  if(game){(game as any).cancelAnalysis();game.cloud.pause();clearTimeout((game as any).toastTimer);}
  (globalThis as any).wx=saved.wx;globalThis.requestAnimationFrame=saved.raf;globalThis.cancelAnimationFrame=saved.caf;
 }
});
