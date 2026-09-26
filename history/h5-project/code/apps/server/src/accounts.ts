import { createHash,randomBytes } from 'node:crypto';
import type { FastifyInstance,FastifyReply } from 'fastify';
import type { AccountProfile } from '../../../packages/core/contracts';
import type { Database,Queryable } from './db';

const fail=(statusCode:number,message:string)=>Object.assign(new Error(message),{statusCode});
const hash=(value:string)=>createHash('sha256').update(value).digest('hex');
const nicknameSchema={type:'string',minLength:2,maxLength:80};
const normalizeNickname=(input:string)=>{
  const nickname=input.normalize('NFKC').trim();
  if([...nickname].length<2||[...nickname].length>20||!/^[\p{L}\p{N}_-]+$/u.test(nickname))throw fail(400,'昵称需为 2–20 个字，可使用文字、数字、下划线和短横线');
  return nickname;
};

export async function accountProfile(db:Queryable,userId:string):Promise<AccountProfile>{
  const {rows:[account]}=await db.query('SELECT nickname FROM account_recovery WHERE user_id=$1',[userId]);
  return {userId,provider:account?'recovery':'guest',bound:!!account,nickname:account?.nickname??null};
}
export function setSessionCookie(reply:FastifyReply,token:string,secure:boolean){
  reply.setCookie('zero_session',token,{path:'/',httpOnly:true,secure,sameSite:'strict',maxAge:180*86400});
}

export function registerAccountRoutes(app:FastifyInstance,db:Database,secure:boolean){
  app.post('/api/me/recovery',{schema:{body:{type:'object',required:['nickname'],additionalProperties:false,properties:{nickname:nicknameSchema}}},config:{rateLimit:{max:30,timeWindow:'1 minute'}}},async req=>{
    const nickname=normalizeNickname((req.body as {nickname:string}).nickname);
    try{
      await db.transaction(async tx=>{
        await tx.query('SELECT id FROM users WHERE id=$1 FOR UPDATE',[req.userId]);
        const {rows:[existing]}=await tx.query('SELECT nickname_key FROM account_recovery WHERE user_id=$1',[req.userId]);
        if(existing){if(existing.nickname_key===nickname.toLowerCase())return;throw fail(409,'当前账号已经绑定昵称');}
        await tx.query('INSERT INTO account_recovery(user_id,nickname,nickname_key) VALUES($1,$2,$3)',[req.userId,nickname,nickname.toLowerCase()]);
      });
    }catch(error){
      if((error as {code?:string}).code==='23505')throw fail(409,'这个昵称已被使用，请换一个');
      throw error;
    }
    return {profile:await accountProfile(db,req.userId)};
  });

  app.post('/api/auth/recover',{schema:{body:{type:'object',required:['nickname'],additionalProperties:false,properties:{nickname:nicknameSchema}}},config:{rateLimit:{max:10,timeWindow:'1 minute'}}},async(req,reply)=>{
    const nickname=normalizeNickname((req.body as {nickname:string}).nickname);
    const token=randomBytes(32).toString('base64url');
    const profile=await db.transaction(async tx=>{
      const {rows:[account]}=await tx.query('SELECT user_id FROM account_recovery WHERE nickname_key=$1 FOR UPDATE',[nickname.toLowerCase()]);
      if(!account)throw fail(404,'未找到这个昵称，请检查昵称是否正确，并确认已绑定过成绩');
      await tx.query(`INSERT INTO sessions VALUES($1,$2,now()+interval '180 days')`,[hash(token),account.user_id]);
      if(req.cookies.zero_session)await tx.query('DELETE FROM sessions WHERE token_hash=$1',[hash(req.cookies.zero_session)]);
      return accountProfile(tx,account.user_id);
    });
    setSessionCookie(reply,token,secure);
    return {profile};
  });
}
