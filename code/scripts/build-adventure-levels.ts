import {writeFile} from 'node:fs/promises';
import {cleared,type Level,type Move} from '../packages/core/index';
import {ADVENTURE_RULES,replayLevel} from '../packages/core/adventure';
import {extension} from './adventure-extension';
import specs from '../config/adventure-source-specs.json';
import recipes from '../config/difficulty-recipes.json';
import {strengthen} from './difficulty-design';

type Spec=typeof specs[number];
type Built=Level&{solution:Move[];seed:number;intent:string;referenceSteps:number};
const chapters=['第一次归零','绕过去，送过来','空间打开','隔空相逢','从这里到那里','捷径的两端'];
const lessons:Record<number,string>={1:'相同数字碰在一起，就会归零',2:'先走进空格，再与同数相碰',3:'不同数字相遇，永远大数减小数',4:'两组数字，先消哪一组都可以',5:'连续做差，让最后两个数相同',6:'棋盘变大了，先找相邻的同数',11:'石块挡路，从另一侧走过去',16:'冰块不能动，把数字送过来',17:'相减后仍是冰，再送一个数过来',21:'先在各自的小区域里做减法',31:'点一个磁铁，再点远处的同数磁铁',33:'普通数撞磁铁，调成一样的数字',34:'结果跟随目标：把普通数撞向磁铁',35:'三对磁铁，试试连续隔空归零',37:'先想想：哪块磁铁还要用来做减法',45:'两次隔空配对，轻松归零',46:'走进传送格，从另一端出来',47:'同字母的两端都可以进入',48:'先把出口的数字移开，再传下一块',49:'先算出答案，再送去另一边',53:'A 通往 A，B 通往 B',54:'一次传送，一次相逢',57:'先消出口磁铁，给下一块让路'};
function base(s:Spec):Built{return {id:s.id,revision:2,rulesVersion:ADVENTURE_RULES,rows:s.size,cols:s.size,board:Array(s.size*s.size).fill(0),stones:[],ice:[],magnets:[],portals:[],optimalSteps:1,twoStarMax:3,title:s.title,orderNo:s.id,solution:[],seed:0,chapter:chapters[Math.floor((s.id-1)/10)],difficulty:s.difficulty,lesson:lessons[s.id]??(s.ice?'先算好数字，再送到冰块':s.portals?'先留出出口，再安排传送':s.magnets?'把普通数撞向磁铁，再配对':s.stones?'看好空位，绕过石块再相逢':'先找局部关系，再让答案相逢'),intent:s.intent,referenceSteps:0,optimalProven:false};}
function authored(s:Spec):Built|undefined{
 const l=base(s);const set=(entries:Record<number,number>,moves:number[][],ice:number[]=[],magnets:number[]=[],stones:number[]=[],portals:number[][]=[])=>{for(const [i,v]of Object.entries(entries))l.board[+i]=v;l.solution=moves.map(([from,to,mag])=>({from,to,...(mag?{kind:'magnet' as const}:{})}));l.ice=ice;l.magnets=magnets;l.stones=stones;l.portals=portals;return l;};
 switch(s.id){
 case 1:return set({0:1,1:1},[[0,1]]);
 case 2:return set({0:2,3:2},[[0,1],[1,3]]);
 case 3:return set({0:3,1:1,3:2},[[0,1],[1,3]]);
 case 4:return set({0:1,1:1,2:2,3:2},[[0,1],[2,3]]);
 case 5:return set({0:4,1:1,2:2,3:1},[[0,1],[1,3],[2,3]]);
 case 6:return set({0:2,1:2,7:3,8:3},[[0,1],[7,8]]);
 case 7:return set({0:6,1:2,4:1,5:3},[[0,1],[1,4],[4,5]]);
 case 8:return set({1:5,3:2,5:1,7:2},[[1,4],[3,4],[5,4],[7,4]]);
 case 9:return set({0:3,1:3,4:2,7:2},[[0,1],[4,7]]);
 case 10:return set({0:6,3:2,6:1,2:6,5:1,8:2},[[0,3],[3,6],[2,5],[5,8],[6,7],[7,8]]);
 case 11:return set({0:2,4:2},[[0,3],[3,4]],[],[],[1]);
 case 12:return set({0:6,1:1,2:2,8:3},[[0,1],[1,2],[2,5],[5,8]],[],[],[4]);
 case 13:return set({0:6,3:2,5:1,8:3},[[0,3],[3,4],[4,5],[5,8]],[],[],[1,7]);
 case 14:return set({4:2,5:2,0:6,3:1,2:2,8:3},[[4,5],[0,3],[3,4],[2,5],[4,5],[5,8]],[],[],[1,7]);
 case 15:return set({0:4,3:4,5:2,8:2},[[0,3],[5,8]],[],[],[4]);
 case 16:return set({3:3,4:3},[[3,4]],[4]);
 case 17:return set({1:2,4:5,5:3},[[1,4],[5,4]],[4]);
 case 18:return set({0:2,1:6,4:1,8:3},[[0,1],[1,4],[4,5],[5,8]],[8]);
 case 19:return set({0:3,3:3,5:4,8:4},[[3,0],[5,8]],[0,8]);
 case 20:return set({3:7,1:1,2:1,5:2,8:3},[[3,0],[0,1],[1,2],[2,5],[5,8]],[8],[],[4]);
 case 21:return set({0:3,1:3,14:5,15:5},[[0,1],[14,15]]);
 case 22:return set({0:7,4:2,5:1,3:8,7:3,6:1},[[0,4],[4,5],[3,7],[7,6],[5,6]]);
 case 23:return set({0:8,4:3,5:2,3:7,7:2,6:2},[[0,4],[4,5],[3,7],[7,6],[5,6]],[],[],[1,13]);
 case 24:return set({0:3,15:4,2:5,6:2,13:7,14:3},[[6,2],[2,1],[1,0],[13,14],[14,15]],[0,15]);
 case 25:return set({0:2,1:2,7:4,8:4},[[0,1],[7,8]]);
 case 26:return set({0:7,4:2,6:5,1:8,2:2,9:6},[[0,4],[4,5],[5,6],[2,1],[1,5],[5,9]],[],[],[7,13]);
 case 27:return set({0:8,4:1,5:1,6:1,7:1,11:2,15:2},[[0,4],[4,5],[5,6],[6,7],[7,11],[11,15]],[15]);
 case 28:return set({5:2,6:2,8:7,4:2,0:1,15:9,11:2,7:3},[[5,6],[8,4],[0,4],[15,11],[11,7],[4,5],[5,6],[6,7]],[],[],[1,9,13]);
 case 29:return set({0:3,15:2,1:5,2:2,14:6,13:4},[[2,1],[1,0],[13,14],[14,15]],[0,15]);
 case 30:return set({0:3,15:4,6:6,2:1,1:2,8:9,9:2,13:3},[[6,2],[2,1],[1,0],[8,9],[9,13],[13,14],[14,15]],[0,15],[],[5,10]);
 case 31:return set({0:4,8:4},[[0,8,1]],[],[0,8]);
 case 32:return set({0:3,3:3,12:5,15:5},[[0,3,1],[12,15,1]],[],[0,3,12,15],[1,5,9,13]);
 case 33:return set({0:2,1:5,8:3},[[0,1],[1,8,1]],[],[1,8]);
 case 34:return set({0:2,1:7,4:2,8:3},[[0,1],[4,1],[1,8,1]],[],[1,8]);
 case 35:return set({0:2,15:2,3:4,12:4,5:6,10:6},[[0,15,1],[3,12,1],[5,10,1]],[],[0,15,3,12,5,10]);
 case 36:return set({0:9,15:8,1:2,4:3,11:1,14:3},[[1,0],[4,0],[11,15],[14,15],[0,15,1]],[],[0,15]);
 case 37:return set({0:4,3:4,12:4,15:2,1:1,5:1},[[1,0],[5,4],[4,0],[0,15,1],[3,12,1]],[],[0,3,12,15]);
 case 38:return set({5:3,15:3,0:7,4:2,6:1,7:4},[[5,15,1],[0,4],[4,5],[5,6],[6,7]],[],[5,15],[1,9]);
 case 39:return set({0:7,8:3,1:2,4:2},[[1,0],[4,3],[3,0],[0,8,1]],[],[0,8]);
 case 40:return set({6:2,14:2,0:4,15:3,4:1,2:2,10:1,11:1},[[6,14,1],[2,6],[6,10],[10,11],[4,0],[0,15,1]],[],[6,14,0,15],[1,5,13]);
 case 41:return set({15:3,11:2,0:2,7:5,6:2},[[11,0,1],[6,7],[7,11],[11,15]],[15],[11,0]);
 case 42:return set({0:3,15:3,1:2,4:1,14:2,11:1},[[0,1],[4,0],[0,1],[11,15],[14,15]],[1],[0,15]);
 case 43:return set({0:6,3:2,12:7,15:3,1:2,4:2,13:1,8:3},[[1,0],[4,0],[0,3,1],[13,12],[8,12],[12,15,1]],[],[0,3,12,15]);
 case 44:return set({0:8,8:4,1:1,3:2,6:5},[[1,0],[6,3],[3,0],[0,8,1]],[],[0,8],[4]);
 case 45:return set({0:3,8:3,2:5,6:5},[[0,8,1],[2,6,1]],[],[0,8,2,6]);
 case 46:return set({0:3,15:3},[[0,1],[14,15]],[],[],[],[[1,14]]);
 case 47:return set({2:2,11:5,15:3},[[15,11],[11,10],[1,2]],[],[],[],[[1,10]]);
 case 48:return set({0:2,8:5,3:4,6:1},[[0,1],[7,8],[6,3],[3,4],[4,1],[7,8]],[],[],[],[[1,7]]);
 case 49:return set({0:6,4:2,5:1,15:3},[[0,4],[4,5],[5,1],[14,15]],[],[],[],[[1,14]]);
 case 50:return set({0:8,4:3,8:1,3:9,7:2,11:3},[[0,4],[4,8],[3,7],[7,11],[8,12],[14,10],[10,11]],[],[],[1,5,9,13],[[12,14]]);
 case 51:return set({0:7,10:2,11:1,15:4},[[0,1],[14,10],[10,11],[11,15]],[],[],[],[[1,14]]);
 case 52:return set({0:8,7:1,3:2,2:1,10:2,11:2},[[0,4],[6,7],[7,3],[3,2],[2,3],[3,7],[7,11],[11,10]],[],[],[5,9,13],[[4,6]]);
 case 53:return set({0:2,15:2,3:4,12:4},[[0,1],[14,15],[3,2],[13,12]],[],[],[],[[1,14],[2,13]]);
 case 54:return set({0:6,8:6},[[0,1],[7,8]],[],[],[],[[1,7]]);
 case 55:return set({0:6,4:2,15:1,8:5,9:1,5:1},[[4,0],[0,1],[14,15],[8,9],[9,5],[5,1],[14,15]],[],[],[],[[1,14]]);
 case 56:return set({15:5,3:2,9:7,8:1,4:1,0:2},[[9,8],[8,4],[4,0],[0,1],[14,15],[15,3,1]],[],[15,3],[],[[1,14]]);
 case 57:return set({0:4,3:4,4:5,8:2,15:1,11:2},[[0,1],[14,3,1],[8,4],[4,0],[0,1],[14,15],[11,15]],[],[0,3],[],[[1,14]]);
 case 58:return set({0:8,4:2,8:1,3:9,7:1,11:1,10:1,15:1},[[0,4],[4,8],[3,7],[7,11],[10,11],[15,11],[8,12],[14,10],[10,11]],[],[],[1,5,9,13],[[12,14]]);
 case 59:return set({0:4,3:4,6:2,2:2},[[0,3],[6,7],[1,2]],[],[],[],[[1,7]]);
 case 60:return set({0:8,4:2,8:1,3:5,7:9,11:2,15:1,10:6},[[0,4],[4,8],[8,12],[2,3],[7,11],[11,15],[15,14],[6,10]],[],[],[5,9],[[14,6],[12,2]]);
 }
}

export function signature(l:Level):string{
 const variants:string[]=[];
 for(let mirror=0;mirror<2;mirror++)for(let turns=0;turns<4;turns++){
   const map=(i:number)=>{let r=Math.floor(i/l.cols),c=i%l.cols;if(mirror)c=l.cols-1-c;for(let t=0;t<turns;t++)[r,c]=[c,l.rows-1-r];return r*l.cols+c;};
   const board=Array(l.board.length).fill('');l.board.forEach((n,i)=>board[map(i)]=`${n}${l.ice?.includes(i)?'i':l.magnets?.includes(i)?'m':''}${l.stones?.includes(i)?'s':''}`);
   const arrows=l.arrows?.map(a=>{let d=['up','right','down','left'].indexOf(a.direction);if(mirror)d=(4-d)%4;d=(d+turns)%4;return [map(a.cell),d];}).sort((a,b)=>a[0]-b[0]);
   variants.push(JSON.stringify([board,l.portals?.map(p=>p.map(map).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]),l.gates?.map(g=>[map(g.switch),map(g.door)]).sort((a,b)=>a[0]-b[0])??[],arrows??[],l.bridges?.map(map).sort((a,b)=>a-b)??[]]));
 }return variants.sort()[0];
}
const levels:Built[]=[],seen=new Set<string>(),updatedSpecs:typeof specs=[];
for(const spec of specs){
 let level=authored(spec)??extension(spec);

 if(!level)throw Error(`无法生成第${spec.id}关`);
 if(level.board.filter(Boolean).length!==spec.count||level.stones!.length!==spec.stones||level.ice!.length!==spec.ice||level.magnets!.length!==spec.magnets||level.portals!.length!==spec.portals||level.portals!.flat().some(i=>level!.board[i])||(level.gates?.length??0)!==spec.gates||(level.arrows?.length??0)!==spec.arrows||(level.bridges?.length??0)!==spec.bridges)throw Error(`第${spec.id}关配置不符 ${level.board.filter(Boolean).length} / ${spec.count}`);
 if(level.solution.length<spec.budget[0]||level.solution.length>spec.budget[1])throw Error(`第${spec.id}关路径超出预算 ${level.solution.length} / ${spec.budget}`);
 const recipe=(recipes as Record<string,{seed:number;solution:Move[]}>)[spec.id];if(!recipe)throw Error(`第${spec.id}关缺少难度配置`);
 level=strengthen(level,recipe.seed);level.solution=recipe.solution;
 if(seen.has(signature(level)))throw Error(`第${spec.id}关与第${levels.find(x=>signature(x)===signature(level))?.id}关重复`);
 if(!cleared(replayLevel(level,level.solution).board))throw Error(`第${spec.id}关回放失败`);
 level.referenceSteps=level.solution.length;level.optimalSteps=level.solution.length;level.twoStarMax=level.optimalSteps+2;
 updatedSpecs.push({...spec,size:level.rows,count:level.board.filter(Boolean).length,stones:level.stones?.length??0,ice:level.ice?.length??0,magnets:level.magnets?.length??0,portals:level.portals?.length??0,gates:level.gates?.length??0,arrows:level.arrows?.length??0,bridges:level.bridges?.length??0,difficulty:level.difficulty!,budget:[level.solution.length,level.solution.length],intent:level.intent});
 seen.add(signature(level));levels.push(level);
 console.log(`${level.id} ${level.title}: ${level.rows}×${level.cols}, ${level.solution.length}步, seed ${level.seed}`);
}
await writeFile(new URL('../packages/core/levels.json',import.meta.url),JSON.stringify(levels,null,2)+'\n');
await writeFile(new URL('../config/adventure-levels.json',import.meta.url),JSON.stringify(updatedSpecs,null,2)+'\n');
