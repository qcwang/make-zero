import {solveLevel} from '../../../packages/core/adventure';
worker.onMessage(({level,position,requestId})=>{
  try {worker.postMessage({requestId,result:solveLevel(level,position,{maxStates:50000,timeoutMs:1500})});}
  catch {worker.postMessage({requestId,result:{status:'unknown',visited:0}});}
});
