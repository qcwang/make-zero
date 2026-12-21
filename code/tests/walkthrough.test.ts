import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Walkthrough} from '../apps/wechat/src/walkthrough';
import {levels,legacyLevels} from '../packages/core/catalog';
import {DAILY_LEVEL_IDS} from '../packages/core/daily';
import {initialPosition,applyAction} from '../packages/core/adventure';
import {cleared} from '../packages/core/index';

test('100 关与 30 道每日题从初始棋盘自动播放到归零，机关状态可回退',()=>{
 for(const l of [...levels,...DAILY_LEVEL_IDS.map(id=>legacyLevels[id-1])]){
  const guide=new Walkthrough(l);
  let expected=initialPosition(l),now=Date.now();
  for(const [index,move] of l.solution!.entries()){
   assert.equal(guide.index,index);assert(guide.playing);
   assert.deepEqual(guide.position,expected);assert.deepEqual(guide.current!.move,move);
   guide.tick(now+1300);assert(guide.travel>0&&guide.travel<1);assert.deepEqual(guide.position,expected);
   expected=applyAction(l,expected,move);
   guide.tick(now+1700);assert.deepEqual(guide.position,expected);
   now+=2200;guide.tick(now);
  }
  assert(!guide.playing);assert.equal(guide.current,undefined);assert(cleared(guide.position.board));
  guide.seek(0);assert.deepEqual(guide.position,initialPosition(l));
 }
});

test('倍速、静止画面、暂停和重播遵循当前步骤的时间',()=>{
 const guide=new Walkthrough(levels[0]);guide.seek(0);guide.cycleSpeed();guide.toggle();
 const now=Date.now();assert.equal(guide.nextFrameDelay(true),550);assert.equal(guide.nextFrameDelay(false),790);
 guide.tick(now+600);assert.equal(guide.nextFrameDelay(true),0);
 guide.toggle();const progress=guide.travel;guide.tick(now+100000);assert.equal(guide.travel,progress);
 guide.toggle();guide.tick(Date.now()+600);assert.equal(guide.index,1);
 guide.tick(Date.now()+2000);assert(!guide.playing);assert(cleared(guide.position.board));
 guide.toggle();assert(guide.playing);assert.equal(guide.index,0);assert.equal(guide.travel,0);
 assert.throws(()=>new Walkthrough({...levels[0],solution:[]}));
 assert.throws(()=>new Walkthrough({...levels[0],solution:levels[0].solution!.slice(0,1)}));
});
