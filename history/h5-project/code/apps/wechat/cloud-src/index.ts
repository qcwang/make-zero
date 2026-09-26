// Only expose this function through wx.cloud; do not add HTTP or timer triggers.
import {createHash} from 'node:crypto';
import {APP_ID,COLLECTION,emptyState,mergeRequest,type SyncRequest} from './service';
// Supplied by cloud-side npm installation; never bundled into the game.
// @ts-ignore wx-server-sdk is installed in the deployment directory.
import cloud from 'wx-server-sdk';
cloud.init({env:cloud.DYNAMIC_CURRENT_ENV});
const db=cloud.database();
export async function main(event:SyncRequest){
  const context=cloud.getWXContext();
  if(context.APPID!==APP_ID||!context.OPENID||!['wx_client','wx_devtools'].includes(context.SOURCE))return {ok:false,code:'UNAUTHORIZED'};
  const owner=createHash('sha256').update(`${context.APPID}:${context.OPENID}`).digest('hex');
  if(event?.action==='sync'&&event.owner!==owner)return {ok:false,code:'ACCOUNT_CHANGED'};
  try{
    const response=await db.runTransaction(async(transaction:any)=>{
      const doc=transaction.collection(COLLECTION).doc(owner);
      let old;
      try{const result=await doc.get();old=result.data;}catch(error:any){
        // Only a missing document permits initialization. Network/permission failures must surface.
        if(!/document.*(not exist|not found)|DOCUMENT_NOT_EXIST/i.test(error.errMsg||error.message||''))throw error;
      }
      const result=mergeRequest(old??emptyState(),event);
      if(event.action==='sync')await doc.set({data:result.state});
      return {ok:true,owner,...result};
    });
    return response.result??response;
  }catch(error:any){
    console.error('zeroSave failed',error.code||error.errCode||error.message);
    return {ok:false,code:/INVALID_|SAVE_TOO_LARGE/.test(error.message)?error.message:'SERVICE_UNAVAILABLE'};
  }
}
