import { before,after,test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { database,migrate,seed,type Database } from '../apps/server/src/db';
import { buildApp } from '../apps/server/src/app';
import type { FastifyInstance } from 'fastify';

let db:Database,app:FastifyInstance,address=10;
const headers=(cookie='')=>({cookie,'x-zero-client':'web-v1',origin:'http://localhost:5173'});
const cookieOf=(response:any)=>response.cookies.map((cookie:any)=>`${cookie.name}=${cookie.value}`).join('; ');
const recover=(nickname:string,cookie='')=>app.inject({method:'POST',url:'/api/auth/recover',headers:headers(cookie),remoteAddress:`127.0.0.${address++}`,payload:{nickname}});
async function guest(){const response=await app.inject({method:'POST',url:'/api/auth/guest',headers:headers(),payload:{}});assert.equal(response.statusCode,200);return {cookie:cookieOf(response),userId:response.json().userId};}
const bind=(cookie:string,nickname:string)=>app.inject({method:'POST',url:'/api/me/recovery',headers:headers(cookie),payload:{nickname}});
before(async()=>{db=await database('',':memory:');await migrate(db);await seed(db);app=await buildApp(db,{rateMax:10000});});
after(async()=>{await app.close();await db.close();});

test('绑定已有游客保留成绩和对局，新设备只输入昵称即可访问同一用户',async()=>{
  const owner=await guest();
  const run=await app.inject({method:'POST',url:'/api/runs',headers:headers(owner.cookie),payload:{levelId:1,requestId:randomUUID()}});
  await app.inject({method:'POST',url:`/api/runs/${run.json().run.id}/complete`,headers:headers(owner.cookie),payload:{baseVersion:0,moves:[{from:0,to:1}]}});
  const active=await app.inject({method:'POST',url:'/api/runs',headers:headers(owner.cookie),payload:{levelId:2,requestId:randomUUID()}});
  await app.inject({method:'PUT',url:`/api/runs/${active.json().run.id}/save`,headers:headers(owner.cookie),payload:{baseVersion:0,moves:[{from:0,to:1}]}});
  const result=await bind(owner.cookie,'归零玩家Alpha');assert.equal(result.statusCode,200);
  const {profile}=result.json();assert.equal(profile.userId,owner.userId);assert.equal(profile.bound,true);assert.deepEqual(Object.keys(result.json()),['profile']);
  const {rows:[stored]}=await db.query('SELECT * FROM account_recovery WHERE user_id=$1',[owner.userId]);
  assert(!('recovery_hash' in stored));
  const response=await recover(' 归零玩家ＡＬＰＨＡ ');assert.equal(response.statusCode,200);assert.equal(response.json().profile.userId,owner.userId);
  assert.match(String(response.headers['set-cookie']),/HttpOnly/);assert.match(String(response.headers['set-cookie']),/SameSite=Strict/);
  const restored=cookieOf(response);
  const progress=(await app.inject({url:'/api/me/progress',headers:headers(restored)})).json().progress;
  assert.equal(progress.length,1);assert.equal(progress[0].bestStars,3);
  const saved=(await app.inject({url:`/api/runs/${active.json().run.id}`,headers:headers(restored)})).json().run;
  assert.deepEqual(saved.moves,[{from:0,to:1}]);assert.equal(saved.userId,owner.userId);
  const me=await app.inject({url:'/api/me',headers:headers(restored)});assert.equal(me.json().nickname,'归零玩家Alpha');assert(!me.body.includes('recoveryCode'));
  assert.equal((await app.inject({url:'/api/me',headers:headers(owner.cookie)})).statusCode,200);
});

test('昵称唯一且经过规范化，拒绝重名、非法昵称和覆盖已有绑定',async()=>{
  const a=await guest(),b=await guest();assert.equal((await bind(a.cookie,'昵称Alpha')).statusCode,200);
  assert.equal((await bind(b.cookie,' 昵称ＡＬＰＨＡ ')).statusCode,409);
  assert.equal((await bind(a.cookie,'另一个昵称')).statusCode,409);
  for(const nickname of ['a','含 空格','<script>','太'.repeat(21)])assert.equal((await bind(b.cookie,nickname)).statusCode,400);
  assert.equal((await app.inject({url:'/api/me',headers:headers(b.cookie)})).json().bound,false);
  const c=await guest(),d=await guest();const responses=await Promise.all([bind(c.cookie,'并发唯一昵称'),bind(d.cookie,'并发唯一昵称')]);
  assert.deepEqual(responses.map(r=>r.statusCode).sort(),[200,409]);
});

test('不存在的昵称不会创建账号或会话，也不改变当前游客身份',async()=>{
  const other=await guest();
  const before=(await db.query('SELECT count(*)::int AS count FROM sessions')).rows[0].count;
  const users=(await db.query('SELECT count(*)::int AS count FROM users')).rows[0].count;
  for(const nickname of ['没有这个玩家','另一个未绑定的昵称']){
    const response=await recover(nickname,other.cookie);assert.equal(response.statusCode,404);assert.match(response.json().error,/未找到这个昵称/);assert.equal(response.cookies.length,0);
  }
  assert.equal((await db.query('SELECT count(*)::int AS count FROM sessions')).rows[0].count,before);
  assert.equal((await db.query('SELECT count(*)::int AS count FROM users')).rows[0].count,users);
  assert.equal((await app.inject({url:'/api/me',headers:headers(other.cookie)})).json().userId,other.userId);
});

test('重复绑定同一昵称可重试，不再提供恢复码接口',async()=>{
  const owner=await guest();assert.equal((await bind(owner.cookie,'重试Alpha')).statusCode,200);
  const repeat=await bind(owner.cookie,'重试alpha');assert.equal(repeat.statusCode,200);assert.equal(repeat.json().profile.nickname,'重试Alpha');
  assert.equal((await app.inject({method:'PUT',url:'/api/me/recovery-code',headers:headers(owner.cookie),payload:{}})).statusCode,404);
  assert.equal((await app.inject({method:'POST',url:'/api/auth/recover',headers:headers(),payload:{nickname:'重试Alpha',userId:owner.userId}})).statusCode,400);
  assert.equal((await recover('重试Alpha')).statusCode,200);
});

test('切换账号时替换当前会话，旧页面携带错误用户标识不能创建或保存数据',async()=>{
  const owner=await guest(),other=await guest();await bind(owner.cookie,'切换保护玩家');
  const response=await recover('切换保护玩家',other.cookie);assert.equal(response.statusCode,200);
  assert.equal((await app.inject({url:'/api/me',headers:headers(other.cookie)})).statusCode,401);
  const stale=await app.inject({method:'POST',url:'/api/runs',headers:{...headers(cookieOf(response)),'x-zero-user':other.userId},payload:{levelId:1,requestId:randomUUID()}});
  assert.equal(stale.statusCode,401);
  const me=await app.inject({url:'/api/me',headers:{...headers(cookieOf(response)),'x-zero-user':owner.userId}});assert.equal(me.statusCode,200);
});

test('找回接口允许无会话登录，仍校验来源并限制连续尝试',async()=>{
  assert.equal((await bind('','未登录玩家')).statusCode,401);
  for(const h of [{origin:'https://evil.example','x-zero-client':'web-v1'},{origin:'http://localhost:5173'}])assert.equal((await app.inject({method:'POST',url:'/api/auth/recover',headers:h,payload:{nickname:'任意玩家'}})).statusCode,403);
  for(let i=0;i<10;i++)assert.equal((await app.inject({method:'POST',url:'/api/auth/recover',remoteAddress:'127.0.0.200',headers:headers(),payload:{nickname:'任意玩家'}})).statusCode,404);
  assert.equal((await app.inject({method:'POST',url:'/api/auth/recover',remoteAddress:'127.0.0.200',headers:headers(),payload:{nickname:'任意玩家'}})).statusCode,429);
});

test('旧恢复码账号升级后可只用昵称找回，迁移可重复执行且保留原成绩',async()=>{
  const legacy=await database('',':memory:');let upgraded:FastifyInstance|undefined;
  try{
    for(const file of ['001_initial.sql','002_account_recovery.sql']){
      const sql=await readFile(new URL(`../apps/server/migrations/${file}`,import.meta.url),'utf8');
      for(const statement of sql.split(';').filter(s=>s.trim()))await legacy.query(statement);
    }
    await seed(legacy);const id=randomUUID();await legacy.query('INSERT INTO users(id) VALUES($1)',[id]);
    await legacy.query('INSERT INTO user_progress(user_id,level_id,level_revision,best_steps,best_stars) VALUES($1,1,1,1,3)',[id]);
    await legacy.query('INSERT INTO account_recovery(user_id,nickname,nickname_key,recovery_hash) VALUES($1,$2,$2,$3)',[id,'升级玩家','a'.repeat(64)]);
    await migrate(legacy);await migrate(legacy);
    assert.equal((await legacy.query('SELECT best_stars FROM user_progress WHERE user_id=$1',[id])).rows[0].best_stars,3);
    const {rows:[account]}=await legacy.query('SELECT * FROM account_recovery WHERE user_id=$1',[id]);assert.equal(account.nickname,'升级玩家');assert(!('recovery_hash' in account));
    upgraded=await buildApp(legacy);
    const restored=await upgraded.inject({method:'POST',url:'/api/auth/recover',headers:headers(),payload:{nickname:'升级玩家'}});
    assert.equal(restored.statusCode,200);assert.equal(restored.json().profile.userId,id);
    const progress=(await upgraded.inject({url:'/api/me/progress',headers:headers(cookieOf(restored))})).json().progress;
    assert.equal(progress[0].bestStars,3);
  }finally{await upgraded?.close();await legacy.close();}
});
