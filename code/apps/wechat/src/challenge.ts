import type {Level} from '../../../packages/core/index';
import type {Score} from '../../../packages/core/catalog';
export const targetLabel=(level:Level)=>level.optimalProven?'本关最优':'挑战目标';
export const isOptimal=(level:Level,score?:Score)=>!!score&&level.optimalProven===true&&score.revision===level.revision&&score.steps===level.optimalSteps;
