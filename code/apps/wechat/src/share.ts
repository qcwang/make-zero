import {colors,panel,text,tile,star} from './draw';
import type {Score} from './store';

// Export a real local file: the simulator's share dialog does not reliably
// resolve package-relative image URLs. A separate canvas also excludes overlays.
export class ShareCover {
  private canvas:any;
  create(background:any,level:number,score?:Score,dailyDate?:string,optimal=false):string|undefined {
    try {
      const canvas=this.canvas??(this.canvas=wx.createCanvas());
      canvas.width=500;canvas.height=400;
      const c=canvas.getContext('2d') as CanvasRenderingContext2D;
      c.fillStyle=colors.pale;c.fillRect(0,0,500,400);
      if(background?.width&&background?.height){
        const height=Math.min(background.height,background.width*.8);
        c.drawImage(background,0,0,background.width,height,0,0,500,400);
      }
      panel(c,22,88,456,290,'rgba(255,255,255,.96)',28,true);
      text(c,'Z E R O',250,60,15,colors.ink,700);
      text(c,dailyDate?'每日挑战':'归 零',250,143,dailyDate?36:44,colors.ink,800);
      if(score){
        text(c,dailyDate?`${dailyDate} · ${score.steps} 步归零`:`第 ${level} 关 · ${score.steps} 步归零`,250,209,dailyDate?23:26,colors.ink,750);
        for(let i=0;i<3;i++)star(c,198+i*52,267,20,i<score.stars);
        text(c,optimal?'已达最优解，你也来挑战！':'你能用更少的步数吗？',250,337,19,colors.muted,600);
      }else{
        tile(c,5,91,191,68);text(c,'−',187,225,29,colors.muted,700);
        tile(c,2,216,191,68);text(c,'=',312,225,27,colors.muted,700);tile(c,3,341,191,68);
        text(c,'规则只有减法，难的是你先减谁。',250,329,19,colors.muted,600);
      }
      const path=canvas.toTempFilePathSync({x:0,y:0,width:500,height:400,destWidth:500,destHeight:400,fileType:'png'});
      return typeof path==='string'&&path.length?path:undefined;
    }catch{
      // Let WeChat use its default cover if export is unavailable; never send a
      // broken package path or prevent the share sheet from opening.
      return undefined;
    }
  }
}
