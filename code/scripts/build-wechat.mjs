import {build} from 'esbuild';
import {mkdir,copyFile,readFile,writeFile,stat,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const out=resolve(root,'apps/wechat');
await mkdir(resolve(out,'assets'),{recursive:true});await mkdir(resolve(out,'workers'),{recursive:true});
for(const [entry,output] of [['entry.ts','game.js'],['worker.ts','workers/hint.js']]){
 await build({entryPoints:[resolve(out,'src',entry)],outfile:resolve(out,output),bundle:true,format:'iife',platform:'neutral',target:'es2018',minify:true,legalComments:'none',logLevel:'warning'});
}
await build({entryPoints:[resolve(out,'cloud-src/index.ts')],outfile:resolve(out,'cloudfunctions/zeroSave/index.js'),bundle:true,platform:'node',format:'cjs',target:'node16',external:['wx-server-sdk'],minify:false,logLevel:'warning'});
await build({entryPoints:[resolve(out,'cloud-src/cleanup-entry.ts')],outfile:resolve(out,'cloudfunctions/zeroUgcCleanup/index.js'),bundle:true,platform:'node',format:'cjs',target:'node16',external:['wx-server-sdk'],minify:false,logLevel:'warning'});
await copyFile(resolve(root,'assets/scenery-v2.png'),resolve(out,'assets/scenery.png'));
const homeArt=['achievement-check','achievement-star','cloud-menu','home-play','home-levels','sync-check','sync-upload','sync-offline'];
for(const name of homeArt)await copyFile(resolve(root,`assets/wechat/${name}.png`),resolve(out,`assets/${name}.png`));
await copyFile(resolve(root,'assets/wechat/LUCIDE-LICENSE'),resolve(out,'assets/LUCIDE-LICENSE.txt'));
// Retire the former footer asset so it does not remain in the packaged app.
await rm(resolve(out,'assets/cloud-saved.png'),{force:true});
// Original synthesized sound assets: no third-party audio or runtime Web Audio dependency.
for(const [name,notes] of Object.entries({move:[320],subtract:[440],zero:[659,988],win:[523,659,784,1047]})){
 const rate=22050,duration=.23+(notes.length-1)*.09,count=Math.ceil(duration*rate),data=Buffer.alloc(44+count*2);
 data.write('RIFF',0);data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(1,22);data.writeUInt32LE(rate,24);data.writeUInt32LE(rate*2,28);data.writeUInt16LE(2,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(count*2,40);
 for(let i=0;i<count;i++){let v=0;notes.forEach((hz,j)=>{const t=i/rate-j*.09;if(t>=0&&t<.23)v+=Math.sin(t*hz*Math.PI*2)*Math.min(1,t/.008)*Math.exp(-t*22)*.18;});data.writeInt16LE(Math.round(Math.max(-1,Math.min(1,v))*32767),44+i*2);}
 await writeFile(resolve(out,`assets/${name}.wav`),data);
}
const files=['assets/LUCIDE-LICENSE.txt','game.js','game.json','workers/hint.js','assets/scenery.png',...homeArt.map(x=>`assets/${x}.png`),...['move','subtract','zero','win'].map(x=>`assets/${x}.wav`)];
let bytes=0;for(const file of files)bytes+=(await stat(resolve(out,file))).size;
if(bytes>4*1024*1024)throw Error(`微信主包超出 4MB：${bytes}`);
console.log(`微信小游戏已构建：apps/wechat，运行资源 ${(bytes/1024/1024).toFixed(2)} MB，${JSON.parse(await readFile(resolve(root,'packages/core/levels.json'),'utf8')).length} 关。`);
