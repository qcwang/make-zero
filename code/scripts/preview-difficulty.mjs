// Memory-only comparison of the same level before and after the tuning pass.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url),{createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/difficulty');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts'),{levels,originalLevels,scoreFor}=await import('../packages/core/catalog.ts');
const game=new ZeroGame();game.cloud.pause();game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));clearTimeout(game.toastTimer);game.toastUntil=0;
game.store.data.settings={sound:false,motion:false,vibration:false};game.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};
game.store.data.progress=Object.fromEntries(levels.map(l=>[l.id,scoreFor(l,l.optimalSteps)]));
const ids=[20,80,150,200],sheet=createCanvas(390*4+16*3,844*2+40),c=sheet.getContext('2d');c.fillStyle='#eaf2f6';c.fillRect(0,0,sheet.width,sheet.height);
for(const [row,catalog] of [originalLevels,levels].entries())for(const [col,id] of ids.entries()){
 const l=catalog[id-1];game.store.data.runs[id]={levelId:id,revision:l.revision,moves:[]};game.start(id);game.cancelAnalysis();game.draw();
 const name=`${row?'after':'before'}-${id}`;await writeFile(resolve(output,`${name}.png`),game.canvas.toBuffer('image/png'));c.drawImage(game.canvas,col*406,row*884,390,844);
}
await writeFile(resolve(output,'comparison.png'),sheet.toBuffer('image/png'));
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:49,bottom:568}};game.resize();game.start(200,true);game.cancelAnalysis();game.draw();await writeFile(resolve(output,'small-200.png'),game.canvas.toBuffer('image/png'));
console.log(output);
