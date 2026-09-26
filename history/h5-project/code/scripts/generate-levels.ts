import { database,insertLevel,migrate } from '../apps/server/src/db';
import { generateCandidate,validateConfig } from '../packages/core/generator';
import { solve } from '../packages/core/index';
const ruleId=process.argv[2]||'launch',version=Number(process.argv[3]||1),count=Number(process.argv[4]||5);
if(!Number.isInteger(count)||count<1||count>100)throw Error('数量必须为1至100');
const db=await database();
try {
  await migrate(db);
  const {rows:[rule]}=await db.query('SELECT * FROM generation_rules WHERE id=$1 AND version=$2',[ruleId,version]);
  if(!rule)throw Error('先使用 rules:save 保存生成配置');
  validateConfig(rule.config);const seen=new Set((await db.query('SELECT board FROM levels')).rows.map(l=>JSON.stringify(l.board)));
  const {rows:[max]}=await db.query('SELECT COALESCE(MAX(id),0) AS id FROM levels');let id=Number(max.id)+1,created=0;
  for(let seed=Date.now()%100000;created<count;seed++){
    if(seed>1000000)throw Error('生成预算耗尽');
    const c=generateCandidate(seed,rule.config,rule.generator_version),tiles=c.board.filter(Boolean).length;
    if(tiles<rule.config.initialTileCount[0]||tiles>rule.config.initialTileCount[1]||seen.has(JSON.stringify(c.board)))continue;
    const s=solve(c.board,{maxStates:220000,timeoutMs:2000});
    if(s.status!=='solved'||s.moves.length<rule.config.targetOptimalSteps[0]||s.moves.length>rule.config.targetOptimalSteps[1])continue;
    await insertLevel(db,{id,revision:1,rulesVersion:rule.rules_version,board:c.board,rows:3,cols:3,optimalSteps:s.moves.length,twoStarMax:s.moves.length+2,solution:s.moves,generationRuleId:ruleId,generationRuleVersion:version,generatorVersion:rule.generator_version,seed,title:'新关卡',orderNo:id});
    seen.add(JSON.stringify(c.board));console.log(`草稿 ${id++}：${s.moves.length}步，seed=${seed}`);created++;
  }
}finally{await db.close();}
