// Real WeChat Canvas rendering with memory storage; no network or real account access.
// CANVAS_PACKAGE_PATH=/path/to/@napi-rs/canvas/index.js node --import tsx scripts/preview-wechat-account.mjs
import {createRequire} from 'node:module';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
const {createCanvas,loadImage,GlobalFonts}=require(process.env.CANVAS_PACKAGE_PATH||'@napi-rs/canvas');
if(process.env.PREVIEW_FONT)GlobalFonts.registerFromPath(process.env.PREVIEW_FONT,'sans-serif');
const {CAMPAIGN}=await import('../packages/core/adventure.ts');
const {levels,SAVE_KEY}=await import('../apps/wechat/src/store.ts');
const root=resolve('apps/wechat'),output=resolve(root,'preview/account-data');await mkdir(output,{recursive:true});
let viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};
const storage=new Map();const progress=Object.fromEntries(levels.slice(0,45).map((l,i)=>[l.id,{steps:l.optimalSteps+(i<17?2:0),revision:l.revision,stars:i<17?2:3}]));
storage.set(SAVE_KEY,{version:1,campaign:CAMPAIGN,current:46,progress,runs:{46:{levelId:46,revision:levels[45].revision,moves:[]}},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
globalThis.wx={getWindowInfo:()=>viewport,getMenuButtonBoundingClientRect:()=>({bottom:87}),createCanvas:()=>{const canvas=createCanvas(390,844),context=canvas.getContext('2d');const proxy=new Proxy(context,{get:(c,k)=>typeof c[k]==='function'?c[k].bind(c):c[k],set:(c,k,v)=>{c[k]=k==='font'?v.replace(/^(\d+) /,(_,weight)=>`${Math.round(Number(weight)/100)*100} `):v;return true;}});canvas.getContext=()=>proxy;return canvas;},createImage:()=>({}),getStorageSync:k=>structuredClone(storage.get(k)),setStorageSync:(k,v)=>storage.set(k,structuredClone(v)),removeStorageSync:k=>storage.delete(k),onTouchStart(){},onTouchMove(){},onTouchEnd(){},onTouchCancel(){},onWindowResize(){},onHide(){},onShow(){},onMemoryWarning(){},onNetworkStatusChange(){},showShareMenu(){},onShareAppMessage(){}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
const {ZeroGame}=await import('../apps/wechat/src/main.ts');const game=new ZeroGame();game.background=await loadImage(resolve(root,game.background.src));for(const [name,asset] of Object.entries(game.homeArt))game.homeArt[name]=await loadImage(resolve(root,asset.src));game.cloud.pause();game.cloud.status='synced';
const capture=async(name,folder=output)=>{game.draw();await writeFile(resolve(folder,`${name}.png`),game.canvas.toBuffer('image/png'));};
const homeOutput=resolve(root,'preview/home-cloud');await mkdir(homeOutput,{recursive:true});
const savedData=structuredClone(game.store.data);
game.store.data.progress=Object.fromEntries(levels.slice(0,46).map((l,i)=>[l.id,{steps:l.optimalSteps+(i<17?2:0),revision:l.revision,stars:i<17?2:3}]));game.store.data.current=47;game.store.data.runs={47:{levelId:47,revision:levels[46].revision,moves:[]}};
for(const state of ['offline','pending','synced']){
  game.modal='';game.networkConnected=state!=='offline';game.cloud.status=state==='pending'?'idle':'synced';game.cloud.meta.dirty=state==='pending'?{47:{base:0,token:'preview'}}:{};game.cloud.meta.proofs={};game.cloud.meta.conflicts={};await capture(state,homeOutput);
}
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:20,bottom:568}};game.resize();await capture('small-home',homeOutput);
viewport={windowWidth:390,windowHeight:844,pixelRatio:2,safeArea:{top:47,bottom:810}};game.resize();game.store.data=savedData;game.cloud.status='synced';
const stateSheet=createCanvas(1202,844),stateContext=stateSheet.getContext('2d');stateContext.fillStyle='#edf2f7';stateContext.fillRect(0,0,1202,844);
for(const [i,name] of ['offline','pending','synced'].entries())stateContext.drawImage(await loadImage(resolve(homeOutput,`${name}.png`)),i*406,0,390,844);
await writeFile(resolve(homeOutput,'states.png'),stateSheet.toBuffer('image/png'));
for(const modal of ['settings','reset-all','delete-account']){game.modal=modal;await capture(modal);}
game.modal='storage';
for(const [name,status,error] of [['storage-unavailable','offline','SERVER_UPDATE_REQUIRED'],['storage-saved','synced',''],['storage-saving','syncing',''],['storage-update','offline','CLIENT_UPDATE_REQUIRED']]){
  game.cloud.status=status;game.cloud.error=error;await capture(name);
}
game.cloud.status='offline';game.store.saveFailed=true;await capture('storage-save-failed');game.store.saveFailed=false;game.cloud.status='synced';
game.modal='reset-all';game.cloud.error='SERVER_UPDATE_REQUIRED';await capture('server-not-ready');game.cloud.error='';
game.modal='account-data';game.store.beginOperation({action:'reset',owner:'a'.repeat(64),epoch:'preview',operationId:'preview-pending'});await capture('pending');game.store.cancelOperation();
viewport={windowWidth:320,windowHeight:568,pixelRatio:2,safeArea:{top:20,bottom:568}};game.resize();game.modal='delete-account';await capture('small-delete');game.modal='settings';await capture('small-settings');game.modal='storage';game.cloud.status='offline';game.cloud.error='SERVER_UPDATE_REQUIRED';await capture('small-storage');
for(const [name,files] of [['settings-comparison',['settings-before','settings']],['reset-comparison',['reset-before','reset-all']],['flow',['settings','reset-all','delete-account']]]){
  const sheet=createCanvas(files.length*406-16,844),ctx=sheet.getContext('2d');ctx.fillStyle='#edf2f7';ctx.fillRect(0,0,sheet.width,sheet.height);
  for(const [i,file] of files.entries())ctx.drawImage(await loadImage(resolve(output,`${file}.png`)),i*406,0,390,844);
  await writeFile(resolve(output,`${name}.png`),sheet.toBuffer('image/png'));
}
console.log(`Rendered isolated WeChat screens in ${output}`);
