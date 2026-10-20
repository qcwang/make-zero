import {sanitizeNicknames,systemNickname} from '../src/store';

// Administrative console only. Never expose an HTTP/timer trigger or allow
// a wx.cloud client (including DevTools) to run a collection-wide cleanup.
export async function cleanupBatch(db:any,context:any,event:any){
  if(context.OPENID||['wx_client','wx_devtools'].includes(context.SOURCE))return {ok:false,code:'UNAUTHORIZED'};
  if(event?.confirm!=='REPLACE_CUSTOM_NICKNAMES')return {ok:false,code:'CONFIRM_REQUIRED'};
  const after=event.after??'';
  if(typeof after!=='string'||(after&&!/^[a-f0-9]{64}$/.test(after)))return {ok:false,code:'INVALID_CURSOR'};
  const collection=db.collection('zero_saves_v1');
  const query=after?collection.where({_id:db.command.gt(after)}):collection;
  const page=await query.orderBy('_id','asc').limit(20).get();
  let changed=0;
  for(const row of page.data){
    changed+=await db.runTransaction(async(transaction:any)=>{
      const doc=transaction.collection('zero_saves_v1').doc(row._id);
      const {data:current}=await doc.get();
      const safe=sanitizeNicknames(current);
      if(safe.profile)safe.profile={nickname:systemNickname(row._id),updatedAt:0};
      if(JSON.stringify(safe)===JSON.stringify(current))return 0;
      const {_id,...data}=safe;await doc.set({data});return 1;
    });
  }
  return {ok:true,scanned:page.data.length,changed,done:page.data.length<20,after:page.data.at(-1)?._id??after};
}
