// Render the real game UI with isolated memory storage. Does not access user saves.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas PREVIEW_FONT=/path/to/font.ttc node --import tsx scripts/preview-offline.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/offline');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};
const data=new Map();
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:k=>data.get(k)??'',setStorageSync:(k,v)=>data.set(k,structuredClone(v)),removeStorageSync:k=>data.delete(k),getStorageInfoSync:()=>({keys:[...data.keys()]}),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');const game=new ZeroGame();
game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));
for(const name of Object.keys(game.homeArt))game.homeArt[name]=await loadImage(resolve(`apps/wechat/assets/${name}.png`));
game.store.data.profile.nickname='游客123456';game.toastUntil=0;clearTimeout(game.toastTimer);
const shots=[];
for(const small of [false,true]){
 viewport=small?{windowWidth:320,windowHeight:568,pixelRatio:1,safeArea:{top:49,bottom:568}}:{windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};game.resize();
 for(const [name,modal,failed]of [['home','',false],['settings','settings',false],['storage','storage',false],['reset','reset-all',false],['save-failed','storage',true]]){
  game.screen='home';game.modal=modal;game.store.saveFailed=failed;game.draw();
  const file=resolve(output,`${small?'small-':''}${name}.png`);await writeFile(file,game.canvas.toBuffer('image/png'));shots.push(file);
 }
}
const sheet=createCanvas(5*320,2*700),ctx=sheet.getContext('2d');ctx.fillStyle='#eff3f5';ctx.fillRect(0,0,sheet.width,sheet.height);
for(const [i,file]of shots.entries()){const image=await loadImage(file),height=image.height*320/image.width;ctx.drawImage(image,(i%5)*320,Math.floor(i/5)*700,320,height);}
await writeFile(resolve(output,'overview.png'),sheet.toBuffer('image/png'));for(const small of [false,true]){
 viewport=small?{windowWidth:320,windowHeight:568,pixelRatio:1,safeArea:{top:49,bottom:568}}:{windowWidth:390,windowHeight:844,pixelRatio:1,safeArea:{top:47,bottom:810}};
 game.resize();game.store.saveFailed=false;game.start(1,true);game.cancelAnalysis();game.draw();
 await writeFile(resolve(output,`${small?'small-':''}game.png`),game.canvas.toBuffer('image/png'));
}
console.log(output);
