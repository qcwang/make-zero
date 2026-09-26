import {solve} from '../../../packages/core/index';
worker.onMessage(({board,requestId})=>{
  try {worker.postMessage({requestId,result:solve(board,{maxStates:100000,timeoutMs:1500})});}
  catch {worker.postMessage({requestId,result:{status:'unknown',visited:0}});}
});
