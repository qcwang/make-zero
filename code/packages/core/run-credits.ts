import {UNDO_LIMIT} from './index';

export function validateUndoBalance(run:{undosUsed?:number;rewardedUndoAvailable?:boolean}){
  if(run.undosUsed!==undefined&&(!Number.isInteger(run.undosUsed)||run.undosUsed<0||run.undosUsed>UNDO_LIMIT))throw Error('撤销次数无效');
  if(run.rewardedUndoAvailable!==undefined&&(typeof run.rewardedUndoAvailable!=='boolean'||
    (run.rewardedUndoAvailable&&run.undosUsed!==UNDO_LIMIT)))throw Error('额外撤销余额无效');
}

// Missing on older saves. A restart keeps these balances until the puzzle is solved.
export const FREE_CREDITS = {guide:1, restart:2} as const;
export type Credit = keyof typeof FREE_CREDITS;
export type RunCredits = Record<Credit,number>;

export function validateCredits(credits?:RunCredits){
  if(credits===undefined)return;
  if(!credits||![0,1].includes(credits.guide)||![0,1,2].includes(credits.restart))
    throw Error('攻略或重开次数无效');
}

export function afterRestart(credits:RunCredits=FREE_CREDITS):RunCredits{
  if(!credits.restart)throw Error('重开次数已用完');
  return {...credits,restart:credits.restart-1};
}
