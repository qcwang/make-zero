import { UNDO_LIMIT, cleared, stars, type Move } from '../../../packages/core/index';
import {CAMPAIGN,LEGACY_CAMPAIGN,replayLevel,applyAction} from '../../../packages/core/adventure';
import {mechanics,type Mechanic,type TutorialProgress} from './tutorials';
import {levels,legacyLevels,levelRevision,legacyLevelRevision,CAMPAIGN_REVISION,scoreFor,betterScore,type Score} from '../../../packages/core/catalog';
import {beijingDate,dailyLevel,decodeDaily,type DailyRecords} from '../../../packages/core/daily';
import {FREE_CREDITS,afterRestart,validateCredits,validateUndoBalance,type Credit,type RunCredits} from '../../../packages/core/run-credits';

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
function validProfile(value:any):value is Profile{return !!value&&typeof value.nickname==='string'&&/^游客[1-9][0-9]{5}$/.test(value.nickname)&&Number.isSafeInteger(value.updatedAt)&&value.updatedAt>=0;}
export type SavedRun = {levelId:number;revision:number;moves:Move[];undosUsed?:number;rewardedUndoAvailable?:boolean;credits?:RunCredits};
export type Save = {version:2;campaign:string;current:number;progress:Record<string,Score>;runs:Record<string,SavedRun>;settings:{sound:boolean;vibration:boolean;motion:boolean};updatedAt:number;tutorials?:TutorialProgress;profile?:Profile;dailyAccess?:boolean;daily?:DailyRecords};
export interface Storage {get(key:string):unknown;set(key:string,value:unknown):void;remove?(key:string):void;keys?():string[]}
export const SAVE_KEY = 'zero-wechat-v1';
export const LEGACY_ARCHIVE_KEY=`${SAVE_KEY}-adventure-200-archive`;
export const fresh = ():Save => ({version:2,campaign:CAMPAIGN,current:1,progress:{},runs:{},settings:{sound:true,vibration:true,motion:true},updatedAt:0});
export const CONTROL_KEY='zero-account-control-v2';
export const JOURNAL_KEY='zero-local-operation-v1';
type Replacement={data:Save;clearLegacy:boolean};
const clone = <T>(value:T):T => JSON.parse(JSON.stringify(value));
function decodeCampaign(raw:unknown,legacy=false):Save {
  const catalog=legacy?legacyLevels:levels, campaign=legacy?LEGACY_CAMPAIGN:CAMPAIGN, resolve=legacy?legacyLevelRevision:levelRevision;
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!data || ![1,2].includes(data.version) || data.campaign!==campaign || !data.progress || !data.runs || !data.settings || !Number.isInteger(data.current) || !catalog.some(l=>l.id===data.current)) throw Error('存档格式无效');
  for (const [id, score] of Object.entries(data.progress) as [string,Score][]) {
    const level=resolve(Number(id),score.revision);
    if(!level || !legacy&&level.revision!==CAMPAIGN_REVISION || String(level.id)!==id || !Number.isInteger(score.steps) || score.steps<(!legacy&&level.optimalProven?level.optimalSteps:Math.ceil(level.board.filter(Boolean).length/2)) || score.steps>10000 || score.stars!==stars(score.steps,level.optimalSteps,level.twoStarMax)) throw Error('成绩记录无效');
  }
  let gap=false;
  for(const level of catalog){if(!data.progress[level.id])gap=true;else if(gap)throw Error('进度顺序无效');}
  const unlocked = catalog.find(l=>!data.progress[l.id])?.id ?? catalog.length;
  if(data.current>unlocked)throw Error('当前关卡未解锁');
  for(const [id,run] of Object.entries(data.runs) as [string,SavedRun][]){
    const level=resolve(Number(id),run.revision);
    if(!level || !legacy&&level.revision!==CAMPAIGN_REVISION || String(level.id)!==id || run.levelId!==level.id || run.revision!==level.revision || level.id>unlocked || !Array.isArray(run.moves) || run.moves.length>10000)throw Error('对局记录无效');
    validateUndoBalance(run);
    validateCredits(run.credits);
    if('rewardedUndoUsed' in run&&run.rewardedUndoUsed!==undefined&&typeof run.rewardedUndoUsed!=='boolean')throw Error('额外撤销记录无效');
    if(cleared(replayLevel(level,run.moves).board))throw Error('已完成对局不应留在进行中');
  }
  for(const key of ['sound','vibration','motion'])if(typeof data.settings[key]!=='boolean')throw Error('设置记录无效');
  // Lessons are local preferences: a malformed lesson flag must not discard valid progress.
  const decoded=sanitizeNicknames(clone(data));
  for(const run of Object.values(decoded.runs) as any[]){
    delete run.restartsUsed;
    delete run.rewardedUndoUsed; // Older versions already applied this undo immediately.
  }
  if(!validProfile(decoded.profile))delete decoded.profile;
  return {version:2,campaign,current:decoded.current,progress:decoded.progress,runs:decoded.runs,settings:decoded.settings,updatedAt:Number.isFinite(decoded.updatedAt)?decoded.updatedAt:0,...(decoded.profile?{profile:decoded.profile}:{}),...(decoded.dailyAccess===true?{dailyAccess:true}:{}),...(decoded.daily!==undefined?{daily:decodeDaily(decoded.daily)}:{}),tutorials:Object.fromEntries(mechanics.filter(k=>['introduced','learned'].includes(data.tutorials?.[k])).map(k=>[k,data.tutorials[k]]))};
}
export const decodeSave=(raw:unknown):Save=>decodeCampaign(raw);
export const decodeLegacySave=(raw:unknown):Save=>decodeCampaign(raw,true);
const decodeAny=(raw:any):Save=>{const data=typeof raw==='string'?JSON.parse(raw):raw;return decodeCampaign(data,data?.campaign===LEGACY_CAMPAIGN);};
export class LocalStore {
  data = fresh(); saveFailed=false; notice='';
  activeDailyDate:string|undefined;
  ensureProfile(){
    if(this.data.profile||this.locked)return false;
    this.data.profile={nickname:`游客${Math.floor(100000+Math.random()*900000)}`,updatedAt:0};this.persist();return true;
  }
  private lastGood:Save|undefined;
  private replacement:Replacement|undefined;
  private readFailed=false;
  get locked(){return this.readFailed||!!this.replacement;}
  private writable(){if(this.locked)throw Error('请先在本机存档中重试保存');}
  constructor(private storage:Storage,private now:()=>number=()=>Date.now()){this.load();}
  private remove(key:string){if(this.storage.remove)this.storage.remove(key);else this.storage.set(key,null);}
  private upgrade(data:Save,source:unknown={primary:data}):Save{
    if(data.campaign!==LEGACY_CAMPAIGN)return data;
    // Archive first. A failure here must leave both durable old saves untouched.
    if(!this.storage.get(LEGACY_ARCHIVE_KEY))this.storage.set(LEGACY_ARCHIVE_KEY,sanitizeNicknames(clone(source)));
    this.notice='100关已更新，从第 1 关开始；旧主线记录已保留';
    return {...fresh(),...(data.dailyAccess||Object.keys(data.progress).length>=5?{dailyAccess:true}:{}),settings:clone(data.settings),updatedAt:data.updatedAt,...(data.profile?{profile:clone(data.profile)}:{}),...(data.daily?{daily:clone(data.daily)}:{}),tutorials:clone(data.tutorials??{})};
  }
  private load(){
    this.readFailed=false;
    try{
      const journal=this.storage.get(JOURNAL_KEY);
      if(journal){
        const record=typeof journal==='string'?JSON.parse(journal):journal as Replacement;
        if(typeof record.clearLegacy!=='boolean')throw Error('INVALID_JOURNAL');
        this.replacement={data:this.upgrade(decodeAny(record.data)),clearLegacy:record.clearLegacy};
        this.finishReplacement();return;
      }
      const rawControl=this.storage.get(CONTROL_KEY);
      // wx.getStorageSync returns an empty string for a missing key. Only parse
      // an actual record; malformed non-empty records must still protect old data.
      const control=typeof rawControl==='string'&&rawControl!==''?JSON.parse(rawControl):rawControl as any;
      if(control&&(typeof control!=='object'||Array.isArray(control)))throw Error('INVALID_CONTROL');
      // A durable deletion/replacement is authoritative: never recover its old backup.
      if(control?.deleted||control?.replacement?.deleted||control?.pending?.action==='delete'){
        this.replace(fresh(),true);this.notice='已清空本机记录，现在可以从头开始';return;
      }
      if(control?.replacement){
        const old=control.replacement.data;
        let data:Save;
        if(old?.campaign)data=this.upgrade(decodeAny(old));
        else{
          if(!old||!old.settings||!old.progress)throw Error('INVALID_REPLACEMENT');
          if(Object.keys(old.progress).length&&!this.storage.get(`${SAVE_KEY}-classic-archive`))this.storage.set(`${SAVE_KEY}-classic-archive`,sanitizeNicknames({primary:old}));
          data=fresh();data.settings=clone(old.settings);data=decodeSave(data);
        }
        this.replace(data,!!control.replacement.clearLegacy);return;
      }
      const primary=this.storage.get(SAVE_KEY),backup=this.storage.get(`${SAVE_KEY}-backup`);
      let loaded=false,needsMigration=false;
      for(const [index,raw] of [primary,backup].entries()){
        if(!raw)continue;
        let parsed:any;try{parsed=typeof raw==='string'?JSON.parse(raw):raw;}catch{continue;}
        if(parsed&&[1,2].includes(parsed.version)&&!parsed.campaign&&parsed.progress&&parsed.runs&&parsed.settings){
          // Archive the incompatible classic campaign before overwriting either durable copy.
          if(!this.storage.get(`${SAVE_KEY}-classic-archive`))this.storage.set(`${SAVE_KEY}-classic-archive`,sanitizeNicknames({primary,backup}));
          this.data=fresh();for(const key of ['sound','motion','vibration'] as const)if(typeof parsed.settings[key]==='boolean')this.data.settings[key]=parsed.settings[key];
          this.notice='新版关卡从第 1 关开始，旧版记录已保留';needsMigration=true;loaded=true;break;
        }
        let valid:Save;try{valid=decodeAny(parsed);}catch{continue;}
        this.data=this.upgrade(valid,{primary,backup});
        this.lastGood=clone(this.data);loaded=true;
        needsMigration=parsed.version!==2||JSON.stringify(parsed)!==JSON.stringify(this.data);
        if(index&&parsed.campaign!==LEGACY_CAMPAIGN)this.notice='已找回之前保存的进度';
        break;
      }
      if(control?.pending?.action==='reset'){
        const data=fresh();data.settings=clone(this.data.settings);if(this.data.profile)data.profile=clone(this.data.profile);
        this.replace(data,true);this.notice='已重置本机进度，回到第 1 关';return;
      }
      if(control?.pending&&!['create','reset','delete'].includes(control.pending.action))throw Error('INVALID_CONTROL');
      if(!loaded&&(primary||backup))this.notice='暂时找不到之前的进度，先从第 1 关开始';
      if(needsMigration||rawControl)this.replace(this.data,false);
      this.saveFailed=false;
    }catch{this.saveFailed=true;if(!this.replacement)this.readFailed=true;this.notice='本机存档暂未处理完，请重试或重新打开游戏';}
  }
  private replace(data:Save,clearLegacy:boolean){
    this.replacement={data:decodeSave(data),clearLegacy};this.finishReplacement();
  }
  private finishReplacement(){
    const next=this.replacement;if(!next)return;
    // The journal is written first and removed last, so any crash resumes the same replacement.
    this.storage.set(JOURNAL_KEY,clone(next));
    this.data=clone(next.data);this.lastGood=undefined;
    this.storage.set(`${SAVE_KEY}-backup`,clone(this.data));
    this.storage.set(SAVE_KEY,clone(this.data));
    for(const key of this.storage.keys?.()??[])if(key.startsWith('zero-account-')&&key!==CONTROL_KEY)this.remove(key);
    if(next.clearLegacy){this.remove(`${SAVE_KEY}-classic-archive`);this.remove(LEGACY_ARCHIVE_KEY);}
    this.remove(CONTROL_KEY);this.remove(JOURNAL_KEY);
    this.lastGood=clone(this.data);this.replacement=undefined;this.readFailed=false;this.saveFailed=false;
  }
  reset(){
    this.writable();const data=fresh();data.settings=clone(this.data.settings);if(this.data.profile)data.profile=clone(this.data.profile);
    this.activeDailyDate=undefined;
    try{this.replace(data,true);}catch{this.saveFailed=true;throw Error('本机重置尚未完成，请重试保存');}
  }
  retrySave(){
    try{
      if(this.replacement)this.finishReplacement();
      else if(this.readFailed)this.load();
      else this.persist();
    }catch{this.saveFailed=true;}
  }

  get totalStars(){return Object.values(this.data.progress).reduce((s,p)=>s+p.stars,0);}
  get completed(){return Object.keys(this.data.progress).length;}
  get unlocked(){return levels.find(l=>!this.data.progress[l.id])?.id ?? levels.length;}
  get today(){return beijingDate(this.now());}
  get dailyUnlocked(){return true;}
  dailyEntry(date=this.today){return this.data.daily?.[date];}
  get pendingDailyDate(){const dates=Object.keys(this.data.daily??{}).filter(d=>d<this.today&&this.data.daily![d].run!==undefined).sort();return dates[dates.length-1];}
  leaveDaily(){this.activeDailyDate=undefined;}
  startDaily(restart=false,date=this.today){
    this.writable();
    const old=this.dailyEntry(date);
    if(date!==this.today&&(date>this.today||restart||old?.run===undefined))throw Error('今日挑战已更新，不能重开往日挑战');
    const level=dailyLevel(date);
    this.data.daily??={};
    const entry=this.data.daily[date]??(this.data.daily[date]={version:1,levelId:level.id,revision:level.revision});
    if(restart&&entry.run)entry.credits=afterRestart(entry.credits);
    if(restart||entry.run===undefined){entry.run=[];entry.undosUsed=0;delete entry.rewardedUndoAvailable;}
    this.activeDailyDate=date;this.persist();
  }
  level(id?:number){
    if(id===undefined&&this.activeDailyDate)return dailyLevel(this.activeDailyDate);
    id??=this.data.current;const run=this.data.runs[id],level=run?levelRevision(id,run.revision):levels.find(l=>l.id===id);if(!level)throw Error('关卡不存在');return level;
  }
  moves(id?:number){if(id===undefined&&this.activeDailyDate)return this.dailyEntry(this.activeDailyDate)?.run??[];return this.data.runs[id??this.data.current]?.moves ?? [];}
  position(){return replayLevel(this.level(),this.moves());}
  board(){return this.position().board;}
  start(id:number,restart=false){
    this.writable();const level=restart?levels.find(l=>l.id===id):this.level(id);if(!level)throw Error('关卡不存在');if(id>this.unlocked)throw Error('请先完成前面的关卡');
    const previous=this.data.runs[id];
    const credits=restart&&previous?afterRestart(previous.credits):undefined;
    this.leaveDaily();
    this.data.current=id;
    if(restart || !previous){this.data.runs[id]={levelId:id,revision:level.revision,moves:[],undosUsed:0,...(credits?{credits}:{})};}
    this.persist();
  }
  move(move:Move):{zero:boolean;complete:boolean;score?:Score;record?:boolean}{
    this.writable();const level=this.level(),position=this.position(),before=position.board,next=applyAction(level,position,move),daily=this.activeDailyDate?this.dailyEntry(this.activeDailyDate):undefined,run=daily?.run!==undefined?{moves:daily.run}:this.activeDailyDate?undefined:this.data.runs[level.id];
    if(!run)throw Error('请先开始本关');
    if(run.moves.length>=10000)throw Error('操作记录已满，请撤销或重开');
    run.moves.push({...move});
    const complete=cleared(next.board),zero=before[move.to]===before[move.from];
    if(complete){
      const score=scoreFor(level,run.moves.length);
      const old=daily?daily.best:this.data.progress[level.id];const record=betterScore(level.id,score,old);
      if(daily){if(record)daily.best=score;delete daily.run;delete daily.undosUsed;delete daily.rewardedUndoAvailable;delete daily.credits;}
      else{if(record)this.data.progress[level.id]=score;delete this.data.runs[level.id];}
      this.persist();return {zero,complete,score,record};
    }
    this.persist();return {zero,complete};
  }
  private get activeRun(){
    if(!this.activeDailyDate)return this.data.runs[this.data.current];
    const entry=this.dailyEntry(this.activeDailyDate);
    return entry?.run?entry:undefined;
  }
  get credits():Readonly<RunCredits>{return this.activeRun?.credits??FREE_CREDITS;}
  useGuide(){
    const run=this.activeRun;
    if(this.locked||!run||!this.credits.guide)return false;
    run.credits={...this.credits,guide:0};this.persist();return true;
  }
  grantCredit(kind:Credit,moves:Move[],last:Move|undefined){
    const run=this.activeRun;
    if(!run||this.locked||this.credits[kind]||this.moves()!==moves||moves[moves.length-1]!==last)return false;
    if(kind==='restart'&&!this.restartAllowed)return false;
    run.credits={...this.credits,[kind]:1};this.persist();return true;
  }
  get canRestart(){return this.restartAllowed&&this.credits.restart>0;}
  get restartAllowed(){
    if(this.locked)return false;
    return this.activeDailyDate?this.activeDailyDate===this.today&&this.dailyEntry(this.activeDailyDate)?.run!==undefined:!!this.data.runs[this.data.current];
  }
  get undosRemaining(){
    const run=this.activeRun;
    return run?.rewardedUndoAvailable?1:UNDO_LIMIT-(run?.undosUsed??0);
  }
  get canUndo(){return this.moves().length>0&&this.undosRemaining>0;}
  // Daily records survive a restart, but their move arrays are always replaced.
  get rewardedUndoRun():Move[]|undefined{
    if(!this.locked&&this.activeRun&&this.undosRemaining===0)return this.moves();
  }
  grantRewardedUndo(moves:Move[],last:Move|undefined){
    const run=this.activeRun;
    if(!run||this.rewardedUndoRun!==moves||moves[moves.length-1]!==last)return false;
    run.rewardedUndoAvailable=true;this.persist();return true;
  }
  undo(){
    this.writable();if(!this.canUndo)return false;
    const run=this.activeRun;
    if(!run)return false;
    this.moves().pop();
    if(run.rewardedUndoAvailable)delete run.rewardedUndoAvailable;
    else run.undosUsed=(run.undosUsed??0)+1;
    this.persist();return true;
  }
  tutorial(kind:Mechanic,state:'introduced'|'learned'){this.writable();this.data.tutorials??={};if(this.data.tutorials[kind]==='learned')return;this.data.tutorials[kind]=state;this.persist();}
  setting(key:keyof Save['settings']){this.writable();this.data.settings[key]=!this.data.settings[key];this.persist();}
  persist(){
    if(this.locked)return;
    if(this.data.profile)this.data.profile=sanitizeNicknames(this.data.profile);this.data.updatedAt=Date.now();
    try{
      if(this.lastGood)try{this.storage.set(`${SAVE_KEY}-backup`,clone(this.lastGood));}catch{/* Primary save still takes priority. */}
      this.storage.set(SAVE_KEY,clone(this.data));this.lastGood=clone(this.data);this.saveFailed=false;
    }catch{this.saveFailed=true;}
  }
}
