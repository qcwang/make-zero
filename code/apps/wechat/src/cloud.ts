import {LocalStore,decodeSave,type CloudLocal,type SavedRun} from './store';
import type {CloudState,SyncRequest} from '../cloud-src/service';
export const CLOUD_ENV='cloud1-d7gc6nd1f97fe2a9a';
export type CloudReply={ok:true;owner:string;state:CloudState;conflicts:string[]}|{ok:false;code:string};
export type Transport=(request:SyncRequest)=>Promise<CloudReply>;
export const SYNC_INTERVAL=30000;
const REFRESH_INTERVAL=60000;
const clone=<T>(v:T):T=>JSON.parse(JSON.stringify(v));
const same=(a:unknown,b:unknown)=>JSON.stringify(a??null)===JSON.stringify(b??null);
const token=()=>`${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}_${Math.random().toString(36).slice(2)}`;
export class CloudSync {
  status:'idle'|'syncing'|'synced'|'offline'|'conflict'|'account'='idle';
  error='';private busy=false;private timer:ReturnType<typeof setTimeout>|undefined;private stopped=false;private failures=0;private loaded=false;
  private deferred:CloudReply|undefined;
  private timerDue=0;private lastAttempt:number|undefined;private lastLoad=0;private retryAt=0;
  constructor(readonly store:LocalStore,private call:Transport,private changed=()=>{},private canApply=(_id:number)=>true){
    const raw=store.data.cloud;
    if(!raw||!raw.versions||!raw.dirty||!raw.proofs||!raw.conflicts){
      store.data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};
      for(const id of Object.keys(store.data.runs))this.mark(Number(id));
    }
    store.onChange=(id,proof)=>{this.mark(id);if(proof){const old=this.meta.proofs[id];if(!old||proof.length<old.length)this.meta.proofs[id]=clone(proof);}if(this.status==='synced')this.status='idle';this.schedule(proof?8000:SYNC_INTERVAL);};
  }
  get meta():CloudLocal{return this.store.data.cloud!;}
  get label(){return {idle:'本机已保存 · 等待自动同步',syncing:'本机已保存 · 正在同步',synced:'进度已同步到微信云端',offline:'本机已保存 · 云端待重试',conflict:'棋局有冲突 · 点击处理',account:'微信账号已变化 · 点击处理'}[this.status];}
  get conflictIds(){return Object.keys(this.meta.conflicts).map(Number);}
  private get pending(){return Object.keys(this.meta.dirty).some(id=>!this.meta.conflicts[id])||Object.keys(this.meta.proofs).length>0;}
  private mark(id:number){
    const old=this.meta.dirty[id];this.meta.dirty[id]={base:old?.base??this.meta.versions[id]??0,token:token()};
  }
  schedule(delay=SYNC_INTERVAL){
    if(this.stopped||this.status==='account')return;
    const now=Date.now(),due=Math.max(now+delay,this.lastAttempt===undefined?0:this.lastAttempt+SYNC_INTERVAL,this.retryAt);
    if(this.timer&&this.timerDue<=due&&this.timerDue>=this.retryAt)return;
    if(this.timer)clearTimeout(this.timer);
    this.timerDue=due;this.timer=setTimeout(()=>{this.timer=undefined;if(this.pending||!this.loaded)void this.sync();},due-now);
  }
  pause(flush=false){
    // Best effort on hide; the durable local queue remains if the OS suspends us.
    if(flush&&!this.stopped&&this.pending&&!this.busy&&Date.now()>=this.retryAt)void this.sync();
    this.stopped=true;if(this.timer)clearTimeout(this.timer);this.timer=undefined;
  }
  resume(){
    this.stopped=false;if(this.busy||this.status==='account')return;
    if(Date.now()<this.retryAt){this.schedule();return;}
    if(!this.loaded||Date.now()-this.lastLoad>=REFRESH_INTERVAL){this.loaded=false;void this.sync();}
    else if(this.pending)this.schedule();
  }
  private apply(reply:Extract<CloudReply,{ok:true}>,sent?:SyncRequest){
    if(!/^[a-f0-9]{64}$/.test(reply.owner)||reply.state?.version!==1)throw Error('INVALID_RESPONSE');
    const remote=reply.state;
    decodeSave({version:1,current:1,progress:remote.progress,runs:{},settings:this.store.data.settings,updatedAt:0});
    this.meta.owner=reply.owner;
    for(const [id,score] of Object.entries(remote.progress))if(!this.store.data.progress[id]||score.steps<this.store.data.progress[id].steps)this.store.data.progress[id]=clone(score);
    for(const [id,item] of Object.entries(remote.runs)){
      if(item.run)decodeSave({version:1,current:1,progress:remote.progress,runs:{[id]:item.run},settings:this.store.data.settings,updatedAt:0});
      const pending=this.meta.dirty[id],submitted=sent?.changes?.[id];
      const accepted=submitted&&item.token===submitted.token;
      if(accepted){
        if(pending?.token===submitted.token)delete this.meta.dirty[id];
        else if(pending)pending.base=item.version; // Edits made while request was in flight continue from this acknowledgement.
        delete this.meta.conflicts[id];
      }
      const local=this.store.data.runs[id]??null;
      if(reply.conflicts.includes(id)||(pending&&!accepted&&item.version!==pending.base)){
        if(same(local,item.run)){delete this.meta.dirty[id];delete this.meta.conflicts[id];}
        else this.meta.conflicts[id]={version:item.version,run:clone(item.run)};
      }else if(!this.meta.dirty[id]&&!this.meta.conflicts[id]&&!same(local,item.run)){
        if(this.canApply(Number(id))){if(item.run)this.store.data.runs[id]=clone(item.run);else delete this.store.data.runs[id];}
        else this.meta.conflicts[id]={version:item.version,run:clone(item.run)};
      }
      this.meta.versions[id]=item.version;
    }
    for(const [id,proof] of Object.entries(sent?.proofs??{}))if(same(proof,this.meta.proofs[id]))delete this.meta.proofs[id];
    this.meta.lastSync=Date.now();this.store.persist();
  }
  async sync(refresh=false){
    if(this.busy||this.stopped||this.status==='account')return;
    if(refresh)this.loaded=false;
    if(this.timer)clearTimeout(this.timer);this.timer=undefined;this.busy=true;this.lastAttempt=Date.now();this.status='syncing';this.changed();
    try{
      if(!this.loaded){
        const reply=await this.call({action:'load'});if(!reply.ok)throw Error(reply.code);
        if(this.meta.owner&&this.meta.owner!==reply.owner){this.deferred=reply;this.status='account';return;}
        this.apply(reply);this.loaded=true;this.lastLoad=Date.now();
        const importProgress=Object.entries(this.store.data.progress).some(([id,score])=>!reply.state.progress[id]||score.steps<reply.state.progress[id].steps);
        if(!this.pending&&!importProgress){this.failures=0;this.retryAt=0;this.error='';this.status=this.conflictIds.length?'conflict':'synced';return;}
      }
      const changes:NonNullable<SyncRequest['changes']>={};
      for(const [id,dirty] of Object.entries(this.meta.dirty))if(!this.meta.conflicts[id])changes[id]={...dirty,run:clone(this.store.data.runs[id]??null)};
      const request:SyncRequest={action:'sync',owner:this.meta.owner,progress:clone(this.store.data.progress),proofs:clone(this.meta.proofs),changes};
      const reply=await this.call(request);
      if(!reply.ok){if(reply.code==='ACCOUNT_CHANGED'){this.loaded=false;this.schedule(0);}throw Error(reply.code);}
      if(reply.owner!==this.meta.owner)throw Error('ACCOUNT_CHANGED');
      this.apply(reply,request);this.failures=0;this.retryAt=0;this.error='';this.status=this.conflictIds.length?'conflict':'synced';
      if(Object.keys(this.meta.dirty).some(id=>!this.meta.conflicts[id])){this.status='idle';this.schedule();}
    }catch(e){this.error=(e as Error).message;this.status='offline';this.loaded=false;this.failures++;this.retryAt=Date.now()+Math.min(120000,30000*2**Math.min(2,this.failures-1));this.schedule();}
    finally{this.busy=false;this.changed();}
  }
  resolve(id:number,choice:'local'|'cloud'){
    const conflict=this.meta.conflicts[id];if(!conflict)return;
    if(choice==='cloud'){if(conflict.run)this.store.data.runs[id]=clone(conflict.run);else delete this.store.data.runs[id];delete this.meta.dirty[id];}
    else this.meta.dirty[id]={base:conflict.version,token:token()};
    this.meta.versions[id]=conflict.version;delete this.meta.conflicts[id];this.store.persist();this.status='idle';this.loaded=false;void this.sync();
  }
  // Account switching requires an explicit UI action and a durable local archive first.
  switchAccount(archive:(owner:string,data:unknown)=>void){
    const reply=this.deferred;if(!reply?.ok)return;
    archive(this.meta.owner!,clone(this.store.data));
    this.store.data=decodeSave({version:1,current:1,progress:{},runs:{},settings:this.store.data.settings,updatedAt:0});
    this.store.data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};this.apply(reply);this.deferred=undefined;this.loaded=true;this.status='idle';void this.sync();
  }
}
export function wxTransport():Transport{
  if(!wx.cloud?.init) return async()=>{throw Error('CLOUD_UNAVAILABLE');};
  try{wx.cloud.init({env:CLOUD_ENV});}catch{return async()=>{throw Error('CLOUD_INIT_FAILED');};}
  return request=>new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('TIMEOUT')),12000);
    try{wx.cloud.callFunction({name:'zeroSave',data:request,success:(result:any)=>{clearTimeout(timer);resolve(result.result);},fail:(error:any)=>{clearTimeout(timer);reject(Error(error.errMsg||'NETWORK_ERROR'));}});}catch(e){clearTimeout(timer);reject(e);}
  });
}
