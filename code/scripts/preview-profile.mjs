// Isolated profile/settings preview. No real storage or cloud access.
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const output=resolve('apps/wechat/preview/profile');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:viewport.safeArea.top+40}),createCanvas:()=>createCanvas(390,844),createImage:()=>({}),getStorageSync:()=>undefined,setStorageSync(){},onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onHide(){},onShow(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');const game=new ZeroGame();game.cloud.pause();
game.background=await loadImage(resolve('apps/wechat/assets/scenery.png'));
for(const name of Object.keys(game.homeArt))game.homeArt[name]=await loadImage(resolve(`apps/wechat/assets/${name}.png`));
const capture=async name=>{game.draw();await writeFile(resolve(output,`${name}.png`),game.canvas.toBuffer('image/png'));};
await capture('first-welcome');game.store.rename('星河');game.welcome(false);await capture('return-welcome');
game.toastUntil=0;clearTimeout(game.toastTimer);game.modal='settings';await capture('settings');
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:49,bottom:568}};game.resize();game.store.rename('一二三四五六七八九十一二');await capture('small-settings');
console.log(output);
