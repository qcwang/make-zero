import { readFile } from 'node:fs/promises';
import { cleared,replay,solve } from '../packages/core/index';
import type { SeedLevel } from '../packages/core/generator';
const levels:SeedLevel[]=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));
for(const l of levels){const result=solve(l.board,{maxStates:500000,timeoutMs:10000});if(!cleared(replay(l.board,l.solution))||result.status!=='solved'||result.moves.length!==l.optimalSteps)throw Error(`第${l.id}关校验失败`);console.log(`✓ 第${l.id}关 最优${l.optimalSteps}步`);}
