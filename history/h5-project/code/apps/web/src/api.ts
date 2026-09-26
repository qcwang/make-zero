export class ApiError extends Error { constructor(public status:number,message:string,public data:any={}){super(message);} }
let expectedUserId='';
export const setApiUser=(userId:string)=>{expectedUserId=userId;};
export async function api<T>(url:string,method='GET',body?:unknown):Promise<T>{
  const headers:Record<string,string>={'Content-Type':'application/json','X-Zero-Client':'web-v1'};
  if(expectedUserId)headers['X-Zero-User']=expectedUserId;
  const response=await fetch(`/api${url}`,{method,credentials:'same-origin',headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
  const data=await response.json();if(!response.ok)throw new ApiError(response.status,data.error||'进度版本不同，请选择要继续的记录',data);return data;
}
