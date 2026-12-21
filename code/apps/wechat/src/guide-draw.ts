import {numberTile,panel,rounded,text,type Context} from './draw';
import type {GuideStep} from './walkthrough';

export function drawGuideMove(c:Context,step:GuideStep,travel:number,motion:boolean,cols:number,cell:number,pitch:number){
  const {before,after,move,landing}=step;
  const center=(i:number)=>({x:14+cell/2+i%cols*pitch,y:14+cell/2+Math.floor(i/cols)*pitch});
  const a=center(move.from),b=center(move.to),dx=b.x-a.x,dy=b.y-a.y;
  const magnet=move.kind==='magnet',ink='#12745e';
  const outline=(i:number,dashed=false)=>{
    const {x,y}=center(i);
    rounded(c,x-cell/2-2,y-cell/2-2,cell+4,cell+4,cell*.22);
    c.strokeStyle='#fff';c.lineWidth=5;c.stroke();
    c.setLineDash(dashed?[5,4]:[]);c.lineWidth=3;c.strokeStyle=ink;c.stroke();c.setLineDash([]);
  };
  c.save();
  if(travel===1){
    for(const i of magnet?[move.from,move.to]:[landing]){
      outline(i);
      const {x,y}=center(i);
      if(!after.board[i]){
        panel(c,x-cell*.3,y-cell*.3,cell*.6,cell*.6,'#ddf8ed',cell*.3);
        text(c,'0',x,y,cell*.42,ink,800);
      }
    }
  }else if(magnet){
    outline(move.from);outline(move.to);
    const inset=Math.min(.46,cell*.6/Math.hypot(dx,dy));
    c.beginPath();c.moveTo(a.x+dx*inset,a.y+dy*inset);c.lineTo(b.x-dx*inset,b.y-dy*inset);
    c.setLineDash([5,4]);c.lineWidth=3;c.strokeStyle=ink;c.stroke();c.setLineDash([]);
    for(const [i,p] of [a,b].entries()){
      const x=p.x-cell/2+3,y=p.y-cell/2+3;
      const r=10+(motion?3*Math.sin(Math.PI*Math.max(0,Math.min(1,travel*2-i))):0);
      panel(c,x-r-2,y-r-2,r*2+4,r*2+4,'#fff',r+2);
      panel(c,x-r,y-r,r*2,r*2,ink,r);
      text(c,String(i+1),x,y,14,'#fff',800);
    }
  }else{
    outline(move.from);outline(move.to,true);
    if(landing!==move.to)outline(landing,true);
    if(motion&&travel>0){
      const t=travel*travel*(3-2*travel),size=cell*(1-.14*Math.sin(t*Math.PI));
      numberTile(c,before.board[move.from],before.kinds[move.from],a.x+t*dx-size/2,a.y+t*dy-size/2,size);
    }else{
      c.translate((a.x+b.x)/2,(a.y+b.y)/2);c.rotate(Math.atan2(dy,dx));
      c.lineCap='round';c.lineJoin='round';c.beginPath();
      c.moveTo(-13,0);c.lineTo(13,0);c.moveTo(5,-8);c.lineTo(13,0);c.lineTo(5,8);
      c.strokeStyle='#fff';c.lineWidth=9;c.stroke();c.strokeStyle=ink;c.lineWidth=4.5;c.stroke();
    }
  }
  c.restore();
}
