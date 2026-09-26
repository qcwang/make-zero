import Fastify, { type FastifyRequest } from 'fastify';
import cookie from '@fastify/cookie';
import rateLimit from '@fastify/rate-limit';
import { createHash,randomBytes,randomUUID } from 'node:crypto';
import { applyMove,cleared,replay,stars,type Level } from '../../../packages/core/index';
import type { Run,Progress } from '../../../packages/core/contracts';
import type { Database,Queryable } from './db';
import { accountProfile,registerAccountRoutes,setSessionCookie } from './accounts';

declare module 'fastify' {interface FastifyRequest {userId:string}}
const hash=(token:string)=>createHash('sha256').update(token).digest('hex');
const fail=(code:number,message:string)=>Object.assign(new Error(message),{statusCode:code});
const uuid={type:'string',format:'uuid'};
const positive={type:'integer',minimum:1,maximum:2147483647};
const pathId={type:'object',required:['id'],properties:{id:uuid},additionalProperties:false};
const submission={type:'object',required:['baseVersion','moves'],additionalProperties:false,properties:{baseVersion:{type:'integer',minimum:0},moves:{type:'array',maxItems:10000,items:{type:'object',required:['from','to'],additionalProperties:false,properties:{from:{type:'integer',minimum:0,maximum:8},to:{type:'integer',minimum:0,maximum:8}}}}}};
export const toLevel=(r:Record<string,any>):Level=>({id:r.id,revision:r.revision,rulesVersion:r.rules_version,board:r.board,rows:r.rows,cols:r.cols,optimalSteps:r.optimal_steps,twoStarMax:r.two_star_max,title:r.title,orderNo:r.order_no});
export const toProgress=(r:Record<string,any>):Progress=>({levelId:r.level_id,levelRevision:r.level_revision,bestSteps:r.best_steps,bestStars:r.best_stars});
async function withLevel(db:Queryable,r:Record<string,any>):Promise<Run>{
  const {rows:[l]}=await db.query('SELECT * FROM levels WHERE id=$1 AND revision=$2',[r.level_id,r.level_revision]);
  return {id:r.id,userId:r.user_id,levelId:r.level_id,levelRevision:r.level_revision,moves:r.moves,saveVersion:r.save_version,status:r.status,steps:r.steps,stars:r.stars,updatedAt:new Date(r.updated_at).toISOString(),level:toLevel(l)};
}
async function accessible(db:Queryable,userId:string,l:Record<string,any>) {
  const {rows}=await db.query(`SELECT 1 FROM levels p WHERE p.status='published' AND p.order_no<$1 AND NOT EXISTS (SELECT 1 FROM user_progress u WHERE u.user_id=$2 AND u.level_id=p.id) LIMIT 1`,[l.order_no,userId]);
  return rows.length===0;
}
export async function buildApp(db:Database,options:{logger?:boolean;origin?:string;secureCookie?:boolean;rateMax?:number}={}) {
  const app=Fastify({logger:options.logger?{redact:['req.headers.cookie','req.headers.authorization','res.headers.set-cookie']}:false,bodyLimit:512*1024,ajv:{customOptions:{removeAdditional:false}}});
  const origin=options.origin||process.env.APP_ORIGIN||'http://localhost:5173';
  const secureCookie=options.secureCookie??process.env.NODE_ENV==='production';
  const allowed=new Set([origin,...(process.env.NODE_ENV==='production'?[]:['http://localhost:3001','http://127.0.0.1:3001','http://127.0.0.1:5173'])]);
  await app.register(cookie);
  await app.register(rateLimit,{max:options.rateMax||Number(process.env.RATE_LIMIT_MAX)||120,timeWindow:'1 minute'});
  app.decorateRequest('userId','');
  app.addHook('onRequest',async(req,reply)=>{
    reply.header('Cache-Control','no-store').header('X-Content-Type-Options','nosniff').header('Referrer-Policy','same-origin');
    if(process.env.NODE_ENV==='production')reply.header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; worker-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
    if(req.method!=='GET' && req.method!=='HEAD') {
      if(req.headers['x-zero-client']!=='web-v1' || (req.headers.origin && !allowed.has(req.headers.origin)) || (req.headers['sec-fetch-site']==='cross-site'))throw fail(403,'请求来源无效');
    }
    if(req.url.startsWith('/api/') && !['/api/auth/guest','/api/auth/recover','/api/health'].includes(req.url.split('?')[0])) {
      const token=req.cookies.zero_session;
      if(!token)throw fail(401,'游客身份已失效');
      const {rows:[session]}=await db.query('SELECT user_id FROM sessions WHERE token_hash=$1 AND expires_at>now()',[hash(token)]);
      if(!session)throw fail(401,'游客身份已失效');
      req.userId=session.user_id;
      if(req.headers['x-zero-user']&&req.headers['x-zero-user']!==req.userId)throw fail(401,'当前页面的账号已切换，请重新连接或找回成绩');
    }
  });
  app.setErrorHandler((error,req,reply)=>{
    const err=error as Error & {statusCode?:number;validation?:unknown};
    const status=err.validation?400:err.statusCode||500;
    if(status>=500)req.log.error({err},'请求失败');
    reply.code(status).send({error:status>=500?'服务暂时无法连接，请稍后重试':err.message});
  });
  app.get('/api/health',async()=>{await db.query('SELECT 1');return {ok:true};});
  app.post('/api/auth/guest',{schema:{body:{type:'object',additionalProperties:false,properties:{replace:{type:'boolean'}}}},config:{rateLimit:{max:30,timeWindow:'1 minute'}}},async(req,reply)=>{
    const token=req.cookies.zero_session;
    if(token) {
      const {rows:[s]}=await db.query('SELECT user_id FROM sessions WHERE token_hash=$1 AND expires_at>now()',[hash(token)]);
      if(s && !(req.body as {replace?:boolean})?.replace)return accountProfile(db,s.user_id);
      if(!s && !(req.body as {replace?:boolean})?.replace)throw fail(401,'游客身份已失效，请先选择恢复或开始新游客');
    }
    const userId=randomUUID(),newToken=randomBytes(32).toString('base64url');
    await db.transaction(async tx=>{await tx.query('INSERT INTO users(id) VALUES($1)',[userId]);await tx.query(`INSERT INTO sessions VALUES($1,$2,now()+interval '180 days')`,[hash(newToken),userId]);});
    setSessionCookie(reply,newToken,secureCookie);
    return accountProfile(db,userId);
  });
  registerAccountRoutes(app,db,secureCookie);
  app.get('/api/me',async req=>accountProfile(db,req.userId));
  app.get('/api/me/progress',async req=>({progress:(await db.query('SELECT * FROM user_progress WHERE user_id=$1',[req.userId])).rows.map(toProgress)}));
  app.get('/api/levels',async req=>{
    const {rows}=await db.query(`SELECT DISTINCT ON (l.id) l.*,p.best_steps,p.best_stars FROM levels l LEFT JOIN user_progress p ON p.level_id=l.id AND p.level_revision=l.revision AND p.user_id=$1 WHERE l.status='published' ORDER BY l.id,l.revision DESC`,[req.userId]);
    const completed=new Set((await db.query('SELECT level_id FROM user_progress WHERE user_id=$1',[req.userId])).rows.map(r=>r.level_id));
    rows.sort((a,b)=>a.order_no-b.order_no);let unlocked=true;
    return {levels:rows.map(r=>{const {board,...l}=toLevel(r);const entry={...l,unlocked,bestSteps:r.best_steps,bestStars:r.best_stars};unlocked=unlocked&&completed.has(r.id);return entry;})};
  });
  app.get('/api/levels/:id',{schema:{params:{type:'object',properties:{id:positive},required:['id']},querystring:{type:'object',properties:{revision:positive},additionalProperties:false}}},async req=>{
    const {id}=req.params as {id:number}, {revision}=req.query as {revision?:number};
    const {rows:[l]}=await db.query(`SELECT * FROM levels WHERE id=$1 AND status='published' ${revision?'AND revision=$2':''} ORDER BY revision DESC LIMIT 1`,revision?[id,revision]:[id]);
    if(!l)throw fail(404,'关卡不存在');if(!await accessible(db,req.userId,l))throw fail(403,'请先完成前面的关卡');return {level:toLevel(l)};
  });
  app.get('/api/me/runs',{schema:{querystring:{type:'object',additionalProperties:false,properties:{status:{type:'string',enum:['active','completed']},offset:{type:'integer',minimum:0,default:0},limit:{type:'integer',minimum:1,maximum:100,default:30}}}}},async req=>{
    const q=req.query as {status?:string;offset:number;limit:number};
    const {rows}=await db.query(`SELECT * FROM game_runs WHERE user_id=$1 AND ($2::text IS NULL OR status=$2) ORDER BY updated_at DESC LIMIT $3 OFFSET $4`,[req.userId,q.status||null,q.limit,q.offset]);
    return {runs:await Promise.all(rows.map(r=>withLevel(db,r))),nextOffset:rows.length===q.limit?q.offset+q.limit:null};
  });
  app.post('/api/runs',{schema:{body:{type:'object',required:['levelId','requestId'],additionalProperties:false,properties:{levelId:positive,revision:positive,requestId:uuid}}}},async req=>{
    const body=req.body as {levelId:number;revision?:number;requestId:string};
    return db.transaction(async tx=>{
      // Serialize per-user creation: retries return one fixed version and one run.
      await tx.query('SELECT id FROM users WHERE id=$1 FOR UPDATE',[req.userId]);
      const {rows:[existing]}=await tx.query('SELECT * FROM game_runs WHERE user_id=$1 AND request_id=$2',[req.userId,body.requestId]);
      if(existing){if(existing.level_id!==body.levelId || (body.revision && existing.level_revision!==body.revision))throw fail(409,'开局请求编号已用于其他关卡');return {run:await withLevel(tx,existing)};}
      const {rows:[l]}=await tx.query(`SELECT * FROM levels WHERE id=$1 AND status='published' ${body.revision?'AND revision=$2':''} ORDER BY revision DESC LIMIT 1`,body.revision?[body.levelId,body.revision]:[body.levelId]);
      if(!l)throw fail(404,'关卡不存在');if(!await accessible(tx,req.userId,l))throw fail(403,'请先完成前面的关卡');
      const {rows:[run]}=await tx.query('INSERT INTO game_runs(id,user_id,request_id,level_id,level_revision) VALUES($1,$2,$3,$4,$5) RETURNING *',[randomUUID(),req.userId,body.requestId,l.id,l.revision]);
      return {run:await withLevel(tx,run)};
    });
  });
  app.get('/api/runs/:id',{schema:{params:pathId}},async req=>{
    const {rows:[r]}=await db.query('SELECT * FROM game_runs WHERE id=$1 AND user_id=$2',[(req.params as {id:string}).id,req.userId]);
    if(!r)throw fail(404,'找不到此对局');return {run:await withLevel(db,r)};
  });
  for(const complete of [false,true]) app.route({method:complete?'POST':'PUT',url:`/api/runs/:id/${complete?'complete':'save'}`,schema:{params:pathId,body:submission},handler:async(req,reply)=>{
    const {baseVersion,moves}=req.body as {baseVersion:number;moves:{from:number;to:number}[]};
    const outcome=await db.transaction(async tx=>{
      const {rows:[r]}=await tx.query('SELECT * FROM game_runs WHERE id=$1 AND user_id=$2 FOR UPDATE',[(req.params as {id:string}).id,req.userId]);
      if(!r)throw fail(404,'找不到此对局');
      if(r.status==='completed')return {run:await withLevel(tx,r)};
      if(r.save_version!==baseVersion)return {conflict:true,run:await withLevel(tx,r)};
      const {rows:[l]}=await tx.query('SELECT * FROM levels WHERE id=$1 AND revision=$2',[r.level_id,r.level_revision]);
      let board;try{board=replay(l.board,moves,l.rows,l.cols);}catch{throw fail(422,'记录校验未通过：存在非法操作');}
      if(complete&&!cleared(board))throw fail(422,'棋盘还没有全部归零');
      const {rows:[updated]}=await tx.query(`UPDATE game_runs SET moves=$1,save_version=save_version+1,updated_at=now(),status=$2,steps=$3,stars=$4,completed_at=${complete?'now()':'NULL'} WHERE id=$5 RETURNING *`,[JSON.stringify(moves),complete?'completed':'active',complete?moves.length:null,complete?stars(moves.length,l.optimal_steps,l.two_star_max):null,r.id]);
      if(complete)await tx.query(`INSERT INTO user_progress(user_id,level_id,level_revision,best_steps,best_stars) VALUES($1,$2,$3,$4,$5) ON CONFLICT(user_id,level_id,level_revision) DO UPDATE SET best_steps=LEAST(user_progress.best_steps,EXCLUDED.best_steps),best_stars=GREATEST(user_progress.best_stars,EXCLUDED.best_stars)`,[req.userId,r.level_id,r.level_revision,updated.steps,updated.stars]);
      return {run:await withLevel(tx,updated)};
    });
    if('conflict' in outcome)reply.code(409);return outcome;
  }});
  return app;
}
