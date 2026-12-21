import {cleared,type Level,type Move} from '../../../packages/core/index';
import {applyAction,initialPosition,type Position} from '../../../packages/core/adventure';

const SLIDE_START=1100,SLIDE_END=1580,STEP_MS=2200;
export type GuideStep={
  before:Position;after:Position;move:Move;landing:number;
  instruction:string;result:string;
};

function describe(level:Level,before:Position,move:Move):GuideStep{
  const after=applyAction(level,before,move);
  const {from,to}=move,a=before.board[from],b=before.board[to],value=Math.abs(a-b);
  const exit=value?level.portals?.find(pair=>pair.includes(to))?.find(i=>i!==to):undefined;
  const direction=to===from-level.cols?'上':to===from+level.cols?'下':to<from?'左':'右';
  const target=before.kinds[to]==='ice'?'冰晶 ':before.kinds[to]==='magnet'?'磁铁 ':' ';
  const instruction=move.kind==='magnet'?`依次点击两个磁铁 ${a}`:
    `把 ${a} 向${direction}移到${b?`${target}${b}`:'空格'}`;
  const effect=[];
  if(exit!==undefined)effect.push('从另一端传出');
  if((after.openGates?.length??0)>(before.openGates?.length??0))effect.push('花门打开');
  if((after.collapsedBridges?.length??0)>(before.collapsedBridges?.length??0))effect.push('薄桥坍塌');
  if(after.kinds[to]==='ice')effect.push('仍在冰晶里');
  if(!effect.length&&!value&&move.kind!=='magnet')effect.push('一起归零');
  const calculation=move.kind==='magnet'?'同数配对，隔空归零':
    b?`${Math.max(a,b)} − ${Math.min(a,b)} = ${value}`:'数字保持不变';
  return {before,after,move,landing:exit??to,instruction,result:[calculation,...effect].join(' · ')};
}

// The final cursor is the cleared position. Scrubbing only selects snapshots.
export class Walkthrough {
  readonly steps:GuideStep[]=[];
  index=0;
  private elapsed=0;
  speed=1;
  playing=true;
  private lastTime=Date.now();

  constructor(level:Level){
    let position=initialPosition(level);
    for(const move of level.solution??[]){
      const step=describe(level,position,move);
      this.steps.push(step);
      position=step.after;
    }
    if(!this.steps.length||!cleared(position.board))throw Error('本关攻略暂不可用');
  }
  get current():GuideStep|undefined{return this.steps[this.index];}
  // Show the instruction first, slide, then hold the outcome before the next step.
  get travel(){return Math.min(1,Math.max(0,(this.elapsed-SLIDE_START)/(SLIDE_END-SLIDE_START)));}
  // During static frames wait for the next visual change instead of repainting at 60 Hz.
  nextFrameDelay(motion:boolean){
    if(this.elapsed>=SLIDE_END)return (STEP_MS-this.elapsed)/this.speed;
    if(!motion)return (SLIDE_END-this.elapsed)/this.speed;
    return Math.max(0,SLIDE_START-this.elapsed)/this.speed;
  }
  get position(){
    const step=this.current;
    if(!step)return this.steps[this.steps.length-1].after;
    return this.travel<1?step.before:step.after;
  }
  tick(now=Date.now()){
    if(!this.playing)return;
    this.elapsed+=Math.max(0,now-this.lastTime)*this.speed;
    this.lastTime=now;
    if(this.elapsed>=STEP_MS){
      this.index++;
      this.elapsed=0;
      if(!this.current)this.playing=false;
    }
  }
  seek(index:number){
    this.playing=false;
    this.index=Math.max(0,Math.min(this.steps.length,index));
    this.elapsed=0;
  }
  toggle(){
    if(!this.current)this.seek(0);
    this.playing=!this.playing;
    this.lastTime=Date.now();
  }
  cycleSpeed(){this.speed=this.speed===1?2:this.speed===2?0.5:1;}
}
