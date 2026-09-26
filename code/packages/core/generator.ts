import { adjacent, applyMove, cleared, replay, solve, RULES_VERSION, type Board, type Level, type Move } from './index';
export type GenerationConfig = {rows:number;cols:number;minValue:number;maxValue:number;initialTileCount:[number,number];targetOptimalSteps:[number,number];reverseDepth:[number,number];allowedMechanics:['normal']};
export const defaultConfig: GenerationConfig = {rows:3,cols:3,minValue:1,maxValue:9,initialTileCount:[3,9],targetOptimalSteps:[3,8],reverseDepth:[4,14],allowedMechanics:['normal']};
export const launchConfig=(optimal:number):GenerationConfig=>({...defaultConfig,reverseDepth:[optimal+1,optimal+6]});
export const denseExpansionConfig:GenerationConfig={...defaultConfig,initialTileCount:[9,9],targetOptimalSteps:[7,8],reverseDepth:[12,24]};
export const expansionConfig:GenerationConfig={...defaultConfig,initialTileCount:[5,8],targetOptimalSteps:[7,8],reverseDepth:[14,24]};
export function validateConfig(c: GenerationConfig) {
  if (!c || Object.keys(c).some(k=>!Object.keys(defaultConfig).includes(k)) || c.rows!==3 || c.cols!==3 || !Number.isInteger(c.minValue) || !Number.isInteger(c.maxValue) || c.minValue<1 || c.maxValue>9 || c.minValue>c.maxValue || JSON.stringify(c.allowedMechanics)!=='["normal"]') throw new Error('生成配置无效');
  for(const key of ['initialTileCount','targetOptimalSteps','reverseDepth'] as const) if(!Array.isArray(c[key]) || c[key].length!==2 || c[key].some(n=>!Number.isInteger(n)||n<1) || c[key][0]>c[key][1]) throw new Error('生成区间无效');
  if(c.initialTileCount[1]>9 || c.reverseDepth[1]>30 || c.targetOptimalSteps[1]>15) throw new Error('生成预算过大');
}
export function candidate(seed: number, config = defaultConfig): {board:Board;solution:Move[]} {
  validateConfig(config); let state=seed>>>0;
  const random=()=>{state+=0x6D2B79F5;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  let board:Board=Array(9).fill(0); const solution:Move[]=[];
  const depth=config.reverseDepth[0]+Math.floor(random()*(config.reverseDepth[1]-config.reverseDepth[0]+1));
  for(let step=0;step<depth;step++) {
    const variants:{board:Board;move:Move}[]=[];
    for(let from=0;from<9;from++) if(!board[from]) for(let to=0;to<9;to++) if(adjacent(from,to)) {
      const result=board[to];
      // Begin with one cancelling pair, then reverse-split or relocate existing values.
      // Repeated pair injection tends to produce many trivial independent matches.
      if(result===0 && board.some(Boolean))continue;
      if(result) { const b=[...board];b[from]=result;b[to]=0;variants.push({board:b,move:{from,to}}); }
      for(let a=config.minValue;a<=config.maxValue;a++) for(let b=config.minValue;b<=config.maxValue;b++) if(Math.abs(a-b)===result) {
        const prev=[...board];prev[from]=a;prev[to]=b;variants.push({board:prev,move:{from,to}});
      }
    }
    if(!variants.length)break;
    const chosen=variants[Math.floor(random()*variants.length)];
    if(applyMove(chosen.board,chosen.move).join()!==board.join()) throw new Error('逆向生成校验失败');
    board=chosen.board;solution.unshift(chosen.move);
  }
  if(!cleared(replay(board,solution)))throw new Error('生成回放失败');
  return {board,solution};
}
/** Reverse construction with separate split/move sampling, preserving room for spatial puzzles. */
export function spatialCandidate(seed:number,config=expansionConfig):{board:Board;solution:Move[]} {
  validateConfig(config);let state=seed>>>0;
  const random=()=>{state+=0x6D2B79F5;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  const depth=config.reverseDepth[0]+Math.floor(random()*(config.reverseDepth[1]-config.reverseDepth[0]+1));
  const tileCap=config.initialTileCount[0]+Math.floor(random()*(config.initialTileCount[1]-config.initialTileCount[0]+1));
  let board:Board=Array(9).fill(0);const solution:Move[]=[];
  for(let step=0;step<depth;step++){
    const tiles=board.filter(Boolean).length;
    const splits:{board:Board;move:Move}[]=[],relocations:typeof splits=[];
    for(let from=0;from<9;from++)if(!board[from])for(let to=0;to<9;to++)if(adjacent(from,to)){
      const result=board[to];if(!result&&tiles)continue;
      if(result){const prev=[...board];prev[from]=result;prev[to]=0;relocations.push({board:prev,move:{from,to}});}
      if(tiles>=tileCap)continue;
      for(let a=config.minValue;a<=config.maxValue;a++)for(let b=config.minValue;b<=config.maxValue;b++)if(Math.abs(a-b)===result){
        const prev=[...board];prev[from]=a;prev[to]=b;splits.push({board:prev,move:{from,to}});
      }
    }
    const choices=relocations.length&&(!splits.length||random()<.45)?relocations:splits;
    if(!choices.length)break;
    const chosen=choices[Math.floor(random()*choices.length)];board=chosen.board;solution.unshift(chosen.move);
  }
  if(!cleared(replay(board,solution)))throw Error('空间关卡生成回放失败');
  return {board,solution};
}
export function generateCandidate(seed:number,config:GenerationConfig,generatorVersion='reverse-v1'){
  if(generatorVersion==='reverse-v1')return candidate(seed,config);
  if(generatorVersion==='reverse-spatial-v2')return spatialCandidate(seed,config);
  throw Error(`不支持的生成器版本：${generatorVersion}`);
}
/** Rotation/reflection independent signature, used to avoid disguised duplicates. */
export function boardSignature(board:Board):string {
  const variants:string[]=[];
  for(let mirror=0;mirror<2;mirror++)for(let turns=0;turns<4;turns++){
    const transformed=Array(9).fill(0);
    board.forEach((value,i)=>{let r=Math.floor(i/3),c=i%3;if(mirror)c=2-c;for(let turn=0;turn<turns;turn++)[r,c]=[c,2-r];transformed[r*3+c]=value;});
    variants.push(transformed.join(''));
  }
  return variants.sort()[0];
}
export type SeedLevel = Level & {solution:Move[];seed:number;generationRuleId:string;generationRuleVersion:number;generatorVersion:string};
export function teachingLevels(): SeedLevel[] {
  const boards=[[2,2,0,0,0,0,0,0,0],[5,2,3,0,0,0,0,0,0],[5,0,2,0,0,3,0,0,0]];
  return boards.map((board,i)=>{const s=solve(board);if(s.status!=='solved')throw Error('教学关无解');return {id:i+1,revision:1,rulesVersion:RULES_VERSION,rows:3,cols:3,board,optimalSteps:s.moves.length,twoStarMax:s.moves.length+2,title:['初见 · 相同归零','相遇 · 大数减小数','留白 · 空格搬运'][i],orderNo:i+1,solution:s.moves,seed:0,generationRuleId:'launch',generationRuleVersion:1,generatorVersion:'reverse-v1'};});
}
