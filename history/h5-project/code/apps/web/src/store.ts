import { api,ApiError,setApiUser } from './api';
import { cleared,replay,type Move } from '../../../packages/core/index';
import type { Run,LocalRun,CatalogLevel,Progress,AccountProfile } from '../../../packages/core/contracts';

type Archive={userId:string;run:LocalRun;reason:string;at:string};
type Cache={version:1;userId:string;profile:AccountProfile|null;levels:CatalogLevel[];progress:Progress[];runs:Record<string,LocalRun>;requestIds:Record<string,string>;archives:Archive[]};
const fresh=():Cache=>({version:1,userId:'',profile:null,levels:[],progress:[],runs:{},requestIds:{},archives:[]});
const same=(a:Move[],b:Move[])=>JSON.stringify(a)===JSON.stringify(b);
export class GameStore extends EventTarget {
  data:Cache=fresh(); localFailure=false; offline=!navigator.onLine; identityLost=false; syncing=false; ready=false;
  conflicts=new Map<string,Run>();invalid=new Map<string,string>();lastError='';
  private inFlight:Promise<void>|null=null;
  private changingIdentity=false;
  constructor(){super();try{const text=localStorage.getItem('zero-v1');if(text){const d=JSON.parse(text);if(d.version===1&&d.runs&&Array.isArray(d.levels)&&Array.isArray(d.archives)){for(const r of Object.values(d.runs) as LocalRun[])replay(r.run.level.board,r.moves);this.data={...fresh(),...d};}}}catch{this.lastError='本机记录无法读取，云端记录仍会尝试恢复';}
    setApiUser(this.data.userId);
    window.addEventListener('storage',e=>{if(e.key!=='zero-v1'||!e.newValue)return;try{const saved=JSON.parse(e.newValue);if(saved.userId&&this.data.userId&&saved.userId!==this.data.userId){this.identityLost=true;this.ready=false;this.emit();}}catch{/* Ignore malformed external cache writes. */}});
    window.addEventListener('online',()=>{this.offline=false;this.emit();void this.sync();});window.addEventListener('offline',()=>{this.offline=true;this.emit();});
    setInterval(()=>{void this.sync();},5000);
    document.addEventListener('visibilitychange',()=>{if(document.hidden){this.persist();void this.sync();}});
    window.addEventListener('beforeunload',e=>{if(this.unsafe()){e.preventDefault();e.returnValue='';}});
  }
  emit(){this.dispatchEvent(new Event('change'));}
  persist(replaceIdentity=false){try{
    let saved:{userId?:string}|null=null;try{saved=JSON.parse(localStorage.getItem('zero-v1')||'null');}catch{/* Replace unreadable cache data. */}
    if(!replaceIdentity&&saved?.userId&&saved.userId!==this.data.userId){this.identityLost=true;this.ready=false;this.emit();return;}
    localStorage.setItem('zero-v1',JSON.stringify(this.data));this.localFailure=false;
  }catch{this.localFailure=true;}this.emit();}
  unsafe(){return this.localFailure && Object.values(this.data.runs).some(r=>r.dirty||r.pendingComplete);}
  async boot(replace=false){
    this.lastError='';this.ready=false;
    try{
      let me:AccountProfile;
      if(this.data.userId && !replace)me=await api('/me');else me=await api('/auth/guest','POST',{replace});
      if(this.data.userId && me.userId!==this.data.userId && !replace){this.identityLost=true;this.emit();throw new ApiError(401,'当前身份与本机记录不同');}
      if(replace){for(const r of Object.values(this.data.runs))this.archive(r,'用户确认新游客');const archives=this.data.archives;this.data=fresh();this.data.archives=archives;}
      this.data.userId=me.userId;this.data.profile=me;setApiUser(me.userId);this.identityLost=false;this.offline=false;
      if(replace){this.conflicts.clear();this.invalid.clear();this.persist(true);}
      await this.refresh();
      const {runs}=await api<{runs:Run[]}>('/me/runs?status=active&limit=100');
      for(const run of runs){const local=this.data.runs[run.id];if(!local||(!local.dirty&&!local.pendingComplete))this.adopt(run);}
      this.ready=true;this.persist();void this.sync();
    }catch(e){this.handleError(e);throw e;}
  }
  async bindAccount(nickname:string){
    try{
      const result=await api<{profile:AccountProfile}>('/me/recovery','POST',{nickname});
      this.data.profile=result.profile;this.persist();void this.sync();
    }catch(e){
      // Refresh the binding state if the successful response was lost.
      try{this.data.profile=await api<AccountProfile>('/me');this.persist();}catch{/* Keep the original failure. */}
      if(e instanceof ApiError&&e.status===401)this.handleError(e);
      throw e;
    }
  }
  async recoverAccount(nickname:string){
    if(this.changingIdentity)throw new Error('正在找回，请稍候');
    const wasReady=this.ready;let switched=false;
    this.changingIdentity=true;this.ready=false;
    try{
      await this.inFlight;
      const {profile}=await api<{profile:AccountProfile}>('/auth/recover','POST',{nickname});
      switched=true;
      if(profile.userId!==this.data.userId){
        for(const run of Object.values(this.data.runs))this.archive(run,'找回其他账号前的本机副本');
        const archives=this.data.archives;this.data=fresh();this.data.archives=archives;
      }
      this.data.userId=profile.userId;this.data.profile=profile;setApiUser(profile.userId);
      this.identityLost=false;this.offline=false;this.conflicts.clear();this.invalid.clear();this.persist(true);
      await this.boot();
    }finally{
      this.changingIdentity=false;if(!switched)this.ready=wasReady;
      this.emit();if(this.ready)void this.sync();
    }
  }
  async refresh(){const [catalog,progress]=await Promise.all([api<{levels:CatalogLevel[]}>('/levels'),api<{progress:Progress[]}>('/me/progress')]);this.data.levels=catalog.levels;this.data.progress=progress.progress;this.persist();}
  adopt(run:Run){this.data.runs[run.id]={run,userId:this.data.userId,moves:[...run.moves],confirmedMoves:[...run.moves],savedAt:run.updatedAt,dirty:false,pendingComplete:run.status==='active'&&cleared(replay(run.level.board,run.moves))};return this.data.runs[run.id];}
  recent(){return Object.values(this.data.runs).filter(r=>r.userId===this.data.userId&&(r.run.status==='active'||r.pendingComplete)).sort((a,b)=>b.savedAt.localeCompare(a.savedAt))[0];}
  async start(levelId:number,revision?:number,forceNew=false){
    if(this.identityLost)throw new ApiError(401,'请先恢复游客身份');
    if(!forceNew){const existing=Object.values(this.data.runs).filter(r=>r.run.levelId===levelId && r.run.status==='active'&&(!revision||r.run.levelRevision===revision)).sort((a,b)=>b.savedAt.localeCompare(a.savedAt))[0];if(existing)return existing;}
    const key=`${levelId}:${revision||'latest'}`;this.data.requestIds[key]??=crypto.randomUUID();this.persist();
    try{const {run}=await api<{run:Run}>('/runs','POST',{levelId,revision,requestId:this.data.requestIds[key]});delete this.data.requestIds[key];const local=this.adopt(run);this.offline=false;this.persist();return local;}catch(e){this.handleError(e);throw e;}
  }
  update(id:string,moves:Move[]){const local=this.data.runs[id];if(!local || local.run.status==='completed')return;
    local.moves=[...moves];local.savedAt=new Date().toISOString();local.dirty=!same(local.moves,local.confirmedMoves);local.pendingComplete=cleared(replay(local.run.level.board,moves));this.invalid.delete(id);this.persist();if(local.pendingComplete)void this.sync();
  }
  archive(local:LocalRun,reason:string){this.data.archives.push({userId:local.userId,run:structuredClone(local),reason,at:new Date().toISOString()});}
  private handleError(e:unknown){if(e instanceof ApiError && e.status===401)this.identityLost=true;else if(!(e instanceof ApiError))this.offline=true;this.lastError=e instanceof Error?e.message:'连接失败，请稍后重试';this.emit();}
  sync():Promise<void>{if(this.inFlight)return this.inFlight;if(this.changingIdentity||!this.ready||this.identityLost||!navigator.onLine||!Object.values(this.data.runs).some(r=>(r.dirty||r.pendingComplete)&&!this.conflicts.has(r.run.id)&&!this.invalid.has(r.run.id)))return Promise.resolve();
    this.inFlight=this.flush().finally(()=>{this.inFlight=null;this.syncing=false;this.emit();});return this.inFlight;
  }
  private async flush(){
    this.syncing=true;this.emit();
    for(const local of Object.values(this.data.runs)){
      const id=local.run.id;if(local.userId!==this.data.userId||this.conflicts.has(id)||this.invalid.has(id)||(!local.dirty&&!local.pendingComplete))continue;
      const snapshot=[...local.moves],complete=local.pendingComplete;
      try{
        const {run}=await api<{run:Run}>(`/runs/${id}/${complete?'complete':'save'}`,complete?'POST':'PUT',{baseVersion:local.run.saveVersion,moves:snapshot});
        this.offline=false;this.lastError='';
        if(run.status==='completed'){
          if(!same(run.moves,local.moves))this.archive(local,'云端已经结算，本机副本保留');
          this.adopt(run);this.persist();await this.refresh();
        }else{local.run=run;local.confirmedMoves=[...snapshot];local.dirty=!same(local.moves,snapshot);this.persist();}
      }catch(e){
        if(e instanceof ApiError && e.status===409 && e.data.run){const cloud=e.data.run as Run;
          if(same(cloud.moves,local.moves)){local.run=cloud;local.confirmedMoves=[...cloud.moves];local.dirty=false;this.persist();}
          else{this.archive(local,'检测到存档冲突');this.conflicts.set(id,cloud);this.persist();}
        }else if(e instanceof ApiError && [400,413,422].includes(e.status)){this.invalid.set(id,e.message);this.archive(local,'提交未通过校验');this.persist();}
        else{this.handleError(e);break;}
      }
    }
  }
  async resolveConflict(id:string,choice:'local'|'cloud'){
    const {run:cloud}=await api<{run:Run}>(`/runs/${id}`);const local=this.data.runs[id];this.archive(local,`冲突选择：${choice}`);
    if(choice==='cloud'||cloud.status==='completed'){this.adopt(cloud);if(cloud.status==='completed')await this.refresh();}
    else{this.archive({...local,run:cloud,moves:cloud.moves},'覆盖前的云端副本');local.run=cloud;local.confirmedMoves=[...cloud.moves];local.dirty=!same(local.moves,cloud.moves);}
    this.conflicts.delete(id);this.persist();await this.sync();
  }
  status(id?:string){
    const local=id?this.data.runs[id]:this.recent();
    if(this.identityLost)return '游客身份待恢复 · 点击处理';
    if(this.localFailure)return local&&(local.dirty||local.pendingComplete)?'本机保存失败 · 请勿刷新，点击重试':'进度已存档 · 本机保存失败';
    if(id&&this.conflicts.has(id))return '存档有不同版本 · 点击选择';
    if(id&&this.invalid.has(id))return '记录校验未通过 · 点击查看';
    if(this.offline)return '暂时离线 · 本机已保存';
    if(local?.pendingComplete)return '成绩待存档 · 点击重试';
    if(this.syncing)return '正在存档…';
    if(local?.dirty)return '本机已保存 · 等待存档';
    if(this.lastError)return '云端暂未连接 · 点击重试';
    return '进度已存档';
  }
}
