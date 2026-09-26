import { solve } from '../../../packages/core/index';
self.onmessage=(e:MessageEvent)=>{const {board,requestId}=e.data;try{self.postMessage({requestId,result:solve(board,{maxStates:100000,timeoutMs:1500})});}catch{self.postMessage({requestId,result:{status:'unknown',visited:0}});}};
