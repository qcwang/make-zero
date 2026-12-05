import current from './levels.json';
import original from './levels-original.json';
import previous from './levels-legacy-200.json';
import {stars,type Level} from './index';
export const levels=current as Level[];
export const originalLevels=original as Level[];
export const legacyLevels=previous as Level[];
export const CATALOG_VERSION=3;
export const CAMPAIGN_REVISION=4;
export type Score={steps:number;stars:number;revision?:number};
export function legacyLevelRevision(id:number,revision?:number):Level|undefined{
 const before=originalLevels[id-1],old=legacyLevels[id-1];
 if(revision===undefined||revision===before?.revision)return before;
 return revision===old?.revision?old:undefined;
}
// Daily version 1 and archived saves continue to resolve their exact published layouts.
export function levelRevision(id:number,revision?:number):Level|undefined{
 if(revision===CAMPAIGN_REVISION)return levels[id-1];
 return legacyLevelRevision(id,revision);
}
export function scoreFor(level:Level,steps:number):Score{
 return {steps,stars:stars(steps,level.optimalSteps,level.twoStarMax),...(level.revision!==originalLevels[level.id-1]?.revision?{revision:level.revision}:{})};
}
export function betterScore(id:number,next:Score,previous?:Score){
 if(!previous)return true;
 const a=levelRevision(id,next.revision),b=levelRevision(id,previous.revision);
 if(!a||!b)return false;
 return next.stars>previous.stars||(next.stars===previous.stars&&(a.revision>b.revision||a.revision===b.revision&&next.steps<previous.steps));
}
