// Real Canvas rendering with isolated memory saves. No player storage is read.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas PREVIEW_FONT=/path/to/font.ttc node --import tsx scripts/preview-adventure.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url),{createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/optimal-challenge');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts'),{levels,scoreFor}=await import('../packages/core/catalog.ts');
const game=new ZeroGame();game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));
for(const name of Object.keys(game.homeArt))game.homeArt[name]=await loadImage(resolve(`apps/wechat/assets/${name}.png`));
game.store.data.settings={sound:false,motion:false,vibration:false};
game.store.data.profile.nickname='游客123456';
game.store.data.progress=Object.fromEntries(levels.map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
const learned={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};
game.store.data.tutorials=learned;
const capture=async name=>{game.cancelAnalysis();game.cancelDailyRefresh();clearTimeout(game.toastTimer);game.toastUntil=0;game.draw();await writeFile(resolve(output,name+'.png'),game.canvas.toBuffer('image/png'));};
for(const [w,h,t,b] of [[320,568,49,568],[390,844,47,810],[430,932,59,898],[1024,1366,24,1346]]){
 viewport={windowWidth:w,windowHeight:h,pixelRatio:1,safeArea:{top:t,bottom:b}};game.resize();
 game.store.data.progress=Object.fromEntries(levels.map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
 delete game.store.data.runs[3];game.start(3);await capture(`${w}-goal`);game.buttons.find(b=>b.id==='begin-challenge').fn();await capture(`${w}-game`);
 game.commit(levels[2].solution[0]);game.start(3,true);game.commit(levels[2].solution[0]);game.start(3,true);game.commit(levels[2].solution[0]);await capture(`${w}-restarted`);game.undo();
 for(const m of levels[2].solution)game.commit(m);await capture(`${w}-optimal`);
 game.store.saveFailed=true;await capture(`${w}-optimal-save-failed`);game.store.saveFailed=false;
 game.store.data.settings.motion=true;game.celebrationStart=Date.now()-550;game.celebrationDuration=1800;await capture(`${w}-celebration`);game.store.data.settings.motion=false;
 game.start(1,true);for(const m of [{from:0,to:2},{from:2,to:0},{from:0,to:2},{from:2,to:0}])game.commit(m);await capture(`${w}-over-target`);
 for(const m of levels[0].solution)game.commit(m);await capture(`${w}-ordinary`);
 game.screen='levels';game.scroll=0;await capture(`${w}-levels`);
 game.store.data.progress={};game.store.data.current=1;game.store.data.runs={};game.store.data.daily=undefined;
 game.store.now=()=>Date.parse('2026-12-05T04:00:00Z');game.navigate('home');await capture(`${w}-home`);
 game.openDaily();await capture(`${w}-daily`);game.startDaily();await capture(`${w}-daily-game`);
}
const reference=await loadImage('/Users/wangqingchen/.codex/generated_images/01a24470-dd4f-70d0-b19d-84d4d1e34a63/exec-2b463e17-2ae6-4988-878a-7938d28bdf25.png');
const compare=createCanvas(796,844),cx=compare.getContext('2d');cx.fillStyle='#e8eef4';cx.fillRect(0,0,796,844);cx.drawImage(reference,0,0,390,844);cx.drawImage(await loadImage(resolve(output,'390-optimal.png')),406,0);
await writeFile(resolve(output,'reference-comparison.png'),compare.toBuffer('image/png'));
const names=['390-goal','390-game','390-optimal','320-optimal','320-daily'];
const sheet=createCanvas(390*3+320*2+16*4,844),c=sheet.getContext('2d');c.fillStyle='#edf3f7';c.fillRect(0,0,sheet.width,sheet.height);let x=0;
for(const name of names){const img=await loadImage(resolve(output,name+'.png'));c.drawImage(img,x,0);x+=img.width+16;}
await writeFile(resolve(output,'overview.png'),sheet.toBuffer('image/png'));console.log(output);
