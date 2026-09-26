import { readFile,writeFile } from 'node:fs/promises';
import { boardSignature,denseExpansionConfig,expansionConfig,generateCandidate,type SeedLevel } from '../packages/core/generator';
import { cleared,replay,solve,RULES_VERSION } from '../packages/core/index';

const file=new URL('../packages/core/levels.json',import.meta.url);
const existing:SeedLevel[]=JSON.parse(await readFile(file,'utf8'));
const levels=existing.filter(l=>l.id<=30);
if(levels.length!==30||levels.some((l,i)=>l.id!==i+1))throw Error('需要完整的原始1–30关；扩展命令不会重建或替换它们');
const plan:{id:number;generationRuleVersion:number;seed:number;optimalSteps:number;title:string}[]=JSON.parse(await readFile(new URL('../config/expansion-levels.json',import.meta.url),'utf8'));
if(plan.length!==30||plan.some((l,i)=>l.id!==i+31))throw Error('扩展计划必须完整覆盖31–60关');
const seen=new Set(levels.map(l=>boardSignature(l.board)));
for(const entry of plan){
  const spatial=entry.generationRuleVersion===2;
  if(![1,2].includes(entry.generationRuleVersion))throw Error('未知扩展配置版本');
  const config=spatial?expansionConfig:denseExpansionConfig;
  const generatorVersion=spatial?'reverse-spatial-v2':'reverse-v1';
  const {board}=generateCandidate(entry.seed,config,generatorVersion);
  const tileCount=board.filter(Boolean).length;
  if(tileCount<config.initialTileCount[0]||tileCount>config.initialTileCount[1]||entry.optimalSteps<config.targetOptimalSteps[0]||entry.optimalSteps>config.targetOptimalSteps[1])throw Error(`第${entry.id}关不符合生成配置`);
  const result=solve(board,{maxStates:500000,timeoutMs:10000});
  if(result.status!=='solved'||result.moves.length!==entry.optimalSteps||!cleared(replay(board,result.moves)))throw Error(`第${entry.id}关未能证明最优解`);
  const signature=boardSignature(board);
  if(seen.has(signature))throw Error(`第${entry.id}关与已有内容旋转/镜像重复`);
  seen.add(signature);
  const level:SeedLevel={id:entry.id,revision:1,rulesVersion:RULES_VERSION,board,rows:3,cols:3,optimalSteps:entry.optimalSteps,twoStarMax:entry.optimalSteps+2,title:entry.title,orderNo:entry.id,solution:result.moves,seed:entry.seed,generationRuleId:'expansion',generationRuleVersion:entry.generationRuleVersion,generatorVersion};
  const previous=existing.find(l=>l.id===entry.id);
  if(previous&&JSON.stringify(previous)!==JSON.stringify(level))throw Error(`第${entry.id}关已有不同内容；请增加revision，不得覆盖`);
  levels.push(level);console.log(`✓ 第${entry.id}关 ${entry.title}，最优${entry.optimalSteps}步`);
}
if(existing.some(l=>l.id>60))throw Error('已有60关之后的内容，请单独管理后续版本');
await writeFile(file,JSON.stringify(levels,null,2)+'\n');
