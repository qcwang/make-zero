import { database } from '../apps/server/src/db';
import { cleared,replay,solve } from '../packages/core/index';
const id=Number(process.argv[2]),revision=Number(process.argv[3]||1),retire=process.argv.includes('--retire');
if(!Number.isInteger(id)||id<1)throw Error('用法：npm run levels:publish -- 关卡ID 版本 [--retire]');
const db=await database();try{await db.transaction(async tx=>{
  const {rows:[l]}=await tx.query('SELECT * FROM levels WHERE id=$1 AND revision=$2 FOR UPDATE',[id,revision]);if(!l)throw Error('关卡不存在');
  if(!retire){const result=solve(l.board,{maxStates:500000,timeoutMs:10000});if(!cleared(replay(l.board,l.solution))||result.status!=='solved'||result.moves.length!==l.optimal_steps)throw Error('关卡验证未通过');}
  await tx.query('UPDATE levels SET status=$1 WHERE id=$2 AND revision=$3',[retire?'retired':'published',id,revision]);console.log(retire?'已下架，保留历史对局':'已校验并发布');
});}finally{await db.close();}
