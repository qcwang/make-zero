import {levelRevision,type Score} from './catalog';
import {cleared,stars,type Move} from './index';
import {replayLevel} from './adventure';
import {validateCredits,validateUndoBalance,type RunCredits} from './run-credits';

const DAY=86_400_000,BEIJING=8*3_600_000;
// Published schedules are immutable. Keep this version when adding a future pool.
export const DAILY_START_DATE='2026-12-03';
export const DAILY_VERSION=1;
export const DAILY_LEVEL_IDS=Object.freeze([
  130,176,183,188,158,190,177,194,179,160,
  186,191,178,180,166,192,185,198,181,170,
  197,182,196,184,187,189,193,195,199,200,
]);
export type DailyEntry={version:1;levelId:number;revision:number;run?:Move[];undosUsed?:number;rewardedUndoAvailable?:boolean;credits?:RunCredits;best?:Score};
export type DailyRecords=Record<string,DailyEntry>;
export function beijingDate(now=Date.now()):string{return new Date(now+BEIJING).toISOString().slice(0,10);}
export function dateNumber(date:string):number{
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('挑战日期无效');
  const value=Date.parse(`${date}T00:00:00Z`);
  if(!Number.isFinite(value)||new Date(value).toISOString().slice(0,10)!==date)throw Error('挑战日期无效');
  return value/DAY;
}
export function dailyLevel(date=beijingDate()){
  const offset=dateNumber(date)-dateNumber(DAILY_START_DATE);
  const id=DAILY_LEVEL_IDS[((offset%30)+30)%30];
  const level=levelRevision(id,2);
  if(!level)throw Error('挑战关卡版本不可用');
  return level;
}
export function untilNextDaily(now=Date.now()):number{return DAY-((now+BEIJING)%DAY+DAY)%DAY;}
export function dailyDateLabel(date:string):string{
  const day=new Date(dateNumber(date)*DAY);
  return `${day.getUTCMonth()+1}月${day.getUTCDate()}日 · 周${'日一二三四五六'[day.getUTCDay()]}`;
}
export function decodeDaily(value:unknown):DailyRecords{
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('挑战存档无效');
  const records:DailyRecords={};
  for(const [date,raw] of Object.entries(value)){
    const entry=raw as DailyEntry,level=dailyLevel(date);
    if(!entry||entry.version!==DAILY_VERSION||entry.levelId!==level.id||entry.revision!==level.revision)throw Error('挑战版本无效');
    validateUndoBalance(entry);
    if(entry.rewardedUndoAvailable&&!entry.run)throw Error('额外撤销余额无效');
    if(entry.run!==undefined){
      if(!Array.isArray(entry.run)||entry.run.length>10000||cleared(replayLevel(level,entry.run).board))throw Error('挑战棋局无效');
    }
    if(entry.best!==undefined){
      const best=entry.best;
      if(!best||!Number.isInteger(best.steps)||best.steps<Math.ceil(level.board.filter(Boolean).length/2)||best.steps>10000||best.stars!==stars(best.steps,level.optimalSteps,level.twoStarMax)||levelRevision(level.id,best.revision)?.revision!==level.revision)throw Error('挑战成绩无效');
    }
    if(entry.run===undefined&&!entry.best)throw Error('挑战记录为空');
    validateCredits(entry.credits);
    records[date]={version:1,levelId:level.id,revision:level.revision,...(entry.run!==undefined?{run:entry.run.map(m=>({...m})),undosUsed:entry.undosUsed??0}:{}),...(entry.best?{best:{...entry.best}}:{})};
    if(entry.rewardedUndoAvailable)records[date].rewardedUndoAvailable=true;
    if(entry.run&&entry.credits)records[date].credits={...entry.credits};
  }
  return records;
}
