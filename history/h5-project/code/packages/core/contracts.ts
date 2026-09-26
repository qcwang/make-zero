import type { Level, Move } from './index';
export type AccountProfile = {userId:string;provider:'guest'|'recovery';bound:boolean;nickname:string|null};
export type Run = { id:string;userId:string;levelId:number;levelRevision:number;moves:Move[];saveVersion:number;status:'active'|'completed';steps:number|null;stars:number|null;updatedAt:string;level:Level };
export type Progress = {levelId:number;levelRevision:number;bestSteps:number;bestStars:number};
export type CatalogLevel = Omit<Level,'board'> & {unlocked:boolean;bestSteps:number|null;bestStars:number|null};
export type LocalRun = {run:Run;userId:string;moves:Move[];savedAt:string;dirty:boolean;pendingComplete:boolean;confirmedMoves:Move[]};
