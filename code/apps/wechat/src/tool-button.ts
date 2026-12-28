import {colors,icon,panel,rounded,text,type Context} from './draw';

const tools={
  'mechanic-help':{symbol:'book',ink:'#45679c',wash:'#e9f0fc'},
  guide:{symbol:'hint',ink:'#148267',wash:'#d9f6e9'},
  undo:{symbol:'undo',ink:'#2469ae',wash:'#deefff'},
  restart:{symbol:'restart',ink:'#965510',wash:'#ffedc9'},
};
export type Tool={id:keyof typeof tools;label:string;count?:number;offer?:boolean;disabled?:boolean};

// One touch target per action. The indicator lives on the label baseline, inside the tile.
export function drawTool(c:Context,x:number,y:number,w:number,h:number,tool:Tool,pressed:boolean){
  const {symbol,wash,ink}=tools[tool.id],center=x+w/2;
  const top=y+(pressed?3:0),baseline=top+46;
  panel(c,x,y+3,w,h-3,'#d8e4f2',16);
  panel(c,x,top,w,h-3,pressed?wash:tool.disabled?'#edf2f8':'#ffffff',16);
  rounded(c,x+.5,top+.5,w-1,h-4,16);
  c.strokeStyle='#e2ebf4';c.lineWidth=1;c.stroke();
  icon(c,symbol,center,top+19,tool.disabled?'#91a6be':ink);
  const labelColor=tool.disabled?'#869db7':colors.ink;
  if(tool.count===undefined){
    text(c,tool.label,center,baseline,14,labelColor,700);
  }else if(tool.offer){
    text(c,tool.label,center-18,baseline,14,labelColor,700);
    const left=center+1;
    panel(c,left,baseline-9,32,18,'#dcf6eb',8);
    c.save();c.translate(left+7,baseline);c.scale(.45,.45);icon(c,'play',0,0,'#107458');c.restore();
    text(c,'+1',left+21,baseline,12,'#107458',750);
  }else{
    text(c,tool.label,center-11,baseline,14,labelColor,700);
    panel(c,center+7,baseline-9,18,18,wash,9);
    text(c,String(tool.count),center+16,baseline,13,ink,750);
  }
}
