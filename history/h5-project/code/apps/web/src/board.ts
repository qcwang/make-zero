import { adjacent,type Board,type Move } from '../../../packages/core/index';
const palette:Record<number,[string,string,string]>={1:['#ffe4a3','#ffb454','#974b00'],2:['#fff7b4','#ffdc59','#995800'],3:['#b6edff','#58bbfa','#12568f'],4:['#c9ffd0','#68da9f','#126e47'],5:['#ffbdd4','#ff7297','#a3214b'],6:['#ffe4a3','#ffb454','#974b00'],7:['#c9ffd0','#68da9f','#126e47'],8:['#e6caff','#af83f2','#64349e'],9:['#ffe4a3','#ffb454','#974b00']};
export type BoardOptions={board:Board;hint?:Move;effect?:{index:number;zero:boolean;time:number};onMove:(m:Move)=>void;onPreview:(text:string)=>void;onInvalid:()=>void;locked?:boolean};
export class GameBoard {
  private ctx:CanvasRenderingContext2D;private controller=new AbortController();private selected=-1;private target=-1;private pointer:number|null=null;private point={x:0,y:0};private frame=0;private dragged=false;
  constructor(private canvas:HTMLCanvasElement,private access:HTMLElement,private options:BoardOptions){
    const dpr=Math.min(devicePixelRatio||1,3);canvas.width=326*dpr;canvas.height=326*dpr;this.ctx=canvas.getContext('2d')!;this.ctx.scale(dpr,dpr);
    const signal=this.controller.signal;
    canvas.addEventListener('pointerdown',e=>this.down(e),{signal});canvas.addEventListener('pointermove',e=>this.move(e),{signal});canvas.addEventListener('pointerup',e=>this.up(e),{signal});canvas.addEventListener('pointercancel',()=>this.cancel(),{signal});canvas.addEventListener('lostpointercapture',()=>{if(this.pointer!==null)this.cancel();},{signal});
    window.addEventListener('blur',()=>this.cancel(),{signal});document.addEventListener('visibilitychange',()=>{if(document.hidden)this.cancel();},{signal});
    access.innerHTML=options.board.map((n,i)=>`<button class="cell-access" style="left:${(14+i%3*102)/3.26}%;top:${(14+Math.floor(i/3)*102)/3.26}%" data-cell="${i}" aria-label="第${Math.floor(i/3)+1}行第${i%3+1}列，${n?`数字${n}`:'空格'}。选中数字后用方向键移动" ${options.locked?'disabled':''}></button>`).join('');
    access.querySelectorAll<HTMLButtonElement>('button').forEach((button,i)=>{
      button.addEventListener('focus',()=>{if(options.board[i]){this.selected=i;this.draw();}},{signal});
      button.addEventListener('keydown',e=>{if(options.locked)return;const targets:Record<string,number>={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-3,ArrowDown:i+3};if(e.key in targets){e.preventDefault();if(options.board[i]&&adjacent(i,targets[e.key]))options.onMove({from:i,to:targets[e.key]});else options.onInvalid();}else if(e.key==='Escape')this.cancel();},{signal});
      button.addEventListener('click',()=>{if(options.locked)return;if(this.selected>=0&&adjacent(this.selected,i))options.onMove({from:this.selected,to:i});else{this.selected=options.board[i]?i:-1;this.draw();}},{signal});
    });
    this.draw();
    // Canvas text needs an explicit redraw after the web font finishes loading.
    void document.fonts.load('800 48px "Alibaba PuHuiTi"','0123456789').then(()=>{if(!signal.aborted)this.draw();}).catch(()=>{/* Keep the fallback when a font cannot be loaded. */});
  }
  dispose(){this.controller.abort();cancelAnimationFrame(this.frame);}
  private at(e:PointerEvent){const r=this.canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*326/r.width,y:(e.clientY-r.top)*326/r.height};}
  private index(p:{x:number;y:number}){if(p.x<12||p.y<12||p.x>314||p.y>314)return -1;const col=Math.floor((p.x-10)/102),row=Math.floor((p.y-10)/102);return col<3&&row<3?row*3+col:-1;}
  private locked(){return this.options.locked || (this.options.effect && performance.now()-this.options.effect.time<(matchMedia('(prefers-reduced-motion: reduce)').matches?50:240));}
  private down(e:PointerEvent){if(this.pointer!==null){this.cancel();return;}if(this.locked()||e.button!==0)return;const p=this.at(e),i=this.index(p);if(i<0)return;e.preventDefault();
    if(this.selected>=0&&adjacent(this.selected,i)){this.pointer=e.pointerId;this.point=p;this.target=i;this.dragged=false;this.canvas.setPointerCapture(e.pointerId);this.draw();return;}
    if(!this.options.board[i])return;this.selected=i;this.pointer=e.pointerId;this.point=p;this.dragged=false;this.canvas.setPointerCapture(e.pointerId);this.draw();
  }
  private move(e:PointerEvent){if(e.pointerId!==this.pointer)return;this.point=this.at(e);const i=this.index(this.point);if(i!==this.selected)this.dragged=true;this.target=i>=0&&adjacent(this.selected,i)?i:-1;
    const a=this.options.board[this.selected],b=this.options.board[this.target];this.options.onPreview(this.target<0?'':b?`${Math.max(a,b)} − ${Math.min(a,b)} = ${Math.abs(a-b)}`:'移动到空格，数字保持不变');this.draw();
  }
  private up(e:PointerEvent){if(e.pointerId!==this.pointer)return;const i=this.index(this.at(e)),from=this.selected;this.pointer=null;this.target=-1;
    if(i>=0&&adjacent(from,i)){this.selected=-1;this.options.onMove({from,to:i});return;}
    if(this.dragged||i!==from){this.selected=-1;this.options.onInvalid();}this.options.onPreview('');this.draw();
  }
  cancel(){this.pointer=null;this.selected=-1;this.target=-1;this.options.onPreview('');this.draw();}
  private rect(x:number,y:number,w:number,h:number,r=20){this.ctx.beginPath();this.ctx.roundRect(x,y,w,h,r);}
  private tile(value:number,x:number,y:number,size=94,alpha=1){const c=this.ctx;c.save();c.globalAlpha=alpha;const [light,dark,text]=palette[value];const g=c.createLinearGradient(x,y,x+size,y+size);g.addColorStop(0,light);g.addColorStop(1,dark);c.shadowColor='#37528135';c.shadowBlur=8;c.shadowOffsetY=5;this.rect(x,y,size,size);c.fillStyle=g;c.fill();c.shadowColor='transparent';c.strokeStyle='#ffffffb5';c.lineWidth=2;c.stroke();this.rect(x+4,y+4,size-8,size-10,16);c.strokeStyle='#ffffff50';c.lineWidth=1;c.stroke();c.beginPath();c.moveTo(x+17,y+size-3);c.quadraticCurveTo(x+size/2,y+size+1,x+size-17,y+size-3);c.strokeStyle='#17375923';c.lineWidth=4;c.stroke();c.font=`800 ${size*.46}px "Alibaba PuHuiTi", sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffffff88';c.fillText(String(value),x+size/2,y+size/2+3);c.fillStyle=text;c.fillText(String(value),x+size/2,y+size/2+1);c.restore();}
  draw(){cancelAnimationFrame(this.frame);const c=this.ctx;c.clearRect(0,0,326,326);
    for(let i=0;i<9;i++){const x=14+i%3*102,y=14+Math.floor(i/3)*102;const g=c.createLinearGradient(x,y,x+94,y+94);g.addColorStop(0,'#d4dfef');g.addColorStop(1,'#edf3fc');this.rect(x,y,94,94);c.fillStyle=g;c.fill();c.strokeStyle='#fbfdff';c.lineWidth=1;c.stroke();
      const neighbor=this.selected>=0&&adjacent(this.selected,i);if(neighbor){c.setLineDash([5,5]);c.strokeStyle='#79afe7';c.lineWidth=2;c.stroke();c.setLineDash([]);}
      const value=this.options.board[i];if(value&&!(i===this.selected&&this.pointer!==null&&this.dragged))this.tile(value,x,y);
      if(i===this.selected||i===this.target||i===this.options.hint?.from||i===this.options.hint?.to){this.rect(x-2,y-2,98,98,22);c.strokeStyle=i===this.selected?'#fff': '#35b994';c.lineWidth=3;c.stroke();}
    }
    const hint=this.options.hint;if(hint&&this.selected<0){const x1=61+hint.from%3*102,y1=61+Math.floor(hint.from/3)*102,x2=61+hint.to%3*102,y2=61+Math.floor(hint.to/3)*102,angle=Math.atan2(y2-y1,x2-x1);c.save();c.translate((x1+x2)/2,(y1+y2)/2);c.rotate(angle);c.strokeStyle='#fff';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-16,0);c.lineTo(16,0);c.moveTo(7,-9);c.lineTo(16,0);c.lineTo(7,9);c.stroke();c.strokeStyle='#248c75';c.lineWidth=4;c.stroke();c.restore();}
    if(this.pointer!==null&&this.dragged&&this.selected>=0){const x=14+this.selected%3*102,y=14+Math.floor(this.selected/3)*102;this.rect(x+3,y+3,88,88);c.strokeStyle='#91aac9';c.setLineDash([5,5]);c.lineWidth=2;c.stroke();c.setLineDash([]);this.tile(this.options.board[this.selected],Math.max(-25,Math.min(235,this.point.x-49)),Math.max(-25,Math.min(235,this.point.y-49)),98,.95);}
    const effect=this.options.effect;if(effect&&effect.zero){const progress=(performance.now()-effect.time)/350;if(progress<1){const x=61+effect.index%3*102,y=61+Math.floor(effect.index/3)*102;c.save();c.globalAlpha=1-progress;c.fillStyle='#29b38e';c.font=`800 ${48*(1-progress*.35)}px "Alibaba PuHuiTi", sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('0',x,y);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.arc(x+Math.cos(a)*progress*60,y+Math.sin(a)*progress*60,3*(1-progress)+1,0,Math.PI*2);c.fill();}}c.restore();this.frame=requestAnimationFrame(()=>this.draw());}}
  }
}
