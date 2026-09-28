import type {Level,Move} from '../packages/core/index';
import {ADVENTURE_RULES} from '../packages/core/adventure';
import specs from '../config/adventure-source-specs.json';
type Spec=typeof specs[number];
export type Built=Level&{solution:Move[];seed:number;intent:string;referenceSteps:number};
const chapters=['小岛合作','打开新路','先后有序','半程游园','换个方向','宽阔而轻巧','机关接力','路只走一次','改道高手','一题一发现','小盘大智慧','空间编排','终章前的游乐场','归零之旅'];
const teaching:Record<number,string>={61:'广场变大，先找身边的同数',76:'停在花瓣开关上，同标记的门就打开',78:'开关上要留下数字，归零不算踩住',82:'Ⅰ 开 Ⅰ 门，Ⅱ 开 Ⅱ 门',100:'先让磁铁开门，再让它隔空归零',101:'从哪边进都行，只能沿箭头离开',109:'箭头管移动，管不住磁铁隔空配对',111:'大棋盘也可以几步归零',131:'数字离开薄桥，桥就会消失',132:'桥上留下非零数字，桥就不会塌',135:'桥上归零，也会让桥消失',146:'先在磁铁上做减法，再隔空消桥',150:'先过桥开门，桥断后从门口走',157:'先在桥上相减，最后再离开',200:'开门、传送、调磁，完成最后的合奏'};
/** Each entry below authors spatial routes and mechanism roles. Arithmetic is filled
 * deterministically along those routes; there is no runtime generation or random board.
 * `c` joins a short arithmetic chain, `f` feeds a fixed target, `m` pairs magnets.
 * Gaps are deliberate empty moves; gates/switches/portal entrances start empty. */
export function extension(s:Spec):Built|undefined{
 if(s.id<=60)return;
 const l:Built={id:s.id,revision:1,rulesVersion:ADVENTURE_RULES,rows:s.size,cols:s.size,board:Array(s.size*s.size).fill(0),stones:[],ice:[],magnets:[],portals:[],gates:[],arrows:[],bridges:[],optimalSteps:0,twoStarMax:0,title:s.title,orderNo:s.id,solution:[],seed:s.id,chapter:chapters[Math.floor((s.id-61)/10)],difficulty:s.difficulty,lesson:teaching[s.id]??s.intent.split(/[，；。]/)[0],intent:s.intent,referenceSteps:0,optimalProven:false};
 let serial=0;const touched=new Set<number>();
 const put=(i:number,v:number)=>{if(l.board[i]||touched.has(i))throw Error(`${s.id}: 数字位置重复 ${i}`);l.board[i]=v;};
 const r=(...cells:number[])=>l.stones!.push(...cells),i=(...cells:number[])=>l.ice!.push(...cells),b=(...cells:number[])=>l.bridges!.push(...cells);
 const p=(a:number,z:number)=>l.portals!.push([a,z]),g=(sw:number,door:number)=>l.gates!.push({switch:sw,door}),a=(cell:number,direction:'up'|'right'|'down'|'left')=>l.arrows!.push({cell,direction});
 const exit=(to:number)=>{const pair=l.portals!.find(p=>p.includes(to));return pair?pair.find(i=>i!==to)!:to;};
 const n=()=>{serial++;return 1+((s.id*17+serial*13) % 7);};
 const m=(from:number,to:number)=>{const value=n();put(from,value);put(to,value);l.magnets!.push(from,to);l.solution.push({from,to,kind:'magnet'});touched.add(from);touched.add(to);};
 const c=(route:number[],gaps:number[]=[],partner?:number,sourceMagnet=false)=>{
  const empty=new Set([...gaps,...l.portals!.flat(),...l.gates!.flatMap(g=>[g.switch,g.door])]);
  let value=5+n()%5,from=route[0];put(from,value);if(sourceMagnet)l.magnets!.push(from);
  const visited=new Set([from]);
  for(let step=1;step<route.length;step++){
   const to=route[step],last=step===route.length-1;
   const occupied=!empty.has(to)&&!visited.has(to);
   if(occupied){const target=last&&partner===undefined?value:value>3?1+n()%2:value+1+n()%3;put(to,target);value=Math.abs(value-target);}
   if(last&&partner!==undefined&&!sourceMagnet){if(!occupied)throw Error(`${s.id}: 磁目标应有数字`);l.magnets!.push(to);}
   l.solution.push({from,to});visited.add(to);touched.add(from);touched.add(to);from=value?exit(to):to;visited.add(from);touched.add(from);
  }
  if(partner!==undefined){put(partner,value);l.magnets!.push(partner);l.solution.push({from,to:partner,kind:'magnet'});touched.add(partner);}
 };
 // Multiple neighboring sources collide with a stationary ice or magnet calculation base.
 const f=(target:number,sources:number[],partner?:number)=>{
  let value=5+n()%5;put(target,value);
  for(const [index,from]of sources.entries()){const v=index===sources.length-1&&partner===undefined?value:value>3?1+n()%2:value+1+n()%3;put(from,v);value=Math.abs(value-v);l.solution.push({from,to:target});touched.add(from);}
  if(partner!==undefined){put(partner,value);l.magnets!.push(target,partner);l.solution.push({from:target,to:partner,kind:'magnet'});touched.add(partner);}
  touched.add(target);
 };
 switch(s.id){
 case 61:c([0,1]);c([8,9]);c([20,21]);break;
 case 62:p(6,18);c([0,5,6,19,24]);c([2,3]);break;
 case 63:p(6,18);i(19,4);c([0,5,6,23,24,19],[23,24]);c([2,3,4]);break;
 case 64:r(7,12,17);c([0,1]);c([5,10,11,16,21,22,23],[16]);break;
 case 65:c([0,1,4],[],8);break;
 case 66:c([0,1,6,7],[6]);c([3,4,9]);c([20,21,16,17],[16]);break;
 case 67:r(7,12,17);i(10,20);c([0,1,6,5,10],[5]);c([24,23,22,21,20],[21]);break;
 case 68:p(6,18);m(4,20);c([0,5,6,19,24,23],[],22);break;
 case 69:p(1,14);c([0,1,15,11,7]);c([8,12]);break;
 case 70:r(2,7,12,17,22);p(11,13);c([0,5,10,15,16,11,18,23,24,19,14]);break;
 case 71:p(1,14);i(15);Object.assign(l.board,{0:3,4:1,5:4,6:1,15:5});l.solution=[[4,0],[0,1],[14,15],[6,5],[5,1],[14,15]].map(([from,to])=>({from,to}));break;
 case 72:p(6,18);i(4,19);c([2,3,4]);c([10,5,0,1,6,19]);break;
 case 73:i(15);m(11,0);c([2,6,7,11,15],[11]);break;
 case 74:m(0,24);m(4,20);m(7,17);break;
 case 75:p(1,14);i(15);c([8,12,13,9,5,1,15]);break;
 case 76:g(3,1);c([0,3,4,1,2],[4]);break;
 case 77:g(1,6);c([0,1,2]);c([5,6,7]);break;
 case 78:g(4,5);c([0,1,4,5,8,7]);break;
 case 79:g(5,6);c([4,5,6,7]);c([12,13]);break;
 case 80:r(1,9,13);g(4,5);c([0,4,5,6,7,11,15,14]);break;
 case 81:g(5,6);i(7);c([8,4,0,1,5,6,7]);break;
 case 82:g(1,2);g(13,14);c([0,1,2,3,7]);c([8,12,13,14,15]);break;
 case 83:r(2,7,17,22);g(6,12);c([0,5,6,11,12,13,18,23,24,19]);break;
 case 84:g(4,5);c([0,3,4,5,8,7]);break;
 case 85:g(5,6);m(4,15);c([0,4,5,6,7,11,10],[4]);break;
 case 86:g(6,7);c([5,6],[],24,true);c([8,7,12,13],[],20);c([0,1]);break;
 case 87:g(5,6);p(7,13);c([0,4,5,6,7,14,15,11,10]);break;
 case 88:g(5,6);i(7);c([0,4,5,6,7]);c([12,13]);break;
 case 89:m(0,7);m(2,8);break;
 case 90:r(2,12,22);g(6,7);g(8,17);c([0,5,6,7,8,13,18,17,16,21,20,15]);c([10,11]);break;
 case 91:c([0,2]);c([1,3]);break;
 case 92:r(5,10);i(3,15);c([0,1,2,3],[2]);c([13,14,15]);break;
 case 93:p(6,18);m(4,20);c([0,5,6,19,24,23],[],22);break;
 case 94:g(4,5);c([2,1,4,5,8,7]);break;
 case 95:p(1,14);p(2,13);c([0,1,15,11]);c([3,2,12,8]);break;
 case 96:m(0,24);m(4,20);m(6,18);m(8,16);break;
 case 97:g(5,6);i(7,15);c([0,4,5,6,7]);c([8,12,13,14,15],[14]);break;
 case 98:r(2,7,12,17);p(6,18);c([0,5,6,19,24]);c([10,15,20,21,22],[21]);break;
 case 99:i(4);f(4,[3,7]);break;
 case 100:g(6,7);c([5,6],[],24,true);c([0,1,2,7,8],[],20);c([15,16,21]);break;
 case 101:a(4,'right');c([1,4,5],[4]);break;
 case 102:a(4,'right');c([0,1,4,5],[4]);break;
 case 103:a(5,'right');a(6,'down');c([0,4,5,6,10,11],[5,6]);break;
 case 104:a(5,'right');Object.assign(l.board,{5:8,1:1,4:2,13:2,6:3});l.solution=[[1,5],[4,5],[13,9],[9,5],[6,5]].map(([from,to])=>({from,to}));break;
 case 105:a(4,'down');c([1,4,7],[4]);c([2,5]);break;
 case 106:i(15);a(5,'right');a(6,'down');c([0,4,5,6,10,11,15],[5]);break;
 case 107:g(1,2);a(6,'right');a(7,'down');c([4,0,1,2,6,7,11,15]);break;
 case 108:p(1,9);a(10,'right');a(11,'up');c([0,4,5,1,10,11,7]);break;
 case 109:a(0,'right');c([1,4,3,0],[3],8);break;
 case 110:i(2);a(5,'right');a(6,'down');a(10,'right');c([0,4,5,6,10,11,7,3,2],[4]);break;
 case 111:m(0,35);m(5,30);c([7,8]);c([27,28]);break;
 case 112:p(7,28);c([0,1,7,29]);c([4,5,11]);c([24,30,31]);break;
 case 113:r(2,8,20,26,32);g(13,14);c([0,6,12,13,14,15,21,27,33,34,28,22]);break;
 case 114:c([0,1,2,5]);break;
 case 115:p(7,28);p(10,25);i(29,24);c([0,6,12,13,7,29]);c([5,11,17,16,10,24]);break;
 case 116:a(5,'down');a(9,'right');c([0,1,5,9,10],[1]);c([14,15]);break;
 case 117:r(2,8,20,26);m(14,35);c([0,6,12,13,14,15,21,22],[14],30);break;
 case 118:p(7,28);p(10,25);a(29,'up');a(26,'down');c([0,6,12,13,7,29,23]);c([5,11,17,16,10,26,32]);break;
 case 119:m(1,14);m(4,11);break;
 case 120:p(7,25);p(10,28);i(24,29);c([18,12,6,0,1,7,24]);c([23,17,11,5,4,10,29]);break;
 case 121:m(4,15);g(5,6);p(7,13);c([0,4,5,6,7,14,10,9],[4]);break;
 case 122:p(6,18);i(24);a(11,'up');a(19,'down');c([0,5,10,11,6,19,24]);c([21,22]);break;
 case 123:r(2,12,22);g(6,7);m(5,24);c([0,5,6,7,8,13,18,17,16],[5]);break;
 case 124:c([0,3,4]);break;
 case 125:r(2,12,22);g(6,7);p(8,18);c([0,5,6,7,8,19,24,23]);c([10,15,20,21,16]);break;
 case 126:i(4,24);p(6,18);c([0,1,2,3,4]);c([5,6,19,24],[19]);c([10,15],[],20);break;
 case 127:g(6,7);a(5,'right');c([0,4,5,6,7,11,15,14]);break;
 case 128:p(7,28);a(29,'up');a(13,'up');c([6,7],[],35,true);c([0,1,7,29,23,22,21,15,14,13],[],30);break;
 case 129:p(1,14);i(15);c([12,8,4,0,1,15]);break;
 case 130:g(6,7);a(8,'down');a(13,'right');i(24);c([15,10,5,0,1,6,7,8,13,14,19,24]);break;
 case 131:b(4);c([0,1,4,5,8],[1,4,5]);break;
 case 132:b(4);c([1,4,5,8],[5]);break;
 case 133:r(1,9,13);b(5);c([0,4,5,6,10,11],[5]);break;
 case 134:r(1,9,13);b(5);c([0,4,5,6,7,11,15],[5]);break;
 case 135:b(4);c([1,4]);c([6,7]);break;
 case 136:r(1,13);b(5,9);c([0,4,5,6,7],[6]);c([8,9,10],[9]);break;
 case 137:b(12);i(24);c([0,1,6,11,12,13,18,19,24],[11,12]);break;
 case 138:b(5);c([0,4,5,6,7,11],[5],15);break;
 case 139:b(4);c([0,1,4,7],[4]);break;
 case 140:r(2,7,17,22);b(12);c([0,5,10,11,12,13,18,23,24,19],[12]);break;
 case 141:a(4,'right');b(5);c([0,4,5,6,7,11,15],[5]);break;
 case 142:g(13,7);b(12);c([10,11,12,13,8,7,6,1,0],[12]);c([20,21]);break;
 case 143:p(7,21);b(12);c([0,5,10,11,12,13,8,7,22,23],[12]);break;
 case 144:c([0,1,4],[],8);break;
 case 145:b(12);i(4,24);c([0,1,2,3,4]);c([11,12,13,18,23,24],[12,13,18]);break;
 case 146:b(5);f(5,[1,4,6,9],15);break;
 case 147:r(2,14,20,32);b(8,26);p(13,34);c([0,6,7,8,9,3],[8]);c([18,24,25,26,27,33],[26]);c([12,13,35]);break;
 case 148:g(6,7);a(8,'down');a(13,'down');b(18);c([0,1,6,7,8,13,18,19,24,23,22,21,20],[18]);break;
 case 149:i(15);b(10);c([4,8,9,10,11,15],[10,11]);break;
 case 150:r(2,14,20,32);g(9,26);b(8);c([7,8,9,15,21,27,26,25,24,18,12,6,0],[8]);c([3,4]);break;
 case 151:m(0,35);m(5,30);m(8,27);m(10,25);break;
 case 152:i(5);Object.assign(l.board,{5:5,1:1,4:1,6:1,13:4,9:2});l.solution=[[1,5],[4,5],[6,5],[13,9],[9,5]].map(([from,to])=>({from,to}));break;
 case 153:r(7,12,17);p(6,8);c([0,5,6,3,4,9,14,19,24]);break;
 case 154:f(5,[1,4,6,9],15);break;
 case 155:g(4,5);c([0,3,4,5,8,7]);break;
 case 156:i(24);a(8,'down');a(13,'down');a(18,'right');c([0,1,2,7,8,13,18,19,24],[7]);break;
 case 157:b(5);a(6,'down');Object.assign(l.board,{5:9,1:2,4:1,9:1,10:2,14:3});l.solution=[[1,5],[4,5],[9,5],[5,6],[6,10],[10,14]].map(([from,to])=>({from,to}));break;
 case 158:g(19,13);p(6,18);p(8,22);i(24);c([2,1,0,5,6,19,14]);c([10,11,12,13,8,23,24]);break;
 case 159:i(4);c([0,1,2,5,4]);break;
 case 160:p(7,28);p(10,25);a(29,'up');a(26,'down');c([0,6,12,13,7,29,23],[],35);c([5,11,17,16,10,26,32],[],30);break;
 case 161:c([0,2,3]);break;
 case 162:i(0);c([8,5,4,1,0]);break;
 case 163:r(4);c([0,1,2,5,8,7],[2]);break;
 case 164:Object.assign(l.board,{1:8,0:1,2:2,7:9,4:1,6:3});l.magnets=[1,7];l.solution=[{from:0,to:1},{from:2,to:1},{from:4,to:7},{from:6,to:7},{from:1,to:7,kind:'magnet'}];break;
 case 165:b(5,10);c([5,1,2],[1]);c([10,14,15],[14]);break;
 case 166:p(1,7);a(4,'right');c([0,1,4,5,2]);break;
 case 167:g(4,5);c([0,3,4,5,8,7]);break;
 case 168:a(5,'right');a(9,'up');Object.assign(l.board,{5:9,1:1,4:1,6:1,13:4,9:1,15:3});l.magnets=[5,15];l.solution=[{from:1,to:5},{from:4,to:5},{from:6,to:5},{from:13,to:9},{from:9,to:5},{from:5,to:15,kind:'magnet'}];break;
 case 169:b(4);i(8);c([0,1,4,5,8],[4]);break;
 case 170:g(5,6);i(7);c([4,5],[],15,true);c([0,1,2,6,7]);c([8,12]);break;
 case 171:i(4,24);c([0,1,2,3,4],[2]);c([20,21,22,23,24],[22]);break;
 case 172:r(2,8,14,20,26,32);p(13,15);c([0,6,12,18,24,25,19,13,21,27,33,34,28]);break;
 case 173:g(6,7);a(5,'right');a(8,'down');c([0,5,6],[5],24,true);c([1,2,7,8,13,18],[],20);c([15,16]);break;
 case 174:m(0,8);m(1,6);m(2,7);break;
 case 175:i(29,24);p(7,28);p(10,25);a(1,'down');a(4,'down');c([18,12,6,0,1,7,29]);c([23,17,11,5,4,10,24]);break;
 case 176:r(2,12,22);g(8,17);b(7);c([0,5,6,7,8,13,18,17,16,21,20,15,10],[7]);break;
 case 177:a(10,'right');i(15);c([0,4,8,9,10,11,15],[9]);break;
 case 178:p(7,28);b(29,22);c([0,6,7,29,23,17],[],35);c([12,18,24,25,19,13,7,22,21],[22],30);break;
 case 179:c([0,1,4,3]);break;
 case 180:i(29,24);p(9,28);p(10,25);g(13,14);c([12,13,19]);c([0,1,2,8,14,15,9,29]);c([5,11,17,23,22,16,10,24],[22]);break;
 case 181:c([0,1]);c([2,3]);break;
 case 182:m(0,34);m(5,31);m(7,28);m(10,25);break;
 case 183:p(8,22);a(14,'up');a(7,'right');b(12);c([10,11,12,13,14,9,4,3,2,7,8,23],[12]);break;
 case 184:i(4);f(4,[1,5]);break;
 case 185:r(2,12,22);g(6,7);m(5,24);c([0,5,6,7,8,13,18,17],[5],20);c([15,16]);break;
 case 186:r(1,9,13);b(5);Object.assign(l.board,{0:7,4:2,15:9,11:1,7:1,6:2});l.solution=[[0,4],[4,5],[15,11],[11,7],[7,6],[6,5]].map(([from,to])=>({from,to}));break;
 case 187:p(5,14);c([0,4,5,15,11]);break;
 case 188:i(4,24);a(6,'right');a(18,'right');l.magnets=[7,0,9,18];Object.assign(l.board,{1:6,6:2,7:7,0:3,9:8,3:2,4:6,18:7,22:4,24:3});l.solution=[{from:1,to:6},{from:6,to:7},{from:7,to:0,kind:'magnet'},...[[9,8],[8,3],[3,4],[18,19],[19,24],[22,23],[23,24]].map(([from,to])=>({from,to}))];break;
 case 189:c([0,1]);c([5,8]);break;
 case 190:p(7,28);p(10,25);b(29,26);c([0,6,12,13,7,29],[],35);c([5,11,17,23,22,16,10,26],[],30);break;
 case 191:c([1,0,2]);break;
 case 192:r(4);i(8);c([0,1,2,5,8]);break;
 case 193:m(3,12);c([0,1,5,9,13],[],15);break;
 case 194:p(6,18);p(8,16);a(19,'up');a(17,'up');c([0,5,10,11,6,19,14]);c([4,9,8,17,12]);break;
 case 195:g(1,2);c([6,3,0,1,2,5]);break;
 case 196:r(2,17,22);g(8,12);b(7);c([20,15,10,5,0,1,6,7,8,13,12,11,16],[7]);break;
 case 197:i(3,15);p(1,14);c([0,4,5,1,15]);c([2,3]);break;
 case 198:p(7,28);p(10,25);a(29,'up');a(26,'down');m(29,35);c([0,6,12,13,7,29,23,17],[29],30);c([5,11,10,26,32,33]);break;
 case 199:m(0,7);m(2,6);break;
 case 200:
  g(7,14);p(8,27);p(10,25);l.magnets=[6,35,28,24];
  Object.assign(l.board,{6:4,35:4,28:5,24:7,0:8,1:3,2:7,3:6,9:1,15:1,5:9,11:2,17:5,23:8,22:1,16:1});
  l.solution=[{from:6,to:7},{from:7,to:35,kind:'magnet'},...[ [0,1],[1,2],[2,3],[3,9],[9,15],[15,14],[14,8],[27,28],[5,11],[11,17],[17,23],[23,22],[22,16],[16,10],[25,24] ].map(([from,to])=>({from,to})),{from:28,to:24,kind:'magnet'}];break;
 default:return;
 }
 return l;
}
