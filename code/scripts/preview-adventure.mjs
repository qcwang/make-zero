// Isolated Canvas render: memory-only progress, no account or cloud calls.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas/index.js node --import tsx scripts/preview-adventure.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const {levels}=await import('../apps/wechat/src/store.ts');
const output=resolve('apps/wechat/preview/adventure');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>{
 const canvas=createCanvas(390,844);
 return canvas;
},createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');const game=new ZeroGame();game.cloud.pause();
game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));game.store.data.settings={sound:false,motion:false,vibration:false};
game.store.data.progress=Object.fromEntries(levels.map(l=>[l.id,{steps:l.optimalSteps,revision:l.revision,stars:3}]));
const capture=async(id,name)=>{game.start(id,true);game.cancelAnalysis();game.draw();await writeFile(resolve(output,`${name}.png`),game.canvas.toBuffer('image/png'));};
game.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};
const examples=[61,107,150,200];for(const id of examples)await capture(id,`level-${id}`);
for(const id of [82,146,188])await capture(id,`level-${id}`);
const cards=[76,101,131];
for(const id of cards){game.store.data.tutorials={};await capture(id,`intro-${id}`);game.buttons.find(b=>b.id==='try-mechanic').fn();game.draw();await writeFile(resolve(output,`guide-${id}.png`),game.canvas.toBuffer('image/png'));}
game.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:49,bottom:568}};game.resize();await capture(200,'small-200');
game.modal='rules';game.draw();await writeFile(resolve(output,'small-rules.png'),game.canvas.toBuffer('image/png'));
game.store.data.tutorials={};await capture(131,'small-intro');game.buttons.find(b=>b.id==='try-mechanic').fn();game.draw();await writeFile(resolve(output,'small-guide.png'),game.canvas.toBuffer('image/png'));
game.store.data.tutorials={stone:'learned',ice:'learned',magnet:'learned',portal:'learned',gate:'learned',arrow:'learned',bridge:'learned'};
await capture(150,'small-state-before');game.commit(levels[149].solution[0]);game.commit(levels[149].solution[1]);game.cancelAnalysis();game.draw();await writeFile(resolve(output,'small-state-after.png'),game.canvas.toBuffer('image/png'));
game.screen='levels';game.modal='';game.scroll=game.maxScroll();game.draw();await writeFile(resolve(output,'small-last-levels.png'),game.canvas.toBuffer('image/png'));
game.screen='finish';game.draw();await writeFile(resolve(output,'small-finish.png'),game.canvas.toBuffer('image/png'));
const lessonsSheet=createCanvas(390*cards.length+16*(cards.length-1),844),lc=lessonsSheet.getContext('2d');lc.fillStyle='#edf2f7';lc.fillRect(0,0,lessonsSheet.width,lessonsSheet.height);
for(const [i,id] of cards.entries())lc.drawImage(await loadImage(resolve(output,`intro-${id}.png`)),i*406,0,390,844);
await writeFile(resolve(output,'tutorials-200.png'),lessonsSheet.toBuffer('image/png'));
const sheet=createCanvas(390*4+16*3,844),c=sheet.getContext('2d');c.fillStyle='#edf2f7';c.fillRect(0,0,sheet.width,sheet.height);
for(const [i,id] of examples.entries())c.drawImage(await loadImage(resolve(output,`level-${id}.png`)),i*406,0,390,844);
await writeFile(resolve(output,'overview-200.png'),sheet.toBuffer('image/png'));console.log(output);
