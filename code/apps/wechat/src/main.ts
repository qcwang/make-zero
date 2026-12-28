import {adjacent,type Move,type SolveResult} from '../../../packages/core/index';
import {levelRevision} from '../../../packages/core/catalog';
import {dailyLevel,dailyDateLabel,untilNextDaily} from '../../../packages/core/daily';
import {actionFor,actionDescription,positionKey,replayLevel,type Position} from '../../../packages/core/adventure';
import {LocalStore,levels,systemNickname,type Score} from './store';
import type {Credit} from '../../../packages/core/run-credits';
import {FooterAd,footerSlot} from './footer-ad';
import {RewardedAd} from './rewarded-ad';
import {Walkthrough} from './walkthrough';
import {drawGuideMove} from './guide-draw';
import {Hints} from './hints';
import {isOptimal,targetLabel} from './challenge';
import {Audio} from './audio';
import {ShareCover} from './share';
import {drawTool,type Tool} from './tool-button';
import {colors,rounded,panel,text,tile,numberTile,terrain,mechanism,groundBadge,star,icon} from './draw';

import {mechanicsFor,lessons,campaignGuide,isGuidedTutorial,experienced,type Mechanic} from './tutorials';

const rewardNames={undo:'撤销',guide:'攻略',restart:'重开'};
type Reward=Credit|'undo';
type Screen='home'|'levels'|'game'|'guide'|'win'|'finish'|'daily';
type Modal=''|'mechanic'|'settings'|'rules'|'restart'|'dead'|'storage'|'reset-all';
type Button={id:string;x:number;y:number;w:number;h:number;fn:()=>void;disabled?:boolean;offersVideo?:boolean};
type Point={x:number;y:number};
export class ZeroGame {
  readonly canvas=wx.createCanvas();readonly ctx=this.canvas.getContext('2d') as CanvasRenderingContext2D;
  readonly store=new LocalStore({get:key=>wx.getStorageSync(key),set:(key,value)=>wx.setStorageSync(key,value),remove:key=>wx.removeStorageSync?wx.removeStorageSync(key):wx.setStorageSync(key,null),keys:()=>wx.getStorageInfoSync?.().keys??[]});
  readonly hints=new Hints();readonly audio=new Audio();
  screen:Screen='home';modal:Modal='';buttons:Button[]=[];scale=1;H=844;top=60;bottom=820;dpr=1;left=0;width=390;height=844;
  boardRect={x:32,y:240,size:326};scroll=0;selected=-1;target=-1;hint:Move|undefined;hintBusy=false;dead=false;hintText='';
  result:Score|undefined;newRecord=false;combo=0;effect:{index:number;time:number;zero:boolean}|undefined;lockUntil=0;
  private readonly footerAd=new FooterAd();
  private adTarget?:Reward;
  private readonly rewardedAd=new RewardedAd(()=>this.invalidate());
  private rescue?:{run:Move[];last:Move};
  private guide?:Walkthrough;
  private guideTimer?:ReturnType<typeof setTimeout>;
  private celebrationStart=0;private celebrationDuration=1800;
  private lessonKind:Mechanic='stone';private lessonQueue:Mechanic[]=[];private lessonReview=false;
  private background:any;private frame=0;private hidden=false;private analysisTimer:ReturnType<typeof setTimeout>|undefined;
  private homeArt:Record<string,any>={};
  private shareCover=new ShareCover();
  private touch:{id:number;start:Point;point:Point;kind:'board'|'button'|'scroll';button?:Button;dragged:boolean;scrollStart:number}|undefined;
  private toastText='';private toastUntil=0;private toastTimer:ReturnType<typeof setTimeout>|undefined;
  private dailyTimer:ReturnType<typeof setTimeout>|undefined;
  constructor(){
    const firstVisit=this.store.ensureProfile();
    this.resize();
    this.background=wx.createImage();this.background.onload=()=>this.invalidate();this.background.onerror=()=>this.invalidate();this.background.src='assets/scenery.png';
    for(const name of ['achievement-check','achievement-star','home-play','home-levels','optimal-medal']){
      const asset=wx.createImage();asset.onload=()=>this.invalidate();asset.onerror=()=>this.invalidate();asset.src=`assets/${name}.png`;this.homeArt[name]=asset;
    }
    wx.onTouchStart((e:any)=>{if(e.touches.length!==1){this.cancelTouch();return;}const p=e.changedTouches[0];this.down(p.identifier,p.clientX,p.clientY);});
    wx.onTouchMove((e:any)=>{const p=e.changedTouches.find((t:any)=>t.identifier===this.touch?.id);if(p)this.move(p.identifier,p.clientX,p.clientY);});
    wx.onTouchEnd((e:any)=>{const p=e.changedTouches.find((t:any)=>t.identifier===this.touch?.id);if(p)this.up(p.identifier,p.clientX,p.clientY);});
    wx.onTouchCancel(()=>this.cancelTouch());
    wx.onWindowResize?.(()=>{this.cancelTouch();this.resize();this.invalidate();});
    // onClose can run before onShow. Returning from an ad is not a new session.
    let hiddenForAd=false;
    wx.onHide(()=>{hiddenForAd=this.rewardedAd.busy;this.hidden=true;this.footerAd.suspend();this.rewardedAd.onHide();this.stopGuideTimer();if(this.guide)this.guide.playing=false;this.cancelTouch();if(this.hintBusy)this.hintText='';this.cancelAnalysis();this.cancelDailyRefresh();this.audio.stop();this.celebrationStart=0;this.store.persist();if(this.frame)cancelAnimationFrame(this.frame);this.frame=0;});
    wx.onShow(()=>{
      const returning=this.hidden&&!hiddenForAd;this.hidden=false;
      this.resize();this.scheduleDailyRefresh();if(this.screen==='game'&&!this.store.locked&&!this.rewardedAd.busy&&!this.rescue&&(!this.dead||!this.store.canUndo))this.analyze();
      if(returning&&!this.guide&&!this.dead&&!this.rewardedAd.busy&&(this.screen!=='game'||Date.now()>=this.toastUntil))this.welcome(false);this.invalidate();
    });
    wx.onMemoryWarning?.(()=>{this.cancelAnalysis();this.hintText='提示暂不可用，可以继续解谜';this.invalidate();});
    try{wx.showShareMenu({menus:['shareAppMessage'],fail:()=>{}});wx.onShareAppMessage(()=>this.shareInfo());}catch{}
    try{const manager=wx.getUpdateManager();manager.onUpdateReady(()=>wx.showModal({title:'新版本已准备好',content:'当前进度已保存，是否重新打开？',success:(r:any)=>{if(r.confirm){this.store.persist();if(!this.store.saveFailed)manager.applyUpdate();else this.toast('进度还没保存好，请再试一次');}}}));}catch{}
    this.invalidate();if(this.store.notice)this.toast(this.store.notice);else this.welcome(firstVisit);
  }
  private welcome(first:boolean){if(!this.store.locked&&this.store.data.profile)this.toast(`${first?'欢迎':'欢迎回来，'}${systemNickname(this.store.data.profile.nickname)}`);}
  resize(){
    const oldPitch=this.screen==='levels'?this.levelPitch:undefined;
    this.footerAd.suspend();
    const info=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync();
    this.width=info.windowWidth;this.height=info.windowHeight;this.scale=Math.min(info.windowWidth/390,info.windowHeight/740);this.left=(info.windowWidth-390*this.scale)/2;this.H=info.windowHeight/this.scale;this.dpr=Math.min(info.pixelRatio||1,3);
    this.canvas.width=Math.round(info.windowWidth*this.dpr);this.canvas.height=Math.round(info.windowHeight*this.dpr);
    let capsuleBottom=0;try{capsuleBottom=wx.getMenuButtonBoundingClientRect().bottom;}catch{}
    this.top=Math.max((info.safeArea?.top||20)/this.scale+12,capsuleBottom/this.scale+12);
    this.bottom=this.H-Math.max(16,(info.windowHeight-(info.safeArea?.bottom||info.windowHeight))/this.scale+10);
    const size=Math.min(326,Math.max(190,this.bottom-this.top-300));
    this.boardRect={x:(390-size)/2,y:this.top+106,size};
    if(oldPitch&&oldPitch!==this.levelPitch)this.scroll=Math.min(this.maxScroll(),Math.round(this.scroll/oldPitch)*this.levelPitch);
  }
  invalidate(){if(this.hidden||this.frame)return;this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw();});}
  private point(x:number,y:number):Point{return {x:(x-this.left)/this.scale,y:y/this.scale};}
  private inside(p:Point,b:{x:number;y:number;w:number;h:number}){return p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;}
  private grid(){const cols=this.store.level().cols,cell=(298-8*(cols-1))/cols;return {cols,cell,pitch:cell+8};}
  private cell(p:Point){const b=this.boardRect,{cols,cell,pitch}=this.grid(),x=(p.x-b.x)*326/b.size-14,y=(p.y-b.y)*326/b.size-14;if(x<0||y<0||x>=298||y>=298||x%pitch>=cell||y%pitch>=cell)return -1;return Math.floor(y/pitch)*cols+Math.floor(x/pitch);}
  private targetAction(from:number,to:number,remote=true){return actionFor(this.store.level(),this.store.position(),from,to,remote);}
  private canTarget(from:number,to:number,remote=true){const l=this.store.level();return from>=0&&to>=0&&from!==to&&(adjacent(from,to,l.rows,l.cols)||this.targetAction(from,to,remote).kind==='magnet');}

  down(id:number,x:number,y:number){
    if(this.hidden)return;
    if(this.touch){this.cancelTouch();return;}const p=this.point(x,y);
    const button=[...this.buttons].reverse().find(b=>this.inside(p,b));
    if(this.rewardedAd.busy&&button?.id!=='cancel-ad')return;
    if(button){if(button.disabled)return;this.touch={id,start:p,point:p,kind:'button',button,dragged:false,scrollStart:this.scroll};this.invalidate();return;}
    if(this.modal)return;
    if(this.screen==='win'&&this.celebrationStart){this.celebrationStart=0;this.audio.stop();this.invalidate();return;}
    if(this.screen==='levels'&&p.y>this.top+85&&p.y<this.levelsBottom-20){this.touch={id,start:p,point:p,kind:'scroll',dragged:false,scrollStart:this.scroll};return;}
    if(this.screen!=='game'||Date.now()<this.lockUntil||this.dead)return;
    const index=this.cell(p);if(index<0)return;
    if(this.canTarget(this.selected,index)){this.target=index;}
    else if(this.store.board()[index]){if(this.store.position().kinds[index]==='ice'){this.toast('冰块不能移动，把其他数字送过来');return;}this.selected=index;this.target=-1;}
    else{this.selected=-1;this.invalidate();return;}
    this.touch={id,start:p,point:p,kind:'board',dragged:false,scrollStart:0};this.invalidate();
  }
  move(id:number,x:number,y:number){
    const t=this.touch;if(!t||t.id!==id)return;t.point=this.point(x,y);
    if(Math.hypot(t.point.x-t.start.x,t.point.y-t.start.y)>7)t.dragged=true;
    if(this.screen==='levels'&&!this.modal&&t.dragged){t.kind='scroll';this.scroll=Math.max(0,Math.min(this.maxScroll(),t.scrollStart+t.start.y-t.point.y));}
    if(t.kind==='board'){const i=this.cell(t.point);this.target=this.canTarget(this.selected,i,!t.dragged)?i:-1;}
    this.invalidate();
  }
  up(id:number,x:number,y:number){
    const t=this.touch;if(!t||t.id!==id)return;const p=this.point(x,y);this.touch=undefined;
    if(t.kind==='button'&&!t.dragged&&t.button&&this.inside(p,t.button)){t.button.fn();this.invalidate();return;}
    if(t.kind==='board'){
      const to=this.cell(p),from=this.selected;
      if(this.canTarget(from,to,!t.dragged)){const action=this.targetAction(from,to,!t.dragged);this.selected=-1;this.target=-1;this.commit(action);return;}
      if(t.dragged||to!==from){this.selected=-1;this.toast('只能移动到上下左右的相邻格');}this.target=-1;
    }
    this.invalidate();
  }
  cancelTouch(){this.touch=undefined;this.selected=-1;this.target=-1;this.invalidate();}
  private cancelAnalysis(){if(this.analysisTimer)clearTimeout(this.analysisTimer);this.analysisTimer=undefined;this.hints.cancel();this.hintBusy=false;}
  private clearPosition(){this.cancelAnalysis();this.rescue=undefined;this.hint=undefined;this.hintText='';this.dead=false;this.selected=-1;this.target=-1;}
  private cancelDailyRefresh(){if(this.dailyTimer)clearTimeout(this.dailyTimer);this.dailyTimer=undefined;}
  private scheduleDailyRefresh(){
    this.cancelDailyRefresh();if(this.hidden||this.screen!=='daily')return;
    this.dailyTimer=setTimeout(()=>{this.cancelTouch();this.scheduleDailyRefresh();this.invalidate();},untilNextDaily()+20);
    // Node preview/test processes should not stay alive until midnight.
    (this.dailyTimer as any).unref?.();
  }
  private navigate(screen:Screen){this.footerAd.leave();this.stopGuideTimer();this.guide=undefined;this.celebrationStart=0;this.audio.stop();this.cancelTouch();this.clearPosition();this.modal='';this.screen=screen;if(['home','levels','daily','finish'].includes(screen))this.store.leaveDaily();this.scheduleDailyRefresh();this.effect=undefined;this.lockUntil=0;this.invalidate();}
  openDaily(){this.navigate('daily');}
  startDaily(restart=false,date=this.store.today){
    if(this.store.locked){this.modal='storage';this.invalidate();return;}
    try{this.store.startDaily(restart,date);this.navigate('game');this.combo=0;this.result=undefined;this.openLessons();this.analyze();}catch(e){this.toast((e as Error).message);}
  }
  private restartGame(){
    if(this.screen!=='game'||this.rewardedAd.busy)return;
    const date=this.store.activeDailyDate;
    if(date&&date!==this.store.today){this.openDaily();this.toast('今日挑战已更新，可以开始新挑战');return;}
    if(!this.store.restartAllowed)return;
    if(!this.store.canRestart){this.watchFor('restart');return;}
    this.buttons=[];this.toastUntil=0;
    if(date)this.startDaily(true,date);
    else this.start(this.store.data.current,true);
  }
  start(id:number,restart=false){
    if(this.store.locked){this.modal='storage';this.invalidate();return;}
    try{
      this.store.start(id,restart);this.navigate('game');this.combo=0;this.result=undefined;
      this.openLessons();this.analyze();
    }catch(e){this.toast((e as Error).message);}
  }

  commit(move:Move){
    if(this.rewardedAd.busy||this.store.locked||this.screen!=='game'||this.modal||Date.now()<this.lockUntil||this.dead)return;
    try{
      const level=this.store.level(),previous=this.store.activeDailyDate?this.store.dailyEntry()?.best:this.store.data.progress[level.id],position=this.store.position(),before=position.board,description=actionDescription(level,position,move),result=this.store.move(move);
      const optimal=isOptimal(level,result.score);
      const learned=experienced(level,position,move,result.complete).filter(k=>this.store.data.tutorials?.[k]!=='learned');
      for(const k of learned)this.store.tutorial(k,'learned');if(learned.length)this.toast(lessons[learned[0]].success);this.clearPosition();this.combo=result.zero?this.combo+1:0;
      this.audio.play(result.complete?(optimal?'optimal':'win'):result.zero?'zero':before[move.to]?'subtract':'move',this.store.data.settings.sound,this.store.data.settings.vibration);
      if(result.complete){this.result=result.score;this.newRecord=!!result.record;this.screen='win';this.effect=undefined;this.lockUntil=0;this.celebrationDuration=isOptimal(level,previous)?700:1800;this.celebrationStart=optimal&&this.store.data.settings.motion?Date.now():0;this.toastUntil=0;}
      else{this.effect={index:move.to,time:Date.now(),zero:result.zero};this.lockUntil=Date.now()+(this.store.data.settings.motion?220:0);this.hintText=result.zero?(this.combo>1?`归零 × ${this.combo}，思路很顺！`:'刚刚好，归零！'):description;this.analyze();}
      this.invalidate();
    }catch(e){this.toast((e as Error).message);}
  }
  undo(){
    if(!this.rewardedAd.busy&&!this.store.locked&&this.store.undo())this.afterUndo();
  }
  private tapUndo(){
    if(this.screen!=='game'||this.modal||this.rewardedAd.busy)return;
    if(this.store.canUndo){this.undo();return;}
    if(this.canOfferUndo){this.watchFor('undo');return;}
    if(!this.store.moves().length)this.toast('还没有可撤销的操作');
    else if(this.store.saveFailed)this.toast('请先保存进度，再试一次');
    else if(this.dead)this.modal='dead';
    else this.toast('本局撤销次数已用完');
  }
  private afterUndo(){
    this.clearPosition();this.effect=undefined;this.lockUntil=0;this.combo=0;this.modal='';this.buttons=[];
    if(!this.hidden)this.analyze();
    if(this.canOfferUndo)this.toast('撤销次数已用完，点「撤销」看视频补 1 次');
    else this.toastUntil=0;
    this.invalidate();
  }
  private checkRescue(){
    const run=this.store.rewardedUndoRun;
    if(!run?.length||this.rescue||this.store.saveFailed)return;
    const last=run[run.length-1],level=this.store.level();
    // A late dead-end diagnosis can cover several bad moves. Only offer
    // one step back when the worker has proved that position is solvable.
    this.hints.request(level,replayLevel(level,run.slice(0,-1)),result=>{
      if(result.status!=='solved'||!this.dead||this.screen!=='game'||
        this.store.rewardedUndoRun!==run||run[run.length-1]!==last)return;
      this.rescue={run,last};
      this.rewardedAd.prepare();this.invalidate();
    });
  }
  // The player can ask for an undo without waiting for the solver or ad inventory.
  // In a confirmed dead end, still require proof that one step back is useful.
  private get canOfferUndo(){
    const run=this.store.rewardedUndoRun;
    if(!run||!this.rewardedAd.enabled||this.store.saveFailed)return false;
    return !this.dead||(this.rescue?.run===run&&this.rescue.last===run[run.length-1]);
  }
  private dismissModal(){
    if(this.rewardedAd.busy)return;
    this.modal=this.modal==='reset-all'?'settings':'';
    this.invalidate();
  }
  private watchFor(kind:Reward){
    const modal=this.modal,store=this.store;
    if(this.hidden||this.rewardedAd.busy||this.screen!=='game'||(modal&&modal!=='dead'))return;
    if(store.saveFailed||store.locked){this.toast('请先保存进度，再试一次');return;}
    if(kind==='undo'&&!this.canOfferUndo)return;
    if(kind==='guide'&&!store.level().solution?.length){this.toast('本关攻略暂不可用');return;}
    const moves=store.moves(),last=moves[moves.length-1];
    // Both campaign and daily restarts replace the move array, even at step zero.
    const current=()=>this.screen==='game'&&this.modal===modal&&store.moves()===moves&&
      moves[moves.length-1]===last&&(kind==='undo'?store.rewardedUndoRun===moves:
        !store.credits[kind]&&(kind!=='restart'||store.restartAllowed));
    if(!current())return;
    this.cancelTouch();this.cancelAnalysis();this.audio.stop();this.toastUntil=0;
    this.adTarget=kind;
    this.rewardedAd.watch(()=>current()&&!this.hidden,outcome=>{
      this.adTarget=undefined;
      if(!current()){
        if(kind==='restart'&&store.moves()===moves&&store.activeDailyDate&&store.activeDailyDate!==store.today)
          this.toast('挑战已跨日，往日棋局不能重开');
        return;
      }
      if(outcome==='completed'){
        const granted=kind==='undo'?store.grantRewardedUndo(moves,last):store.grantCredit(kind,moves,last);
        if(granted){
          this.buttons=[];
          if(kind==='undo'){
            this.modal='';this.rescue=undefined;
            if(this.dead)this.hintText='这个局面无法归零，试试撤销';
          }
          this.toast(rewardNames[kind]+'次数 +1，点击「'+rewardNames[kind]+'」使用');
        }
      }else if(outcome!=='cancelled'){
        this.toast(outcome==='skipped'?'未看完视频，'+rewardNames[kind]+'次数不变':'视频暂不可用，请稍后重试');
      }
      if(!this.hidden&&!this.dead)this.analyze();
      else if(!this.hidden&&this.dead&&!this.rescue)this.checkRescue();
      this.invalidate();
    });
  }
  private analyze(requested=false){
    this.cancelAnalysis();if(this.screen!=='game')return;const key=positionKey(this.store.position());
    this.hintBusy=requested;this.analysisTimer=setTimeout(()=>{
      this.analysisTimer=undefined;this.hints.request(this.store.level(),this.store.position(),result=>{
        if(this.screen!=='game'||positionKey(this.store.position())!==key)return;
        this.hintBusy=false;this.applyAnalysis(result,requested);this.invalidate();
      });
    },requested?0:180);
  }
  private applyAnalysis(result:SolveResult,requested:boolean){
    if(result.status==='unsolvable'){this.dead=true;this.hint=undefined;this.hintText=this.store.undosRemaining?'这个局面无法归零，试试撤销':'撤销次数已用完，试试重开';if(!this.modal)this.modal='dead';this.checkRescue();}
    else if(requested){if(result.status==='solved'){this.hint=result.moves[0];this.hintText=this.hint?.kind==='magnet'?'点击两个标记磁铁，隔空归零':'跟着箭头试试，提示不扣星';}else this.hintText='暂时未找到提示，你也可以继续试试';}
  }
  requestHint(){if(this.store.activeDailyDate||!isGuidedTutorial(this.store.level())||this.hintBusy||this.store.locked)return;this.hint=undefined;this.hintText='正在想下一步，你可以继续思考…';this.analyze(true);this.invalidate();}
  toast(message:string){this.toastText=message;this.toastUntil=Date.now()+2800;if(this.toastTimer)clearTimeout(this.toastTimer);this.toastTimer=setTimeout(()=>{this.toastText='';this.invalidate();},2850);this.invalidate();}
  private shareInfo(){
    const date=this.screen==='daily'?this.store.today:['game','guide','win'].includes(this.screen)?this.store.activeDailyDate:undefined;
    const level=date?dailyLevel(date).id:this.store.data.current,score=this.screen==='win'?this.result:this.screen==='daily'?this.store.dailyEntry()?.best:undefined;
    const optimal=!date&&isOptimal(levelRevision(level,score?.revision)??this.store.level(),score);
    const imageUrl=this.shareCover.create(this.background,level,score,date,optimal);
    if(date)return {title:score?`${date} 每日挑战，我用${score.steps}步获得${score.stars}星。`:`${date} 每日挑战，一起来归零。`,query:`mode=daily&date=${date}&level=${level}`,...(imageUrl?{imageUrl}:{})};
    return {title:score?(optimal?`归零第${level}关，${score.steps}步达成最优！你也来挑战。`:`归零第${level}关，我用了${score.steps}步。你呢？`):'归零：规则只有减法，难的是你先减谁。',query:`level=${level}`,...(imageUrl?{imageUrl}:{})};
  }
  private share(){try{wx.shareAppMessage({...this.shareInfo(),fail:()=>this.toast('暂时无法分享，请稍后重试')});}catch{this.toast('暂时无法分享');}}
  private button(id:string,label:string,x:number,y:number,w:number,h:number,fn:()=>void,options:{secondary?:boolean;disabled?:boolean;fontSize?:number;fill?:string;labelColor?:string;border?:string;inlineIcon?:string;subtitle?:string}={}){
    const c=this.ctx,pressed=this.touch?.button?.id===id&&!this.touch.dragged;
    panel(c,x,y+(pressed?2:0),w,h,options.disabled?'#d9e4ef':options.fill||(options.secondary?'rgba(255,255,255,.94)':pressed?'#219d7c':colors.green),16,!options.secondary);
    if(options.border&&!options.disabled){rounded(c,x+.75,y+(pressed?2:0)+.75,w-1.5,h-1.5,15.25);c.strokeStyle=options.border;c.lineWidth=1.5;c.stroke();}
    if(options.inlineIcon){
      const size=options.fontSize||16,ink=options.secondary?colors.ink:'#ffffff';c.font=`700 ${size}px sans-serif`;
      const width=c.measureText(label)?.width??label.length*size,center=x+w/2,start=center-(width+34)/2,labelY=y+h/2-(options.subtitle?12:0);
      if(['settings','calendar','share','play','pause','restart'].includes(options.inlineIcon))icon(c,options.inlineIcon,start+12,labelY,options.inlineIcon==='settings'?colors.muted:ink);
      else{const asset=this.homeArt[options.inlineIcon];if(asset?.width)c.drawImage(asset,start,labelY-12,24,24);}
      text(c,label,start+34,labelY,size,ink,700,'left');
      if(options.subtitle)text(c,options.subtitle,x+w/2,y+h/2+15,Math.max(15,14/this.scale),'#527197',600);
    }
    else text(c,label,x+w/2,y+h/2,options.fontSize||16,options.disabled?'#95a8be':options.labelColor||(options.secondary?colors.ink:'#ffffff'),700);
    this.buttons.push({id,x,y,w,h,fn,disabled:options.disabled});
  }
  private nav(title:string,back:()=>void,guide?:Walkthrough){
    const c=this.ctx,hit=guide?Math.max(44,44/this.scale):42;
    panel(c,22,this.top,42,40,'rgba(255,255,255,.84)',14);icon(c,'back',43,this.top+20);
    this.buttons.push({id:'back',x:guide?43-hit/2:22,y:guide?this.top+20-hit/2:this.top,w:Math.max(44,hit),h:hit,fn:back});
    text(c,title,195,this.top+20,19,colors.ink,750);
    if(guide){
      panel(c,310,this.top,58,40,'rgba(255,255,255,.94)',14);
      text(c,guide.speed+'×',339,this.top+20,16,colors.ink,700);
      this.buttons.push({id:'guide-speed',x:310,y:this.top+20-hit/2,w:58,h:hit,fn:()=>guide.cycleSpeed()});
      return;
    }
    panel(c,326,this.top,42,40,'rgba(255,255,255,.84)',14);icon(c,'settings',347,this.top+20);this.buttons.push({id:'settings',x:324,y:this.top,w:44,h:42,fn:()=>{this.cancelTouch();this.modal='settings';this.invalidate();}});}
  private retrySave(){
    const wasLocked=this.store.locked;this.store.retrySave();
    if(!this.store.saveFailed&&!this.store.locked){
      if(wasLocked){this.store.ensureProfile();this.navigate('home');this.result=undefined;this.newRecord=false;this.combo=0;this.scroll=0;}
      this.toast(this.store.saveFailed?'请腾出一点设备空间，再试一次':'进度已保存在这台设备上');
    }else this.toast(this.store.locked?'暂时无法完成，请重新打开游戏再试':'请腾出一点设备空间，再试一次');
    this.invalidate();
  }
  private status(y:number){
    if(!this.store.saveFailed)return;
    text(this.ctx,'进度还没保存好 · 点这里再试',195,y,12,'#ad573b');
    this.buttons.push({id:'save-status',x:80,y:y-18,w:230,h:36,fn:()=>{this.modal='storage';this.invalidate();}});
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
  private get footer(){
    if(this.screen==='levels')return footerSlot('levels',this.width,this.scale,this.top,this.bottom);
    if(this.screen!=='win'||this.store.saveFailed)return;
    const date=this.store.activeDailyDate;
    if(!date&&isOptimal(this.store.level(),this.result??this.store.data.progress[this.store.data.current]))return;
    return footerSlot(date?'daily-win':'win',this.width,this.scale,this.top,this.bottom);
  }
  private get levelsBottom(){return this.footer?.contentBottom??this.bottom;}
  private canShowFooter(){
    return !this.hidden&&!this.modal&&!this.store.locked&&!this.store.saveFailed&&!this.rewardedAd.busy;
  }
  draw(){
    const c=this.ctx;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.fillStyle='#e3eff7';c.fillRect(0,0,this.width,this.height);c.setTransform(this.dpr*this.scale,0,0,this.dpr*this.scale,this.left*this.dpr,0);c.clearRect(0,0,390,this.H);this.buttons=[];
    const gradient=c.createLinearGradient(0,0,0,this.H);gradient.addColorStop(0,'#c9e8ff');gradient.addColorStop(1,'#e8f4e6');c.fillStyle=gradient;c.fillRect(0,0,390,this.H);
    if(this.background?.width){const ratio=Math.max(390/this.background.width,this.H/this.background.height);const w=this.background.width*ratio,h=this.background.height*ratio;c.drawImage(this.background,(390-w)/2,(this.H-h)/2,w,h);}
    c.fillStyle='rgba(242,248,255,.18)';c.fillRect(0,0,390,this.H);
    const slot=this.footer;
    if(this.screen==='home')this.drawHome();else if(this.screen==='daily')this.drawDaily();else if(this.screen==='levels')this.drawLevels();else if(this.screen==='game')this.drawGame();else if(this.screen==='guide'&&this.guide)this.drawGuide(this.guide);else if(this.screen==='win')this.drawWin(slot?.contentBottom??this.bottom);else this.drawFinish();
    if(this.store.locked)this.modal='storage';
    if(this.modal)this.drawModal();
    const toast=!!this.toastText&&Date.now()<this.toastUntil;
    if(slot&&this.canShowFooter()&&(!toast||this.screen==='levels')){
      this.footerAd.display(slot,()=>this.canShowFooter()&&(this.screen==='levels'||!this.toastText||Date.now()>=this.toastUntil));
    }else this.footerAd.suspend();
    if(toast){
      const compact=this.screen==='game'&&this.bottom-(this.boardRect.y+this.boardRect.size+144)<60;
      const h=compact?34:43,y=slot&&this.screen==='levels'&&!this.modal?this.top+44:this.bottom-h-(compact?4:10);
      panel(c,25,y,340,h,'rgba(25,61,118,.95)',14);text(c,this.toastText,195,y+h/2,13,'#fff');
    }
  }
  private drawHome(){
    const c=this.ctx,available=this.bottom-this.top,utilityH=Math.max(52,44/this.scale);
    const dailyH=utilityH;
    const footerH=this.store.saveFailed?utilityH+14:40;
    const y=Math.min(this.top+available*.2,this.bottom-footerH-278-28-utilityH*2-dailyH);
    const title='数字归零挑战';c.font='800 44px sans-serif';
    const titleWidth=c.measureText(title)?.width||264;
    text(c,title,195,y,Math.min(44,310/titleWidth*44),colors.ink,800);
    text(c,'规则只有减法，难的是你先减谁。',195,y+45,15,colors.muted);
    const tileY=y+85;tile(c,5,63,tileY,66);text(c,'−',147,tileY+33,26,colors.muted,700);tile(c,2,165,tileY,66);text(c,'=',250,tileY+33,23,colors.muted,700);tile(c,3,270,tileY+3,60);
    const startY=y+278;
    this.drawAchievement(40,startY-89,this.store.completed,levels.length,'已过关');
    this.drawAchievement(202,startY-89,this.store.totalStars,levels.length*3,'已收集',true);
    const id=this.store.data.runs[this.store.data.current]?this.store.data.current:this.store.unlocked;
    this.button('continue',this.store.completed===levels.length?'再来一局':this.store.completed||this.store.moves(this.store.data.current).length?`继续 · 第 ${id} 关`:'开始归零',40,startY,310,utilityH,()=>this.start(id),{fontSize:20,fill:'#50b695',inlineIcon:'home-play'});
    this.button('daily','每日挑战',40,startY+utilityH+14,310,dailyH,()=>this.openDaily(),{secondary:true,fontSize:17,inlineIcon:'calendar'});
    const utilityY=startY+utilityH+dailyH+28;
    this.button('levels','选择关卡',40,utilityY,148,utilityH,()=>this.openLevels(this.store.unlocked),{secondary:true,fontSize:17,inlineIcon:'home-levels'});
    this.button('settings','设置',202,utilityY,148,utilityH,()=>{this.modal='settings';this.invalidate();},{secondary:true,fontSize:17,inlineIcon:'settings'});
    if(this.store.saveFailed)this.button('save-status','进度还没保存好 · 点击重试',40,this.bottom-utilityH,310,utilityH,()=>{this.modal='storage';this.invalidate();},{secondary:true,fontSize:13,labelColor:'#ad573b'});
  }
  private drawDaily(){
    const c=this.ctx,date=this.store.today,level=dailyLevel(date),entry=this.store.dailyEntry(date),best=entry?.best;
    this.nav('每日挑战',()=>this.navigate('home'));
    const available=this.bottom-this.top,y=this.top+Math.max(68,(available-520)/2),buttonH=Math.max(54,44/this.scale);
    text(c,dailyDateLabel(date),195,y,17,colors.ink,650);
    text(c,level.title,195,y+56,28,colors.ink,800);
    if(best){
      this.drawDailyStars(y+135,best.stars);
      text(c,'今日已完成',195,y+219,28,colors.ink,800);
      const check=this.homeArt['achievement-check'];if(check?.width)c.drawImage(check,76,y+205,28,28);
      panel(c,40,y+253,310,60,'#fff4d3',18);
      text(c,`${best.steps} 步归零`,195,y+283,32,colors.ink,800);
      text(c,'今日最佳',195,y+339,15,colors.muted,600);
    }else{
      const indices=level.board.map((value,i)=>value?i:-1).filter(i=>i>=0);
      const magnets=level.magnets??[],a=magnets[magnets.length-1]??indices[0],b=level.ice?.[0]??indices.find(i=>i!==a)!;
      numberTile(c,level.board[a],level.magnets?.includes(a)?'magnet':level.ice?.includes(a)?'ice':'normal',105,y+91,80);
      numberTile(c,level.board[b],level.ice?.includes(b)?'ice':level.magnets?.includes(b)?'magnet':'normal',205,y+91,80);
      panel(c,70,y+201,250,38,'#fff4d3',18);text(c,`${targetLabel(level)} ${level.optimalSteps} 步`,195,y+220,17,colors.ink,700);
      text(c,'今日未完成',195,y+287,28,colors.ink,800);text(c,'归零后，记录今天的成绩。',195,y+326,15,colors.muted);
    }
    const actionY=y+370;
    this.button('daily-start',entry?.run!==undefined?'继续挑战':best?'再挑战一次':'开始挑战',40,actionY,310,buttonH,()=>this.startDaily(),{fontSize:20,inlineIcon:'home-play'});
    const pending=this.store.pendingDailyDate;
    if(this.store.saveFailed)this.button('save-status','进度还没保存好 · 点击重试',40,actionY+buttonH+14,310,buttonH,()=>{this.modal='storage';this.invalidate();},{secondary:true,fontSize:13,labelColor:'#ad573b'});
    else{
      if(best)this.button('daily-share','分享成绩',pending?202:40,actionY+buttonH+14,pending?148:310,buttonH,()=>this.share(),{secondary:true,fontSize:17,inlineIcon:'share'});
      if(pending)this.button('daily-resume',best?'继续往日挑战':'继续往日未完成挑战',40,actionY+buttonH+14,best?148:310,buttonH,()=>{const previous=this.store.pendingDailyDate;if(previous)this.startDaily(false,previous);},{secondary:true,fontSize:15});
      if(!best&&!pending)text(c,'点选或拖动相邻数字，相减归零',195,actionY+buttonH+39,13,colors.muted);
      if(best&&actionY+2*buttonH+60<this.bottom)text(c,'明天再来，挑战继续',195,actionY+2*buttonH+45,13,colors.muted);
    }
  }
  private drawDailyStars(y:number,count:number){
    const asset=this.homeArt['achievement-star'];
    for(let i=0;i<3;i++){
      const x=125+i*70,r=i===1?36:30;
      if(i<count&&asset?.width)this.ctx.drawImage(asset,x-r,y-r,r*2,r*2);
      else star(this.ctx,x,y,r,i<count);
    }
  }
  private openLevels(id:number){
    this.navigate('levels');
    this.scroll=Math.min(Math.floor((id-1)/4)*this.levelPitch,this.maxScroll());
  }
  private get levelPitch(){
    if(!this.footer)return 92;
    // Fit full rows above the footer on entry rather than clipping the next row.
    const space=this.levelsBottom-this.top-127;
    return space/Math.round(space/92);
  }
  private maxScroll(){return Math.max(0,Math.ceil(levels.length/4)*this.levelPitch-(this.levelsBottom-this.top-127));}
  private drawLevels(){
    const c=this.ctx;this.nav('选 择 关 卡',()=>this.navigate('home'));text(c,`${this.store.completed} 关完成 · 已收集 ${this.store.totalStars} 颗星`,195,this.top+66,14,colors.muted);
    this.scroll=Math.min(this.scroll,this.maxScroll());
    const pitch=this.levelPitch,h=Math.min(78,pitch-8),inset=this.footer?(pitch-h)/2:0;
    const y0=this.top+92,end=this.levelsBottom-35;c.save();c.beginPath();c.rect(16,y0,358,end-y0);c.clip();
    for(let i=0;i<levels.length;i++){
      const level=levels[i],x=25+(i%4)*88,y=y0+Math.floor(i/4)*pitch+inset-this.scroll;if(y+h<y0||y>end)continue;
      const unlocked=level.id<=this.store.unlocked,score=this.store.data.progress[level.id],optimal=isOptimal(level,score),current=!score&&level.id===this.store.unlocked;
      panel(c,x,y,76,h,current?'#e5faf0':score?'#fffdf7':'rgba(234,241,248,.88)',17,unlocked);
      rounded(c,x+1,y+1,74,h-2,16);c.strokeStyle=current?'#29ad86':optimal?'#d9a83b':score?'#ecdcb4':'#dce6ef';c.lineWidth=current||optimal?2:1;c.stroke();
      // Every state shares one number baseline, size and weight, including three-digit levels.
      text(c,String(level.id).padStart(2,'0'),x+38,y+28,28,current?'#167558':score?colors.ink:'#8599b1',700);
      if(score){
        panel(c,x+10,y+48,56,22,'#fff3d5',11);
        if(optimal)text(c,'最优',x+38,y+59,12,'#946314',700);else for(let n=0;n<3;n++)star(c,x+22+n*16,y+59,6,n<score.stars);
      }else if(current){
        panel(c,x+10,y+48,56,22,'#22876b',11);
        text(c,this.store.moves(level.id).length?'继续':'开始',x+33,y+59,11,'#ffffff',600);
        c.beginPath();c.moveTo(x+49,y+55);c.lineTo(x+54,y+59);c.lineTo(x+49,y+63);c.closePath();c.fillStyle='#ffffff';c.fill();
      }else{
        c.save();c.translate(x+21,y+58);c.scale(.45,.45);icon(c,'lock',0,0,'#8396ad');c.restore();
        text(c,'未解锁',x+31,y+59,10,'#7a8fa7',500,'left');
      }
      if(y>=y0&&y+h<=end)this.buttons.push({id:`level-${level.id}`,x,y,w:76,h,fn:()=>unlocked?this.start(level.id):this.toast(`先通关第 ${level.id-1} 关，即可解锁本关`)});
    }c.restore();
    text(c,'上下滑动查看 · 通关即可解锁下一关',195,this.levelsBottom-10,12,colors.muted);
  }
  private drawBoard(position:Position,guide?:Walkthrough){
    const c=this.ctx,l=this.store.level(),board=position.board,b=this.boardRect,date=this.store.activeDailyDate;
    const step=guide?.current,motion=this.store.data.settings.motion,travel=guide?.travel??0;
    const sliding=step&&step.move.kind!=='magnet'&&motion&&travel>0&&travel<1;
    // Keep the grid origin identical for rendering, touch input and walkthroughs.
    const header=guide?0:34;
    panel(c,b.x,b.y-header,b.size,b.size+header,'#f5f8fd',25,true);
    if(!guide){
      const y=b.y-header+24,count=this.store.moves().length;
      const spark=this.homeArt['achievement-star'];
      if(spark?.width)c.drawImage(spark,b.x+14,y-12,24,24);
      else star(c,b.x+26,y,9,true);
      text(c,`${l.optimalProven?'最优':'目标'} ${l.optimalSteps} 步`,b.x+43,y,15,'#486487',600,'left');
      text(c,`已走 ${count} 步`,b.x+b.size-19,y,16,count>l.optimalSteps?'#ad5725':colors.ink,700,'right');
    }
    c.save();c.translate(b.x,b.y);c.scale(b.size/326,b.size/326);
    const {cols,cell,pitch}=this.grid();
    for(let i=0;i<board.length;i++){
      const x=14+i%cols*pitch,y=14+Math.floor(i/cols)*pitch;
      panel(c,x,y,cell,cell,'#dce6f2',Math.min(20,cell*.2));
      const portalIndex=l.portals?.findIndex(pair=>pair.includes(i))??-1;
      terrain(c,!!l.stones?.includes(i),portalIndex>=0?String.fromCharCode(65+portalIndex):undefined,x,y,cell);
      const gate=l.gates?.findIndex(g=>g.door===i)??-1,sw=l.gates?.findIndex(g=>g.switch===i)??-1,arrow=l.arrows?.find(a=>a.cell===i),bridge=!!l.bridges?.includes(i);
      if(gate>=0)mechanism(c,'gate',gate?'Ⅱ':'Ⅰ',!!position.openGates?.includes(gate),x,y,cell);
      if(sw>=0)mechanism(c,'switch',sw?'Ⅱ':'Ⅰ',!!position.openGates?.includes(sw),x,y,cell);
      if(arrow)mechanism(c,'arrow',arrow.direction,false,x,y,cell);
      if(bridge)mechanism(c,'bridge','',!!position.collapsedBridges?.includes(i),x,y,cell);
      if(!guide&&this.canTarget(this.selected,i)){rounded(c,x+1,y+1,cell-2,cell-2,14);c.setLineDash([5,5]);c.lineWidth=2;c.strokeStyle='#73a9d5';c.stroke();c.setLineDash([]);}
      if(board[i]&&!(sliding&&i===step?.move.from)&&!(this.touch?.kind==='board'&&this.touch.dragged&&i===this.selected)){
        numberTile(c,board[i],position.kinds[i],x,y,cell);
        if(arrow)groundBadge(c,'arrow',arrow.direction,x,y,cell);
        if(bridge)groundBadge(c,'bridge','',x,y,cell);
        if(sw>=0||gate>=0)groundBadge(c,sw>=0?'switch':'gate',(sw>=0?sw:gate)?'Ⅱ':'Ⅰ',x,y,cell);
        if(portalIndex>=0){panel(c,x+cell-23,y+4,19,19,'#eef0ff',5);text(c,String.fromCharCode(65+portalIndex),x+cell-13,y+14,12,'#5371c8',800);}
      }
      if(step&&i!==step.move.from&&i!==step.move.to&&i!==step.landing){
        panel(c,x-1,y-1,cell+2,cell+2,'rgba(245,248,253,.54)',cell*.2);
      }
      if(!guide&&(i===this.selected||i===this.target||!date&&isGuidedTutorial(l)&&(i===this.hint?.from||i===this.hint?.to))){rounded(c,x-2,y-2,cell+4,cell+4,16);c.strokeStyle=i===this.selected?'#ffffff':'#22ac86';c.lineWidth=3;c.stroke();}
    }
    if(step)drawGuideMove(c,step,travel,motion,cols,cell,pitch);
    c.restore();
  }
  private drawGame(){
    const c=this.ctx,l=this.store.level(),position=this.store.position(),board=position.board,b=this.boardRect,date=this.store.activeDailyDate;this.nav(date?'每日挑战':`第 ${String(l.id).padStart(2,'0')} 关`,()=>date?this.openDaily():this.navigate('home'));
    const count=this.store.moves().length,over=count>l.optimalSteps;
    const {cols,cell,pitch}=this.grid();
    this.drawBoard(position);
    c.save();c.translate(b.x,b.y);c.scale(b.size/326,b.size/326);
    // Only the first two campaign levels show automatic hints on the live board.
    const guide=campaignGuide(l,position,!!date);
    const hint=date||!isGuidedTutorial(l)?undefined:this.hint||guide;
    if(hint&&(!this.touch?.dragged)){
      const center=(i:number)=>({x:14+cell/2+i%cols*pitch,y:14+cell/2+Math.floor(i/cols)*pitch});
      const a=center(hint.from),z=center(hint.to);
      if(hint.kind==='magnet'){
        c.save();c.setLineDash([3,5]);c.strokeStyle='#ae7d9b';c.lineWidth=2;c.beginPath();const distance=Math.hypot(z.x-a.x,z.y-a.y),inset=Math.min(.42,cell*.6/distance);c.moveTo(a.x+(z.x-a.x)*inset,a.y+(z.y-a.y)*inset);c.lineTo(z.x-(z.x-a.x)*inset,z.y-(z.y-a.y)*inset);c.stroke();c.restore();
        for(const [i,p] of [a,z].entries()){panel(c,p.x-12,p.y-cell*.48,24,24,i===0&&this.selected===hint.from?'#779ca0':'#925d78',12);text(c,String(i+1),p.x,p.y-cell*.48+12,14,'#fff',800);}
      }
      else{c.save();c.translate((a.x+z.x)/2,(a.y+z.y)/2);c.rotate(Math.atan2(z.y-a.y,z.x-a.x));c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.moveTo(6,-8);c.lineTo(14,0);c.lineTo(6,8);c.lineCap='round';c.lineWidth=8;c.strokeStyle='#fff';c.stroke();c.lineWidth=4;c.strokeStyle='#248c75';c.stroke();c.restore();}
    }
    if(this.touch?.kind==='board'&&this.touch.dragged&&this.selected>=0){const x=(this.touch.point.x-b.x)*326/b.size-cell/2,y=(this.touch.point.y-b.y)*326/b.size-cell/2;numberTile(c,board[this.selected],position.kinds[this.selected],x,y,cell);}
    if(this.effect?.zero&&this.store.data.settings.motion){const p=(Date.now()-this.effect.time)/350;if(p<1){const x=14+cell/2+this.effect.index%cols*pitch,y=14+cell/2+Math.floor(this.effect.index/cols)*pitch;c.save();c.globalAlpha=1-p;text(c,'0',x,y,cell*.5,colors.green,800);c.restore();this.invalidate();}}
    c.restore();
    const y=b.y+b.size,offer=this.canOfferUndo;
    let message=this.dead?this.hintText:guide?`引导 ${this.store.moves().length+1}：${actionDescription(l,position,guide)}`:this.hintText||l.lesson||'让棋盘上的所有数字归零';
    if(this.selected>=0&&this.target>=0)message=actionDescription(l,position,this.targetAction(this.selected,this.target,!this.touch?.dragged));
    if(!this.dead&&this.selected<0&&over)message=`已超${l.optimalProven?'最优':'目标'} ${count-l.optimalSteps} 步，仍可继续通关`;
    const kinds=mechanicsFor(l);
    const expired=!!date&&date!==this.store.today;
    if(!this.modal&&this.rewardedAd.slow){
      this.drawAdLoading(y+40);
    }else if(this.modal!=='dead'){
      const detail=this.dead?(this.store.canUndo?'撤销一步，换个顺序':expired?'可以挑战今日题':'试试重开，换个顺序'):kinds.length?l.title:`${l.title} · 拖动或点选相邻格`;
      text(c,this.dead&&offer?'看完视频可增加 1 次撤销':message,195,y+30,message.length>24?12:14,this.dead?'#a94f3f':colors.ink,650);
      text(c,this.dead&&offer?(this.store.canRestart?'也可以重开本关':'看完视频也可增加 1 次重开'):detail,195,y+54,12,colors.muted);
    }
    const {guide:guides,restart:restarts}=this.store.credits;
    const tool=(index:number,style:Tool,action:()=>void)=>{
      const gap=8,w=(326-3*gap)/4,x=32+(w+gap)*index,top=y+79,h=65;
      const pressed=this.touch?.button?.id===style.id&&!this.touch.dragged;
      drawTool(c,x,top,w,h,style,pressed);
      const button:Button={id:style.id,x,y:top,w,h,disabled:style.disabled,offersVideo:style.offer,fn:()=>{
        // An earlier touch must not spend a newly granted credit or open a video after a redraw.
        const current=this.buttons.find(b=>b.id===style.id);
        if(current&&!current.disabled&&current.offersVideo===style.offer)action();
      }};
      this.buttons.push(button);
    };
    tool(0,{id:'mechanic-help',label:'机关图鉴',disabled:!kinds.length},()=>this.openLessons(true));
    tool(1,{id:'guide',label:'攻略',count:guides,offer:!guides},()=>this.openGuide());
    tool(2,{id:'undo',label:'撤销',count:this.store.undosRemaining,offer},()=>this.tapUndo());
    tool(3,{id:'restart',label:expired?'今日题':'重开',count:expired?undefined:restarts,
      offer:!expired&&!restarts,disabled:!expired&&!this.store.restartAllowed},()=>{
      if(this.modal||this.screen!=='game'||this.rewardedAd.busy)return;
      if(expired||!this.store.canRestart)this.restartGame();
      else{this.toastUntil=0;this.modal='restart';}
      this.invalidate();
    });
    this.status(y+189);
  }
  private openGuide(){
    if(this.screen!=='game'||this.modal||this.rewardedAd.busy)return;
    if(!this.store.credits.guide){this.watchFor('guide');return;}
    let guide:Walkthrough;
    try{guide=new Walkthrough(this.store.level());}
    catch{this.toast('本关攻略暂不可用');return;}
    if(!this.store.useGuide())return;
    this.guide=guide;this.buttons=[];
    this.cancelTouch();this.cancelAnalysis();this.audio.stop();
    this.screen='guide';this.toastUntil=0;this.effect=undefined;this.invalidate();
  }
  private stopGuideTimer(){
    if(this.guideTimer!==undefined)clearTimeout(this.guideTimer);
    this.guideTimer=undefined;
  }
  private closeGuide(){
    this.stopGuideTimer();this.cancelTouch();this.guide=undefined;this.screen='game';
    if(!this.dead)this.analyze();else this.checkRescue();
    this.invalidate();
  }
  private drawGuide(guide:Walkthrough){
    this.stopGuideTimer();guide.tick();
    const c=this.ctx,l=this.store.level(),b=this.boardRect,step=guide.current,total=guide.steps.length;
    const title=this.store.activeDailyDate?'每日挑战':`第 ${String(l.id).padStart(2,'0')} 关`;
    this.nav(title+' · 攻略',()=>this.closeGuide(),guide);
    panel(c,32,this.top+51,326,50,'rgba(255,255,255,.94)',14);
    text(c,`第 ${Math.min(guide.index+1,total)} / ${total} 步`,48,this.top+68,16,colors.ink,750,'left');
    const state=!step?'演示完成':!guide.playing?'已暂停':l.optimalProven?'最优解演示':'通关演示';
    text(c,state,342,this.top+68,13,'#12745e',650,'right');
    const pitch=297/total;
    for(let i=0;i<total;i++){
      panel(c,48+i*pitch,this.top+84,pitch-3,6,i<guide.index?colors.green:i===guide.index?'#168468':'#dce6f2',3);
    }
    this.drawBoard(guide.position,guide);
    const y=b.y+b.size,h=58;
    text(c,step?.instruction??`${total} 步，全部归零！`,195,y+25,18,colors.ink,750);
    text(c,step?.result??'演示已结束，回到棋局试一试吧',195,y+49,14,colors.muted,600);
    this.button('guide-prev','上一步',32,y+70,90,h,()=>guide.seek(guide.index-1),{secondary:true,disabled:guide.index===0});
    this.button('guide-toggle',!step?'重播':guide.playing?'暂停':'播放',132,y+70,126,h,()=>guide.toggle(),
      {inlineIcon:!step?'restart':guide.playing?'pause':'play',fill:'#168468'});
    this.button('guide-next','下一步',268,y+70,90,h,()=>guide.seek(guide.index+1),{secondary:true,disabled:!step});
    this.button('guide-return',`返回棋局 · 已走 ${this.store.moves().length} 步`,32,y+136,326,h,()=>this.closeGuide(),{secondary:true});
    if(guide.playing){
      const delay=guide.nextFrameDelay(this.store.data.settings.motion);
      if(delay)this.guideTimer=setTimeout(()=>this.invalidate(),delay);
      else this.invalidate();
    }
  }
  private drawOptimalWin(l:typeof levels[number],r:Score){
    const c=this.ctx,h=Math.max(46,44/this.scale),space=this.bottom-this.top,compact=space<650;
    // Reserve fixed-size touch targets first; scale only the celebratory artwork on short screens.
    const nextY=this.bottom-h*(compact?2:3)-24-(this.store.saveFailed?h+8:0),contentTop=this.top+(compact?58:80),contentH=nextY-contentTop-16;
    this.nav(`第 ${String(l.id).padStart(2,'0')} 关`,()=>this.navigate('home'));
    text(c,'最优解达成！',195,contentTop+19,compact?30:36,colors.ink,800);
    text(c,'一步不多，刚好归零',195,contentTop+54,17,colors.ink,650);
    const artSize=Math.min(300,contentH-160),artTop=contentTop+61,asset=this.homeArt['optimal-medal'];
    const elapsed=this.celebrationStart?Date.now()-this.celebrationStart:Infinity,animated=this.store.data.settings.motion&&elapsed<this.celebrationDuration;
    const pop=animated?1+Math.sin(Math.min(1,elapsed/420)*Math.PI)*.08:1;
    if(asset?.width)c.drawImage(asset,195-artSize*pop/2,artTop+(artSize-artSize*pop)/2,artSize*pop,artSize*pop);
    else this.drawDailyStars(artTop+artSize/2,3);
    const starsY=artTop+artSize-12;this.drawDailyStarsSmall(starsY);
    text(c,`${r.steps} 步`,195,starsY+46,compact?38:44,colors.ink,800);
    text(c,`本关最优 ${l.optimalSteps} 步 · 已达成`,195,starsY+80,16,colors.ink,600);
    if(animated){
      const spark=this.homeArt['achievement-star'],t=elapsed/this.celebrationDuration;
      c.save();c.globalAlpha=Math.max(0,1-t);
      if(spark?.width)for(let i=0;i<16;i++){
        const a=i*Math.PI*2/16,radius=38+t*160,x=195+Math.cos(a)*radius,y=artTop+artSize*.52+Math.sin(a)*radius*.65+t*t*32,size=8+i%3*3;
        c.save();c.translate(x,y);c.rotate(a+t*4);c.drawImage(spark,-size/2,-size/2,size,size);c.restore();
      }c.restore();this.invalidate();
    }
    this.button('next',l.id===levels.length?'查看通关纪念':'挑战下一关',40,nextY,310,Math.max(54,h),()=>l.id===levels.length?this.navigate('finish'):this.start(l.id+1),{fontSize:20});
    if(compact){
      this.button('share','分享最优战绩',40,nextY+h+8,170,h,()=>this.share(),{secondary:true,fontSize:15});
      this.button('replay','再玩一次',222,nextY+h+8,128,h,()=>this.start(l.id,true),{secondary:true,fontSize:15});
    }else{
      this.textButton('share','分享最优战绩',nextY+Math.max(54,h)+8,h,()=>this.share(),colors.ink);
      this.textButton('replay','再玩一次',nextY+h*2+16,h,()=>this.start(l.id,true),colors.muted);
    }
    if(this.store.saveFailed)this.button('save-status','进度还没保存好 · 点击重试',40,this.bottom-h,310,h,()=>{this.modal='storage';this.invalidate();},{secondary:true,fontSize:13,labelColor:'#ad573b'});
  }
  private textButton(id:string,label:string,y:number,h:number,fn:()=>void,color:string){text(this.ctx,label,195,y+h/2,17,color,650);this.buttons.push({id,x:40,y,w:310,h,fn});}
  private drawDailyStarsSmall(y:number){const asset=this.homeArt['achievement-star'];for(let i=0;i<3;i++){if(asset?.width)this.ctx.drawImage(asset,128+i*48,y-19,38,38);else star(this.ctx,147+i*48,y,16,true);}}
  private drawWin(bottom:number){
    if(this.store.activeDailyDate){this.drawDailyWin(bottom);return;}
    const c=this.ctx,r=this.result||this.store.data.progress[this.store.data.current],l=levelRevision(this.store.data.current,r?.revision)??this.store.level(),y=this.top+Math.max(12,(bottom-this.top-500)/2);
    if(isOptimal(l,r)){this.drawOptimalWin(l,r!);return;}
    this.nav('归零成功',()=>this.navigate('home'));panel(c,30,y+60,330,286,'rgba(255,255,255,.94)',26,true);
    text(c,l.id===levels.length?'百关完成 · 这一程归零了':this.newRecord?'新的最佳纪录！':'顺利归零！',195,y+97,19,colors.ink,750);
    for(let i=0;i<3;i++)star(c,125+i*70,y+158,i===1?30:25,i<(r?.stars||0));
    text(c,`${r?.steps??0} 步归零`,195,y+221,32,colors.ink,800);text(c,`${targetLabel(l)} ${l.optimalSteps} 步`,195,y+264,17,colors.ink,700);
    text(c,`比${l.optimalProven?'最优':'目标'}多 ${Math.max(0,(r?.steps??0)-l.optimalSteps)} 步，再试一次？`,195,y+304,14,colors.muted);
    this.button('next',l.id===levels.length?'查看通关纪念':'下一关',40,y+367,310,54,()=>l.id===levels.length?this.navigate('finish'):this.start(l.id+1));
    this.button('replay',`再挑战 ${l.optimalSteps} 步`,40,y+435,148,46,()=>this.start(l.id,true),{secondary:true});this.button('share','分享成绩',202,y+435,148,46,()=>this.share(),{secondary:true});this.status(y+510);
  }
  private drawDailyWin(bottom:number){
    const c=this.ctx,date=this.store.activeDailyDate!,level=dailyLevel(date),score=this.result??this.store.dailyEntry(date)?.best,best=this.store.dailyEntry(date)?.best;
    const y=this.top+Math.max(60,(bottom-this.top-490)/2),h=Math.max(54,44/this.scale);
    this.nav('每日挑战',()=>this.openDaily());text(c,dailyDateLabel(date),195,y,16,colors.muted);
    this.drawDailyStars(y+76,score?.stars??0);
    text(c,date===this.store.today?'今日挑战完成':'挑战完成',195,y+157,28,colors.ink,800);
    text(c,`${score?.steps??0} 步归零`,195,y+219,34,colors.ink,800);
    text(c,`挑战目标 ${level.optimalSteps} 步${score&&score.steps<=level.optimalSteps?' · 已达成':''}`,195,y+263,17,colors.muted,600);text(c,`当日最佳 ${best?.steps??'—'} 步`,195,y+300,15,colors.muted);
    this.button('daily-home','返回挑战首页',40,y+350,310,h,()=>this.openDaily());
    this.button('daily-replay',date===this.store.today?'再试一次':'挑战今日题',40,y+364+h,148,h,()=>this.startDaily(),{secondary:true});
    if(this.store.saveFailed)this.button('save-status','重试保存',202,y+364+h,148,h,()=>{this.modal='storage';this.invalidate();},{secondary:true,labelColor:'#ad573b'});
    else this.button('share','分享成绩',202,y+364+h,148,h,()=>this.share(),{secondary:true});
  }
  private drawFinish(){
    const c=this.ctx,y=this.top+Math.max(80,(this.bottom-this.top-410)/2);this.nav('这一程，归零了',()=>this.navigate('home'));
    panel(c,30,y,330,280,'rgba(255,255,255,.94)',26,true);text(c,String(levels.length),195,y+67,76,colors.ink,800);text(c,'关卡全部完成',195,y+133,22,colors.ink,750);for(let i=0;i<3;i++)star(c,155+i*40,y+188,17,true);text(c,`收集了 ${this.store.totalStars} / ${levels.length*3} 颗星`,195,y+234,16,colors.muted);
    this.button('all-levels','重玩关卡，挑战最优',40,y+307,310,54,()=>{this.scroll=0;this.navigate('levels');});this.button('home','返回首页',40,y+375,310,46,()=>this.navigate('home'),{secondary:true});
  }
  private resetProgress(){
    if(this.modal!=='reset-all'||this.store.locked)return;
    this.cancelTouch();this.cancelAnalysis();this.audio.stop();
    try{this.store.reset();this.navigate('home');this.result=undefined;this.newRecord=false;this.combo=0;this.scroll=0;this.toast('全部进度已重置');}
    catch{this.modal='storage';this.toast('本机重置尚未完成，请重试保存');}
    this.invalidate();
  }
  private drawResetModal(y:number){
    const c=this.ctx;panel(c,45,y+76,300,54,'#edf4fa',16);
    text(c,`已通关 ${this.store.completed} 关 · ${this.store.totalStars} 颗星`,195,y+103,17,colors.ink,700);
    ['清空主线、每日挑战成绩及棋局、教学记录。','回到第 1 关，保留音效、震动等设置。'].forEach((line,i)=>text(c,line,195,y+161+i*28,13,colors.muted));
    text(c,'此操作无法恢复',195,y+228,14,'#a9453d',700);
    this.button('cancel-reset','取消',45,y+290,142,58,()=>{this.modal='settings';this.invalidate();},{secondary:true,border:'#c9d8e8'});
    this.button('confirm-reset','确认重置',203,y+290,142,58,()=>this.resetProgress(),{fill:'#306aa1'});
  }
  private openLessons(review=false){
    this.cancelTouch();this.lessonReview=review;
    const present=mechanicsFor(this.store.level());
    this.lessonQueue=review?[]:present.filter(k=>!this.store.data.tutorials?.[k]);
    const kind=review?present[0]:this.lessonQueue[0];
    if(kind){this.lessonKind=kind;this.modal='mechanic';this.invalidate();}
  }
  private closeLesson(){
    if(!this.lessonReview){
      this.store.tutorial(this.lessonKind,'introduced');this.lessonQueue.shift();
      if(this.lessonQueue.length){this.lessonKind=this.lessonQueue[0];this.invalidate();return;}
    }
    this.modal='';if(this.dead)this.modal='dead';this.invalidate();
  }
  private drawLesson(){
    const c=this.ctx,k=this.lessonKind,l=lessons[k],y=Math.max(this.top,(this.H-438)/2);
    panel(c,25,y,340,438,'#fffdf9',28,true);
    text(c,this.lessonReview?'机 关 图 鉴':'发 现 新 机 关',53,y+30,11,l.accent,700,'left');
    icon(c,'close',335,y+30,colors.muted);this.buttons.push({id:'close-lesson',x:309,y:y+5,w:50,h:50,fn:()=>this.closeLesson()});
    text(c,l.title,195,y+70,22,colors.ink,750);
    panel(c,45,y+99,300,143,l.wash,20);
    if(k==='stone'){
      terrain(c,true,undefined,148,y+118,94);numberTile(c,2,'normal',70,y+151,55);numberTile(c,2,'normal',267,y+151,55);
      c.save();c.strokeStyle=l.accent;c.lineWidth=2;c.setLineDash([3,5]);c.beginPath();c.moveTo(100,y+217);c.lineTo(100,y+227);c.lineTo(295,y+227);c.lineTo(295,y+212);c.stroke();c.restore();
    }else if(k==='ice'){
      numberTile(c,3,'normal',75,y+129,80);numberTile(c,3,'ice',231,y+129,80);
      text(c,'送过来',195,y+220,11,l.accent,650);
    }else if(k==='magnet'){
      numberTile(c,4,'magnet',71,y+126,84);numberTile(c,4,'magnet',235,y+126,84);
      for(const [i,x]of[113,277].entries()){panel(c,x-11,y+112,22,22,l.accent,11);text(c,String(i+1),x,y+123,12,'#fff',800);}
      text(c,'点一下',113,y+224,11,l.accent,650);text(c,'再点一下',277,y+224,11,l.accent,650);
    }else if(k==='gate'){
      mechanism(c,'switch','Ⅰ',true,65,y+124,88);numberTile(c,2,'normal',92,y+124,35);mechanism(c,'gate','Ⅰ',true,237,y+123,88);
      text(c,'停在开关上',110,y+224,11,l.accent,650);text(c,'门永久打开',280,y+224,11,l.accent,650);
    }else if(k==='arrow'){
      mechanism(c,'arrow','right',false,73,y+129,80);numberTile(c,3,'normal',230,y+135,72);
      text(c,'任意方向进入',114,y+224,11,l.accent,650);text(c,'沿箭头走出去',277,y+224,11,l.accent,650);
    }else if(k==='bridge'){
      mechanism(c,'bridge','',false,70,y+124,88);mechanism(c,'bridge','',true,237,y+124,88);numberTile(c,2,'normal',91,y+137,40);
      text(c,'数字还在，桥还在',114,y+224,11,l.accent,650);text(c,'变空后不能再走',279,y+224,11,l.accent,650);
    }else{
      terrain(c,false,'A',65,y+125,92);terrain(c,false,'A',233,y+125,92);
      numberTile(c,2,'normal',81,y+113,37);numberTile(c,2,'normal',260,y+161,37);
      text(c,'入口',110,y+224,11,l.accent,650);text(c,'抵达另一端',278,y+224,11,l.accent,650);
    }
    if(k!=='stone'){text(c,k==='magnet'?'···':'→',195,y+174,27,l.accent,600);}
    text(c,l.rule,195,y+271,14,colors.ink,700);text(c,l.detail,195,y+298,12,colors.muted);
    const present=mechanicsFor(this.store.level());
    if(this.lessonReview){const width=280/present.length;present.forEach((kind,i)=>this.button(`lesson-${kind}`,lessons[kind].name,55+i*width,y+320,width-6,38,()=>{this.lessonKind=kind;this.invalidate();},{secondary:true,fill:kind===k?lessons[kind].wash:'#f2f4f6',labelColor:lessons[kind].accent,fontSize:13}));}
    else text(c,'下一步：在棋盘上亲手试一次',195,y+339,12,l.accent,600);
    this.button('try-mechanic',this.lessonReview?'回到棋盘':this.lessonQueue.length>1?'认识下一个机关':'去棋盘试试',50,y+374,290,46,()=>this.closeLesson(),{fill:l.accent});
  }
  private drawModal(){
    const c=this.ctx;this.buttons=[];c.fillStyle='rgba(24,47,83,.36)';c.fillRect(0,0,390,this.H);
    if(this.modal==='mechanic'){this.drawLesson();return;}
    const tall=this.modal==='reset-all'?372:this.modal==='rules'?445:this.modal==='settings'?470:this.modal==='storage'?300:this.modal==='dead'?362:290;const y=Math.max(this.top,(this.H-tall)/2);
    panel(c,25,y,340,tall,'#f8fbff',26,true);
    const titles:Record<Exclude<Modal,''>,string>={mechanic:'新机关',settings:'设置',rules:'怎样归零',restart:'重新开始本关？',dead:'这个局面无法归零',storage:'本机存档','reset-all':'重置全部进度？'};
    text(c,titles[this.modal as Exclude<Modal,''>],195,y+38,21,colors.ink,750);
    if(!this.rewardedAd.busy){icon(c,'close',337,y+35,colors.muted);this.buttons.push({id:'close-modal',x:308,y:y+6,w:58,h:58,fn:()=>this.dismissModal()});}
    if(this.modal==='settings'){
      panel(c,45,y+70,300,48,'#eaf2fa',14);text(c,'本机编号',58,y+94,13,colors.muted,500,'left');
      text(c,this.store.data.profile?systemNickname(this.store.data.profile.nickname):'游客',132,y+94,13,colors.ink,600,'left');
      const entries:[keyof typeof this.store.data.settings,string][]=[['sound','游戏音效'],['vibration','轻触震动'],['motion','归零动画']];
      entries.forEach(([key,label],i)=>{const yy=y+128+i*55;text(c,label,53,yy+20,16,colors.ink,600,'left');const on=this.store.data.settings[key];panel(c,269,yy+3,63,34,on?colors.green:'#d2deeb',17);panel(c,on?300:273,yy+7,24,26,'#ffffff',13);this.buttons.push({id:key,x:45,y:yy-3,w:290,h:46,fn:()=>{this.store.setting(key);if(key==='sound'&&!this.store.data.settings.sound)this.audio.stop();this.invalidate();}});});
      this.button('rules','查看游戏规则',50,y+294,290,58,()=>{this.modal='rules';this.invalidate();},{secondary:true});
      this.button('reset-all','重置全部进度',50,y+368,290,58,()=>{this.modal='reset-all';this.invalidate();},{fill:'#306aa1'});
      text(c,'单机游戏 · 进度仅保存在当前设备',195,y+448,12,colors.muted);
    }else if(this.modal==='reset-all'){
      this.drawResetModal(y);
    }else if(this.modal==='rules'){
      const lines=['清空全部数字通关，机关不用消除。','相邻相遇取差，同数归零；结果留在目标。','非零结果继承目标数字属性。','石块挡路；冰块不能动，相减后仍冻结。','同数磁铁可点选配对，隔空归零。','同字母传送；有余数时出口必须空。','开关上留下数字，同标记门永久打开。','单向格任意进入，只能沿箭头离开。','薄桥变空就塌，非零相减仍保留桥。','每局免费查看攻略 1 次、重开 2 次。','重开只恢复 3 次撤销。','出现播放标记时，看完视频可补 1 次。'];
      lines.forEach((line,i)=>text(c,line,48,y+80+i*25,13,colors.ink,500,'left'));this.button('understood','明白了',50,y+373,290,46,()=>{this.modal='';this.invalidate();});
    }else if(this.modal==='storage'){
      if(this.store.saveFailed||this.store.locked){
        text(c,this.store.locked?'本机存档暂未处理完。':'这次进度还没保存好。',195,y+90,15,colors.ink,700);
        text(c,this.store.locked?'请先重试，仍失败可重新打开游戏。':'请腾出一点设备空间，再试一次。',195,y+122,13,colors.muted);
        text(c,'请勿清理游戏数据，以免丢失进度。',195,y+154,13,colors.muted);
        this.button('retry-save','再试一次',50,y+225,290,58,()=>this.retrySave());
      }else{
        ['进度已保存在这台设备上','每一步都会自动保存，无需联网。','换设备或清理游戏数据后，','无法自动恢复原来的进度。'].forEach((line,i)=>text(c,line,195,y+85+i*29,13,colors.muted));
        this.button('save-done','知道了',50,y+225,290,58,()=>{this.modal='';this.invalidate();});
      }
    }else if(this.modal==='dead'){
      this.drawDeadActions(y);
    }else{
      const moves=this.store.moves().length;
      text(c,moves?`将清空本关的 ${moves} 步操作。`:'当前还没走棋，重开也会消耗次数。',195,y+90,14,colors.muted);
      text(c,`重开后还剩 ${this.store.credits.restart-1} 次，历史最佳会保留。`,195,y+119,13,colors.muted);
      this.button('confirm-primary','确认重开',50,y+146,290,58,()=>this.restartGame(),{disabled:!this.store.canRestart});
      this.button('confirm-secondary','继续思考',50,y+214,290,58,()=>{this.modal='';this.invalidate();},{secondary:true});
    }
  }
  private drawAdLoading(y:number){
    const c=this.ctx,cancel=this.rewardedAd.waiting,center=cancel?161:195;
    c.save();c.translate(center-68,y);
    if(this.store.data.settings.motion){
      c.rotate(Date.now()/170);this.invalidate();
    }
    c.beginPath();c.arc(0,0,7,0,Math.PI*1.5);c.lineCap='round';c.lineWidth=2.5;c.strokeStyle='#12745e';c.stroke();c.restore();
    text(c,'正在加载视频…',center+4,y,15,colors.ink,700);
    if(cancel){
      const h=Math.max(44,44/this.scale);
      this.button('cancel-ad','取消',245,y-h/2,80,h,()=>this.rewardedAd.cancelWaiting(),
        {secondary:true,fontSize:14,border:'#c9d8e8'});
    }
  }
  private drawDeadActions(y:number){
    const expired=!!this.store.activeDailyDate&&this.store.activeDailyDate!==this.store.today;
    const busy=this.rewardedAd.busy,offer=this.canOfferUndo;
    const canUndo=this.store.canUndo;
    const needsRestartAd=!expired&&!this.store.canRestart;
    const loadingRestart=busy&&this.adTarget==='restart';
    const bothAds=offer&&needsRestartAd;
    const line1=bothAds?'撤销和重开次数已用完。':offer?'本局 3 次免费撤销已用完。':'当前剩余数字已经无法全部消除。';
    const line2=bothAds?'看完视频可补 1 次，棋盘保持不变。':offer?'看完后棋盘不变，点「撤销」时使用。':
      canUndo?'撤销一步，换个顺序再试试。':expired?'可以开始今日的新挑战。':
      needsRestartAd?'看完视频可获得 1 次重开机会。':'可以重开本关，再试一次。';
    text(this.ctx,line1,195,y+83,15,colors.ink,600);
    text(this.ctx,line2,195,y+112,14,colors.muted);
    if(this.rewardedAd.slow&&!loadingRestart){
      this.drawAdLoading(y+169);
    }else if(offer&&this.rewardedAd.ready){
      this.button('rewarded-undo','看视频补 1 次撤销',50,y+140,290,58,()=>this.watchFor('undo'),{inlineIcon:'play',fill:'#12745e'});
    }else if(offer||(busy&&!loadingRestart)){
      const retry=offer&&this.rewardedAd.retryable;
      const label=busy&&!loadingRestart?'正在播放视频…':this.rewardedAd.loading?'视频加载中…':retry?'视频加载失败，点此重试':'视频暂不可用';
      this.button('ad-status',label,50,y+140,290,58,()=>this.watchFor('undo'),{disabled:!retry});
    }else{
      this.button('confirm-primary',`撤销上一步（${this.store.undosRemaining}/3）`,50,y+140,290,58,()=>this.undo(),{disabled:!canUndo});
    }
    if(loadingRestart&&this.rewardedAd.slow)this.drawAdLoading(y+241);
    else this.button('confirm-secondary',expired?'挑战今日题':needsRestartAd?'看视频补 1 次重开':`重开本关（剩 ${this.store.credits.restart} 次）`,50,y+212,290,58,
      ()=>this.restartGame(),{secondary:true,border:'#c9d8e8',disabled:busy||(!expired&&!this.store.restartAllowed)});
    if(!busy)this.textButton('dead-exit',this.store.activeDailyDate?'返回每日挑战':'返回选关',y+278,58,()=>{
      if(this.store.activeDailyDate)this.openDaily();
      else this.openLevels(this.store.data.current);
    },colors.muted);
  }
}
