import {type Level,type SolveResult} from '../../../packages/core/index';
import {solveLevel,type Position} from '../../../packages/core/adventure';
export class Hints {
  private serial=0;private thread:any;private timer:ReturnType<typeof setTimeout>|undefined;
  cancel(){this.serial++;if(this.timer)clearTimeout(this.timer);this.timer=undefined;try{this.thread?.terminate();}catch{}this.thread=undefined;}
  request(level:Level,position:Position,done:(result:SolveResult)=>void){
    this.cancel();const requestId=this.serial;
    const finish=(result:SolveResult)=>{if(requestId!==this.serial)return;this.cancel();done(result);};
    try{
      this.thread=wx.createWorker('workers/hint.js');
      this.thread.onMessage((message:any)=>{if(message.requestId===requestId)finish(message.result);});
      this.thread.onProcessKilled?.(()=>finish({status:'unknown',visited:0}));
      this.timer=setTimeout(()=>finish({status:'unknown',visited:0}),2300);
      this.thread.postMessage({level,position,requestId});
    }catch{
      // A bounded fallback keeps older runtimes usable without a long UI stall.
      this.timer=setTimeout(()=>{try{finish(solveLevel(level,position,{maxStates:1500,timeoutMs:20}));}catch{finish({status:'unknown',visited:0});}},0);
    }
  }
}
