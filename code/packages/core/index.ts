export const UNDO_LIMIT = 3;
export const RULES_VERSION = 'normal-v1';
export type Board = number[];
export type Move = { from: number; to: number; kind?: 'magnet' };
export type Level = { id: number; revision: number; rulesVersion: string; board: Board; rows: number; cols: number; optimalSteps: number; twoStarMax: number; title: string; orderNo: number; stones?:number[];ice?:number[];magnets?:number[];portals?:number[][];gates?:{switch:number;door:number}[];arrows?:{cell:number;direction:"up"|"right"|"down"|"left"}[];bridges?:number[];solution?:Move[];lesson?:string;chapter?:string;difficulty?:number;optimalProven?:boolean };
export function validBoard(board: unknown, rows = 3, cols = 3): board is Board {
  return Number.isInteger(rows) && Number.isInteger(cols) && rows > 0 && cols > 0 && Array.isArray(board) && board.length === rows * cols && board.every(n => Number.isInteger(n) && n >= 0 && n <= 9);
}
export function adjacent(from: number, to: number, rows = 3, cols = 3): boolean {
  return Number.isInteger(from) && Number.isInteger(to) && from >= 0 && to >= 0 && from < rows * cols && to < rows * cols && Math.abs(Math.floor(from / cols) - Math.floor(to / cols)) + Math.abs(from % cols - to % cols) === 1;
}
export function applyMove(board: Board, move: Move, rows = 3, cols = 3): Board {
  if (!validBoard(board, rows, cols) || !move || !adjacent(move.from, move.to, rows, cols) || !board[move.from]) throw new Error('只能将数字移到上下左右相邻格');
  const next = [...board]; next[move.to] = Math.abs(board[move.from] - board[move.to]); next[move.from] = 0; return next;
}
export function cleared(board: Board) { return board.every(n => n === 0); }
export function replay(board: Board, moves: Move[], rows = 3, cols = 3): Board {
  if (!validBoard(board, rows, cols) || !Array.isArray(moves)) throw new Error('操作记录无效');
  return moves.reduce((b, m) => applyMove(b, m, rows, cols), [...board]);
}
export function stars(steps: number, optimal: number, twoStarMax: number): number { return steps <= optimal ? 3 : steps <= twoStarMax ? 2 : 1; }
export type SolveResult = { status: 'solved'; moves: Move[]; visited: number } | { status: 'unsolvable' | 'unknown'; visited: number };
/** Breadth-first search: only an exhausted frontier proves a dead end. */
export function solve(board: Board, options: { rows?: number; cols?: number; maxStates?: number; timeoutMs?: number; now?: () => number } = {}): SolveResult {
  const {rows = 3, cols = 3, maxStates = 50000, timeoutMs = 1500, now = () => Date.now()} = options;
  if (!validBoard(board, rows, cols)) throw new Error('无效棋盘');
  if (cleared(board)) return {status:'solved',moves:[],visited:1};
  if (board.reduce((a,b)=>a+b,0) % 2 || board.filter(Boolean).length === 1) return {status:'unsolvable',visited:1};
  const boards: Board[] = [board], parents: number[] = [-1], actions: Move[] = [{from:0,to:0}];
  const seen = new Set([board.join('')]); const start = now();
  const neighbors = board.map((_,i)=>board.map((_,j)=>j).filter(j=>adjacent(i,j,rows,cols)));
  for (let head = 0; head < boards.length; head++) {
    if (now()-start > timeoutMs) return {status:'unknown',visited:seen.size};
    const b = boards[head];
    for (let from = 0; from < b.length; from++) if (b[from]) for (const to of neighbors[from]) {
      const next = [...b]; next[to] = Math.abs(b[from]-b[to]); next[from]=0;
      const key = next.join(''); if (seen.has(key)) continue;
      const move = {from,to};
      if (cleared(next)) { const moves = [move]; for(let p=head;parents[p]!==-1;p=parents[p]) moves.push(actions[p]); return {status:'solved',moves:moves.reverse(),visited:seen.size}; }
      if (next.filter(Boolean).length === 1) continue;
      if (seen.size >= maxStates) return {status:'unknown',visited:seen.size};
      seen.add(key); boards.push(next); parents.push(head); actions.push(move);
    }
  }
  return {status:'unsolvable',visited:seen.size};
}
