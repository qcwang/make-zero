import {cleared,replay,stars,type Move} from '../../../packages/core/index';
import {levels,decodeSave,type Score,type SavedRun} from '../src/store';
export const APP_ID='wx9410c9ad299faea3';
export const COLLECTION='zero_saves_v1';
export type CloudState={version:1;progress:Record<string,Score>;verified:Record<string,Score>;runs:Record<string,{version:number;run:SavedRun|null;token:string}>;updatedAt:number};
export type SyncRequest={action:'load'|'sync';owner?:string;progress?:Record<string,Score>;proofs?:Record<string,Move[]>;changes?:Record<string,{base:number;token:string;run:SavedRun|null}>};
export const emptyState=():CloudState=>({version:1,progress:{},verified:{},runs:{},updatedAt:0});
export function mergeRequest(old:CloudState,event:SyncRequest,now=Date.now()):{state:CloudState;conflicts:string[]} {
  if(!event || !['load','sync'].includes(event.action))throw Error('INVALID_REQUEST');
  if(event.action==='load')return {state:old,conflicts:[]};
  if(JSON.stringify(event).length>750000)throw Error('SAVE_TOO_LARGE');
  // Database reads include reserved fields such as _id; never pass those back to set().
  const state:CloudState=JSON.parse(JSON.stringify({version:1,progress:old.progress,verified:old.verified,runs:old.runs,updatedAt:old.updatedAt}));
  const input=event.progress??{};
  // Imported local scores are personal progress only, never verified leaderboard entries.
  decodeSave({version:1,current:1,progress:input,runs:{},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
  for(const [id,score] of Object.entries(input))if(!state.progress[id]||score.steps<state.progress[id].steps)state.progress[id]={steps:score.steps,stars:score.stars};
  for(const [id,moves] of Object.entries(event.proofs??{})){
    const level=levels.find(l=>String(l.id)===id);
    if(!level||!Array.isArray(moves)||moves.length>10000||!cleared(replay(level.board,moves)))throw Error('INVALID_PROOF');
    const score={steps:moves.length,stars:stars(moves.length,level.optimalSteps,level.twoStarMax)};
    if(!state.progress[id])throw Error('INVALID_PROGRESS');
    if(!state.verified[id]||score.steps<state.verified[id].steps)state.verified[id]=score;
  }
  const conflicts:string[]=[];
  const changes=event.changes??{};if(Object.keys(changes).length>60)throw Error('INVALID_CHANGES');
  for(const [id,change] of Object.entries(changes)){
    if(!levels.some(l=>String(l.id)===id)||!change||!Number.isSafeInteger(change.base)||change.base<0||typeof change.token!=='string'||! /^[a-zA-Z0-9_-]{8,100}$/.test(change.token))throw Error('INVALID_CHANGE');
    if(change.run!==null){
      if(change.run?.levelId!==Number(id))throw Error('INVALID_RUN');
      decodeSave({version:1,current:1,progress:state.progress,runs:{[id]:change.run},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
    }
    const previous=state.runs[id];
    if(previous?.token===change.token)continue; // A lost response can safely be retried.
    if((previous?.version??0)!==change.base){conflicts.push(id);continue;}
    state.runs[id]={version:(previous?.version??0)+1,run:change.run===null?null:{levelId:change.run.levelId,revision:change.run.revision,moves:change.run.moves.map(({from,to})=>({from,to}))},token:change.token};
  }
  if(JSON.stringify(state).length>750000)throw Error('SAVE_TOO_LARGE');
  state.updatedAt=now;
  return {state,conflicts};
}
