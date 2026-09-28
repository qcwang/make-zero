import current from './levels.json';
import original from './levels-original.json';
import {stars,type Level} from './index';
export const levels=current as Level[];
export const originalLevels=original as Level[];
export const CATALOG_VERSION=2;
export type Score={steps:number;stars:number;revision?:number};
// Revisionless scores/proofs were written before difficulty tuning. Their thresholds
// and unfinished move paths must continue to refer to the exact original board.
export function levelRevision(id:number,revision?:number):Level|undefined{
 const before=originalLevels[id-1],now=levels[id-1];
 if(!before||!now)return;
 if(revision===undefined||revision===before.revision)return before;
 return revision===now.revision?now:undefined;
}
export function scoreFor(level:Level,steps:number):Score{
 return {steps,stars:stars(steps,level.optimalSteps,level.twoStarMax),...(level.revision!==originalLevels[level.id-1].revision?{revision:level.revision}:{})};
}
export function betterScore(id:number,next:Score,previous?:Score){
 if(!previous)return true;
 const a=levelRevision(id,next.revision),b=levelRevision(id,previous.revision);
 if(!a||!b)return false;
 // Earned stars never decrease. Step counts are comparable only on the same board.
 return next.stars>previous.stars||(next.stars===previous.stars&&(a.revision>b.revision||a.revision===b.revision&&next.steps<previous.steps));
}
