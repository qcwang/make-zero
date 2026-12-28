// 攻略、重开、主线额外撤销共用一个微信激励视频实例。
export const REWARDED_AD_UNIT_ID = 'adunit-3a807c6cbe229bb8';

type VideoAd = {
  onLoad(handler:(result?:{useFallbackSharePage?:boolean})=>void):void;
  onError(handler:(error:unknown)=>void):void;
  onClose(handler:(result?:{isEnded?:boolean})=>void):void;
  load():Promise<void>;
  show():Promise<void>;
};
type Outcome = 'completed'|'skipped'|'failed'|'cancelled';
type Attempt = {
  done:(result:Outcome)=>void;
  canShow:()=>boolean;
  timer?:ReturnType<typeof setTimeout>;
  errorTimer?:ReturnType<typeof setTimeout>;
  hintTimer?:ReturnType<typeof setTimeout>;
  phase:'waiting'|'opening'|'retrying'|'playing';
  slow?:boolean;
  interrupted?:boolean;
};

// Record only the public callbacks in the IDE. Never intercept SDK errors.
function traceAd(event:string,detail?:unknown){
  try{
    if(wx.getDeviceInfo?.().platform==='devtools')console.info('[激励广告]',event,detail);
  }catch{} // Diagnostics must not affect settlement.
}

// One instance for the game's lifetime. WeChat automatically loads on creation
// and again after close. Never use a successful show() as evidence of completion.
export class RewardedAd {
  private video?:VideoAd;
  private attempt?:Attempt;
  private loadTimer?:ReturnType<typeof setTimeout>;
  private state:'idle'|'loading'|'ready'|'failed'|'disabled'='idle';
  constructor(private readonly changed:()=>void,private readonly unitId=REWARDED_AD_UNIT_ID){}
  get ready(){return !this.attempt&&this.state==='ready';}
  get busy(){return !!this.attempt;}
  get slow(){return !!this.attempt?.slow&&this.attempt.phase!=='playing';}
  get waiting(){return this.attempt?.phase==='waiting'||this.attempt?.phase==='retrying';}
  get enabled(){return !!this.unitId;}
  get loading(){return this.state==='loading';}
  get retryable(){return this.state==='failed';}

  private startLoading(){
    clearTimeout(this.loadTimer);
    this.state='loading';
    this.loadTimer=setTimeout(()=>{
      if(this.loading&&(!this.busy||this.waiting))this.unavailable();
    },8000);
    this.changed();
  }

  prepare(){
    if(!this.unitId||this.busy||this.state==='disabled'||this.ready)return;
    try{
      if(this.video){
        if(this.state==='failed'){
          this.startLoading();
          const timer=this.loadTimer;
          this.video.load().catch(()=>{if(this.loadTimer===timer&&this.loading)this.unavailable();});
        }
        return;
      }
      if(typeof wx.createRewardedVideoAd!=='function')return;
      this.startLoading();
      const video:VideoAd=wx.createRewardedVideoAd({adUnitId:this.unitId,disableFallbackSharePage:true});
      this.video=video;
      video.onLoad(result=>{
        if(this.state==='disabled')return;
        if(result?.useFallbackSharePage){this.disable();return;}
        clearTimeout(this.loadTimer);this.loadTimer=undefined;
        this.state='ready';
        if(this.attempt?.phase==='waiting')void this.open(video,this.attempt);
        else this.changed();
      });
      video.onError(error=>{
        traceAd('onError',error);
        // During opening, show()/load() rejects too. Let that path retry once.
        const attempt=this.attempt;
        if(!attempt||attempt.phase==='waiting'){this.unavailable();return;}
        if(attempt.phase!=='playing'||attempt.errorTimer!==undefined)return;
        // A load error and the current video's close can arrive together.
        // Give onClose a chance to settle playback, never reward on error alone.
        attempt.errorTimer=setTimeout(()=>{
          if(this.attempt===attempt)this.unavailable();
        },2000);
      });
      video.onClose(result=>{
        traceAd('onClose',{isEnded:result?.isEnded,active:!!this.attempt});
        if(!this.attempt||this.waiting)return;
        this.startLoading();
        this.finish(result?.isEnded===true?'completed':'skipped');
      });
    }catch{this.disable();}
  }

  watch(canShow:()=>boolean,done:(result:Outcome)=>void){
    if(this.busy||!canShow())return;
    this.prepare();
    if(!this.video||(!this.ready&&!this.loading)){done('failed');return;}
    const attempt:Attempt={canShow,done,phase:'waiting'};
    this.attempt=attempt;
    attempt.hintTimer=setTimeout(()=>{
      if(this.attempt!==attempt||attempt.phase==='playing')return;
      attempt.slow=true;this.changed();
    },300);
    if(this.state==='ready')void this.open(this.video,attempt);
    this.changed();
  }
  cancelWaiting(){
    if(this.waiting)this.finish('cancelled');
  }
  onHide(){
    // show() itself can hide the game. Keep its close listener, but never retry on return.
    if(this.attempt)this.attempt.interrupted=true;
    this.cancelWaiting();
  }
  private async open(video:VideoAd,attempt:Attempt){
    if(!attempt.canShow()){this.finish('cancelled');return;}
    attempt.phase='opening';
    this.state='loading';
    this.armTimeout(attempt,12000);
    this.changed();
    try{
      try{await video.show();}
      catch{
        if(this.attempt!==attempt)return;
        if(attempt.interrupted||!attempt.canShow()){this.unavailable();return;}
        attempt.phase='retrying';this.startLoading();
        await video.load();
        if(this.attempt!==attempt)return;
        if(!attempt.canShow()){this.unavailable();return;}
        clearTimeout(this.loadTimer);this.loadTimer=undefined;
        attempt.phase='opening';this.changed();
        await video.show();
      }
      if(this.attempt!==attempt)return;
      attempt.phase='playing';clearTimeout(attempt.hintTimer);this.changed();
      this.armTimeout(attempt,120000);
    }catch(error){
      traceAd('show/load failed',error);
      if(this.attempt===attempt)this.unavailable();
    }
  }
  private armTimeout(attempt:Attempt,ms:number){
    clearTimeout(attempt.timer);
    // A missing callback leaves the singleton ambiguous. Ignore any late close
    // and don't risk attributing it to another turn in this session.
    attempt.timer=setTimeout(()=>{if(this.attempt===attempt)this.disable();},ms);
  }
  private unavailable(){
    if(this.state==='disabled')return;
    clearTimeout(this.loadTimer);
    this.state='failed';this.finish('failed');
  }
  private disable(){
    clearTimeout(this.loadTimer);
    this.state='disabled';this.finish('failed');
  }
  private finish(outcome:Outcome){
    const attempt=this.attempt;
    this.attempt=undefined;
    clearTimeout(attempt?.timer);
    clearTimeout(attempt?.errorTimer);
    clearTimeout(attempt?.hintTimer);
    attempt?.done(outcome);
    this.changed();
  }
}
