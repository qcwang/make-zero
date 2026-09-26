import { applyMove, cleared, replay, stars, type Level, type Move } from '../../../packages/core/index';
import source from '../../../packages/core/levels.json';

export const levels: Level[] = source.map(({id,revision,rulesVersion,board,rows,cols,optimalSteps,twoStarMax,title,orderNo}) =>
  ({id,revision,rulesVersion,board:[...board],rows,cols,optimalSteps,twoStarMax,title,orderNo}));
export type Score = {steps:number;stars:number};
export type SavedRun = {levelId:number;revision:number;moves:Move[]};
export type CloudLocal = {owner?:string;epoch?:string;versions:Record<string,number>;dirty:Record<string,{token:string;base:number}>;proofs:Record<string,Move[]>;conflicts:Record<string,{version:number;run:SavedRun|null}>;lastSync?:number};
export type Save = {version:1;current:number;progress:Record<string,Score>;runs:Record<string,SavedRun>;settings:{sound:boolean;vibration:boolean;motion:boolean};updatedAt:number;cloud?:CloudLocal};
export interface Storage {get(key:string):unknown;set(key:string,value:unknown):void;remove?(key:string):void}
export const SAVE_KEY = 'zero-wechat-v1';
export const fresh = ():Save => ({version:1,current:1,progress:{},runs:{},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
export const CONTROL_KEY='zero-account-control-v2';
export type AccountOperation={action:'reset'|'delete'|'create';owner:string;epoch:string;operationId:string};
type Control={pending?:AccountOperation;deleted?:boolean;replacement?:{data:Save;deleted:boolean;cleanupOwner?:string}};
const clone = <T>(value:T):T => JSON.parse(JSON.stringify(value));
export function decodeSave(raw:unknown):Save {
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!data || data.version!==1 || !data.progress || !data.runs || !data.settings || !Number.isInteger(data.current) || !levels.some(l=>l.id===data.current)) throw Error('存档格式无效');
  for (const [id, score] of Object.entries(data.progress) as [string,Score][]) {
    const level=levels.find(l=>String(l.id)===id);
    if(!level || !Number.isInteger(score.steps) || score.steps<level.optimalSteps || score.steps>10000 || score.stars!==stars(score.steps,level.optimalSteps,level.twoStarMax)) throw Error('成绩记录无效');
  }
  let gap=false;
  for(const level of levels){if(!data.progress[level.id])gap=true;else if(gap)throw Error('进度顺序无效');}
  const unlocked = levels.find(l=>!data.progress[l.id])?.id ?? levels.length;
  if(data.current>unlocked)throw Error('当前关卡未解锁');
  for(const [id,run] of Object.entries(data.runs) as [string,SavedRun][]){
    const level=levels.find(l=>String(l.id)===id);
    if(!level || run.levelId!==level.id || run.revision!==level.revision || level.id>unlocked || !Array.isArray(run.moves) || run.moves.length>10000)throw Error('对局记录无效');
    if(cleared(replay(level.board,run.moves)))throw Error('已完成对局不应留在进行中');
  }
  for(const key of ['sound','vibration','motion'])if(typeof data.settings[key]!=='boolean')throw Error('设置记录无效');
  return clone(data);
}
export class LocalStore {
  data = fresh(); saveFailed=false; notice='';
  onChange?: (id:number,proof?:Move[])=>void;
  private lastGood:Save|undefined;
  control:Control={};controlError=false;
  get locked(){return this.controlError||!!(this.control.pending||this.control.replacement||this.control.deleted);}
  get pendingOperation(){return this.control.pending;}
  private writable(){if(this.locked)throw Error('请先完成刚才的账号操作');}
  constructor(private storage:Storage){
    try{const c=storage.get(CONTROL_KEY);if(c){if(typeof c!=='object'||Array.isArray(c))throw Error('INVALID_CONTROL');this.control=clone(c as Control);}}catch{this.controlError=true;this.notice='暂时打不开游戏账号，请重新打开游戏';return;}
    if(this.control.replacement){try{this.finishReplacement();}catch{this.saveFailed=true;}return;}
    if(this.control.deleted)return;
    try {const raw=storage.get(SAVE_KEY);if(raw){this.data=decodeSave(raw);this.lastGood=clone(this.data);}}
    catch {try{this.data=decodeSave(storage.get(`${SAVE_KEY}-backup`));this.lastGood=clone(this.data);this.notice='已找回之前保存的进度';}catch{this.notice='暂时找不到之前的进度，先从第 1 关开始';}}
  }
  get totalStars(){return Object.values(this.data.progress).reduce((s,p)=>s+p.stars,0);}
  get completed(){return Object.keys(this.data.progress).length;}
  get unlocked(){return levels.find(l=>!this.data.progress[l.id])?.id ?? levels.length;}
  level(id=this.data.current){const level=levels.find(l=>l.id===id);if(!level)throw Error('关卡不存在');return level;}
  moves(id=this.data.current){return this.data.runs[id]?.moves ?? [];}
  board(){return replay(this.level().board,this.moves());}
  start(id:number,restart=false){
    this.writable();const level=this.level(id);if(id>this.unlocked)throw Error('请先完成前面的关卡');
    this.data.current=id;
    if(restart || !this.data.runs[id]){this.data.runs[id]={levelId:id,revision:level.revision,moves:[]};this.onChange?.(id);}
    this.persist();
  }
  move(move:Move):{zero:boolean;complete:boolean;score?:Score;record?:boolean}{
    this.writable();const level=this.level(),before=this.board(),next=applyMove(before,move),run=this.data.runs[level.id];
    if(!run)throw Error('请先开始本关');
    if(run.moves.length>=10000)throw Error('操作记录已满，请撤销或重开');
    run.moves.push({...move});
    const complete=cleared(next),zero=before[move.to]===before[move.from];
    if(complete){
      const score={steps:run.moves.length,stars:stars(run.moves.length,level.optimalSteps,level.twoStarMax)};
      const old=this.data.progress[level.id];const record=!old || score.steps<old.steps;
      if(record)this.data.progress[level.id]=score;
      const proof=clone(run.moves);delete this.data.runs[level.id];this.onChange?.(level.id,proof);this.persist();return {zero,complete,score,record};
    }
    this.onChange?.(level.id);this.persist();return {zero,complete};
  }
  undo(){this.writable();this.data.runs[this.data.current]?.moves.pop();this.onChange?.(this.data.current);this.persist();}
  setting(key:keyof Save['settings']){this.writable();this.data.settings[key]=!this.data.settings[key];this.persist();}
  beginOperation(operation:AccountOperation){
    if(this.controlError||this.control.replacement||this.control.pending)throw Error('ACCOUNT_PENDING');
    const next={...this.control,pending:clone(operation)};this.storage.set(CONTROL_KEY,next);this.control=next;
  }
  cancelOperation(){const next={...this.control};delete next.pending;this.storage.set(CONTROL_KEY,next);this.control=next;}
  replaceAccount(data:Save,deleted=false){
    const next={...this.control,replacement:{data:clone(data),deleted,cleanupOwner:this.data.cloud?.owner}};
    // Persist the clean replacement BEFORE touching primary/backup. A crash must never recover the old backup.
    this.storage.set(CONTROL_KEY,next);this.control=next;this.finishReplacement();
  }
  finishReplacement(){
    const replacement=this.control.replacement;if(!replacement)return;
    this.data=clone(replacement.data);this.lastGood=undefined;
    const remove=(key:string)=>this.storage.remove?this.storage.remove(key):this.storage.set(key,null);
    try{
      if(replacement.cleanupOwner)remove(`zero-account-${replacement.cleanupOwner}`);
      if(replacement.deleted){remove(SAVE_KEY);remove(`${SAVE_KEY}-backup`);}
      else{this.storage.set(`${SAVE_KEY}-backup`,clone(this.data));this.storage.set(SAVE_KEY,clone(this.data));}
      const next:Control=replacement.deleted?{deleted:true}:{};this.storage.set(CONTROL_KEY,next);this.control=next;
      this.lastGood=replacement.deleted?undefined:clone(this.data);this.saveFailed=false;
    }catch(error){this.saveFailed=true;throw error;}
  }
  persist(){
    if(this.locked)return;
    this.data.updatedAt=Date.now();
    try{
      if(this.lastGood)try{this.storage.set(`${SAVE_KEY}-backup`,clone(this.lastGood));}catch{/* Primary save still takes priority. */}
      this.storage.set(SAVE_KEY,clone(this.data));this.lastGood=clone(this.data);this.saveFailed=false;
    }catch{this.saveFailed=true;}
  }
}
