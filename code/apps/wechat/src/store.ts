import { cleared, stars, type Move } from '../../../packages/core/index';
import {CAMPAIGN,replayLevel,applyAction} from '../../../packages/core/adventure';
import {mechanics,type Mechanic,type TutorialProgress} from './tutorials';
import {levels,levelRevision,scoreFor,betterScore,type Score} from '../../../packages/core/catalog';

export {levels};
export type {Score};
export type Profile={nickname:string;updatedAt:number};
export function systemNickname(seed:unknown):string{
  const value=typeof seed==='string'?seed:'';
  if(/^游客[1-9][0-9]{5}$/.test(value))return value;
  let hash=2166136261;for(const char of value)hash=Math.imul(hash^(char.codePointAt(0)??0),16777619)>>>0;
  return `游客${100000+hash%900000}`;
}
// Strip free text from primary, backup, legacy archives and recovery journals.
export function sanitizeNicknames<T>(value:T):T{
  if(Array.isArray(value))return value.map(item=>sanitizeNicknames(item)) as T;
  if(typeof value==='string'&&/^[\s]*[\[{]/.test(value)){try{return JSON.stringify(sanitizeNicknames(JSON.parse(value))) as T;}catch{return value;}}
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,key==='nickname'?systemNickname(item):sanitizeNicknames(item)])) as T;
  return value;
}
export function nickname(value:unknown){
  if(typeof value!=='string')throw Error('请输入昵称');
  const name=value.trim();
  if(!name||Array.from(name).length>12||/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/u.test(name))throw Error('昵称需为 1～12 个可见字符');
  return name;
}
export function validProfile(value:any):value is Profile{try{return !!value&&nickname(value.nickname)===value.nickname&&Number.isSafeInteger(value.updatedAt)&&value.updatedAt>=0;}catch{return false;}}
export type SavedRun = {levelId:number;revision:number;moves:Move[]};
export type CloudLocal = {owner?:string;epoch?:string;registration?:{owner:string;operationId:string};versions:Record<string,number>;dirty:Record<string,{token:string;base:number}>;proofs:Record<string,Move[]>;proofRevisions?:Record<string,number>;conflicts:Record<string,{version:number;run:SavedRun|null}>;lastSync?:number;profileSyncedAt?:number};
export type Save = {version:1;campaign:string;current:number;progress:Record<string,Score>;runs:Record<string,SavedRun>;settings:{sound:boolean;vibration:boolean;motion:boolean};updatedAt:number;tutorials?:TutorialProgress;cloud?:CloudLocal;profile?:Profile};
export interface Storage {get(key:string):unknown;set(key:string,value:unknown):void;remove?(key:string):void;keys?():string[]}
export const SAVE_KEY = 'zero-wechat-v1';
export const fresh = ():Save => ({version:1,campaign:CAMPAIGN,current:1,progress:{},runs:{},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
export const CONTROL_KEY='zero-account-control-v2';
export type AccountOperation={action:'reset'|'delete'|'create';owner:string;epoch:string;operationId:string};
type Control={pending?:AccountOperation;deleted?:boolean;replacement?:{data:Save;deleted:boolean;cleanupOwner?:string;clearLegacy?:boolean}};
const clone = <T>(value:T):T => JSON.parse(JSON.stringify(value));
export function decodeSave(raw:unknown):Save {
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!data || data.version!==1 || data.campaign!==CAMPAIGN || !data.progress || !data.runs || !data.settings || !Number.isInteger(data.current) || !levels.some(l=>l.id===data.current)) throw Error('存档格式无效');
  for (const [id, score] of Object.entries(data.progress) as [string,Score][]) {
    const level=levelRevision(Number(id),score.revision);
    if(!level || String(level.id)!==id || !Number.isInteger(score.steps) || score.steps<Math.ceil(level.board.filter(Boolean).length/2) || score.steps>10000 || score.stars!==stars(score.steps,level.optimalSteps,level.twoStarMax)) throw Error('成绩记录无效');
  }
  let gap=false;
  for(const level of levels){if(!data.progress[level.id])gap=true;else if(gap)throw Error('进度顺序无效');}
  const unlocked = levels.find(l=>!data.progress[l.id])?.id ?? levels.length;
  if(data.current>unlocked)throw Error('当前关卡未解锁');
  for(const [id,run] of Object.entries(data.runs) as [string,SavedRun][]){
    const level=levelRevision(Number(id),run.revision);
    if(!level || String(level.id)!==id || run.levelId!==level.id || run.revision!==level.revision || level.id>unlocked || !Array.isArray(run.moves) || run.moves.length>10000)throw Error('对局记录无效');
    if(cleared(replayLevel(level,run.moves).board))throw Error('已完成对局不应留在进行中');
  }
  for(const key of ['sound','vibration','motion'])if(typeof data.settings[key]!=='boolean')throw Error('设置记录无效');
  // Lessons are local preferences: a malformed lesson flag must not discard valid progress.
  const decoded=sanitizeNicknames(clone(data));if(!validProfile(decoded.profile))delete decoded.profile;
  return {...decoded,tutorials:Object.fromEntries(mechanics.filter(k=>['introduced','learned'].includes(data.tutorials?.[k])).map(k=>[k,data.tutorials[k]]))};
}
export class LocalStore {
  data = fresh(); saveFailed=false; notice='';
  onChange?: (id:number,proof?:Move[],revision?:number)=>void;
  onProfileChange?:()=>void;
  ensureProfile(){
    if(this.data.profile||this.locked)return false;
    this.data.profile={nickname:`游客${Math.floor(100000+Math.random()*900000)}`,updatedAt:0};this.persist();return true;
  }
  rename(_value:unknown):never{throw Error('暂不支持自定义昵称');}
  private lastGood:Save|undefined;
  control:Control={};controlError=false;
  get locked(){return this.controlError||!!(this.control.pending||this.control.replacement||this.control.deleted);}
  get pendingOperation(){return this.control.pending;}
  private writable(){if(this.locked)throw Error('请先完成刚才的账号操作');}
  constructor(private storage:Storage){
    // Rewrite only nickname fields, including inactive backups; leave progress intact.
    try{
      const keys=new Set([SAVE_KEY,`${SAVE_KEY}-backup`,`${SAVE_KEY}-classic-archive`,CONTROL_KEY,...(storage.keys?.()??[]).filter(key=>key.startsWith(`${SAVE_KEY}-`)||key.startsWith('zero-account-'))]);
      for(const key of keys){const raw=storage.get(key);if(!raw)continue;
        let parsed=raw;try{if(typeof raw==='string')parsed=JSON.parse(raw);}catch{continue;}
        const safe=sanitizeNicknames(parsed);
        if(JSON.stringify(safe)!==JSON.stringify(parsed))storage.set(key,typeof raw==='string'?JSON.stringify(safe):safe);
      }
    }catch{this.saveFailed=true;this.notice='昵称清理暂未完成，请腾出设备空间后重试';}

    try{const c=storage.get(CONTROL_KEY);if(c){if(typeof c!=='object'||Array.isArray(c))throw Error('INVALID_CONTROL');this.control=clone(c as Control);}}catch{this.controlError=true;this.notice='暂时打不开游戏账号，请重新打开游戏';return;}
    if(this.control.replacement){try{this.finishReplacement();this.reopenAfterDeletion();}catch{this.saveFailed=true;}return;}
    // Upgrade completed deletions from older clients without ever loading their old backup.
    if(this.control.deleted){
      if(!this.control.pending)try{this.replaceAccount(fresh(),true);this.reopenAfterDeletion();}catch{this.saveFailed=true;}
      return;
    }
    let primary:unknown,backup:unknown;
    try{primary=storage.get(SAVE_KEY);backup=storage.get(`${SAVE_KEY}-backup`);}catch{this.controlError=true;this.notice='暂时无法读取进度，请重新打开游戏';return;}
    for(const [index,raw] of [primary,backup].entries()){
      if(!raw)continue;
      try{
        const parsed=typeof raw==='string'?JSON.parse(raw):raw as any;
        if(parsed?.version===1&&!parsed.campaign&&parsed.progress&&parsed.runs&&parsed.settings){
          // Archive both durable copies before replacing the campaign. Failure locks writes.
          try{if(!storage.get(`${SAVE_KEY}-classic-archive`))storage.set(`${SAVE_KEY}-classic-archive`,{primary,backup});}
          catch{this.controlError=true;this.notice='旧版记录暂时无法备份，请腾出存储空间后重开';return;}
          this.data=fresh();for(const k of ['sound','motion','vibration'] as const)if(typeof parsed.settings[k]==='boolean')this.data.settings[k]=parsed.settings[k];
          if(parsed.cloud?.owner)this.data.cloud={owner:parsed.cloud.owner,versions:{},dirty:{},proofs:{},conflicts:{}};
          this.notice='新版关卡从第 1 关开始，旧版记录已保留';this.persist();
        }else{
          this.data=decodeSave(raw);this.lastGood=clone(this.data);
          if(index)this.notice='已找回之前保存的进度';
        }
        return;
      }catch{/* Try the durable backup, including classic-campaign backups. */}
    }
    if(primary||backup)this.notice='暂时找不到之前的进度，先从第 1 关开始';
  }

  get totalStars(){return Object.values(this.data.progress).reduce((s,p)=>s+p.stars,0);}
  get completed(){return Object.keys(this.data.progress).length;}
  get unlocked(){return levels.find(l=>!this.data.progress[l.id])?.id ?? levels.length;}
  level(id=this.data.current){const run=this.data.runs[id],level=run?levelRevision(id,run.revision):levels.find(l=>l.id===id);if(!level)throw Error('关卡不存在');return level;}
  moves(id=this.data.current){return this.data.runs[id]?.moves ?? [];}
  position(){return replayLevel(this.level(),this.moves());}
  board(){return this.position().board;}
  start(id:number,restart=false){
    this.writable();const level=restart?levels.find(l=>l.id===id):this.level(id);if(!level)throw Error('关卡不存在');if(id>this.unlocked)throw Error('请先完成前面的关卡');
    this.data.current=id;
    if(restart || !this.data.runs[id]){this.data.runs[id]={levelId:id,revision:level.revision,moves:[]};this.onChange?.(id);}
    this.persist();
  }
  move(move:Move):{zero:boolean;complete:boolean;score?:Score;record?:boolean}{
    this.writable();const level=this.level(),position=this.position(),before=position.board,next=applyAction(level,position,move),run=this.data.runs[level.id];
    if(!run)throw Error('请先开始本关');
    if(run.moves.length>=10000)throw Error('操作记录已满，请撤销或重开');
    run.moves.push({...move});
    const complete=cleared(next.board),zero=before[move.to]===before[move.from];
    if(complete){
      const score=scoreFor(level,run.moves.length);
      const old=this.data.progress[level.id];const record=betterScore(level.id,score,old);
      if(record)this.data.progress[level.id]=score;
      const proof=clone(run.moves);delete this.data.runs[level.id];this.onChange?.(level.id,proof,level.revision);this.persist();return {zero,complete,score,record};
    }
    this.onChange?.(level.id);this.persist();return {zero,complete};
  }
  undo(){this.writable();this.data.runs[this.data.current]?.moves.pop();this.onChange?.(this.data.current);this.persist();}
  tutorial(kind:Mechanic,state:'introduced'|'learned'){this.writable();this.data.tutorials??={};if(this.data.tutorials[kind]==='learned')return;this.data.tutorials[kind]=state;this.persist();}
  setting(key:keyof Save['settings']){this.writable();this.data.settings[key]=!this.data.settings[key];this.persist();}
  beginOperation(operation:AccountOperation){
    if(this.controlError||this.control.replacement||this.control.pending)throw Error('ACCOUNT_PENDING');
    const next={...this.control,pending:clone(operation)};this.storage.set(CONTROL_KEY,next);this.control=next;
  }
  cancelOperation(){const next={...this.control};delete next.pending;this.storage.set(CONTROL_KEY,next);this.control=next;}
  replaceAccount(data:Save,deleted=false,clearLegacy=false){
    const next={...this.control,replacement:{data:sanitizeNicknames(clone(data)),deleted,clearLegacy,cleanupOwner:this.data.cloud?.owner}};
    // Persist the clean replacement BEFORE touching primary/backup. A crash must never recover the old backup.
    this.storage.set(CONTROL_KEY,next);this.control=next;this.finishReplacement();
  }
  finishReplacement(){
    const replacement=this.control.replacement;if(!replacement)return;
    if(!replacement.data.campaign){
      const old=replacement.data;
      if(!replacement.deleted&&Object.keys(old.progress).length&&!this.storage.get(`${SAVE_KEY}-classic-archive`))this.storage.set(`${SAVE_KEY}-classic-archive`,{primary:old});
      replacement.data={...fresh(),settings:clone(old.settings)};
    }
    this.data=sanitizeNicknames(clone(replacement.data));this.lastGood=undefined;
    const remove=(key:string)=>this.storage.remove?this.storage.remove(key):this.storage.set(key,null);
    try{
      if(replacement.deleted||replacement.clearLegacy)remove(`${SAVE_KEY}-classic-archive`);
      if(replacement.cleanupOwner)remove(`zero-account-${replacement.cleanupOwner}`);
      if(replacement.deleted){
        const keys=new Set([SAVE_KEY,`${SAVE_KEY}-backup`,...(this.storage.keys?.()??[]).filter(key=>key.startsWith(`${SAVE_KEY}-`)||key.startsWith('zero-account-'))]);
        for(const key of keys)if(key!==CONTROL_KEY)remove(key);
        // Remove the recovery journal LAST. Keep the current session locked only in memory,
        // so onHide cannot write the old account back and the next entry starts fresh.
        remove(CONTROL_KEY);this.control={deleted:true};
      }else{this.storage.set(`${SAVE_KEY}-backup`,clone(this.data));this.storage.set(SAVE_KEY,clone(this.data));this.storage.set(CONTROL_KEY,{});this.control={};}
      this.lastGood=replacement.deleted?undefined:clone(this.data);this.saveFailed=false;
    }catch(error){this.saveFailed=true;throw error;}
  }
  reopenAfterDeletion(){
    if(!this.control.deleted||this.controlError||this.control.pending||this.control.replacement||this.saveFailed)return false;
    this.data=fresh();this.lastGood=undefined;this.control={};this.notice='';return true;
  }
  persist(){
    if(this.locked)return;
    if(this.data.profile)this.data.profile=sanitizeNicknames(this.data.profile);this.data.updatedAt=Date.now();
    try{
      if(this.lastGood)try{this.storage.set(`${SAVE_KEY}-backup`,clone(this.lastGood));}catch{/* Primary save still takes priority. */}
      this.storage.set(SAVE_KEY,clone(this.data));this.lastGood=clone(this.data);this.saveFailed=false;
    }catch{this.saveFailed=true;}
  }
}
