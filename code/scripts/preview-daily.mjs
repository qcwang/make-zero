// Real native Canvas rendering with isolated memory saves; never reads player data.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas PREVIEW_FONT=/path/to/font.ttc node --import tsx scripts/preview-daily.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/daily');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}},now=Date.parse('2026-12-06T04:00:00Z');
const disk=new Map();
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:k=>disk.get(k)??'',setStorageSync:(k,v)=>disk.set(k,structuredClone(v)),removeStorageSync:k=>disk.delete(k),getStorageInfoSync:()=>({keys:[...disk.keys()]}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');
const {levels,scoreFor}=await import('../packages/core/catalog.ts');
const game=new ZeroGame();game.store.now=()=>now;
game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));
for(const name of Object.keys(game.homeArt))game.homeArt[name]=await loadImage(resolve(`apps/wechat/assets/${name}.png`));
game.store.data.profile.nickname='游客123456';
game.store.data.progress=Object.fromEntries(levels.slice(0,46).map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
game.store.data.current=47;game.store.data.settings={sound:false,motion:false,vibration:false};
game.store.data.tutorials=Object.fromEntries(['stone','ice','magnet','portal','gate','arrow','bridge'].map(k=>[k,'learned']));
const capture=async(name)=>{game.cancelAnalysis();game.cancelDailyRefresh();clearTimeout(game.toastTimer);game.toastUntil=0;game.draw();await writeFile(resolve(output,name+'.png'),game.canvas.toBuffer('image/png'));};
for(const small of [false,true]){
 const prefix=small?'small-':'';
 viewport=small?{windowWidth:320,windowHeight:568,pixelRatio:1,safeArea:{top:49,bottom:568}}:{windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};game.resize();
 now=Date.parse('2026-12-06T04:00:00Z');delete game.store.data.daily;game.store.saveFailed=false;
 const mainProgress=game.store.data.progress;game.store.data.progress={};game.store.data.current=1;
 game.navigate('home');await capture(prefix+'home-locked');
 game.store.saveFailed=true;await capture(prefix+'home-locked-save-failed');game.store.saveFailed=false;
 game.store.data.progress=mainProgress;game.store.data.current=47;
 game.navigate('home');await capture(prefix+'home');
 game.openDaily();await capture(prefix+'uncompleted');
 for(const [loops,name] of [[2,'one-star'],[1,'two-stars'],[0,'completed']]){
  game.startDaily(true);for(let i=0;i<loops;i++){game.commit({from:8,to:7});game.commit({from:7,to:8});}
  for(const move of game.store.level().solution)game.commit(move);
  if(!loops)await capture(prefix+'result');
  game.openDaily();await capture(prefix+name);
 }
 game.startDaily(true);await capture(prefix+'game');
 game.commit(game.store.level().solution[0]);game.openDaily();await capture(prefix+'replay');
 game.store.saveFailed=true;await capture(prefix+'save-failed');game.store.saveFailed=false;
 now+=86400000;game.openDaily();await capture(prefix+'next-day');
 now=Date.parse('2027-01-01T04:00:00Z');game.startDaily();await capture(prefix+'game-200');
 game.modal='settings';await capture(prefix+'settings');game.modal='reset-all';await capture(prefix+'reset');
}
const names=['home','uncompleted','completed'],sheet=createCanvas(390*3,844),ctx=sheet.getContext('2d');
for(const [i,name] of names.entries())ctx.drawImage(await loadImage(resolve(output,name+'.png')),i*390,0);
await writeFile(resolve(output,'overview.png'),sheet.toBuffer('image/png'));
game.cancelAnalysis();game.cancelDailyRefresh();clearTimeout(game.toastTimer);
console.log(output);
