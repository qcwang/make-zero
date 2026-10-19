import {CAMPAIGN} from '../../../packages/core/adventure';
import {betterScore,levelRevision,scoreFor,CATALOG_VERSION} from '../../../packages/core/catalog';
import {LocalStore,decodeSave,fresh,validProfile,nickname,type CloudLocal,type AccountOperation} from './store';
import type {CloudState,SyncRequest} from '../cloud-src/service';
export const CLOUD_ENV='cloud1-d7gc6nd1f97fe2a9a';
export type CloudReply={ok:true;protocol:4;catalogVersion:2;exists:boolean;owner:string;state:CloudState;conflicts:string[]}|{ok:false;code:string};
export type Transport=(request:SyncRequest)=>Promise<CloudReply>;
export const SYNC_INTERVAL=30000;
const REFRESH_INTERVAL=60000;
const clone=<T>(v:T):T=>JSON.parse(JSON.stringify(v));
const same=(a:unknown,b:unknown)=>JSON.stringify(a??null)===JSON.stringify(b??null);
const token=()=>`${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}_${Math.random().toString(36).slice(2)}`;
export class CloudSync {
  status:'idle'|'syncing'|'synced'|'offline'|'conflict'|'account'|'new'|'deleted'|'pending'='idle';
  operationBusy=false;revision=0;notice='';
  error='';private busy=false;private timer:ReturnType<typeof setTimeout>|undefined;private stopped=false;private failures=0;private loaded=false;
  private deferred:CloudReply|undefined;
  private timerDue=0;private lastAttempt:number|undefined;private lastLoad=0;private retryAt=0;
  constructor(readonly store:LocalStore,private call:Transport,private changed=()=>{},private canApply=(_id:number)=>true){
    const raw=store.data.cloud;
    if(!raw||!raw.versions||!raw.dirty||!raw.proofs||!raw.conflicts){
      store.data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};
      for(const id of Object.keys(store.data.runs))this.mark(Number(id));
    }
    if(store.locked)this.status=store.control.deleted?'deleted':'pending';
    store.onChange=(id,proof,revision)=>{this.mark(id);if(proof){
      const old=this.meta.proofs[id],level=levelRevision(id,revision),before=levelRevision(id,this.meta.proofRevisions?.[id]);
      if(level&&(!old||!before||betterScore(id,scoreFor(level,proof.length),scoreFor(before,old.length)))){this.meta.proofs[id]=clone(proof);(this.meta.proofRevisions??={})[id]=level.revision;}
    }if(this.status==='synced')this.status='idle';this.schedule(proof?8000:SYNC_INTERVAL);};
    store.onProfileChange=()=>{if(this.status==='synced')this.status='idle';this.schedule();this.changed();};
  }
  get meta():CloudLocal{return this.store.data.cloud!;}
  get label(){
    if(this.store.saveFailed)return '这次进度还没保存好';
    return {idle:'进度已保存在这台设备上',syncing:'正在联网保存进度…',synced:'进度已保存好',offline:'进度已保存在这台设备上',conflict:'有两份不同的棋局，请选一份',account:'换了微信账号，请确认一下',new:'进度只保存在这台设备上',deleted:'游戏账号已注销',pending:'还在确认结果，请稍等'}[this.status];
  }
  get fullySynced(){return this.status==='synced'&&!this.store.saveFailed&&!this.store.locked&&!this.profilePending&&!Object.keys(this.meta.dirty).length&&!Object.keys(this.meta.proofs).length&&!this.conflictIds.length;}
  get conflictIds(){return Object.keys(this.meta.conflicts).map(Number);}
  private get profilePending(){return !!this.store.data.profile&&this.store.data.profile.updatedAt!==this.meta.profileSyncedAt;}
  private get pending(){return this.profilePending||Object.keys(this.meta.dirty).some(id=>!this.meta.conflicts[id])||Object.keys(this.meta.proofs).length>0;}
  private mark(id:number){
    const old=this.meta.dirty[id];this.meta.dirty[id]={base:old?.base??this.meta.versions[id]??0,token:token()};
  }
  schedule(delay=SYNC_INTERVAL){
    if(this.stopped||this.store.locked||['account','deleted'].includes(this.status))return;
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
  restartAfterDeletion(){
    if(this.busy||this.operationBusy||!this.store.reopenAfterDeletion())return false;
    this.pause();this.store.data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};
    this.status='idle';this.loaded=false;this.deferred=undefined;this.error='';this.notice='';
    this.failures=0;this.retryAt=0;this.lastLoad=0;this.lastAttempt=undefined;this.revision++;return true;
  }
  resume(){
    if(this.stopped)this.loaded=false;
    this.stopped=false;if(this.operationBusy||this.busy)return;
    if(this.store.control.replacement){try{this.store.finishReplacement();this.revision++;this.status=this.store.control.deleted?'deleted':'idle';this.changed();}catch{this.status='pending';this.changed();return;}}
    if(this.store.pendingOperation){void this.retryOperation();return;}
    if(this.store.locked||this.status==='account')return;
    if(Date.now()<this.retryAt){this.schedule();return;}
    if(!this.loaded||Date.now()-this.lastLoad>=REFRESH_INTERVAL){this.loaded=false;void this.sync();}
    else if(this.pending)this.schedule();
  }
  private apply(reply:Extract<CloudReply,{ok:true}>,sent?:SyncRequest){
    this.validate(reply);
    if(this.reconcile(reply))return;
    const remote=reply.state;
    decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:remote.progress,runs:{},settings:this.store.data.settings,updatedAt:0});
    this.meta.owner=reply.owner;this.meta.epoch=remote.epoch;
    if(remote.profile&&(!this.store.data.profile||remote.profile.updatedAt>=this.store.data.profile.updatedAt))this.store.data.profile=clone(remote.profile);
    this.meta.profileSyncedAt=remote.profile?.updatedAt;
    for(const [id,score] of Object.entries(remote.progress))if(betterScore(Number(id),score,this.store.data.progress[id]))this.store.data.progress[id]=clone(score);
    for(const [id,item] of Object.entries(remote.runs)){
      if(item.run)decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:remote.progress,runs:{[id]:item.run},settings:this.store.data.settings,updatedAt:0});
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
    for(const [id,proof] of Object.entries(sent?.proofs??{}))if(same(proof,this.meta.proofs[id])&&sent?.proofRevisions?.[id]===this.meta.proofRevisions?.[id]){delete this.meta.proofs[id];if(this.meta.proofRevisions)delete this.meta.proofRevisions[id];}
    this.meta.lastSync=Date.now();this.store.persist();
  }
  private async prepareAccount(reply:Extract<CloudReply,{ok:true}>){
    // Only unbound local users may auto-create. A previously bound device must
    // reconcile a missing account as deletion, never resurrect its old progress.
    if(!reply.exists&&!this.meta.owner&&!this.meta.epoch){
      const registration=this.meta.registration??{owner:reply.owner,operationId:token()};
      this.meta.registration=registration;this.store.persist();
      if(this.store.saveFailed)throw Error('LOCAL_STORAGE');
      const created=await this.call({action:'create',protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN,...registration});
      if(!created.ok){
        if(created.code!=='ACCOUNT_EXISTS')throw Error(created.code);
        // Another device created first. Load its authoritative account rather
        // than treating unrelated local data as the creator's upload queue.
        const current=await this.call({action:'load',protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN});
        if(!current.ok)throw Error(current.code);reply=current;
      }else reply=created;
      this.validate(reply);
      if(reply.owner!==registration.owner)throw Error('ACCOUNT_CHANGED');
      if(!reply.exists)throw Error('INVALID_RESPONSE');
    }
    const registration=this.meta.registration;
    if(reply.exists&&registration&&reply.owner===registration.owner&&reply.state.lastOperation?.action==='create'&&reply.state.lastOperation.token===registration.operationId){
      // A lost create response is recovered by load using the durable token.
      // Keep all moves/proofs made while the request was in flight.
      this.meta.owner=reply.owner;this.meta.epoch=reply.state.epoch;delete this.meta.registration;
      this.store.persist();if(this.store.saveFailed)throw Error('LOCAL_STORAGE');
    }else if(reply.exists&&registration)delete this.meta.registration;
    return reply;
  }
  async sync(refresh=false){
    if(this.busy||this.operationBusy||this.store.locked||this.stopped||this.status==='account')return;
    if(refresh)this.loaded=false;
    if(this.timer)clearTimeout(this.timer);this.timer=undefined;this.busy=true;this.lastAttempt=Date.now();this.status='syncing';this.changed();
    try{
      if(!this.loaded){
        const loaded=await this.call({action:'load',protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN});if(!loaded.ok)throw Error(loaded.code);
        let reply=loaded;
        this.validate(reply);
        const localOwner=this.meta.owner??this.meta.registration?.owner;
        if(localOwner&&localOwner!==reply.owner){this.deferred=reply;this.status='account';return;}
        reply=await this.prepareAccount(reply);
        this.apply(reply);if(!reply.exists)return;this.loaded=true;this.lastLoad=Date.now();
        const importProgress=Object.entries(this.store.data.progress).some(([id,score])=>betterScore(Number(id),score,reply.state.progress[id]));
        if(!this.pending&&!importProgress){this.failures=0;this.retryAt=0;this.error='';this.status=this.conflictIds.length?'conflict':'synced';return;}
      }
      const changes:NonNullable<SyncRequest['changes']>={};
      for(const [id,dirty] of Object.entries(this.meta.dirty))if(!this.meta.conflicts[id])changes[id]={...dirty,run:clone(this.store.data.runs[id]??null)};
      const request:SyncRequest={action:'sync',protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN,epoch:this.meta.epoch,owner:this.meta.owner,progress:clone(this.store.data.progress),proofs:clone(this.meta.proofs),...(this.meta.proofRevisions?{proofRevisions:clone(this.meta.proofRevisions)}:{}),changes,...(this.store.data.profile?{profile:clone(this.store.data.profile)}:{})};
      const reply=await this.call(request);
      if(!reply.ok){if(reply.code==='ACCOUNT_CHANGED'){this.loaded=false;this.schedule(0);}throw Error(reply.code);}
      if(reply.owner!==this.meta.owner)throw Error('ACCOUNT_CHANGED');
      this.apply(reply,request);if(!reply.exists)return;this.failures=0;this.retryAt=0;this.error='';this.status=this.conflictIds.length?'conflict':'synced';
      if(this.pending){this.status='idle';this.schedule();}
    }catch(e){this.error=(e as Error).message;this.status='offline';this.loaded=false;this.failures++;this.retryAt=Date.now()+Math.min(120000,30000*2**Math.min(2,this.failures-1));this.schedule();}
    finally{this.busy=false;this.changed();}
  }
  private validate(reply:Extract<CloudReply,{ok:true}>){
    if(reply.protocol!==4||reply.catalogVersion!==CATALOG_VERSION||reply.state?.campaign!==CAMPAIGN)throw Error('SERVER_UPDATE_REQUIRED');
    if(reply.state.profile!==undefined&&!validProfile(reply.state.profile))throw Error('INVALID_RESPONSE');
    if(!/^[a-f0-9]{64}$/.test(reply.owner)||reply.state?.version!==1||typeof reply.exists!=='boolean'||(reply.exists&&!reply.state.epoch))throw Error('INVALID_RESPONSE');
    decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:reply.state.progress,runs:{},settings:this.store.data.settings,updatedAt:0});
  }
  private clean(reply:Extract<CloudReply,{ok:true}>,deleted=false,keepSettings=true,clearLegacy=false){
    const data=fresh();if(keepSettings)data.settings=clone(this.store.data.settings);
    if(keepSettings&&!deleted&&this.store.data.profile)data.profile=clone(this.store.data.profile);
    if(!deleted&&reply.state.profile&&(!data.profile||reply.state.profile.updatedAt>=data.profile.updatedAt))data.profile=clone(reply.state.profile);
    if(keepSettings&&!deleted&&!clearLegacy&&this.store.data.tutorials)data.tutorials=clone(this.store.data.tutorials);
    data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};
    if(reply.exists){
      data.cloud.owner=reply.owner;data.cloud.epoch=reply.state.epoch;data.progress=clone(reply.state.progress);
      data.cloud.profileSyncedAt=reply.state.profile?.updatedAt;
      for(const [id,item] of Object.entries(reply.state.runs)){data.cloud.versions[id]=item.version;if(item.run)data.runs[id]=clone(item.run);}
    }
    decodeSave(data);this.store.replaceAccount(data,deleted,clearLegacy);this.revision++;this.loaded=false;
  }
  private reconcile(reply:Extract<CloudReply,{ok:true}>){
    if(!reply.exists){
      if(this.meta.owner){this.clean(reply,true,false);this.notice='账号已在另一台设备注销，游戏记录已删除';this.status='deleted';}
      else this.status=this.store.control.deleted?'deleted':'new';
      return true;
    }
    const legacyNeedsDiscard=!this.meta.epoch&&!reply.state.allowLegacyImport&&(!!this.meta.owner||this.store.completed>0||Object.keys(this.store.data.runs).length>0);
    if(legacyNeedsDiscard||(this.meta.epoch&&this.meta.epoch!==reply.state.epoch)){
      this.clean(reply,false,true,!reply.state.legacy);this.notice='游戏进度已改变，这里也更新了';return true;
    }
    return false;
  }
  get accountLocked(){return this.operationBusy||this.store.locked;}
  get canManage(){return !this.busy&&!this.operationBusy&&!this.store.locked&&this.status!=='account';}
  get errorLabel(){
    if(this.error==='SERVER_UPDATE_REQUIRED')return '暂时无法完成，请过一会儿再试';
    if(this.error==='CLIENT_UPDATE_REQUIRED')return '请更新小游戏后再试';
    if(this.error==='DATA_CHANGED')return '游戏进度变了，请看一看再确认';
    if(this.error==='ACCOUNT_CHANGED')return this.store.pendingOperation?'请换回刚才的微信账号再试':'换了微信账号，请先确认一下';
    if(this.error==='LOCAL_STORAGE')return '还没处理完，请腾出一点设备空间再试';
    if(this.error==='ACCOUNT_PENDING')return '上次操作还没完成，请再试一次';
    if(this.error==='BUSY')return '正在保存进度，请稍等';
    return '还没确认结果，请连上网络再试';
  }
  async manage(action:AccountOperation['action']){
    if(this.busy||this.operationBusy)throw Error('BUSY');
    if(this.store.pendingOperation||this.store.control.replacement)throw Error('ACCOUNT_PENDING');
    if(action!=='create'&&this.store.locked)throw Error('ACCOUNT_PENDING');
    this.operationBusy=true;this.error='';this.changed();
    try{
      // Always verify server capability and current WeChat identity before persisting intent.
      const reply=await this.call({action:'load',protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN});if(!reply.ok)throw Error(reply.code);this.validate(reply);
      if(this.meta.owner&&this.meta.owner!==reply.owner){this.deferred=reply;this.status='account';throw Error('ACCOUNT_CHANGED');}
      if(action!=='create'&&this.meta.epoch&&reply.state.epoch&&this.meta.epoch!==reply.state.epoch){this.clean(reply);this.status='synced';throw Error('DATA_CHANGED');}
      if(action==='create'&&reply.exists){this.clean(reply);this.status='synced';return;}
      const operation:AccountOperation={action,owner:reply.owner,epoch:reply.state.epoch??'',operationId:token()};
      try{this.store.beginOperation(operation);}catch{throw Error('LOCAL_STORAGE');}
      await this.submitOperation(operation);
    }catch(e){this.error=(e as Error).message;if(this.store.pendingOperation||this.store.control.replacement)this.status='pending';throw e;}
    finally{this.operationBusy=false;this.changed();}
  }
  async retryOperation(){
    if(this.busy||this.operationBusy)return;this.operationBusy=true;this.error='';this.changed();
    try{
      if(this.store.control.replacement){this.store.finishReplacement();this.revision++;this.status=this.store.control.deleted?'deleted':'idle';}
      else if(this.store.pendingOperation)await this.submitOperation(this.store.pendingOperation);
    }catch(e){this.error=(e as Error).message;this.status=this.store.locked?'pending':'idle';this.loaded=false;}
    finally{this.operationBusy=false;this.changed();}
  }
  private async submitOperation(operation:AccountOperation){
    if(this.timer)clearTimeout(this.timer);this.timer=undefined;
    const reply=await this.call({...operation,protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN});if(!reply.ok){
      // Keep intent on identity changes: the original account may already have committed.
      if(reply.code==='ACCOUNT_EXISTS')this.store.cancelOperation();
      throw Error(reply.code);
    }
    this.validate(reply);if(reply.owner!==operation.owner)throw Error('ACCOUNT_CHANGED');
    const matching=reply.exists&&reply.state.lastOperation?.action===operation.action&&reply.state.lastOperation.token===operation.operationId;
    const accepted=operation.action==='delete'?!reply.exists:operation.action==='reset'?!reply.exists||matching:matching;
    if(!accepted){this.clean(reply);this.status='synced';throw Error('DATA_CHANGED');}
    const local=operation.action==='create'&&!this.store.control.deleted?clone(this.store.data):undefined;
    try{
      if(local){local.cloud={owner:reply.owner,epoch:reply.state.epoch,versions:{},dirty:{},proofs:{},conflicts:{}};
        for(const id of Object.keys(local.runs))local.cloud.dirty[id]={token:token(),base:0};
        this.store.replaceAccount(local);this.revision++;
      }else this.clean(reply,operation.action==='delete',operation.action!=='delete',operation.action!=='create');
    }catch{throw Error('LOCAL_STORAGE');}
    this.loaded=false;this.failures=0;this.retryAt=0;this.status=operation.action==='delete'?'deleted':reply.exists?'synced':'new';
    this.notice=operation.action==='reset'?'全部进度已重置':operation.action==='delete'?'游戏账号已注销':'已开启联网保存';
    if(operation.action!=='delete'&&this.pending)this.schedule();
  }
  async rename(value:unknown){
    const name=nickname(value);
    if(this.accountLocked)throw Error('暂时无法修改昵称，请稍后重试');
    if(this.store.data.profile?.nickname===name)return;
    try{
      if(!this.meta.owner||!this.meta.epoch)await this.sync();
      if(!this.meta.owner||!this.meta.epoch)throw Error('ACCOUNT_NOT_READY');
      const data=this.store.data,owner=this.meta.owner,epoch=this.meta.epoch;
      const reply=await this.call({action:'checkNickname',nickname:name,owner,epoch,protocol:4,catalogVersion:CATALOG_VERSION,campaign:CAMPAIGN});
      if(!reply.ok)throw Error(reply.code);
      this.validate(reply);
      if(data!==this.store.data||this.accountLocked||owner!==this.meta.owner||epoch!==this.meta.epoch||reply.owner!==owner||reply.state.epoch!==epoch||!reply.exists)throw Error('ACCOUNT_CHANGED');
      this.store.rename(name);
    }catch(error){
      const code=(error as Error).message;
      if(code==='ACCOUNT_NOT_READY')throw Error('账号尚未同步完成，请联网后重试');
      if(code==='ACCOUNT_CHANGED')throw Error('账号状态已变化，请重新打开设置后重试');
      if(/^MODERATION_API_-?\d+$/.test(code))throw Error(`昵称校验服务异常（${code.slice('MODERATION_API_'.length)}），请稍后重试`);
      if((error as Error).message==='MODERATION_NOT_SUPPORTED')throw Error('昵称校验服务尚未开通，请稍后重试');
      if((error as Error).message==='INVALID_REQUEST'||(error as Error).message==='SERVER_UPDATE_REQUIRED')throw Error('昵称服务需要更新，请稍后重试');
      if((error as Error).message==='NICKNAME_REJECTED')throw Error('昵称包含敏感内容，无法修改，请更换昵称');
      throw Error('昵称校验失败，暂时无法修改，请稍后重试');
    }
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
    archive((this.meta.owner??this.meta.registration?.owner)!,clone(this.store.data));
    this.store.data=decodeSave({version:1,campaign:CAMPAIGN,current:1,progress:{},runs:{},settings:this.store.data.settings,updatedAt:0});
    this.store.data.cloud={versions:{},dirty:{},proofs:{},conflicts:{}};this.apply(reply);this.deferred=undefined;this.loaded=reply.exists;this.status='idle';void this.sync();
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
