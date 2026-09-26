import { before,after,test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { database,migrate,seed,type Database } from '../apps/server/src/db';
import { buildApp } from '../apps/server/src/app';
import type { FastifyInstance } from 'fastify';
let db:Database,app:FastifyInstance;
before(async()=>{db=await database('',':memory:');await migrate(db);await seed(db);app=await buildApp(db,{rateMax:10000});});
after(async()=>{await app.close();await db.close();});
const headers=(cookie:string)=>({cookie,'x-zero-client':'web-v1',origin:'http://localhost:5173'});
async function guest(){const r=await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(''),payload:{}});assert.equal(r.statusCode,200);return r.cookies.map(c=>`${c.name}=${c.value}`).join('; ');}
async function run(cookie:string,levelId=1,requestId=randomUUID()){return app.inject({method:'POST',url:'/api/runs',headers:headers(cookie),payload:{levelId,requestId}});}
async function complete(cookie:string,id:string,moves=[{from:0,to:1}],baseVersion=0){return app.inject({method:'POST',url:`/api/runs/${id}/complete`,headers:headers(cookie),payload:{baseVersion,moves}});}
test('游客会话使用HttpOnly Cookie；只存令牌摘要，重复访问复用身份',async()=>{const c=await guest(),me=await app.inject({url:'/api/me',headers:headers(c)});const r=await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(c),payload:{}});assert.equal(r.json().userId,me.json().userId);const sessions=await db.query('SELECT token_hash FROM sessions');assert(sessions.rows.every(s=>s.token_hash.length===64&&!c.includes(s.token_hash)));const cookieResponse=await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(''),payload:{}});assert.match(String(cookieResponse.headers['set-cookie']),/HttpOnly/);assert.match(String(cookieResponse.headers['set-cookie']),/SameSite=Strict/);});
test('未登录及跨用户对局访问被拒绝',async()=>{assert.equal((await app.inject('/api/me')).statusCode,401);const a=await guest(),b=await guest(),r=(await run(a)).json().run;assert.equal((await app.inject({url:`/api/runs/${r.id}`,headers:headers(b)})).statusCode,404);assert.equal((await complete(b,r.id)).statusCode,404);});
test('顺序解锁、正式关卡不泄露标准解',async()=>{const c=await guest();assert.equal((await run(c,2)).statusCode,403);let levels=(await app.inject({url:'/api/levels',headers:headers(c)})).json().levels;assert.equal(levels.length,60);assert.equal(levels[0].unlocked,true);assert.equal(levels[1].unlocked,false);const detail=await app.inject({url:'/api/levels/1',headers:headers(c)});assert(!('solution' in detail.json().level));const r=(await run(c)).json().run;assert(!('solution' in r.level));await complete(c,r.id);assert.equal((await run(c,2)).statusCode,200);});
test('第30关结算后解锁31而非全部扩展关；第60关后不存在61',async()=>{
  const c=await guest(),userId=(await app.inject({url:'/api/me',headers:headers(c)})).json().userId;
  await db.query('INSERT INTO user_progress(user_id,level_id,level_revision,best_steps,best_stars) SELECT $1,id,revision,optimal_steps,3 FROM levels WHERE id<30 AND revision=1',[userId]);
  assert.equal((await run(c,31)).statusCode,403);
  const levels=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));
  const r=(await run(c,30)).json().run;
  assert.equal((await complete(c,r.id,levels[29].solution)).statusCode,200);
  const catalog=(await app.inject({url:'/api/levels',headers:headers(c)})).json().levels;
  assert.equal(catalog.find((l:any)=>l.id===31).unlocked,true);
  assert.equal(catalog.find((l:any)=>l.id===32).unlocked,false);
  assert.equal((await run(c,31)).statusCode,200);
  assert.equal((await run(c,60)).statusCode,403);
  assert.equal((await run(c,61)).statusCode,404);
});
test('并发重复开局使用requestId去重',async()=>{const c=await guest(),requestId=randomUUID();const results=await Promise.all([run(c,1,requestId),run(c,1,requestId)]);assert.equal(results[0].json().run.id,results[1].json().run.id);});
test('路径逐步校验；不接受客户端成绩或非法数字',async()=>{const c=await guest(),r=(await run(c)).json().run;assert.equal((await complete(c,r.id,[{from:0,to:8}])).statusCode,422);assert.equal((await complete(c,r.id,[])).statusCode,422);const forged=await app.inject({method:'POST',url:`/api/runs/${r.id}/complete`,headers:headers(c),payload:{baseVersion:0,moves:[{from:0,to:1}],stars:3,userId:randomUUID()}});assert.equal(forged.statusCode,400);});
test('存档版本冲突保留云端路径，撤销后可保存更短路径',async()=>{const c=await guest(),r=(await run(c)).json().run;const save=(baseVersion:number,moves:any[])=>app.inject({method:'PUT',url:`/api/runs/${r.id}/save`,headers:headers(c),payload:{baseVersion,moves}});assert.equal((await save(0,[{from:0,to:3}])).json().run.saveVersion,1);const conflict=await save(0,[{from:1,to:4}]);assert.equal(conflict.statusCode,409);assert.deepEqual(conflict.json().run.moves,[{from:0,to:3}]);const undo=await save(1,[]);assert.equal(undo.statusCode,200);assert.equal(undo.json().run.moves.length,0);assert.equal(undo.json().run.saveVersion,2);});
test('并发结算只记一次；迟到存档无法覆盖成绩，较差重玩不降星',async()=>{const c=await guest(),r=(await run(c)).json().run;const results=await Promise.all([complete(c,r.id),complete(c,r.id)]);for(const res of results){assert.equal(res.statusCode,200);assert.equal(res.json().run.saveVersion,1);assert.equal(res.json().run.stars,3);}const late=await app.inject({method:'PUT',url:`/api/runs/${r.id}/save`,headers:headers(c),payload:{baseVersion:0,moves:[]}});assert.equal(late.json().run.status,'completed');assert.equal(late.json().run.steps,1);const retry=(await run(c)).json().run;await complete(c,retry.id,[{from:0,to:3},{from:3,to:0},{from:0,to:1}]);const p=(await app.inject({url:'/api/me/progress',headers:headers(c)})).json().progress;assert.equal(p.length,1);assert.equal(p[0].bestSteps,1);assert.equal(p[0].bestStars,3);});
test('旧对局固定关卡revision，不因新版发布变更棋盘',async()=>{const c=await guest(),r=(await run(c)).json().run;await db.query(`INSERT INTO levels SELECT id,2,rules_version,'[3,3,0,0,0,0,0,0,0]'::jsonb,rows,cols,optimal_steps,two_star_max,solution,generation_rule_id,generation_rule_version,seed,'published',order_no,title FROM levels WHERE id=1 AND revision=1`);const latest=(await run(c)).json().run;assert.equal(latest.levelRevision,2);assert.equal(latest.level.board[0],3);assert.equal((await complete(c,r.id)).json().run.level.board[0],2);});
test('跨站写入、缺少防跨站标记和未知字段被拒绝',async()=>{const c=await guest();for(const h of [{cookie:c,origin:'https://evil.example','x-zero-client':'web-v1'},{cookie:c,origin:'http://localhost:5173'}])assert.equal((await app.inject({method:'POST',url:'/api/runs',headers:h,payload:{levelId:1,requestId:randomUUID()}})).statusCode,403);assert.equal((await app.inject({url:'/api/me/runs?limit=1000',headers:headers(c)})).statusCode,400);});
test('会话失效不会静默创建身份，显式选择新游客才更换',async()=>{const c=await guest();await db.query(`UPDATE sessions SET expires_at=now()-interval '1 day'`);assert.equal((await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(c),payload:{}})).statusCode,401);assert.equal((await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(c),payload:{replace:true}})).statusCode,200);});
