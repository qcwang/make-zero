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
  // Older Canvas font parsers reject intermediate weights (e.g. 750), retaining the previous font.
  const canvasWeight=Math.max(100,Math.min(900,Math.round(weight/100)*100));
  c.font=`${canvasWeight} ${size}px sans-serif`;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(value,x,y);
}
export function tile(c:Context,value:number,x:number,y:number,size=94){
  c.save();const [light,dark,ink]=palette[value]||palette[1];const gradient=c.createLinearGradient(x,y,x+size,y+size);gradient.addColorStop(0,light);gradient.addColorStop(1,dark);
  c.shadowColor='rgba(55,82,129,.20)';c.shadowBlur=8;c.shadowOffsetY=5;rounded(c,x,y,size,size,Math.min(20,size*.2));c.fillStyle=gradient;c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.stroke();
  rounded(c,x+4,y+4,size-8,size-10,Math.min(16,size*.16));c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.stroke();
  text(c,String(value),x+size/2,y+size/2+3,size*.47,'rgba(255,255,255,.55)',800);text(c,String(value),x+size/2,y+size/2+1,size*.47,ink,800);c.restore();
}
// All mechanism art shares a 100-unit coordinate system, including lesson cards.
function shape(c:Context,points:number[][],fill:string){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();}
function sparkle(c:Context,x:number,y:number,r:number,color='#fff'){shape(c,[[x,y-r],[x+r*.28,y-r*.28],[x+r,y],[x+r*.28,y+r*.28],[x,y+r],[x-r*.28,y+r*.28],[x-r,y],[x-r*.28,y-r*.28]],color);}
export function numberTile(c:Context,value:number,kind:string,x:number,y:number,size=94){
  if(kind!=='ice'&&kind!=='magnet'){tile(c,value,x,y,size);return;}
  c.save();c.translate(x,y);c.scale(size/100,size/100);
  if(kind==='ice'){
    panel(c,3,6,94,92,'#a0d7e9',18,true);
    const g=c.createLinearGradient(10,0,90,100);g.addColorStop(0,'#f0ffff');g.addColorStop(.55,'#c4edfa');g.addColorStop(1,'#83c9ee');
    shape(c,[[16,2],[80,2],[98,20],[98,81],[81,97],[17,97],[2,80],[2,19]],'#e7fbff');c.fillStyle=g;c.fill();
    shape(c,[[16,2],[80,2],[90,14],[21,12],[12,23],[12,72],[2,80],[2,19]],'#f6ffff');
    shape(c,[[98,20],[98,81],[81,97],[17,97],[26,87],[77,87],[88,76],[88,28]],'#7ebde1');
    shape(c,[[18,20],[78,13],[86,25],[24,69],[16,58]],'rgba(255,255,255,.32)');
    c.strokeStyle='#dffaff';c.lineWidth=2;c.beginPath();c.moveTo(88,61);c.lineTo(77,69);c.lineTo(83,79);c.moveTo(77,69);c.lineTo(68,71);c.stroke();
    sparkle(c,82,19,8);sparkle(c,17,78,5);
    text(c,String(value),50,51,46,'#235c83',800);
    c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();for(let i=0;i<3;i++){const a=i*Math.PI/3;c.moveTo(18-Math.cos(a)*6,25-Math.sin(a)*6);c.lineTo(18+Math.cos(a)*6,25+Math.sin(a)*6);}c.stroke();
  }else{
    panel(c,1,2,98,96,'#fff6e9',20,true);rounded(c,4,4,92,90,18);c.strokeStyle='#f2ddc6';c.lineWidth=1.5;c.stroke();
    // A horseshoe wraps around the value; its poles remain visible at small sizes.
    const half=(left:boolean,color:string,offset=0)=>{c.beginPath();c.moveTo(left?20:80,22+offset);c.lineTo(left?20:80,57+offset);c.bezierCurveTo(left?20:80,78+offset,left?34:66,84+offset,50,84+offset);c.strokeStyle=color;c.lineWidth=14;c.lineCap='butt';c.stroke();};
    half(true,'#c76d67',3);half(false,'#527ea8',3);half(true,'#eb827c');half(false,'#7db2dc');
    panel(c,13,14,14,17,'#fff',3);panel(c,73,14,14,17,'#fff',3);
    c.strokeStyle='#f6aaa4';c.lineWidth=2;c.beginPath();c.moveTo(16,35);c.lineTo(16,55);c.stroke();c.strokeStyle='#acd6f4';c.beginPath();c.moveTo(76,35);c.lineTo(76,55);c.stroke();
    text(c,String(value),50,48,42,'#705347',800);
    c.strokeStyle='#d9b491';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(39,13);c.lineTo(35,8);c.moveTo(61,13);c.lineTo(65,8);c.stroke();
  }
  c.restore();
}
export function terrain(c:Context,stone:boolean,portal:string|undefined,x:number,y:number,size:number){
  if(!stone&&!portal)return;c.save();c.translate(x,y);c.scale(size/100,size/100);
  if(stone){
    c.fillStyle='rgba(83,102,99,.15)';c.beginPath();c.ellipse(50,86,42,9,0,0,Math.PI*2);c.fill();
    c.beginPath();c.moveTo(12,62);c.quadraticCurveTo(14,38,31,29);c.quadraticCurveTo(49,16,67,30);c.quadraticCurveTo(84,37,91,63);c.quadraticCurveTo(98,82,78,87);c.quadraticCurveTo(41,94,16,82);c.quadraticCurveTo(7,78,12,62);c.fillStyle='#8d9c99';c.fill();
    shape(c,[[16,58],[31,33],[53,25],[73,36],[61,56],[36,67]],'#b9c4ba');
    shape(c,[[36,67],[61,56],[80,51],[90,65],[83,80],[62,85]],'#9dab9f');
    c.strokeStyle='#748781';c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.moveTo(62,57);c.lineTo(55,66);c.lineTo(57,74);c.moveTo(55,66);c.lineTo(46,68);c.stroke();
    // Moss cap and two small leaves make the obstacle feel part of the meadow.
    c.fillStyle='#749b6e';c.beginPath();c.ellipse(38,32,20,7,-.25,0,Math.PI*2);c.fill();
    c.fillStyle='#a8c58c';c.beginPath();c.ellipse(28,24,9,4,.55,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(43,21,11,4,-.65,0,Math.PI*2);c.fill();
    panel(c,7,79,14,9,'#bcc6bb',5);panel(c,78,86,13,7,'#b4beb4',4);
    c.fillStyle='#d8e0d1';for(const [px,py]of[[25,52],[31,49],[73,69]]){c.beginPath();c.arc(px,py,1.5,0,Math.PI*2);c.fill();}
  }else{
    const blue=portal==='A',rim=blue?'#8c9ee8':'#ba92d9',ink=blue?'#52629d':'#81589e';
    panel(c,5,5,90,90,blue?'#e7ecff':'#f2e7fb',24);
    c.fillStyle=blue?'#b6c4eb':'#d0b5e5';c.beginPath();c.ellipse(50,63,37,25,0,0,Math.PI*2);c.fill();
    c.fillStyle=ink;c.beginPath();c.ellipse(50,56,33,24,0,0,Math.PI*2);c.fill();c.strokeStyle=rim;c.lineWidth=7;c.stroke();
    c.strokeStyle='#f9f4ff';c.lineWidth=2;c.beginPath();c.ellipse(50,53,32,23,0,Math.PI*1.02,Math.PI*1.95);c.stroke();
    c.strokeStyle=blue?'#b5caff':'#ead0ff';c.lineWidth=2;c.beginPath();c.ellipse(50,55,23,15,0,0,Math.PI*1.35);c.stroke();
    text(c,portal!,50,55,23,'#fff',800);sparkle(c,77,24,8,rim);sparkle(c,20,36,5,'#fff');sparkle(c,34,14,4,rim);
    c.fillStyle=rim;c.beginPath();c.arc(87,42,2,0,Math.PI*2);c.fill();
  }
  c.restore();
}
export type GroundKind='switch'|'gate'|'arrow'|'bridge';
export function mechanism(c:Context,kind:GroundKind,label:string,active:boolean,x:number,y:number,size:number){
 c.save();c.translate(x,y);c.scale(size/100,size/100);
 if(kind==='switch'){
  panel(c,9,65,82,22,active?'#83b7a0':'#cab27e',13);
  c.fillStyle=active?'#a9dbc0':'#f1dba7';for(let n=0;n<5;n++){const angle=n*Math.PI*2/5-Math.PI/2;c.beginPath();c.ellipse(50+Math.cos(angle)*20,49+Math.sin(angle)*20,17,12,angle,0,Math.PI*2);c.fill();}
  c.fillStyle=active?'#508b70':'#b98c43';c.beginPath();c.arc(50,49,18,0,Math.PI*2);c.fill();text(c,label,50,50,22,'#fff',800);
  if(active)sparkle(c,80,21,7,'#569879');
 }else if(kind==='gate'){
  panel(c,5,10,90,80,active?'#dfefe6':'#ece1cb',15);
  panel(c,9,14,11,72,'#9e866b',5);panel(c,80,14,11,72,'#9e866b',5);panel(c,12,13,76,10,'#b6a180',5);
  if(active){panel(c,22,31,8,48,'#c9af86',4);panel(c,70,31,8,48,'#c9af86',4);c.strokeStyle='#72a58b';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(39,57);c.lineTo(47,65);c.lineTo(62,45);c.stroke();}
  else{for(const xx of [24,43,62]){panel(c,xx,31,14,50,'#c4a279',5);panel(c,xx+2,33,3,43,'#ddbf95',2);}panel(c,19,53,62,7,'#a88866',3);}
  panel(c,36,7,28,24,active?'#6ea78e':'#927953',8);text(c,label,50,20,17,'#fff',800);
  c.fillStyle='#8dab78';c.beginPath();c.ellipse(20,14,12,4,-.6,0,Math.PI*2);c.fill();
 }else if(kind==='arrow'){
  panel(c,6,8,88,85,'#d4c7a5',18);panel(c,8,6,84,79,'#f8ebc7',17);
  c.save();c.translate(50,46);c.rotate(({up:-Math.PI/2,right:0,down:Math.PI/2,left:Math.PI} as Record<string,number>)[label]||0);
  shape(c,[[-24,-9],[1,-9],[1,-22],[26,0],[1,22],[1,9],[-24,9]],'#b79550');
  c.strokeStyle='#fff9e8';c.lineWidth=2;c.beginPath();c.moveTo(-21,-6);c.lineTo(4,-6);c.lineTo(4,-16);c.stroke();c.restore();
  c.fillStyle='#d4bd83';for(const xx of [28,50,72]){c.beginPath();c.arc(xx,76,2,0,Math.PI*2);c.fill();}
 }else{
  panel(c,4,7,92,88,active?'#647c90':'#92b9bf',20);
  if(active){shape(c,[[10,16],[31,14],[28,38],[15,32]],'#d5bd99');shape(c,[[69,67],[91,61],[88,87],[73,88]],'#bea47e');c.strokeStyle='#a1b2c0';c.lineWidth=2;c.setLineDash([3,5]);rounded(c,23,23,54,54,12);c.stroke();c.setLineDash([]);}
  else{for(const yy of [18,38,58,78]){panel(c,14,yy,72,14,'#9c8367',3);panel(c,13,yy-2,73,12,'#e2c59b',3);}c.strokeStyle='#f6e9cf';c.lineWidth=3;c.beginPath();c.moveTo(22,10);c.lineTo(22,91);c.moveTo(78,10);c.lineTo(78,91);c.stroke();c.strokeStyle='#a98261';c.lineWidth=2;c.beginPath();c.moveTo(49,17);c.lineTo(43,28);c.moveTo(57,56);c.lineTo(51,66);c.stroke();}
 }
 c.restore();
}
export function groundBadge(c:Context,kind:GroundKind,label:string,x:number,y:number,size:number){
 const w=Math.max(15,size*.27),h=w;panel(c,x+size-w-1,y+1,w,h,kind==='arrow'?'#fff2c8':kind==='bridge'?'#efe1ca':'#e3f2e8',5);
 if(kind==='bridge'){
  const left=x+size-w-1;c.save();for(const offset of [.22,.44,.66])panel(c,left+w*.17,y+1+w*offset,w*.66,w*.12,'#b99b72',1);
  c.strokeStyle='#8e795f';c.lineWidth=1;c.beginPath();for(const offset of [.27,.73]){c.moveTo(left+w*offset,y+3);c.lineTo(left+w*offset,y+h-1);}c.stroke();c.restore();
 }else text(c,kind==='arrow'?({up:'↑',right:'→',down:'↓',left:'←'} as Record<string,string>)[label]:label,x+size-w/2-1,y+h/2+1,w*.8,kind==='arrow'?'#927637':'#5e816d',800);
}
export function star(c:Context,x:number,y:number,r:number,filled:boolean){
  c.save();c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.46:r;const px=x+Math.cos(a)*k,py=y+Math.sin(a)*k;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fillStyle=filled?'#ffd35a':'#dce6f1';c.fill();c.strokeStyle=filled?'#e7b138':'#c7d5e5';c.lineWidth=1.5;c.stroke();c.restore();
}
export function icon(c:Context,kind:string,x:number,y:number,color=colors.ink){
 c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=2.5;c.lineCap='round';c.lineJoin='round';c.beginPath();
 if(kind==='back'){c.moveTo(4,-7);c.lineTo(-3,0);c.lineTo(4,7);}
 else if(kind==='guide'){c.arc(0,0,10,0,Math.PI*2);c.stroke();shape(c,[[-2.8,-5],[5,0],[-2.8,5]],color);c.restore();return;}
 else if(kind==='play'){shape(c,[[-6,-9],[9,0],[-6,9]],color);c.restore();return;}
 else if(kind==='pause'){panel(c,-7,-9,5,18,color,2);panel(c,2,-9,5,18,color,2);c.restore();return;}
 else if(kind==='undo'){c.moveTo(-3,-10);c.lineTo(-10,-3);c.lineTo(-3,4);c.moveTo(-10,-3);c.lineTo(4,-3);c.bezierCurveTo(12,-3,12,9,4,9);c.lineTo(0,9);}
 else if(kind==='restart'){c.arc(0,0,9,0.22,Math.PI*1.86);c.moveTo(8.3,-10.5);c.lineTo(8.3,-3.8);c.lineTo(1.6,-3.8);}
 // Lucide book-open silhouette in the existing native icon renderer.
 else if(kind==='book'){c.moveTo(0,-7);c.quadraticCurveTo(-5,-11,-11,-8);c.lineTo(-11,9);c.quadraticCurveTo(-5,6,0,10);c.quadraticCurveTo(5,6,11,9);c.lineTo(11,-8);c.quadraticCurveTo(5,-11,0,-7);c.lineTo(0,10);}
 else if(kind==='hint'){c.arc(0,-3,7,0,Math.PI*2);c.moveTo(-4,5);c.lineTo(-4,9);c.lineTo(4,9);c.lineTo(4,5);c.moveTo(-2,13);c.lineTo(2,13);}
 else if(kind==='close'){c.moveTo(-6,-6);c.lineTo(6,6);c.moveTo(-6,6);c.lineTo(6,-6);}
 // Lucide calendar-check / share paths, rendered in the existing native icon system.
 else if(kind==='calendar'){rounded(c,-9,-8,18,18,2);c.moveTo(-4,-11);c.lineTo(-4,-5);c.moveTo(4,-11);c.lineTo(4,-5);c.moveTo(-9,-2);c.lineTo(9,-2);c.moveTo(-3,4);c.lineTo(-1,6);c.lineTo(3,2);}
 else if(kind==='share'){c.moveTo(0,3);c.lineTo(0,-10);c.moveTo(-4,-6);c.lineTo(0,-10);c.lineTo(4,-6);c.moveTo(-5,-1);c.lineTo(-9,-1);c.lineTo(-9,10);c.lineTo(9,10);c.lineTo(9,-1);c.lineTo(5,-1);}
 else if(kind==='lock'){
   // rounded starts a new path, so draw the body before adding the shackle.
   rounded(c,-8,-1,16,13,3);c.moveTo(-5,-1);c.lineTo(-5,-5);c.bezierCurveTo(-5,-12,5,-12,5,-5);c.lineTo(5,-1);
   c.moveTo(0,4);c.lineTo(0,7);
 }
 else {c.arc(0,0,7,0,Math.PI*2);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.moveTo(Math.cos(a)*9,Math.sin(a)*9);c.lineTo(Math.cos(a)*12,Math.sin(a)*12);}c.moveTo(3,0);c.arc(0,0,3,0,Math.PI*2);}
 c.stroke();c.restore();
}
