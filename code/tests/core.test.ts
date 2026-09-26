import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { adjacent,applyMove,cleared,replay,solve,stars } from '../packages/core/index';
import { candidate,defaultConfig,launchConfig,denseExpansionConfig,expansionConfig,generateCandidate,spatialCandidate,boardSignature,type SeedLevel } from '../packages/core/generator';

test('相减使用绝对差，结果始终留在目标格',()=>{
  assert.deepEqual(applyMove([5,2,3,0,0,0,0,0,0],{from:0,to:1}),[0,3,3,0,0,0,0,0,0]);
  assert.deepEqual(applyMove([5,2,3,0,0,0,0,0,0],{from:1,to:0}),[3,0,3,0,0,0,0,0,0]);
});
test('空格搬运、相同归零；输入棋盘不被修改',()=>{const board=[2,2,0,0,0,0,0,0,0];assert.deepEqual(applyMove(board,{from:0,to:3}),[0,2,0,2,0,0,0,0,0]);assert(cleared(applyMove(board,{from:0,to:1})));assert.equal(board[0],2);});
test('拒绝空起点、跨行跳格、斜向、小数及越界',()=>{for(const move of [{from:2,to:3},{from:0,to:4},{from:0,to:2},{from:0,to:-1},{from:.5,to:1},{from:8,to:7}])assert.throws(()=>applyMove([5,2,3,0,0,0,0,0,0],move));assert.equal(adjacent(2,3),false);});
test('撤销采用有效路径回放；评分不因历史操作变差',()=>{const board=[5,0,2,0,0,3,0,0,0],moves=[{from:0,to:1},{from:1,to:2},{from:2,to:5}];assert(cleared(replay(board,moves)));assert.deepEqual(replay(board,moves.slice(0,-1)),[0,0,3,0,0,3,0,0,0]);assert.deepEqual(replay(board,[]),board);assert.equal(stars(3,3,5),3);assert.equal(stars(5,3,5),2);assert.equal(stars(6,3,5),1);});
test('求解器区分有解、已证明无解和预算未知',()=>{const board=[5,0,2,0,0,3,0,0,0];const r=solve(board);assert.equal(r.status,'solved');if(r.status==='solved'){assert.equal(r.moves.length,3);assert(cleared(replay(board,r.moves)));}assert.equal(solve([4,0,0,0,0,0,0,0,0]).status,'unsolvable');assert.equal(solve([5,0,1,0,0,0,1,0,1]).status,'unsolvable');assert.equal(solve(board,{maxStates:1}).status,'unknown');});
test('逆向生成可复现，完整正向回放始终清空',()=>{for(let seed=1;seed<=60;seed++){const a=candidate(seed);assert.deepEqual(a,candidate(seed));assert(cleared(replay(a.board,a.solution)));}assert.throws(()=>candidate(1,{...defaultConfig,maxValue:100}));});
test('每关的种子和生成配置版本能精确还原初始棋盘',async()=>{const levels:SeedLevel[]=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));for(const l of levels.filter(l=>l.seed>0)){const config=l.generationRuleId==='launch'?launchConfig(l.generationRuleVersion):l.generationRuleVersion===1?denseExpansionConfig:expansionConfig;assert.deepEqual(generateCandidate(l.seed,config,l.generatorVersion).board,l.board,`关卡${l.id}来源可追溯`);}});
test('60关全部可解，最优步数由独立BFS重算，关卡无重复',async()=>{const levels:SeedLevel[]=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));assert.equal(levels.length,60);assert.equal(new Set(levels.map(l=>l.board.join())).size,60);for(const l of levels){assert(cleared(replay(l.board,l.solution)));const s=solve(l.board,{maxStates:600000,timeoutMs:15000});assert.equal(s.status,'solved',`关卡${l.id}`);if(s.status==='solved')assert.equal(s.moves.length,l.optimalSteps,`关卡${l.id}`);}});

test('空间生成器可复现且遵守数字块上限；未知版本不能默认为旧算法',()=>{for(let seed=1;seed<=30;seed++){const result=spatialCandidate(seed);assert.deepEqual(result,spatialCandidate(seed));assert(result.board.filter(Boolean).length<=8);assert(cleared(replay(result.board,result.solution)));}assert.throws(()=>generateCandidate(1,expansionConfig,'unknown'));});
test('新增关卡与此前内容不存在旋转或镜像重复，编号和星级阈值完整',async()=>{const levels:SeedLevel[]=JSON.parse(await readFile(new URL('../packages/core/levels.json',import.meta.url),'utf8'));const seen=new Set(levels.slice(0,30).map(l=>boardSignature(l.board)));for(const [i,l] of levels.entries()){assert.equal(l.id,i+1);assert.equal(l.orderNo,i+1);assert.equal(l.twoStarMax,l.optimalSteps+2);if(l.id>30){assert(!seen.has(boardSignature(l.board)),`第${l.id}关重复`);seen.add(boardSignature(l.board));}}});
