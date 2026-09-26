import {adjacent,type Move,type SolveResult} from '../../../packages/core/index';
import {LocalStore,levels,type Score} from './store';
import {CloudSync,wxTransport} from './cloud';
import {Hints} from './hints';
import {Audio} from './audio';
import {ShareCover} from './share';
import {colors,rounded,panel,text,tile,star,icon} from './draw';

type Screen='home'|'levels'|'game'|'win'|'finish';
type Modal=''|'settings'|'rules'|'restart'|'dead'|'storage'|'account-data'|'reset-all'|'delete-account'|'account-result';
type Button={id:string;x:number;y:number;w:number;h:number;fn:()=>void;disabled?:boolean};
type Point={x:number;y:number};
export class ZeroGame {
  readonly canvas=wx.createCanvas();readonly ctx=this.canvas.getContext('2d') as CanvasRenderingContext2D;
  readonly store=new LocalStore({get:key=>wx.getStorageSync(key),set:(key,value)=>wx.setStorageSync(key,value),remove:key=>wx.removeStorageSync(key)});
  readonly cloud=new CloudSync(this.store,wxTransport(),()=>this.cloudChanged(),id=>this.screen!=='game'||this.store.data.current!==id);
  readonly hints=new Hints();readonly audio=new Audio();
  screen:Screen='home';modal:Modal='';buttons:Button[]=[];scale=1;H=844;top=60;bottom=820;dpr=1;left=0;width=390;height=844;
  boardRect={x:32,y:240,size:326};scroll=0;selected=-1;target=-1;hint:Move|undefined;hintBusy=false;dead=false;hintText='';
  result:Score|undefined;newRecord=false;combo=0;effect:{index:number;time:number;zero:boolean}|undefined;lockUntil=0;
  private accountRevision=0;private accountResult:'reset'|'delete'|'create'='reset';
  private background:any;private frame=0;private hidden=false;private analysisTimer:ReturnType<typeof setTimeout>|undefined;
  private homeArt:Record<string,any>={};
  private networkConnected:boolean|undefined;private networkRevision=0;private homeSyncBusy=false;
  private shareCover=new ShareCover();
  private touch:{id:number;start:Point;point:Point;kind:'board'|'button'|'scroll';button?:Button;dragged:boolean;scrollStart:number}|undefined;
  private toastText='';private toastUntil=0;private toastTimer:ReturnType<typeof setTimeout>|undefined;
  constructor(){
    this.resize();
    this.background=wx.createImage();this.background.onload=()=>this.invalidate();this.background.onerror=()=>this.invalidate();this.background.src='assets/scenery.png';
    for(const name of ['achievement-check','achievement-star','cloud-menu','home-play','home-levels','sync-check','sync-upload','sync-offline']){
      const asset=wx.createImage();asset.onload=()=>this.invalidate();asset.onerror=()=>this.invalidate();asset.src=`assets/${name}.png`;this.homeArt[name]=asset;
    }
    wx.onTouchStart((e:any)=>{if(e.touches.length!==1){this.cancelTouch();return;}const p=e.changedTouches[0];this.down(p.identifier,p.clientX,p.clientY);});
    wx.onTouchMove((e:any)=>{const p=e.changedTouches.find((t:any)=>t.identifier===this.touch?.id);if(p)this.move(p.identifier,p.clientX,p.clientY);});
    wx.onTouchEnd((e:any)=>{const p=e.changedTouches.find((t:any)=>t.identifier===this.touch?.id);if(p)this.up(p.identifier,p.clientX,p.clientY);});
    wx.onTouchCancel(()=>this.cancelTouch());
    wx.onWindowResize?.(()=>{this.cancelTouch();this.resize();this.invalidate();});
    wx.onHide(()=>{this.hidden=true;this.cancelTouch();if(this.hintBusy)this.hintText='';this.cancelAnalysis();this.audio.stop();this.store.persist();this.cloud.pause(true);if(this.frame)cancelAnimationFrame(this.frame);this.frame=0;});
    wx.onShow(()=>{this.hidden=false;void this.checkNetwork();if(wx.cloud)this.cloud.resume();this.resize();if(this.screen==='game')this.analyze();this.invalidate();});
    wx.onMemoryWarning?.(()=>{this.cancelAnalysis();this.hintText='提示暂不可用，可以继续解谜';this.invalidate();});
    try{wx.showShareMenu({menus:['shareAppMessage'],fail:()=>{}});wx.onShareAppMessage(()=>this.shareInfo());}catch{}
    try{const manager=wx.getUpdateManager();manager.onUpdateReady(()=>wx.showModal({title:'新版本已准备好',content:'当前进度已保存，是否重新打开？',success:(r:any)=>{if(r.confirm){this.store.persist();if(!this.store.saveFailed)manager.applyUpdate();else this.toast('进度还没保存好，请再试一次');}}}));}catch{}
    if(wx.cloud)this.cloud.resume();else this.cloud.pause();
    wx.onNetworkStatusChange?.((r:any)=>{this.networkRevision++;this.networkConnected=!!r.isConnected;this.invalidate();if(r.isConnected&&!this.hidden)this.cloud.resume();});
    void this.checkNetwork();
    this.invalidate();if(this.store.notice)this.toast(this.store.notice);
  }
  resize(){
    const info=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync();
    this.width=info.windowWidth;this.height=info.windowHeight;this.scale=Math.min(info.windowWidth/390,info.windowHeight/740);this.left=(info.windowWidth-390*this.scale)/2;this.H=info.windowHeight/this.scale;this.dpr=Math.min(info.pixelRatio||1,3);
    this.canvas.width=Math.round(info.windowWidth*this.dpr);this.canvas.height=Math.round(info.windowHeight*this.dpr);
    let capsuleBottom=0;try{capsuleBottom=wx.getMenuButtonBoundingClientRect().bottom;}catch{}
    this.top=Math.max((info.safeArea?.top||20)/this.scale+12,capsuleBottom/this.scale+12);
    this.bottom=this.H-Math.max(16,(info.windowHeight-(info.safeArea?.bottom||info.windowHeight))/this.scale+10);
    const size=Math.min(326,Math.max(190,this.bottom-this.top-300));
    this.boardRect={x:(390-size)/2,y:this.top+106,size};
  }
  invalidate(){if(this.hidden||this.frame)return;this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw();});}
  private point(x:number,y:number):Point{return {x:(x-this.left)/this.scale,y:y/this.scale};}
  private inside(p:Point,b:{x:number;y:number;w:number;h:number}){return p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;}
  private cell(p:Point){const b=this.boardRect,x=(p.x-b.x)*326/b.size,y=(p.y-b.y)*326/b.size;if(x<14||y<14||x>=312||y>=312)return -1;const col=Math.floor((x-14)/102),row=Math.floor((y-14)/102);return row*3+col;}
  down(id:number,x:number,y:number){
    if(this.touch){this.cancelTouch();return;}const p=this.point(x,y);
    const button=[...this.buttons].reverse().find(b=>this.inside(p,b));
    if(button){if(button.disabled)return;this.touch={id,start:p,point:p,kind:'button',button,dragged:false,scrollStart:this.scroll};this.invalidate();return;}
    if(this.modal)return;
    if(this.screen==='levels'&&p.y>this.top+85&&p.y<this.bottom-20){this.touch={id,start:p,point:p,kind:'scroll',dragged:false,scrollStart:this.scroll};return;}
    if(this.screen!=='game'||Date.now()<this.lockUntil||this.dead)return;
    const index=this.cell(p);if(index<0)return;
    if(this.selected>=0&&adjacent(this.selected,index)){this.target=index;}
    else if(this.store.board()[index]){this.selected=index;this.target=-1;}
    else{this.selected=-1;this.invalidate();return;}
    this.touch={id,start:p,point:p,kind:'board',dragged:false,scrollStart:0};this.invalidate();
  }
  move(id:number,x:number,y:number){
    const t=this.touch;if(!t||t.id!==id)return;t.point=this.point(x,y);
    if(Math.hypot(t.point.x-t.start.x,t.point.y-t.start.y)>7)t.dragged=true;
    if(this.screen==='levels'&&!this.modal&&t.dragged){t.kind='scroll';this.scroll=Math.max(0,Math.min(this.maxScroll(),t.scrollStart+t.start.y-t.point.y));}
    if(t.kind==='board'){const i=this.cell(t.point);this.target=i>=0&&adjacent(this.selected,i)?i:-1;}
    this.invalidate();
  }
  up(id:number,x:number,y:number){
    const t=this.touch;if(!t||t.id!==id)return;const p=this.point(x,y);this.touch=undefined;
    if(t.kind==='button'&&!t.dragged&&t.button&&this.inside(p,t.button)){t.button.fn();this.invalidate();return;}
    if(t.kind==='board'){
      const to=this.cell(p),from=this.selected;
      if(to>=0&&adjacent(from,to)){this.selected=-1;this.target=-1;this.commit({from,to});return;}
      if(t.dragged||to!==from){this.selected=-1;this.toast('只能移动到上下左右的相邻格');}this.target=-1;
    }
    this.invalidate();
  }
  cancelTouch(){this.touch=undefined;this.selected=-1;this.target=-1;this.invalidate();}
  private cancelAnalysis(){if(this.analysisTimer)clearTimeout(this.analysisTimer);this.analysisTimer=undefined;this.hints.cancel();this.hintBusy=false;}
  private clearPosition(){this.cancelAnalysis();this.hint=undefined;this.hintText='';this.dead=false;this.selected=-1;this.target=-1;}
  private navigate(screen:Screen){this.cancelTouch();this.clearPosition();this.modal='';this.screen=screen;this.effect=undefined;this.lockUntil=0;this.invalidate();}
  start(id:number,restart=false){if(this.cloud.accountLocked){this.modal='account-data';this.invalidate();return;}try{this.store.start(id,restart);this.navigate('game');this.combo=0;this.analyze();}catch(e){this.toast((e as Error).message);}}
  commit(move:Move){
    if(this.cloud.accountLocked||this.screen!=='game'||this.modal||Date.now()<this.lockUntil||this.dead)return;
    try{
      const before=this.store.board(),result=this.store.move(move);this.clearPosition();this.combo=result.zero?this.combo+1:0;
      this.audio.play(result.complete?'win':result.zero?'zero':before[move.to]?'subtract':'move',this.store.data.settings.sound,this.store.data.settings.vibration);
      if(result.complete){this.result=result.score;this.newRecord=!!result.record;this.screen='win';this.effect=undefined;this.lockUntil=0;}
      else{this.effect={index:move.to,time:Date.now(),zero:result.zero};this.lockUntil=Date.now()+(this.store.data.settings.motion?220:0);this.hintText=result.zero?(this.combo>1?`归零 × ${this.combo}，思路很顺！`:'刚刚好，归零！'):before[move.to]?`${Math.max(before[move.from],before[move.to])} − ${Math.min(before[move.from],before[move.to])} = ${Math.abs(before[move.from]-before[move.to])}`:'';this.analyze();}
      this.invalidate();
    }catch(e){this.toast((e as Error).message);}
  }
  undo(){if(this.cloud.accountLocked)return;this.clearPosition();this.effect=undefined;this.lockUntil=0;this.combo=0;this.modal='';this.store.undo();this.analyze();this.invalidate();}
  private analyze(requested=false){
    this.cancelAnalysis();if(this.screen!=='game')return;const key=JSON.stringify(this.store.board());
    this.hintBusy=requested;this.analysisTimer=setTimeout(()=>{
      this.analysisTimer=undefined;this.hints.request(this.store.board(),result=>{
        if(this.screen!=='game'||JSON.stringify(this.store.board())!==key)return;
        this.hintBusy=false;this.applyAnalysis(result,requested);this.invalidate();
      });
    },requested?0:180);
  }
  private applyAnalysis(result:SolveResult,requested:boolean){
    if(result.status==='unsolvable'){this.dead=true;this.hint=undefined;this.hintText='这个局面无法归零，试试撤销';if(!this.modal)this.modal='dead';}
    else if(requested){if(result.status==='solved'){this.hint=result.moves[0];this.hintText='跟着箭头试试，提示不扣星';}else this.hintText='暂时未找到提示，你也可以继续试试';}
  }
  requestHint(){if(this.hintBusy||this.cloud.accountLocked)return;this.hint=undefined;this.hintText='正在想下一步，你可以继续思考…';this.analyze(true);this.invalidate();}
  toast(message:string){this.toastText=message;this.toastUntil=Date.now()+2800;if(this.toastTimer)clearTimeout(this.toastTimer);this.toastTimer=setTimeout(()=>{this.toastText='';this.invalidate();},2850);this.invalidate();}
  private shareInfo(){
    const level=this.store.data.current,score=this.screen==='win'?this.result:undefined;
    const imageUrl=this.shareCover.create(this.background,level,score);
    return {title:score?`归零第${level}关，我用了${score.steps}步。你呢？`:'归零：规则只有减法，难的是你先减谁。',query:`level=${level}`,...(imageUrl?{imageUrl}:{})};
  }
  private share(){try{wx.shareAppMessage({...this.shareInfo(),fail:()=>this.toast('暂时无法分享，请稍后重试')});}catch{this.toast('暂时无法分享');}}
  private button(id:string,label:string,x:number,y:number,w:number,h:number,fn:()=>void,options:{secondary?:boolean;disabled?:boolean;symbol?:string;fontSize?:number;fill?:string;labelColor?:string;border?:string;inlineIcon?:string}={}){
    const c=this.ctx,pressed=this.touch?.button?.id===id&&!this.touch.dragged;
    panel(c,x,y+(pressed?2:0),w,h,options.disabled?'#d9e4ef':options.fill||(options.secondary?'rgba(255,255,255,.94)':pressed?'#219d7c':colors.green),16,!options.secondary);
    if(options.border&&!options.disabled){rounded(c,x+.75,y+(pressed?2:0)+.75,w-1.5,h-1.5,15.25);c.strokeStyle=options.border;c.lineWidth=1.5;c.stroke();}
    if(options.inlineIcon){
      const size=options.fontSize||16,ink=options.secondary?colors.ink:'#ffffff';c.font=`700 ${size}px sans-serif`;
      const width=c.measureText(label)?.width??label.length*size,center=x+w/2,start=center-(width+34)/2;
      if(options.inlineIcon==='settings')icon(c,'settings',start+12,y+h/2,colors.muted);
      else{const asset=this.homeArt[options.inlineIcon];if(asset?.width)c.drawImage(asset,start,y+h/2-12,24,24);}
      text(c,label,start+34,y+h/2,size,ink,700,'left');
    }else if(options.symbol){icon(c,options.symbol,x+w/2,y+20,options.disabled?'#9baec4':colors.ink);text(c,label,x+w/2,y+45,14,colors.ink,700);}
    else text(c,label,x+w/2,y+h/2,options.fontSize||16,options.disabled?'#95a8be':options.labelColor||(options.secondary?colors.ink:'#ffffff'),700);
    this.buttons.push({id,x,y,w,h,fn,disabled:options.disabled});
  }
  private nav(title:string,back:()=>void){const c=this.ctx;panel(c,22,this.top,42,40,'rgba(255,255,255,.84)',14);icon(c,'back',43,this.top+20);this.buttons.push({id:'back',x:22,y:this.top,w:44,h:42,fn:back});text(c,title,195,this.top+20,19,colors.ink,750);panel(c,326,this.top,42,40,'rgba(255,255,255,.84)',14);icon(c,'settings',347,this.top+20);this.buttons.push({id:'settings',x:324,y:this.top,w:44,h:42,fn:()=>{this.cancelTouch();this.modal='settings';this.invalidate();}});}
  private status(y:number){
    if(!this.store.saveFailed&&this.cloud.status!=='account'&&!this.cloud.conflictIds.length)return;
    const label=this.store.saveFailed?'进度还没保存好 · 点这里再试':this.cloud.status==='account'?'换了微信账号 · 点这里确认':'有两份不同的棋局 · 点这里选择';
    text(this.ctx,label,195,y,12,'#ad573b');this.buttons.push({id:'save-status',x:80,y:y-18,w:230,h:36,fn:()=>{if(this.store.saveFailed){this.store.persist();this.toast(this.store.saveFailed?'进度还没保存好，请腾出一点设备空间':'进度已保存');}else{this.modal='storage';this.invalidate();}}});
  }
  private drawAchievement(x:number,y:number,value:number,total:number,label:string,gold=false){
    const c=this.ctx,ink=gold?'#765018':colors.ink,muted=gold?'#8b754d':'#527987';
    c.save();c.shadowColor=gold?'rgba(205,165,53,.10)':'rgba(41,175,137,.10)';c.shadowBlur=12;c.shadowOffsetY=4;
    const fill=c.createLinearGradient(x,y,x+148,y+72);fill.addColorStop(0,gold?'#fffbef':'#effbf6');fill.addColorStop(1,gold?'#fff7de':'#e1f7ee');
    rounded(c,x,y,148,72,17);c.fillStyle=fill;c.fill();c.shadowColor='transparent';
    rounded(c,x+.75,y+.75,146.5,70.5,16.25);c.strokeStyle=gold?'#faedbd':'#d6f5e9';c.lineWidth=1.5;c.stroke();
    rounded(c,x+2,y+2,144,68,15);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1;c.stroke();
    const asset=this.homeArt[gold?'achievement-star':'achievement-check'];
    if(asset?.width)c.drawImage(asset,x+(gold?10:8),y+(gold?14:12),gold?44:48,gold?44:48);
    const number=String(value),numberX=x+65,numberSize=value>=100?23:25;
    text(c,number,numberX,y+28,numberSize,ink,800,'left');
    const numberWidth=c.measureText(number)?.width??number.length*numberSize*.6;
    text(c,`/ ${total}`,numberX+numberWidth+4,y+30,13,muted,600,'left');
    text(c,label,numberX,y+51,13,muted,650,'left');c.restore();
  }
  private checkNetwork():Promise<boolean|undefined>{
    const revision=++this.networkRevision;
    return new Promise(resolve=>{
      if(!wx.getNetworkType){resolve(this.networkConnected);return;}
      try{wx.getNetworkType({success:(r:any)=>{if(revision===this.networkRevision){this.networkConnected=r.networkType!=='none';this.invalidate();}resolve(this.networkConnected);},fail:()=>resolve(this.networkConnected)});}catch{resolve(this.networkConnected);}
    });
  }
  get homeSyncState():'offline'|'pending'|'synced'{return this.networkConnected===false?'offline':this.cloud.fullySynced?'synced':'pending';}
  private async retryHomeSave(){
    if(this.homeSyncBusy||this.homeSyncState==='synced')return;
    this.homeSyncBusy=true;this.invalidate();
    try{
      if(await this.checkNetwork()===false){this.toast('还没连上网络，稍后再试，可以继续玩。');return;}
      if(this.hidden)return;
      if(this.store.locked){this.modal='account-data';return;}
      this.store.persist();
      if(this.store.saveFailed){this.toast('进度还没保存好，请腾出一点设备空间');return;}
      await this.cloud.sync(true);
      if(this.cloud.status==='account'||this.cloud.status==='new'||this.cloud.status==='deleted'||this.cloud.conflictIds.length){this.modal='storage';return;}
      if(this.cloud.accountLocked){this.modal='account-data';return;}
      if(this.networkConnected!==false&&this.cloud.fullySynced)this.toast('进度已保存好');
      else{await this.checkNetwork();this.toast(this.networkConnected===false?'还没连上网络，稍后再试，可以继续玩。':this.cloud.error==='CLIENT_UPDATE_REQUIRED'?this.cloud.errorLabel:'暂时没保存成功，稍后再试，可以继续玩。');}
    }finally{this.homeSyncBusy=false;this.invalidate();}
  }
  private homeSaveButton(y:number){
    const c=this.ctx,state=this.homeSyncState,busy=this.homeSyncBusy||this.cloud.status==='syncing',x=155,w=80,h=66;
    const cloud=this.homeArt['cloud-menu'];if(cloud?.width)c.drawImage(cloud,x+15,y+1,50,38);
    const color=state==='offline'?'#ce5753':state==='pending'?'#d69b24':'#27a878';
    c.beginPath();c.arc(x+59,y+30,10,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#f8fbff';c.lineWidth=2;c.stroke();
    const badge=this.homeArt[state==='offline'?'sync-offline':state==='pending'?'sync-upload':'sync-check'];if(badge?.width)c.drawImage(badge,x+53,y+24,12,12);
    text(c,state==='offline'?'未联网':state==='synced'?'已同步':busy?'保存中…':'待保存',195,y+54,12,colors.muted,600);
    this.buttons.push({id:'save-status',x,y,w,h,disabled:state==='synced'||busy,fn:()=>{void this.retryHomeSave();}});
  }
  draw(){
    const c=this.ctx;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.fillStyle='#e3eff7';c.fillRect(0,0,this.width,this.height);c.setTransform(this.dpr*this.scale,0,0,this.dpr*this.scale,this.left*this.dpr,0);c.clearRect(0,0,390,this.H);this.buttons=[];
    const gradient=c.createLinearGradient(0,0,0,this.H);gradient.addColorStop(0,'#c9e8ff');gradient.addColorStop(1,'#e8f4e6');c.fillStyle=gradient;c.fillRect(0,0,390,this.H);
    if(this.background?.width){const ratio=Math.max(390/this.background.width,this.H/this.background.height);const w=this.background.width*ratio,h=this.background.height*ratio;c.drawImage(this.background,(390-w)/2,(this.H-h)/2,w,h);}
    c.fillStyle='rgba(242,248,255,.18)';c.fillRect(0,0,390,this.H);
    if(this.screen==='home')this.drawHome();else if(this.screen==='levels')this.drawLevels();else if(this.screen==='game')this.drawGame();else if(this.screen==='win')this.drawWin();else this.drawFinish();
    if((this.store.pendingOperation||this.store.control.replacement||this.store.controlError)&&!['reset-all','delete-account'].includes(this.modal))this.modal='account-data';
    if(this.modal==='account-data'&&!this.cloud.accountLocked)this.modal='settings';
    if(this.modal)this.drawModal();
    if(this.toastText&&Date.now()<this.toastUntil){panel(c,25,this.bottom-53,340,43,'rgba(25,61,118,.95)',14);text(c,this.toastText,195,this.bottom-31,13,'#fff');}
  }
  private drawHome(){
    const c=this.ctx,available=this.bottom-this.top,utilityH=Math.max(52,44/this.scale);
    const y=Math.min(this.top+available*.2,this.bottom-74-16-278-73-utilityH);
    const title='数字归零挑战';c.font='800 44px sans-serif';
    const titleWidth=c.measureText(title)?.width||264;
    text(c,title,195,y,Math.min(44,310/titleWidth*44),colors.ink,800);
    text(c,'规则只有减法，难的是你先减谁。',195,y+45,15,colors.muted);
    const tileY=y+85;tile(c,5,63,tileY,66);text(c,'−',147,tileY+33,26,colors.muted,700);tile(c,2,165,tileY,66);text(c,'=',250,tileY+33,23,colors.muted,700);tile(c,3,270,tileY+3,60);
    const startY=y+278;
    this.drawAchievement(40,startY-89,this.store.completed,60,'已过关');
    this.drawAchievement(202,startY-89,this.store.totalStars,180,'已收集',true);
    const id=this.store.data.runs[this.store.data.current]?this.store.data.current:this.store.unlocked;
    this.button('continue',this.store.control.deleted?'重新开始':this.store.completed===60?'再来一局':this.store.completed||this.store.moves().length?`继续 · 第 ${id} 关`:'开始归零',40,startY,310,56,()=>this.start(id),{fontSize:20,fill:'#50b695',inlineIcon:'home-play'});
    const utilityY=startY+73;
    this.button('levels','选择关卡',40,utilityY,148,utilityH,()=>{this.scroll=Math.floor((this.store.unlocked-1)/4)*92;this.navigate('levels');this.scroll=Math.min(this.scroll,this.maxScroll());},{secondary:true,fontSize:17,inlineIcon:'home-levels'});
    this.button('settings','设置',202,utilityY,148,utilityH,()=>{this.modal='settings';this.invalidate();},{secondary:true,fontSize:17,inlineIcon:'settings'});
    this.homeSaveButton(this.bottom-74);
  }
  private maxScroll(){return Math.max(0,Math.ceil(levels.length/4)*92-(this.bottom-this.top-127));}
  private drawLevels(){
    const c=this.ctx;this.nav('选 择 关 卡',()=>this.navigate('home'));text(c,`${this.store.completed} 关完成 · 已收集 ${this.store.totalStars} 颗星`,195,this.top+66,14,colors.muted);
    const y0=this.top+92,end=this.bottom-35;c.save();c.beginPath();c.rect(16,y0,358,end-y0);c.clip();
    for(let i=0;i<levels.length;i++){
      const level=levels[i],x=25+(i%4)*88,y=y0+Math.floor(i/4)*92-this.scroll;if(y+80<y0||y>end)continue;
      const unlocked=level.id<=this.store.unlocked,score=this.store.data.progress[level.id],current=level.id===this.store.unlocked;
      if(unlocked)panel(c,x,y,76,78,current?'#e1faef':'rgba(255,255,255,.94)',17,true);
      else{
        const fill=c.createLinearGradient(x,y,x+76,y+78);fill.addColorStop(0,'#f4f8fc');fill.addColorStop(1,'#e7eef6');
        rounded(c,x,y,76,78,17);c.fillStyle=fill;c.fill();
        c.strokeStyle='#dce6f0';c.lineWidth=1;c.stroke();
        rounded(c,x+2,y+2,72,74,15);c.strokeStyle='rgba(255,255,255,.7)';c.stroke();
      }
      if(current){rounded(c,x+1,y+1,74,76,16);c.strokeStyle=colors.green;c.lineWidth=2;c.stroke();}
      if(unlocked){text(c,String(level.id).padStart(2,'0'),x+38,y+29,25,colors.ink,750);for(let n=0;n<3;n++)star(c,x+21+n*17,y+59,7,n<(score?.stars||0));}
      else{
        text(c,String(level.id).padStart(2,'0'),x+38,y+29,25,'#7c91ac',700);
        panel(c,x+11,y+49,54,19,'rgba(255,255,255,.7)',9);
        c.save();c.translate(x+21,y+57);c.scale(.5,.5);icon(c,'lock',0,0,'#768da8');c.restore();
        text(c,'待解锁',x+31,y+59,9.5,'#7389a3',600,'left');
      }
      if(y>=y0&&y+78<=end)this.buttons.push({id:`level-${level.id}`,x,y,w:76,h:78,fn:()=>unlocked?this.start(level.id):this.toast(`先通关第 ${level.id-1} 关，即可解锁本关`)});
    }c.restore();
    text(c,'上下滑动查看 · 通关即可解锁下一关',195,this.bottom-10,12,colors.muted);
  }
  private drawGame(){
    const c=this.ctx,l=this.store.level(),board=this.store.board(),b=this.boardRect;this.nav(`第 ${String(l.id).padStart(2,'0')} 关`,()=>this.navigate('home'));
    panel(c,32,this.top+51,326,44,'rgba(255,255,255,.85)',14);
    text(c,`步数 ${this.store.moves().length}`,90,this.top+73,16,colors.ink,700);text(c,`三星 ${l.optimalSteps} 步`,195,this.top+73,14,colors.muted,600);text(c,`最佳 ${this.store.data.progress[l.id]?.steps??'—'}`,298,this.top+73,14,colors.muted,600);
    panel(c,b.x,b.y,b.size,b.size,'#f5f8fd',25,true);c.save();c.translate(b.x,b.y);c.scale(b.size/326,b.size/326);
    for(let i=0;i<9;i++){
      const x=14+i%3*102,y=14+Math.floor(i/3)*102;panel(c,x,y,94,94,'#dce6f2',20);
      if(this.selected>=0&&adjacent(this.selected,i)){rounded(c,x+1,y+1,92,92,19);c.setLineDash([5,5]);c.lineWidth=2;c.strokeStyle='#73a9d5';c.stroke();c.setLineDash([]);}
      if(board[i]&&!(this.touch?.kind==='board'&&this.touch.dragged&&i===this.selected))tile(c,board[i],x,y);
      if(i===this.selected||i===this.target||i===this.hint?.from||i===this.hint?.to){rounded(c,x-2,y-2,98,98,21);c.strokeStyle=i===this.selected?'#ffffff':'#22ac86';c.lineWidth=3;c.stroke();}
    }
    const hint=this.hint||(this.store.moves().length===0&&l.id<=3?{from:0,to:1}:undefined);
    if(hint&&this.selected<0){const x1=61+hint.from%3*102,y1=61+Math.floor(hint.from/3)*102,x2=61+hint.to%3*102,y2=61+Math.floor(hint.to/3)*102;c.save();c.translate((x1+x2)/2,(y1+y2)/2);c.rotate(Math.atan2(y2-y1,x2-x1));c.beginPath();c.moveTo(-16,0);c.lineTo(16,0);c.moveTo(7,-9);c.lineTo(16,0);c.lineTo(7,9);c.lineCap='round';c.lineWidth=9;c.strokeStyle='#fff';c.stroke();c.lineWidth=4;c.strokeStyle='#248c75';c.stroke();c.restore();}
    if(this.touch?.kind==='board'&&this.touch.dragged&&this.selected>=0)tile(c,board[this.selected],(this.touch.point.x-b.x)*326/b.size-49,(this.touch.point.y-b.y)*326/b.size-49,98);
    if(this.effect?.zero&&this.store.data.settings.motion){const p=(Date.now()-this.effect.time)/350;if(p<1){const x=61+this.effect.index%3*102,y=61+Math.floor(this.effect.index/3)*102;c.save();c.globalAlpha=1-p;text(c,'0',x,y,48,colors.green,800);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.arc(x+Math.cos(a)*p*60,y+Math.sin(a)*p*60,3*(1-p)+1,0,Math.PI*2);c.fillStyle=colors.green;c.fill();}c.restore();this.invalidate();}}
    c.restore();
    const y=b.y+b.size;let message=this.hintText||['相同数字碰撞，就会归零。','两个数字相遇，永远大数减小数。','数字也可以移动到空格。'][l.id-1]||'让棋盘上的所有数字归零';
    if(this.selected>=0&&this.target>=0){const a=board[this.selected],v=board[this.target];message=v?`${Math.max(a,v)} − ${Math.min(a,v)} = ${Math.abs(a-v)}`:'移动到空格，数字保持不变';}
    text(c,message,195,y+30,14,this.dead?'#a94f3f':colors.ink,650);text(c,this.dead?'撤销或重开，换个顺序试试':'可拖动，也可先点数字再点相邻格',195,y+54,12,colors.muted);
    this.button('undo','撤销',32,y+79,100,65,()=>this.undo(),{secondary:true,symbol:'undo',disabled:!this.store.moves().length});
    this.button('restart','重开',145,y+79,100,65,()=>{if(this.store.moves().length)this.modal='restart';else this.start(l.id,true);this.invalidate();},{secondary:true,symbol:'restart'});
    this.button('hint',this.hintBusy?'思考中…':'提示',258,y+79,100,65,()=>this.requestHint(),{secondary:true,symbol:'hint',disabled:this.hintBusy||this.dead});
    text(c,'免费 · 不限次数',82,y+160,10,colors.muted);text(c,'重新想一想',195,y+160,10,colors.muted);text(c,'免费 · 不扣星',308,y+160,10,colors.muted);this.status(y+189);
  }
  private drawWin(){
    const c=this.ctx,l=this.store.level(),r=this.result||this.store.data.progress[l.id],y=this.top+Math.max(12,(this.bottom-this.top-500)/2);
    this.nav('归零成功',()=>this.navigate('home'));panel(c,30,y+60,330,286,'rgba(255,255,255,.94)',26,true);
    text(c,this.newRecord?'新的最佳纪录！':'每一步，都算数。',195,y+97,19,colors.ink,750);
    for(let i=0;i<3;i++)star(c,125+i*70,y+158,i===1?30:25,i<(r?.stars||0));
    text(c,`${r?.steps??0} 步归零`,195,y+221,32,colors.ink,800);text(c,`第 ${l.id} 关  ·  三星目标 ${l.optimalSteps} 步`,195,y+264,14,colors.muted);text(c,`历史最佳 ${this.store.data.progress[l.id]?.steps} 步`,195,y+304,13,colors.muted);
    this.button('next',l.id===60?'查看通关纪念':'下一关',40,y+367,310,54,()=>l.id===60?this.navigate('finish'):this.start(l.id+1));
    this.button('replay','再试一次',40,y+435,148,46,()=>this.start(l.id,true),{secondary:true});this.button('share','分享成绩',202,y+435,148,46,()=>this.share(),{secondary:true});this.status(y+510);
  }
  private drawFinish(){
    const c=this.ctx,y=this.top+Math.max(80,(this.bottom-this.top-410)/2);this.nav('这一程，归零了',()=>this.navigate('home'));
    panel(c,30,y,330,280,'rgba(255,255,255,.94)',26,true);text(c,'60',195,y+67,76,colors.ink,800);text(c,'关卡全部完成',195,y+133,22,colors.ink,750);for(let i=0;i<3;i++)star(c,155+i*40,y+188,17,true);text(c,`收集了 ${this.store.totalStars} / 180 颗星`,195,y+234,16,colors.muted);
    this.button('all-levels','重玩关卡，挑战三星',40,y+307,310,54,()=>{this.scroll=0;this.navigate('levels');});this.button('home','返回首页',40,y+375,310,46,()=>this.navigate('home'),{secondary:true});
  }
  private cloudChanged(){
    if(this.accountRevision!==this.cloud.revision){
      this.accountRevision=this.cloud.revision;this.navigate('home');this.audio.stop();this.result=undefined;this.newRecord=false;this.combo=0;this.scroll=0;
    }
    if(this.cloud.notice){this.toast(this.cloud.notice);this.cloud.notice='';}
    this.invalidate();
  }
  private async accountAction(action:'reset'|'delete'|'create'){
    if(this.cloud.operationBusy)return;
    if(action==='reset'&&this.modal!=='reset-all'||action==='delete'&&this.modal!=='delete-account')return;
    this.cancelTouch();this.cancelAnalysis();this.audio.stop();
    try{await this.cloud.manage(action);this.accountResult=action;this.navigate('home');this.modal='account-result';}
    catch{if(this.store.pendingOperation||this.store.control.replacement)this.modal='account-data';else if(this.cloud.status==='account')this.modal='storage';else this.toast(this.cloud.errorLabel);}
    this.invalidate();
  }
  private drawAccountModal(y:number){
    const c=this.ctx,busy=this.cloud.operationBusy;
    if(this.modal==='account-result'){
      const removed=this.accountResult==='delete';
      text(c,removed?'游戏账号和所有游戏记录已删除。':this.accountResult==='reset'?'已回到第 1 关，全部成绩已清空。':'以后会自动联网保存你的进度。',195,y+94,13,colors.muted);
      text(c,removed?'微信账号不受影响。':this.accountResult==='reset'?'游戏账号和偏好设置已保留。':'换设备时，用同一个微信账号继续玩。',195,y+122,13,colors.muted);
      this.button('account-done',this.accountResult==='reset'?'从第 1 关开始':'返回首页',50,y+162,290,58,()=>this.accountResult==='reset'?this.start(1):this.navigate('home'));
      return;
    }
    if(this.modal==='account-data'){
      if(this.store.pendingOperation||this.store.control.replacement||this.store.controlError||busy){
        text(c,busy?'正在处理…':'操作结果待确认',195,y+92,18,colors.ink,700);
        ['游戏已暂停，联网后继续确认。','请勿清除缓存或卸载游戏。'].forEach((line,i)=>text(c,line,195,y+132+i*28,13,colors.muted));
        if(this.cloud.error)text(c,this.cloud.errorLabel,195,y+206,12,'#a9453d');
        this.button('retry-account',busy?'处理中…':'重试',50,y+240,290,58,()=>{void this.cloud.retryOperation();},{disabled:busy||this.store.controlError});
        return;
      }
      text(c,'游戏账号已注销',195,y+92,19,colors.ink,700);
      ['重新开始将创建新账号。','原有进度和成绩不会恢复。'].forEach((line,i)=>text(c,line,195,y+132+i*28,13,colors.muted));
      if(this.cloud.error)text(c,this.cloud.errorLabel,195,y+206,12,'#a9453d');
      this.button('create-account','重新开始',50,y+240,290,58,()=>{void this.accountAction('create');});return;
    }
    const deleting=this.modal==='delete-account';
    panel(c,45,y+76,300,54,deleting?'#fff0ed':'#edf4fa',16);
    text(c,`已通关 ${this.store.completed} 关 · ${this.store.totalStars} 颗星`,195,y+103,17,colors.ink,700);
    const lines=deleting?['删除游戏账号及保存的全部游戏记录。','微信账号不受影响。']:['清空所有关卡进度、成绩和当前棋局。','回到第 1 关，保留游戏账号和偏好设置。'];
    lines.forEach((line,i)=>text(c,line,195,y+161+i*28,13,colors.muted));
    text(c,'此操作无法恢复',195,y+228,14,'#a9453d',700);
    if(this.cloud.error)text(c,this.cloud.errorLabel,195,y+264,12,'#a9453d');
    this.button('cancel-account','取消',45,y+290,142,58,()=>{if(!busy){this.modal='settings';this.cloud.error='';this.invalidate();}},{secondary:true,border:'#c9d8e8',disabled:busy});
    this.button('confirm-account',busy?'处理中…':deleting?'确认注销':'确认重置',203,y+290,142,58,()=>{void this.accountAction(deleting?'delete':'reset');},{fill:deleting?'#b64742':'#306aa1',disabled:busy});
  }
  private drawModal(){
    const c=this.ctx;this.buttons=[];c.fillStyle='rgba(24,47,83,.36)';c.fillRect(0,0,390,this.H);
    const tall=['reset-all','delete-account'].includes(this.modal)?372:this.modal==='account-data'?322:this.modal==='rules'?445:this.modal==='settings'?470:this.modal==='storage'?285:this.modal==='account-result'?244:290;const y=Math.max(this.top,(this.H-tall)/2);
    panel(c,25,y,340,tall,'#f8fbff',26,true);
    const titles:Record<Exclude<Modal,''>,string>={settings:'设置',rules:'怎样归零',restart:'重新开始本关？',dead:'这个局面无法归零',storage:'游戏进度','account-data':'游戏账号','reset-all':'重置全部进度？','delete-account':'注销游戏账号？','account-result':this.accountResult==='delete'?'游戏账号已注销':this.accountResult==='reset'?'全部进度已重置':'已开启联网保存'};
    text(c,titles[this.modal as Exclude<Modal,''>],195,y+38,21,colors.ink,750);
    icon(c,'close',337,y+35,colors.muted);this.buttons.push({id:'close-modal',x:308,y:y+6,w:58,h:58,disabled:this.cloud.operationBusy,fn:()=>{if(this.cloud.operationBusy)return;this.modal=['reset-all','delete-account'].includes(this.modal)?'settings':'';this.invalidate();}});
    if(this.modal==='settings'){
      const entries:[keyof typeof this.store.data.settings,string][]=[['sound','游戏音效'],['vibration','轻触震动'],['motion','归零动画']];
      entries.forEach(([key,label],i)=>{const yy=y+78+i*55;text(c,label,53,yy+20,16,colors.ink,600,'left');const on=this.store.data.settings[key];panel(c,269,yy+3,63,34,on?colors.green:'#d2deeb',17);panel(c,on?300:273,yy+7,24,26,'#ffffff',13);this.buttons.push({id:key,x:45,y:yy-3,w:290,h:46,disabled:this.cloud.accountLocked,fn:()=>{if(this.cloud.accountLocked)return;this.store.setting(key);if(key==='sound'&&!this.store.data.settings.sound)this.audio.stop();this.invalidate();}});});
      this.button('rules','查看游戏规则',50,y+244,290,58,()=>{this.modal='rules';this.invalidate();},{secondary:true});
      const open=(modal:Modal)=>{this.cloud.error='';this.modal=this.cloud.status==='account'?'storage':modal;this.invalidate();};
      if(this.store.control.deleted){
        text(c,'游戏账号已注销',195,y+348,14,colors.muted);
        this.button('create-account','重新开始',50,y+388,290,58,()=>{this.modal='account-data';this.invalidate();});
      }else{
        const disabled=!this.cloud.canManage&&this.cloud.status!=='account';
        this.button('reset-all','重置全部进度',50,y+318,290,58,()=>open('reset-all'),{fill:'#306aa1',disabled});
        this.button('delete-account','注销游戏账号',50,y+388,290,58,()=>open('delete-account'),{secondary:true,fill:'#fff3f1',labelColor:'#a9453d',border:'#d69a94',disabled});
      }
    }else if(['account-data','reset-all','delete-account','account-result'].includes(this.modal)){
      this.drawAccountModal(y);
    }else if(this.modal==='rules'){
      const lines=['把棋盘上的数字全部消除，就算通关。','','① 只能移到上下左右相邻的一格。','② 移入空格，数字保持不变。','③ 两数相遇，永远大数减小数。','④ 结果留在目标格，原位置变空。','⑤ 相同数字相遇，两个一起归零。','','每次有效移动计 1 步，包括移入空格。','达到最优步数得三星，多 1～2 步得二星。','撤销返还步数；提示与撤销不扣星。'];
      lines.forEach((line,i)=>text(c,line,48,y+80+i*25,13,colors.ink,500,'left'));this.button('understood','明白了',50,y+373,290,46,()=>{this.modal='';this.invalidate();});
    }else if(this.modal==='storage'){
      const conflict=this.cloud.conflictIds[0];
      if(this.store.saveFailed){
        text(c,'这次进度还没保存好。',195,y+90,15,colors.ink,700);
        text(c,'请腾出一点设备空间，再试一次。',195,y+122,13,colors.muted);
        this.button('retry-save','再试一次',50,y+205,290,44,()=>{this.store.persist();if(!this.store.saveFailed)void this.cloud.sync(true);this.invalidate();});
      }else if(this.cloud.status==='new'||this.store.control.deleted){
        text(c,this.store.control.deleted?'游戏账号已注销，原来的进度已删除。':'进度只保存在这台设备上。',195,y+90,13,colors.muted);
        text(c,'开启联网保存，换设备也能接着玩。',195,y+119,13,colors.muted);
        this.button('enable-cloud',this.store.control.deleted?'重新开始':'开启联网保存',50,y+205,290,44,()=>{if(this.store.control.deleted){this.modal='account-data';this.invalidate();}else void this.accountAction('create');});
      }else if(this.cloud.status==='account'){
        text(c,'现在用的微信账号和上次不一样。',195,y+88,13,colors.muted);
        text(c,'上个账号的进度会留在这台设备上。',195,y+115,13,colors.muted);
        this.button('switch-account','使用当前微信账号',50,y+205,290,44,()=>{try{this.cloud.switchAccount((owner,data)=>wx.setStorageSync(`zero-account-${owner}`,data));this.navigate('home');}catch{this.toast('进度还没保存好，暂时不能换账号');}});
      }else if(conflict){
        const remote=this.store.data.cloud!.conflicts[conflict].run;
        text(c,`第 ${conflict} 关在另一台设备上也有变化`,195,y+79,14,colors.ink);
        text(c,`这里 ${this.store.data.runs[conflict]?.moves.length??0} 步 · 另一台设备 ${remote?remote.moves.length+' 步':'已结束'}`,195,y+108,13,colors.muted);
        text(c,'最好成绩会保留，选一份棋局继续玩。',195,y+135,13,colors.muted);
        this.button('keep-local','继续这里的棋局',50,y+166,290,42,()=>{this.cloud.resolve(conflict,'local');this.modal='';this.invalidate();});
        this.button('keep-cloud','继续另一台设备的棋局',50,y+220,290,42,()=>{this.cloud.resolve(conflict,'cloud');this.navigate('home');},{secondary:true});
      }else{
        const syncing=this.cloud.status==='syncing',failed=this.cloud.status==='offline';
        const updateRequired=!syncing&&this.cloud.error==='CLIENT_UPDATE_REQUIRED';
        const detail=syncing?'进度也保存在这台设备上，可以继续玩。':updateRequired?this.cloud.errorLabel:failed?'暂时不能联网保存，稍后会自动再试。':'换设备时，用同一个微信账号继续玩。';
        const help=failed?'你可以继续在这台设备上玩。':'平时会自动保存，不用每次都点按钮。';
        [this.cloud.label,detail,help].forEach((line,i)=>text(c,line,195,y+85+i*29,13,colors.muted));
        this.button('save-now',syncing?'正在保存…':failed?'再试一次':'保存一下',50,y+215,290,44,()=>{this.store.persist();if(!this.store.saveFailed)void this.cloud.sync(true);this.invalidate();},{disabled:syncing});
      }
    }else{
      const dead=this.modal==='dead';text(c,dead?'当前剩余数字已经无法全部消除。':`将清空本关的 ${this.store.moves().length} 步操作。`,195,y+90,14,colors.muted);text(c,dead?'撤销一步，换个顺序再试试。':'历史最佳成绩会保留。',195,y+119,14,colors.muted);
      this.button('confirm-primary',dead?'撤销上一步':'重新开始',50,y+157,290,46,()=>dead?this.undo():this.start(this.store.data.current,true),{disabled:dead&&!this.store.moves().length});
      this.button('confirm-secondary',dead?'重开本关':'继续思考',50,y+215,290,44,()=>{if(dead)this.start(this.store.data.current,true);else{this.modal='';this.invalidate();}},{secondary:true});
    }
  }
}
