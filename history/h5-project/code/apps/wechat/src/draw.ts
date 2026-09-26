export const colors={ink:'#193d76',muted:'#607ba3',green:'#2bbc94',pale:'#edf5fc',gold:'#e6ad29'};
export const palette:Record<number,[string,string,string]>={1:['#ffe4a3','#ffb454','#974b00'],2:['#fff7b4','#ffdc59','#995800'],3:['#b6edff','#58bbfa','#12568f'],4:['#c9ffd0','#68da9f','#126e47'],5:['#ffbdd4','#ff7297','#a3214b'],6:['#ffe4a3','#ffb454','#974b00'],7:['#c9ffd0','#68da9f','#126e47'],8:['#e6caff','#af83f2','#64349e'],9:['#ffe4a3','#ffb454','#974b00']};
export type Context=CanvasRenderingContext2D;
export function rounded(c:Context,x:number,y:number,w:number,h:number,r=18){
  r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();
}
export function panel(c:Context,x:number,y:number,w:number,h:number,fill='#ffffff',r=20,shadow=false){
  c.save();if(shadow){c.shadowColor='rgba(39,73,126,.12)';c.shadowBlur=14;c.shadowOffsetY=6;}rounded(c,x,y,w,h,r);c.fillStyle=fill;c.fill();c.restore();
}
export function text(c:Context,value:string,x:number,y:number,size=16,color=colors.ink,weight=500,align:CanvasTextAlign='center'){
  c.font=`${weight} ${size}px sans-serif`;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(value,x,y);
}
export function tile(c:Context,value:number,x:number,y:number,size=94){
  c.save();const [light,dark,ink]=palette[value]||palette[1];const gradient=c.createLinearGradient(x,y,x+size,y+size);gradient.addColorStop(0,light);gradient.addColorStop(1,dark);
  c.shadowColor='rgba(55,82,129,.20)';c.shadowBlur=8;c.shadowOffsetY=5;rounded(c,x,y,size,size,20);c.fillStyle=gradient;c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.stroke();
  rounded(c,x+4,y+4,size-8,size-10,16);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.stroke();
  text(c,String(value),x+size/2,y+size/2+3,size*.47,'rgba(255,255,255,.55)',800);text(c,String(value),x+size/2,y+size/2+1,size*.47,ink,800);c.restore();
}
export function star(c:Context,x:number,y:number,r:number,filled:boolean){
  c.save();c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.46:r;const px=x+Math.cos(a)*k,py=y+Math.sin(a)*k;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fillStyle=filled?'#ffd35a':'#dce6f1';c.fill();c.strokeStyle=filled?'#e7b138':'#c7d5e5';c.lineWidth=1.5;c.stroke();c.restore();
}
export function icon(c:Context,kind:string,x:number,y:number,color=colors.ink){
 c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=2.5;c.lineCap='round';c.lineJoin='round';c.beginPath();
 if(kind==='back'){c.moveTo(4,-7);c.lineTo(-3,0);c.lineTo(4,7);}
 else if(kind==='undo'){c.moveTo(-8,-5);c.lineTo(-8,2);c.lineTo(-1,2);c.moveTo(-8,2);c.bezierCurveTo(-1,-11,12,-5,8,5);c.quadraticCurveTo(5,11,-1,8);}
 else if(kind==='restart'){c.arc(0,0,8,-.7,Math.PI*1.65);c.moveTo(3,-10);c.lineTo(7,-7);c.lineTo(8,-12);}
 else if(kind==='hint'){c.arc(0,-3,7,0,Math.PI*2);c.moveTo(-4,5);c.lineTo(-4,9);c.lineTo(4,9);c.lineTo(4,5);c.moveTo(-2,13);c.lineTo(2,13);}
 else if(kind==='close'){c.moveTo(-6,-6);c.lineTo(6,6);c.moveTo(-6,6);c.lineTo(6,-6);}
 else if(kind==='lock'){
   // rounded starts a new path, so draw the body before adding the shackle.
   rounded(c,-8,-1,16,13,3);c.moveTo(-5,-1);c.lineTo(-5,-5);c.bezierCurveTo(-5,-12,5,-12,5,-5);c.lineTo(5,-1);
   c.moveTo(0,4);c.lineTo(0,7);
 }
 else {c.arc(0,0,7,0,Math.PI*2);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.moveTo(Math.cos(a)*9,Math.sin(a)*9);c.lineTo(Math.cos(a)*12,Math.sin(a)*12);}c.moveTo(3,0);c.arc(0,0,3,0,Math.PI*2);}
 c.stroke();c.restore();
}
