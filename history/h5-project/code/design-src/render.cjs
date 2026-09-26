const { chromium }=require('playwright');
const fs=require('fs');const path=require('path');
(async()=>{
 const root=path.resolve(__dirname,'..');const out=path.join(root,'../docs/output/ui');
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1800,height:1100},deviceScaleFactor:2});
 await page.goto('file://'+path.join(out,'界面设计总览.html'));await page.evaluate(()=>document.fonts.ready);
 const screens=JSON.parse(fs.readFileSync(path.join(out,'elements.json'),'utf8'));
 const common=['.top .icon:first-child','.top .icon:last-child','.metrics','.board','.hintbox','.tools','.sync'];
 const mappings={
 '01':['.brand-zero','.loader','.loading small'],'02':['.loading h1','.btn','.loading small'],
 '03':['.top .icon:last-child','.home-title h1','.home-art','.btn:first-child','.home-bottom .btn.secondary','.sync','.micro'],
 '04':['.top .icon:last-child','.resume','.home-bottom .btn:not(.secondary)','.home-bottom .btn.secondary','.sync','.micro'],
 '05':['.top .icon:first-child','.top .icon:last-child','.section-title p','.level:nth-child(1)','.level:nth-child(3)','.level:nth-child(5)','.bottom-note'],
 '06':common,'07':common,'08':common,'09':common,
 '10':['.cell:nth-child(2)','.cell:nth-child(3)','.hintbox','.metrics','.tools'],
 '11':['.cell:nth-child(1)','.cell:nth-child(2)','.hintbox','.metrics'],
 '12':['.cell:nth-child(1)','.cell:nth-child(5)','.hintbox','.metrics'],
 '13':['.cell:nth-child(2)','.hintbox','.metrics','.tools'],
 '14':['.hintbox','.tool:last-child','.board'],'15':['.cell:nth-child(2)','.cell:nth-child(3)','.hintbox','.tool:last-child'],
 '16':['.hintbox','.tool:last-child','.board'],'17':['.cell:nth-child(2)','.hintbox','.tool:first-child','.tool:nth-child(2)'],
 '18':['.modal h2','.modal p','.modal .btn:not(.secondary)','.modal .btn.secondary'],
 '19':['.top .icon:first-child','.setting-row:nth-child(1)','.setting-row:nth-child(2)','.setting-row:nth-child(3)','.save-card','.settings-bottom'],
 '20':['.top .icon:first-child','.rules-title','.rules-list>div:nth-child(2)','.rules-list>div:nth-child(4)','.rules-list>div:nth-child(6)','.rules-list>div:nth-child(7)','.rules-list>div:nth-child(8)'],
 '24':['.result-head p','.stars','.result-metrics','.result-note','.result-actions .btn:not(.secondary)','.result-actions .btn.secondary','.result-actions .text-link'],
 '25':['.top .icon:first-child','.completion-mark','.completion-stats','.complete .btn:not(.secondary)','.complete .btn.secondary','.complete .text-link'],
 '26':['.hintbox','.sync','.board','.tools'],
 '27':['.modal h2','.choice:first-child','.choice:last-child','.modal .btn:not(.secondary)','.modal .btn.secondary'],
 '28':['.hintbox','.sync','.top .icon:first-child','.board'],
 '29':['.result-head p','.result-note','.result-actions .btn:not(.secondary)','.result-actions .btn.secondary','.result-actions .text-link'],
 '30':['.modal h2','.modal p','.modal-help','.modal .btn:not(.secondary)','.modal .btn.secondary'],
 '31':['.modal h2','.score-lines','.modal-help','.modal .btn:not(.secondary)'],
 '32':['.modal h2','.modal p','.modal .btn:not(.secondary)','.modal .btn.secondary'],
 '33':['.modal h2','.modal p','.modal-help','.modal .btn:not(.secondary)','.modal .btn.secondary']};
 for(const id of ['21','22','23'])mappings[id]=['.top .icon:first-child','.result-head h1','.stars','.result-metrics','.result-note','.result-actions .btn:not(.secondary)','.result-actions .btn.secondary','.result-actions .text-link'];
 mappings['03'][3]='.home-bottom .btn:not(.secondary)';
 await page.evaluate((maps)=>{
  for(const [id,selectors] of Object.entries(maps)){
   const screen=document.querySelector('#s'+id),r=screen.getBoundingClientRect();
   selectors.forEach((sel,i)=>{const el=screen.querySelector(sel),pin=screen.querySelectorAll('.pin')[i];if(!el||!pin)throw Error(id+' '+sel);const b=el.getBoundingClientRect();pin.style.left=Math.min(372,b.right-r.left-2)+'px';pin.style.top=Math.max(45,b.top-r.top+8)+'px';});
  }
 },mappings);
 fs.writeFileSync(path.join(out,'界面设计总览.html'),await page.content());
 fs.mkdirSync(path.join(out,'标注图'),{recursive:true});fs.mkdirSync(path.join(out,'界面图'),{recursive:true});
 for(const s of screens){
   await page.locator('#s'+s.code).screenshot({path:path.join(out,'标注图',s.code+'.png')});
 }
 await page.evaluate(()=>document.body.classList.add('clean'));
 for(const s of screens){await page.locator('#s'+s.code).screenshot({path:path.join(out,'界面图',s.code+'_'+s.title.replace(/[· /]/g,'')+'.png')});}
 const boxes=await page.evaluate(()=>Array.from(document.querySelectorAll('.screen')).map(el=>({id:el.id,overflow:el.scrollHeight>el.clientHeight,content:Array.from(el.querySelectorAll('.modal,.sync,.result-actions,.settings-bottom')).map(e=>({cls:e.className,bottom:e.getBoundingClientRect().bottom-el.getBoundingClientRect().top}))})));
 fs.writeFileSync(path.join(out,'layout-check.json'),JSON.stringify(boxes,null,2));
 await browser.close();console.log('rendered '+screens.length+' clean + annotated images');
})();
