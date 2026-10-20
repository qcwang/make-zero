import {CAMPAIGN,replayLevel} from '../../../packages/core/adventure';
import {levelRevision,scoreFor,betterScore} from '../../../packages/core/catalog';
import {cleared,stars,type Move} from '../../../packages/core/index';
import {levels,decodeSave,validProfile,sanitizeNicknames,type Profile,type Score,type SavedRun} from '../src/store';
export const APP_ID='wx9410c9ad299faea3';
export const COLLECTION='zero_saves_v1';
export type CloudState={version:1;campaign?:string;profile?:Profile;legacy?:unknown;epoch?:string;allowLegacyImport?:boolean;lastOperation?:{action:'reset'|'create';token:string};progress:Record<string,Score>;verified:Record<string,Score>;runs:Record<string,{version:number;run:SavedRun|null;token:string}>;updatedAt:number};
export type SyncRequest={action:'load'|'sync'|'reset'|'delete'|'create'|'checkNickname';nickname?:string;protocol?:number;catalogVersion?:number;campaign?:string;profile?:Profile;epoch?:string;operationId?:string;owner?:string;progress?:Record<string,Score>;proofs?:Record<string,Move[]>;proofRevisions?:Record<string,number>;changes?:Record<string,{base:number;token:string;run:SavedRun|null}>};
export const emptyState=():CloudState=>({version:1,campaign:CAMPAIGN,progress:{},verified:{},runs:{},updatedAt:0});
export function mergeRequest(old:CloudState,event:SyncRequest,now=Date.now()):{state:CloudState;conflicts:string[]} {
  old=sanitizeNicknames(old);event=sanitizeNicknames(event);
  if(!event || !['load','sync'].includes(event.action))throw Error('INVALID_REQUEST');
  if(event.action==='load')return {state:old,conflicts:[]};
  if(JSON.stringify(event).length>750000)throw Error('SAVE_TOO_LARGE');
  // Database reads include reserved fields such as _id; never pass those back to set().
  const state:CloudState=JSON.parse(JSON.stringify({version:1,campaign:CAMPAIGN,legacy:old.legacy,epoch:old.epoch,allowLegacyImport:old.allowLegacyImport,lastOperation:old.lastOperation,progress:old.progress,verified:old.verified,runs:old.runs,updatedAt:old.updatedAt}));
  const input=event.progress??{};
  if(old.profile)state.profile={...old.profile};
  if(event.profile!==undefined){
    if(!validProfile(event.profile)||event.profile.updatedAt>now+300000)throw Error('INVALID_PROFILE');
    if(!state.profile||event.profile.updatedAt>state.profile.updatedAt)state.profile={nickname:event.profile.nickname,updatedAt:event.profile.updatedAt};
  }
  // Imported local scores are personal progress only, never verified leaderboard entries.
  decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:input,runs:{},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
  for(const [id,score] of Object.entries(input))if(betterScore(Number(id),score,state.progress[id]))state.progress[id]={steps:score.steps,stars:score.stars,...(score.revision!==undefined?{revision:score.revision}:{})};
  for(const [id,moves] of Object.entries(event.proofs??{})){
    const level=levelRevision(Number(id),event.proofRevisions?.[id]);
    if(!level||!Array.isArray(moves)||moves.length>10000||!cleared(replayLevel(level,moves).board))throw Error('INVALID_PROOF');
    const score=scoreFor(level,moves.length);
    if(!state.progress[id])throw Error('INVALID_PROGRESS');
    if(betterScore(Number(id),score,state.verified[id]))state.verified[id]=score;
  }
  const conflicts:string[]=[];
  const changes=event.changes??{};if(Object.keys(changes).length>levels.length)throw Error('INVALID_CHANGES');
  for(const [id,change] of Object.entries(changes)){
    if(!levels.some(l=>String(l.id)===id)||!change||!Number.isSafeInteger(change.base)||change.base<0||typeof change.token!=='string'||! /^[a-zA-Z0-9_-]{8,100}$/.test(change.token))throw Error('INVALID_CHANGE');
    if(change.run!==null){
      if(change.run?.levelId!==Number(id))throw Error('INVALID_RUN');
      decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:state.progress,runs:{[id]:change.run},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
    }
    const previous=state.runs[id];
    if(previous?.token===change.token)continue; // A lost response can safely be retried.
    if((previous?.version??0)!==change.base){conflicts.push(id);continue;}
    state.runs[id]={version:(previous?.version??0)+1,run:change.run===null?null:{levelId:change.run.levelId,revision:change.run.revision,moves:change.run.moves.map(move=>({...move}))},token:change.token};
  }
  if(JSON.stringify(state).length>750000)throw Error('SAVE_TOO_LARGE');
  state.updatedAt=now;
  return {state,conflicts};
}

export type AccountResult={state:CloudState;conflicts:string[];exists:boolean;write?:boolean;remove?:boolean};
// One transaction serializes sync, reset, deletion and explicit account creation.
// No tombstone containing a user identifier is kept after deletion.
export function accountRequest(old:CloudState|undefined,event:SyncRequest,newEpoch:()=>string,now=Date.now()):AccountResult{
  old=sanitizeNicknames(old);event=sanitizeNicknames(event);
  if(event?.protocol!==4||event.campaign!==CAMPAIGN)throw Error('CLIENT_UPDATE_REQUIRED');
  if(!['load','sync','reset','delete','create'].includes(event.action))throw Error('INVALID_REQUEST');
  const absent=():AccountResult=>({state:emptyState(),conflicts:[],exists:false});
  if(event.action==='load'){
    if(!old)return absent();
    if(old.campaign!==CAMPAIGN)return {state:{...emptyState(),legacy:old,epoch:newEpoch(),allowLegacyImport:true,updatedAt:now},conflicts:[],exists:true,write:true};
    if(!old.epoch)return {state:{...old,epoch:newEpoch(),allowLegacyImport:true},conflicts:[],exists:true,write:true};
    return {state:old,conflicts:[],exists:true};
  }
  if(['reset','delete','create'].includes(event.action)&&! /^[a-zA-Z0-9_-]{8,100}$/.test(event.operationId??''))throw Error('INVALID_OPERATION');
  if(event.action==='create'){
    if(old){
      if(old.lastOperation?.action==='create'&&old.lastOperation.token===event.operationId){
        if(old.campaign!==CAMPAIGN)return {state:{...emptyState(),legacy:old,epoch:newEpoch(),allowLegacyImport:true,lastOperation:old.lastOperation,updatedAt:now},conflicts:[],exists:true,write:true};
        return {state:old,conflicts:[],exists:true};
      }
      throw Error('ACCOUNT_EXISTS');
    }
    return {state:{...emptyState(),epoch:newEpoch(),lastOperation:{action:'create',token:event.operationId!},updatedAt:now},conflicts:[],exists:true,write:true};
  }
  if(!old)return absent(); // Stale syncs NEVER create an account.
  if(event.action==='reset'&&old.lastOperation?.action==='reset'&&old.lastOperation.token===event.operationId){
    if(old.campaign!==CAMPAIGN)return {state:{...emptyState(),epoch:newEpoch(),lastOperation:old.lastOperation,updatedAt:now},conflicts:[],exists:true,write:true};
    return {state:old,conflicts:[],exists:true};
  }
  if(old.campaign!==CAMPAIGN){
    // A persisted, already-confirmed classic reset/delete can finish after upgrading.
    if(old.epoch&&event.epoch===old.epoch&&event.action==='delete')return {...absent(),remove:true};
    if(old.epoch&&event.epoch===old.epoch&&event.action==='reset')return {state:{...emptyState(),epoch:newEpoch(),lastOperation:{action:'reset',token:event.operationId!},updatedAt:now},conflicts:[],exists:true,write:true};
    return {state:{...emptyState(),legacy:old,epoch:newEpoch(),allowLegacyImport:true,updatedAt:now},conflicts:[],exists:true,write:true};
  }
  if(!old.epoch||event.epoch!==old.epoch)return {state:old,conflicts:[],exists:true}; // Reconcile; never merge a previous generation.
  if(event.action==='delete')return {...absent(),remove:true};
  if(event.action==='reset')return {state:{...emptyState(),...(old.profile?{profile:old.profile}:{}),epoch:newEpoch(),lastOperation:{action:'reset',token:event.operationId!},updatedAt:now},conflicts:[],exists:true,write:true};
  return {...mergeRequest(old,event,now),exists:true,write:true};
}
