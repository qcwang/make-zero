import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp,cp,rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { database,migrate,seed } from '../apps/server/src/db';
import { randomUUID } from 'node:crypto';
test('本地PostgreSQL重启持久保存，停止后的目录备份可恢复',async()=>{
  const root=await mkdtemp(join(tmpdir(),'zero-db-test-')),original=join(root,'original'),backup=join(root,'backup'),id=randomUUID();
  try{
    let db=await database('',original);await migrate(db);await seed(db);await db.query('INSERT INTO users(id) VALUES($1)',[id]);await db.close();
    await cp(original,backup,{recursive:true});
    db=await database('',original);assert.equal((await db.query('SELECT id FROM users WHERE id=$1',[id])).rows.length,1);await db.close();
    db=await database('',backup);assert.equal((await db.query('SELECT id FROM users WHERE id=$1',[id])).rows.length,1);assert.equal((await db.query('SELECT count(*)::int AS n FROM levels')).rows[0].n,60);await db.close();
  }finally{await rm(root,{recursive:true,force:true});}
});
test('30关数据库增量扩展到60关，重复初始化保留原棋盘、昵称、成绩和未完成对局',async()=>{
  const db=await database('',':memory:');
  try{
    await migrate(db);await seed(db);
    await db.query('DELETE FROM levels WHERE id>30');
    await db.query("DELETE FROM generation_rules WHERE id='expansion'");
    const userId=randomUUID(),runId=randomUUID();
    await db.query('INSERT INTO users(id) VALUES($1)',[userId]);
    await db.query("INSERT INTO account_recovery(user_id,nickname,nickname_key) VALUES($1,'扩容玩家','扩容玩家')",[userId]);
    await db.query('INSERT INTO user_progress(user_id,level_id,level_revision,best_steps,best_stars) VALUES($1,30,1,8,3)',[userId]);
    await db.query('INSERT INTO game_runs(id,user_id,request_id,level_id,level_revision,save_version) VALUES($1,$2,$3,30,1,2)',[runId,userId,randomUUID()]);
    const before=await db.query('SELECT * FROM levels ORDER BY id');
    const progress=await db.query('SELECT * FROM user_progress WHERE user_id=$1',[userId]);
    const run=await db.query('SELECT * FROM game_runs WHERE id=$1',[runId]);
    await seed(db);await seed(db);
    assert.equal((await db.query('SELECT count(*)::int AS n FROM levels')).rows[0].n,60);
    assert.deepEqual((await db.query('SELECT * FROM levels WHERE id<=30 ORDER BY id')).rows,before.rows);
    assert.deepEqual((await db.query('SELECT * FROM user_progress WHERE user_id=$1',[userId])).rows,progress.rows);
    assert.deepEqual((await db.query('SELECT * FROM game_runs WHERE id=$1',[runId])).rows,run.rows);
    assert.equal((await db.query('SELECT nickname FROM account_recovery WHERE user_id=$1',[userId])).rows[0].nickname,'扩容玩家');
  }finally{await db.close();}
});
