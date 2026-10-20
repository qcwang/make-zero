import {CAMPAIGN,replayLevel} from '../../../packages/core/adventure';
import {CATALOG_VERSION,originalLevels} from '../../../packages/core/catalog';
// Only expose this function through wx.cloud; do not add HTTP or timer triggers.
import {createHash,randomUUID} from 'node:crypto';
import {sanitizeNicknames,systemNickname} from '../src/store';
import {APP_ID,COLLECTION,accountRequest,type SyncRequest} from './service';
// Supplied by cloud-side npm installation; never bundled into the game.
// @ts-ignore wx-server-sdk is installed in the deployment directory.
import cloud from 'wx-server-sdk';
cloud.init({env:cloud.DYNAMIC_CURRENT_ENV});
const db=cloud.database();
export async function main(event:SyncRequest){
  const context=cloud.getWXContext();
  if(context.APPID!==APP_ID||!context.OPENID||!['wx_client','wx_devtools'].includes(context.SOURCE))return {ok:false,code:'UNAUTHORIZED'};
  const owner=createHash('sha256').update(`${context.APPID}:${context.OPENID}`).digest('hex');
  if(event?.action!=='load'&&event?.owner!==owner)return {ok:false,code:'ACCOUNT_CHANGED'};
  try{
    if(event.action==='checkNickname')return {ok:false,code:'NICKNAME_DISABLED'};
    const response=await db.runTransaction(async(transaction:any)=>{
      const doc=transaction.collection(COLLECTION).doc(owner);
      let old;
      try{const result=await doc.get();old=result.data;}catch(error:any){
        // Only a missing document permits initialization. Network/permission failures must surface.
        if(!/document.*(not exist|not found)|DOCUMENT_NOT_EXIST/i.test(error.errMsg||error.message||''))throw error;
      }
      if(old){const clean=sanitizeNicknames(old);if(clean.profile)clean.profile={nickname:systemNickname(owner),updatedAt:0};
        if(JSON.stringify(old)!==JSON.stringify(clean)){const {_id,...data}=clean;await doc.set({data});}old=clean;
      }
      // An old client can keep syncing original boards until this account actually
      // contains upgraded scores/runs. Never give it a board revision it cannot play.
      if(old&&event.catalogVersion!==CATALOG_VERSION&&(Object.entries(old.progress??{}).some(([id,s]:[string,any])=>s.revision!==undefined&&s.revision!==originalLevels[Number(id)-1]?.revision)||Object.entries(old.runs??{}).some(([id,r]:[string,any])=>r.run&&r.run.revision!==originalLevels[Number(id)-1]?.revision)))throw Error('CLIENT_UPDATE_REQUIRED');
      const result=accountRequest(old,event.action==='sync'?{...event,profile:{nickname:systemNickname(owner),updatedAt:0}}:event,randomUUID);
      if(result.write){const {_id,...data}=result.state as any;await doc.set({data});}
      if(result.remove)await doc.remove();
      return {ok:true,protocol:4,catalogVersion:CATALOG_VERSION,owner,state:result.state,conflicts:result.conflicts,exists:result.exists};
    });
    return response.result??response;
  }catch(error:any){
    console.error('zeroSave failed',error.code||error.errCode||error.message);
    return {ok:false,code:/^(NICKNAME_REJECTED|MODERATION_NOT_SUPPORTED|MODERATION_API_-?\d+$|MODERATION_UNAVAILABLE|INVALID_|SAVE_TOO_LARGE|CLIENT_UPDATE_REQUIRED|ACCOUNT_EXISTS)/.test(error.message)?error.message:'SERVICE_UNAVAILABLE'};
  }
}
