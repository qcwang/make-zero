// Real Canvas rendering with isolated memory saves. No player storage is read.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas PREVIEW_FONT=/path/to/font.ttc node --import tsx scripts/preview-adventure.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url),{createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/campaign-100');await mkdir(output,{recursive:true});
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
 for(const id of [1,2,3,50,100]){game.start(id,true);await capture(`${w}-level-${id}`);}
 game.start(3,true);game.openLessons(true);await capture(`${w}-mechanic`);game.modal='';
 game.start(100,true);for(const move of levels[99].solution)game.commit(move);await capture(`${w}-win`);
 game.buttons.find(b=>b.id==='next').fn();await capture(`${w}-finish`);
 game.screen='levels';game.scroll=game.maxScroll();await capture(`${w}-levels`);
 game.screen='home';await capture(`${w}-home`);
}
const names=['390-level-1','390-level-2','390-level-3','390-win','320-level-3','320-levels'];
const sheet=createCanvas(390*4+320*2+16*5,844),c=sheet.getContext('2d');c.fillStyle='#edf3f7';c.fillRect(0,0,sheet.width,sheet.height);
let x=0;for(const name of names){const img=await loadImage(resolve(output,name+'.png'));c.drawImage(img,x,0);x+=img.width+16;}
await writeFile(resolve(output,'overview.png'),sheet.toBuffer('image/png'));console.log(output);
