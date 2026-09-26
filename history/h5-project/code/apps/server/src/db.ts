import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';
import { mkdir,readFile } from 'node:fs/promises';
import { dirname,resolve } from 'node:path';
import { defaultConfig,launchConfig,denseExpansionConfig,expansionConfig, type SeedLevel } from '../../../packages/core/generator';
export interface Queryable { query<T = Record<string,any>>(sql:string,params?:any[]):Promise<{rows:T[]}> }
export interface Database extends Queryable { transaction<T>(fn:(tx:Queryable)=>Promise<T>):Promise<T>;close():Promise<void> }
export async function database(url = process.env.DATABASE_URL, dataDir = process.env.DATA_DIR || '.data/postgres'): Promise<Database> {
  if(url) {
    const pool = new pg.Pool({connectionString:url,max:10});
    return {query:async(sql,params)=>(await pool.query(sql,params)) as any, transaction:async fn=>{const client=await pool.connect();try{await client.query('BEGIN');const result=await fn(client);await client.query('COMMIT');return result;}catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}},close:()=>pool.end()};
  }
  if(process.env.NODE_ENV==='production') throw Error('生产环境必须配置 DATABASE_URL');
  if(dataDir!==':memory:')await mkdir(dirname(resolve(dataDir)),{recursive:true});
  const db=await PGlite.create(dataDir === ':memory:' ? undefined : resolve(dataDir));
  return {query:(sql,params)=>db.query(sql,params),transaction:fn=>db.transaction(tx=>fn(tx)),close:()=>db.close()};
}
export async function migrate(db: Database) {
  for(const file of ['001_initial.sql','002_account_recovery.sql','003_nickname_only.sql']){
    const sql=await readFile(new URL(`../migrations/${file}`,import.meta.url),'utf8');
    await db.transaction(async tx=>{for(const statement of sql.split(';').filter(s=>s.trim()))await tx.query(statement);});
  }
}
export async function insertLevel(tx:Queryable,l:SeedLevel,status='draft') {
  await tx.query(`INSERT INTO levels(id,revision,rules_version,board,rows,cols,optimal_steps,two_star_max,solution,generation_rule_id,generation_rule_version,seed,status,order_no,title) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) ON CONFLICT(id,revision) DO NOTHING`,[l.id,l.revision,l.rulesVersion,JSON.stringify(l.board),l.rows,l.cols,l.optimalSteps,l.twoStarMax,JSON.stringify(l.solution),l.generationRuleId,l.generationRuleVersion,l.seed,status,l.orderNo,l.title]);
}
export async function seed(db:Database) {
  const levels:SeedLevel[]=JSON.parse(await readFile(new URL('../../../packages/core/levels.json',import.meta.url),'utf8'));
  await db.transaction(async tx=>{
    await tx.query(`INSERT INTO generation_rules VALUES('launch',1,'normal-v1','reverse-v1',$1,'published') ON CONFLICT DO NOTHING`,[JSON.stringify(defaultConfig)]);
    for(let optimal=3;optimal<=8;optimal++)await tx.query(`INSERT INTO generation_rules VALUES('launch',$1,'normal-v1','reverse-v1',$2,'published') ON CONFLICT DO NOTHING`,[optimal,JSON.stringify(launchConfig(optimal))]);
    await tx.query(`INSERT INTO generation_rules VALUES('expansion',1,'normal-v1','reverse-v1',$1,'published') ON CONFLICT DO NOTHING`,[JSON.stringify(denseExpansionConfig)]);
    await tx.query(`INSERT INTO generation_rules VALUES('expansion',2,'normal-v1','reverse-spatial-v2',$1,'published') ON CONFLICT DO NOTHING`,[JSON.stringify(expansionConfig)]);
    for(const l of levels) await insertLevel(tx,l,'published');
  });
}
