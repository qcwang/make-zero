import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cleanupBatch} from '../apps/wechat/cloud-src/cleanup';
import {systemNickname} from '../apps/wechat/src/store';

test('全量清理禁止客户端与开发工具调用，必须显式确认',async()=>{
  const db=new Proxy({},{get(){throw Error('must not touch database');}});
  for(const context of [{OPENID:'user'},{SOURCE:'wx_client'},{SOURCE:'wx_devtools'}])assert.deepEqual(await cleanupBatch(db,context,{confirm:'REPLACE_CUSTOM_NICKNAMES'}),{ok:false,code:'UNAUTHORIZED'});
  assert.deepEqual(await cleanupBatch(db,{},{}),{ok:false,code:'CONFIRM_REQUIRED'});
});

test('清理使用最新事务数据，保留成绩，净化历史昵称，支持游标与幂等重试',async()=>{
  const id='a'.repeat(64),rows=new Map([[id,{_id:id,profile:{nickname:'待清理昵称',updatedAt:123},progress:{1:{stars:3}},legacy:{primary:JSON.stringify({profile:{nickname:'旧备份昵称'}})}}]]);
  let cursor='',writes=0;
  const doc={get:async()=>({data:structuredClone(rows.get(id))}),set:async({data}:any)=>{rows.set(id,{_id:id,...data});writes++;}};
  const collection:any={doc:()=>doc,where:(value:any)=>{cursor=value._id;return collection;},orderBy:()=>collection,limit:()=>collection,get:async()=>({data:cursor?[...rows.values()].filter(r=>r._id>cursor):[...rows.values()]})};
  const db={collection:()=>collection,command:{gt:(v:string)=>v},runTransaction:async(fn:any)=>fn({collection:()=>collection})};
  const result=await cleanupBatch(db,{}, {confirm:'REPLACE_CUSTOM_NICKNAMES'});
  assert.equal(result.changed,1);assert(result.done);assert.equal(result.after,id);
  assert.equal(rows.get(id)!.profile.nickname,systemNickname(id));assert.deepEqual(rows.get(id)!.progress,{1:{stars:3}});
  assert(!JSON.stringify(rows.get(id)).includes('待清理昵称'));assert(!JSON.stringify(rows.get(id)).includes('旧备份昵称'));
  assert.equal((await cleanupBatch(db,{}, {confirm:'REPLACE_CUSTOM_NICKNAMES'})).changed,0);assert.equal(writes,1);
  assert.equal((await cleanupBatch(db,{}, {confirm:'REPLACE_CUSTOM_NICKNAMES',after:id})).scanned,0);
});
