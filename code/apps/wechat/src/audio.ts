export type Sound='move'|'subtract'|'zero'|'win'|'optimal';
export class Audio {
  private pool=new Map<Sound,any>();
  play(kind:Sound,sound:boolean,vibration:boolean){
    if(vibration)try{wx.vibrateShort({type:kind==='optimal'?'heavy':kind==='zero'?'medium':'light',fail:()=>{}});}catch{}
    if(!sound)return;
    try{
      let audio=this.pool.get(kind);
      if(!audio){audio=wx.createInnerAudioContext();audio.src=`assets/${kind}.wav`;audio.onError(()=>{});this.pool.set(kind,audio);}
      audio.stop();audio.play();
    }catch{}
  }
  stop(){for(const audio of this.pool.values())try{audio.stop();}catch{}}
}
