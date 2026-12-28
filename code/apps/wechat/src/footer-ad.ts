// 微信后台「原生模板广告 / 底部Banner广告」，与三个视频奖励分开。
export const FOOTER_AD_UNIT_ID='adunit-9907b10293233416';
type Scene='levels'|'win'|'daily-win';
type Slot={width:number;top:number;bottom:number;contentBottom:number};
type Size={width:number;height:number};
type NativeAd={
  style:{left:number;top:number};
  onLoad(fn:()=>void):void;
  onResize?(fn:(size:Size)=>void):void;
  onError(fn:(err:unknown)=>void):void;
  onClose?(fn:()=>void):void;
  show():Promise<void>;
  hide():Promise<void>;
  destroy():void;
};

// Native coordinates are window pixels. Only contentBottom is in Canvas design units.
// Reserve once before drawing the first button. Loading, errors and close never move it.
export function footerSlot(scene:Scene,width:number,scale:number,top:number,bottom:number):Slot|undefined{
  if(!FOOTER_AD_UNIT_ID||typeof wx.createCustomAd!=='function'||width<300)return;
  const safeBottom=Math.floor(bottom*scale);
  // Allow a full-width 20:7 horizontal card even if the template ignores style.width.
  const slotTop=safeBottom-Math.ceil(width*7/20);
  const contentBottom=(slotTop-20)/scale;
  const minimum=scene==='levels'?127+3*92:scene==='daily-win'?424+2*Math.max(54,44/scale):500;
  if(contentBottom-top<minimum)return;
  return {width,top:slotTop,bottom:safeBottom,contentBottom};
}

export class FooterAd{
  private ad?:NativeAd;
  private blocked=false;
  private timeout?:ReturnType<typeof setTimeout>;

  // Destroy on exit, including templates for which hide() is unsupported.
  suspend(){
    const ad=this.ad;
    if(!ad)return;
    this.ad=undefined;
    clearTimeout(this.timeout);
    try{void ad.hide().catch(()=>{});}catch{}
    try{ad.destroy();}catch{}
  }
  leave(){this.suspend();this.blocked=false;}

  display(slot:Slot,visible:()=>boolean){
    if(this.ad||this.blocked||!visible())return;
    try{
      const ad:NativeAd=wx.createCustomAd({adUnitId:FOOTER_AD_UNIT_ID,
        style:{left:0,top:slot.top,width:slot.width}});
      this.ad=ad;
      const stop=()=>{
        if(this.ad!==ad)return;
        this.blocked=true;this.suspend();
      };
      let shown=false;
      this.timeout=setTimeout(stop,10000);
      ad.onClose?.(stop);
      ad.onError(stop);
      ad.onResize?.(({width,height})=>{
        if(this.ad!==ad)return;
        if(!(width>0&&width<=slot.width&&height>0&&height<=slot.bottom-slot.top)){stop();return;}
        try{
          ad.style.left=Math.floor((slot.width-width)/2);
          ad.style.top=Math.floor(slot.bottom-height);
        }catch{stop();}
      });
      ad.onLoad(()=>{
        if(this.ad!==ad||shown)return;
        if(!visible()){this.suspend();return;}
        shown=true;
        try{
          void ad.show().then(()=>{
            if(this.ad===ad)clearTimeout(this.timeout);
          }).catch(stop);
        }catch{stop();}
      });
    }catch{this.blocked=true;this.suspend();}
  }
}
