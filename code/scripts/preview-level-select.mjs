// Memory-only selection-page previews; never reads or writes player progress.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/level-select');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');
const {levels}=await import('../apps/wechat/src/store.ts');
const game=new ZeroGame();game.cloud.pause();game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));
game.screen='levels';game.store.data.settings={sound:false,motion:false,vibration:false};
const capture=async(name,completed,scroll)=>{
 game.store.data.progress=Object.fromEntries(levels.slice(0,completed).map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:l.id%3+1}]));
 game.scroll=Math.min(scroll,game.maxScroll());game.draw();
 await writeFile(resolve(output,`${name}.png`),game.canvas.toBuffer('image/png'));
};
await capture('first-levels',1,0);
await capture('three-digit-levels',101,24*92);
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:49,bottom:568}};game.resize();
await capture('small-first-levels',1,0);
await capture('small-completed-200',200,game.maxScroll());
const sheet=createCanvas(390*2+320*2+16*3,844),c=sheet.getContext('2d');c.fillStyle='#edf3f7';c.fillRect(0,0,sheet.width,sheet.height);
let x=0;for(const [name,w,h] of [['first-levels',390,844],['three-digit-levels',390,844],['small-first-levels',320,568],['small-completed-200',320,568]]){
 c.drawImage(await loadImage(resolve(output,`${name}.png`)),x,0,w,h);x+=w+16;
}
await writeFile(resolve(output,'overview.png'),sheet.toBuffer('image/png'));console.log(output);
