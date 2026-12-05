import {adjacent,cleared,validBoard,type Board,type Level,type Move,type SolveResult} from './index';

// The redesigned 100 boards are a separate campaign; old paths must never be remapped.
export const LEGACY_CAMPAIGN='adventure-60-v1';
export const CAMPAIGN='adventure-100-v1';
export const ADVENTURE_RULES='adventure-v1';
export type TileKind='normal'|'ice'|'magnet';
export type Position={board:Board;kinds:TileKind[];openGates?:number[];collapsedBridges?:number[]};
export const positionKey=(p:Position)=>p.board.map((n,i)=>`${n}${n?p.kinds[i][0]:''}`).join(',')+`|g:${[...(p.openGates??[])].sort((a,b)=>a-b)}|b:${[...(p.collapsedBridges??[])].sort((a,b)=>a-b)}`;
export function validateLevel(l:Level){
  if(!validBoard(l.board,l.rows,l.cols)||![2,3,4,5,6].includes(l.rows)||l.rows!==l.cols)throw Error('棋盘格式无效');
  const valid=(i:number)=>Number.isInteger(i)&&i>=0&&i<l.board.length;
  const unique=(a:number[])=>a.every(valid)&&new Set(a).size===a.length;
  const stones=l.stones??[],ice=l.ice??[],magnets=l.magnets??[],portals=l.portals??[],gates=l.gates??[],arrows=l.arrows??[],bridges=l.bridges??[];
  const ground=[...portals.flat(),...gates.flatMap(g=>[g.switch,g.door]),...arrows.map(a=>a.cell),...bridges];
  if(!unique(stones)||!unique(ice)||!unique(magnets)||!unique(ground)||portals.some(p=>p.length!==2)||arrows.some(a=>!['up','right','down','left'].includes(a.direction)))throw Error('机关位置无效');
  if(stones.some(i=>l.board[i]||ground.includes(i))||ice.some(i=>!l.board[i]||magnets.includes(i)||ground.includes(i))||magnets.some(i=>!l.board[i])||[...portals.flat(),...gates.flatMap(g=>[g.switch,g.door])].some(i=>l.board[i]))throw Error('机关不能重叠');

}
export function initialPosition(l:Level):Position{
  validateLevel(l);
  return {board:[...l.board],kinds:l.board.map((_,i)=>l.ice?.includes(i)?'ice':l.magnets?.includes(i)?'magnet':'normal'),...(l.gates?.length?{openGates:[]}:{}),...(l.bridges?.length?{collapsedBridges:[]}: {})};
}
function validatePosition(l:Level,p:Position){
  const open=p.openGates??[],collapsed=p.collapsedBridges??[];
  if(!validBoard(p.board,l.rows,l.cols)||p.kinds.length!==p.board.length||p.kinds.some(k=>!['normal','ice','magnet'].includes(k))||(l.stones??[]).some(i=>p.board[i])||new Set(open).size!==open.length||new Set(collapsed).size!==collapsed.length||open.some(i=>!Number.isInteger(i)||i<0||i>=(l.gates?.length??0))||collapsed.some(i=>!l.bridges?.includes(i)||p.board[i])||l.gates?.some((g,i)=>!open.includes(i)&&p.board[g.door]))throw Error('棋局格式无效');
}
export function arrowTarget(l:Level,cell:number,direction:string){return cell+(direction==='up'?-l.cols:direction==='down'?l.cols:direction==='left'?-1:1);}
function settle(l:Level,before:Position,next:Position):Position{
  if(l.bridges?.length)next.collapsedBridges=[...(before.collapsedBridges??[]),...l.bridges.filter(i=>before.board[i]&&!next.board[i]&&!before.collapsedBridges?.includes(i))].sort((a,b)=>a-b);
  if(l.gates?.length)next.openGates=l.gates.flatMap((g,i)=>before.openGates?.includes(i)||next.board[g.switch]?[i]:[]);
  return next;
}
export function applyAction(l:Level,p:Position,m:Move):Position{
  validatePosition(l,p);
  const {from,to}=m,n=p.board.length;
  if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=n||to>=n||from===to||!p.board[from])throw Error('请选择一个数字');
  const next:Position={board:[...p.board],kinds:[...p.kinds],...(p.openGates?{openGates:[...p.openGates]}:{}),...(p.collapsedBridges?{collapsedBridges:[...p.collapsedBridges]}:{})};
  if(m.kind==='magnet'){
    if(p.kinds[from]!=='magnet'||p.kinds[to]!=='magnet'||p.board[from]!==p.board[to])throw Error('请选择两个相同数字的磁铁');
    next.board[from]=next.board[to]=0;next.kinds[from]=next.kinds[to]='normal';return settle(l,p,next);
  }
  if(m.kind!==undefined)throw Error('操作类型无效');
  if(p.kinds[from]==='ice')throw Error('冰块不能移动，把其他数字送过来');
  if(!adjacent(from,to,l.rows,l.cols))throw Error('只能移动到上下左右相邻格');
  if(l.stones?.includes(to))throw Error('石块挡路，换一条路试试');
  if(p.collapsedBridges?.includes(to))throw Error('薄桥已经消失，换条路或撤销');
  if(l.gates?.some((g,i)=>g.door===to&&!p.openGates?.includes(i)))throw Error('门还没开，先让数字停在同标记开关上');
  const arrow=l.arrows?.find(a=>a.cell===from);if(arrow&&arrowTarget(l,from,arrow.direction)!==to)throw Error('只能沿箭头方向离开；其他数字仍能撞进来');
  const value=Math.abs(p.board[from]-p.board[to]);
  const kind=p.board[to]?p.kinds[to]:p.kinds[from];
  next.board[from]=0;next.kinds[from]='normal';next.board[to]=value;next.kinds[to]=value?kind:'normal';
  const pair=l.portals?.find(pair=>pair.includes(to));
  if(pair&&value){
    const exit=pair[0]===to?pair[1]:pair[0];
    if(next.board[exit])throw Error('传送出口被占，请先腾空');
    next.board[to]=0;next.kinds[to]='normal';next.board[exit]=value;next.kinds[exit]=kind;
  }
  return settle(l,p,next);
}
export function replayLevel(l:Level,moves:Move[]):Position{
  if(!Array.isArray(moves)||moves.length>10000)throw Error('操作记录无效');
  return moves.reduce((p,m)=>applyAction(l,p,m),initialPosition(l));
}
export function actionFor(l:Level,p:Position,from:number,to:number,remote=true):Move{
  const move:Move={from,to};
  if(remote&&from!==to&&p.board[from]>0&&p.board[from]===p.board[to]&&p.kinds[from]==='magnet'&&p.kinds[to]==='magnet')move.kind='magnet';
  return move;
}
export function legalActions(l:Level,p:Position):Move[]{
  const moves:Move[]=[];
  for(let from=0;from<p.board.length;from++)if(p.board[from]){
    for(let to=0;to<p.board.length;to++){
      if(p.kinds[from]==='magnet'&&from<to&&p.kinds[to]==='magnet'&&p.board[from]===p.board[to])moves.push({from,to,kind:'magnet'});
      if(p.kinds[from]!=='ice'&&adjacent(from,to,l.rows,l.cols)){
        try{applyAction(l,p,{from,to});moves.push({from,to});}catch{/* Not a legal edge. */}
      }
    }
  }
  return moves;
}
export function actionDescription(l:Level,p:Position,m:Move):string{
  try{
    const next=applyAction(l,p,m);
    const bridgeGone=(next.collapsedBridges?.length??0)>(p.collapsedBridges?.length??0);
    if((next.openGates?.length??0)>(p.openGates?.length??0))return bridgeGone?'桥已消失，新门已打开':'门打开了，离开开关也不会关门';
    if(bridgeGone)return m.kind==='magnet'?'隔空归零，桥上的数字消失，桥也会塌':'格子变空，薄桥会消失；可以撤销';
    if(l.gates?.some(g=>g.switch===m.to)&&!next.board[m.to])return '归零后开关为空，不会打开新门';
    if(m.kind==='magnet')return '同数磁铁，点击配对隔空归零';
    const pair=l.portals?.find(a=>a.includes(m.to));
    if(pair&&Math.abs(p.board[m.from]-p.board[m.to]))return `传送到 ${String.fromCharCode(65+l.portals!.indexOf(pair))} 的另一端`;
    const value=next.board[m.to];
    if(!value)return '相同数字，一起归零';
    if(next.kinds[m.to]==='ice')return `得到冰 ${value}，仍然不能移动`;
    if(next.kinds[m.to]==='magnet')return `得到磁 ${value}，可以与同数磁铁配对`;
    return p.board[m.to]?`${Math.max(p.board[m.from],p.board[m.to])} − ${Math.min(p.board[m.from],p.board[m.to])} = ${value}`:'移动到空格，数字保持不变';
  }catch(e){return (e as Error).message;}
}

// Bounded best-first search, not an optimality claim. Full exhaustion alone proves a dead end.
// A stored, replay-validated suffix gives immediate guidance on authored solution positions.
export function solveLevel(l:Level,start=initialPosition(l),options:{maxStates?:number;timeoutMs?:number;now?:()=>number;useReference?:boolean}={}):SolveResult{
  validatePosition(l,start);const now=options.now??Date.now,t0=now(),limit=options.maxStates??50000;
  if(cleared(start.board))return {status:'solved',moves:[],visited:1};
  if(start.board.reduce((a,b)=>a+b,0)%2||start.board.filter(Boolean).length===1)return {status:'unsolvable',visited:1};
  if(options.useReference!==false&&l.solution){
    let p=initialPosition(l);const key=positionKey(start);
    for(let i=0;i<l.solution.length;i++){
      if(positionKey(p)===key){const moves=l.solution.slice(i);let check=p;for(const m of moves)check=applyAction(l,check,m);if(cleared(check.board))return {status:'solved',moves,visited:1};}
      p=applyAction(l,p,l.solution[i]);
    }
  }
  type Node={p:Position;g:number;rank:number;parent?:Node;move?:Move};
  const rank=(p:Position,g:number)=>{
    const occupied=p.board.flatMap((n,i)=>n?[i]:[]);let distance=0;
    for(const i of occupied){let closest=12;for(const j of occupied)if(i!==j){const remote=p.kinds[i]==='magnet'&&p.kinds[j]==='magnet'&&p.board[i]===p.board[j];closest=Math.min(closest,remote?0:Math.abs(i%l.cols-j%l.cols)+Math.abs(Math.floor(i/l.cols)-Math.floor(j/l.cols))-1);}distance+=closest;}
    return g+occupied.length*3+distance*.35;
  };
  const heap:Node[]=[];
  const push=(x:Node)=>{let i=heap.length;heap.push(x);while(i){const parent=(i-1)>>1;if(heap[parent].rank<=x.rank)break;heap[i]=heap[parent];i=parent;}heap[i]=x;};
  const pop=()=>{const head=heap[0],tail=heap.pop()!;if(heap.length){let i=0;while(i*2+1<heap.length){let child=i*2+1;if(child+1<heap.length&&heap[child+1].rank<heap[child].rank)child++;if(heap[child].rank>=tail.rank)break;heap[i]=heap[child];i=child;}heap[i]=tail;}return head;};
  push({p:start,g:0,rank:rank(start,0)});const best=new Map([[positionKey(start),0]]);
  while(heap.length){
    if(now()-t0>(options.timeoutMs??1500)||best.size>=limit)return {status:'unknown',visited:best.size};
    const node=pop();if(node.g!==best.get(positionKey(node.p)))continue;
    for(const move of legalActions(l,node.p)){
      const p=applyAction(l,node.p,move),g=node.g+1,key=positionKey(p);
      if((best.get(key)??Infinity)<=g)continue;
      const next:Node={p,g,rank:rank(p,g),parent:node,move};
      if(cleared(p.board)){const moves:Move[]=[];for(let cur:Node=next;cur.move;cur=cur.parent!)moves.push(cur.move);return {status:'solved',moves:moves.reverse(),visited:best.size};}
      if(p.board.filter(Boolean).length===1)continue;
      best.set(key,g);push(next);
    }
  }
  return {status:'unsolvable',visited:best.size};
}
