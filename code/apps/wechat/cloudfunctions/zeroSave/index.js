"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// apps/wechat/cloud-src/index.ts
var index_exports = {};
__export(index_exports, {
  main: () => main
});
module.exports = __toCommonJS(index_exports);
var import_node_crypto = require("node:crypto");

// packages/core/index.ts
function validBoard(board, rows = 3, cols = 3) {
  return Number.isInteger(rows) && Number.isInteger(cols) && rows > 0 && cols > 0 && Array.isArray(board) && board.length === rows * cols && board.every((n) => Number.isInteger(n) && n >= 0 && n <= 9);
}
function adjacent(from, to, rows = 3, cols = 3) {
  return Number.isInteger(from) && Number.isInteger(to) && from >= 0 && to >= 0 && from < rows * cols && to < rows * cols && Math.abs(Math.floor(from / cols) - Math.floor(to / cols)) + Math.abs(from % cols - to % cols) === 1;
}
function applyMove(board, move, rows = 3, cols = 3) {
  if (!validBoard(board, rows, cols) || !move || !adjacent(move.from, move.to, rows, cols) || !board[move.from]) throw new Error("\u53EA\u80FD\u5C06\u6570\u5B57\u79FB\u5230\u4E0A\u4E0B\u5DE6\u53F3\u76F8\u90BB\u683C");
  const next = [...board];
  next[move.to] = Math.abs(board[move.from] - board[move.to]);
  next[move.from] = 0;
  return next;
}
function cleared(board) {
  return board.every((n) => n === 0);
}
function replay(board, moves, rows = 3, cols = 3) {
  if (!validBoard(board, rows, cols) || !Array.isArray(moves)) throw new Error("\u64CD\u4F5C\u8BB0\u5F55\u65E0\u6548");
  return moves.reduce((b, m) => applyMove(b, m, rows, cols), [...board]);
}
function stars(steps, optimal, twoStarMax) {
  return steps <= optimal ? 3 : steps <= twoStarMax ? 2 : 1;
}

// packages/core/levels.json
var levels_default = [
  {
    id: 1,
    revision: 1,
    rulesVersion: "normal-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u521D\u89C1 \xB7 \u76F8\u540C\u5F52\u96F6",
    orderNo: 1,
    solution: [
      {
        from: 0,
        to: 1
      }
    ],
    seed: 0,
    generationRuleId: "launch",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 2,
    revision: 1,
    rulesVersion: "normal-v1",
    rows: 3,
    cols: 3,
    board: [
      5,
      2,
      3,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u76F8\u9047 \xB7 \u5927\u6570\u51CF\u5C0F\u6570",
    orderNo: 2,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 0,
    generationRuleId: "launch",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 3,
    revision: 1,
    rulesVersion: "normal-v1",
    rows: 3,
    cols: 3,
    board: [
      5,
      0,
      2,
      0,
      0,
      3,
      0,
      0,
      0
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u7559\u767D \xB7 \u7A7A\u683C\u642C\u8FD0",
    orderNo: 3,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      }
    ],
    seed: 0,
    generationRuleId: "launch",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 4,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      6,
      9,
      0,
      8,
      5,
      0,
      0,
      0,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u8F7B\u8F7B\u76F8\u51CF",
    orderNo: 4,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 1,
        to: 4
      }
    ],
    seed: 23,
    generationRuleId: "launch",
    generationRuleVersion: 3,
    generatorVersion: "reverse-v1"
  },
  {
    id: 5,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u8F7B\u8F7B\u76F8\u51CF",
    orderNo: 5,
    solution: [
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 37,
    generationRuleId: "launch",
    generationRuleVersion: 3,
    generatorVersion: "reverse-v1"
  },
  {
    id: 6,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      9,
      0,
      9,
      1,
      0,
      0,
      8,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u632A\u4E00\u6B65\uFF0C\u518D\u76F8\u9047",
    orderNo: 6,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      }
    ],
    seed: 44,
    generationRuleId: "launch",
    generationRuleVersion: 4,
    generatorVersion: "reverse-v1"
  },
  {
    id: 7,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      2,
      6,
      8,
      7,
      0,
      0,
      0,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u632A\u4E00\u6B65\uFF0C\u518D\u76F8\u9047",
    orderNo: 7,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 1,
        to: 4
      }
    ],
    seed: 51,
    generationRuleId: "launch",
    generationRuleVersion: 4,
    generatorVersion: "reverse-v1"
  },
  {
    id: 8,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      7,
      0,
      0,
      7,
      9,
      0,
      0,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u632A\u4E00\u6B65\uFF0C\u518D\u76F8\u9047",
    orderNo: 8,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 1,
        to: 4
      }
    ],
    seed: 90,
    generationRuleId: "launch",
    generationRuleVersion: 4,
    generatorVersion: "reverse-v1"
  },
  {
    id: 9,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      8,
      0,
      4,
      6,
      0,
      0,
      3,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u632A\u4E00\u6B65\uFF0C\u518D\u76F8\u9047",
    orderNo: 9,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 1,
        to: 4
      }
    ],
    seed: 118,
    generationRuleId: "launch",
    generationRuleVersion: 4,
    generatorVersion: "reverse-v1"
  },
  {
    id: 10,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      0,
      0,
      8,
      0,
      7,
      9,
      7,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u632A\u4E00\u6B65\uFF0C\u518D\u76F8\u9047",
    orderNo: 10,
    solution: [
      {
        from: 3,
        to: 6
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 138,
    generationRuleId: "launch",
    generationRuleVersion: 4,
    generatorVersion: "reverse-v1"
  },
  {
    id: 11,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      6,
      7,
      0,
      4,
      9,
      6,
      8,
      2
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4F4D\u7F6E\u7684\u79D8\u5BC6",
    orderNo: 11,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 157,
    generationRuleId: "launch",
    generationRuleVersion: 5,
    generatorVersion: "reverse-v1"
  },
  {
    id: 12,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      0,
      0,
      5,
      9,
      8,
      8,
      9,
      5
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4F4D\u7F6E\u7684\u79D8\u5BC6",
    orderNo: 12,
    solution: [
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 161,
    generationRuleId: "launch",
    generationRuleVersion: 5,
    generatorVersion: "reverse-v1"
  },
  {
    id: 13,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      1,
      6,
      0,
      9,
      8,
      8,
      7,
      5,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4F4D\u7F6E\u7684\u79D8\u5BC6",
    orderNo: 13,
    solution: [
      {
        from: 4,
        to: 5
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 6,
        to: 3
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 1
      }
    ],
    seed: 163,
    generationRuleId: "launch",
    generationRuleVersion: 5,
    generatorVersion: "reverse-v1"
  },
  {
    id: 14,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      2,
      0,
      4,
      4,
      0,
      8,
      1,
      7
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4F4D\u7F6E\u7684\u79D8\u5BC6",
    orderNo: 14,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 184,
    generationRuleId: "launch",
    generationRuleVersion: 5,
    generatorVersion: "reverse-v1"
  },
  {
    id: 15,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      7,
      0,
      9,
      6,
      7,
      5,
      8,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4F4D\u7F6E\u7684\u79D8\u5BC6",
    orderNo: 15,
    solution: [
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 191,
    generationRuleId: "launch",
    generationRuleVersion: 5,
    generatorVersion: "reverse-v1"
  },
  {
    id: 16,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      6,
      2,
      1,
      7,
      3,
      9,
      9,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E2A\u987A\u5E8F",
    orderNo: 16,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 193,
    generationRuleId: "launch",
    generationRuleVersion: 6,
    generatorVersion: "reverse-v1"
  },
  {
    id: 17,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      4,
      6,
      5,
      9,
      7,
      3,
      3,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E2A\u987A\u5E8F",
    orderNo: 17,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 198,
    generationRuleId: "launch",
    generationRuleVersion: 6,
    generatorVersion: "reverse-v1"
  },
  {
    id: 18,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      6,
      8,
      5,
      1,
      8,
      2,
      8,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E2A\u987A\u5E8F",
    orderNo: 18,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 201,
    generationRuleId: "launch",
    generationRuleVersion: 6,
    generatorVersion: "reverse-v1"
  },
  {
    id: 19,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      8,
      5,
      0,
      7,
      3,
      4,
      0,
      4
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E2A\u987A\u5E8F",
    orderNo: 19,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 202,
    generationRuleId: "launch",
    generationRuleVersion: 6,
    generatorVersion: "reverse-v1"
  },
  {
    id: 20,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      2,
      9,
      9,
      9,
      8,
      9,
      9,
      2,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E2A\u987A\u5E8F",
    orderNo: 20,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 206,
    generationRuleId: "launch",
    generationRuleVersion: 6,
    generatorVersion: "reverse-v1"
  },
  {
    id: 21,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      6,
      9,
      6,
      9,
      7,
      2,
      4,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6162\u6162\u63A8\u6572",
    orderNo: 21,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 208,
    generationRuleId: "launch",
    generationRuleVersion: 7,
    generatorVersion: "reverse-v1"
  },
  {
    id: 22,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      5,
      6,
      1,
      9,
      1,
      3,
      9,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6162\u6162\u63A8\u6572",
    orderNo: 22,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 209,
    generationRuleId: "launch",
    generationRuleVersion: 7,
    generatorVersion: "reverse-v1"
  },
  {
    id: 23,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      6,
      9,
      7,
      7,
      2,
      6,
      8,
      4,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6162\u6162\u63A8\u6572",
    orderNo: 23,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 210,
    generationRuleId: "launch",
    generationRuleVersion: 7,
    generatorVersion: "reverse-v1"
  },
  {
    id: 24,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      7,
      9,
      9,
      0,
      6,
      8,
      9,
      2
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6162\u6162\u63A8\u6572",
    orderNo: 24,
    solution: [
      {
        from: 1,
        to: 2
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 215,
    generationRuleId: "launch",
    generationRuleVersion: 7,
    generatorVersion: "reverse-v1"
  },
  {
    id: 25,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      7,
      9,
      1,
      8,
      1,
      4,
      6,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6162\u6162\u63A8\u6572",
    orderNo: 25,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 3,
        to: 6
      }
    ],
    seed: 223,
    generationRuleId: "launch",
    generationRuleVersion: 7,
    generatorVersion: "reverse-v1"
  },
  {
    id: 26,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      1,
      8,
      5,
      8,
      7,
      8,
      4,
      7,
      4
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u96F6\u7684\u5C3D\u5934",
    orderNo: 26,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 242,
    generationRuleId: "launch",
    generationRuleVersion: 8,
    generatorVersion: "reverse-v1"
  },
  {
    id: 27,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      3,
      8,
      3,
      3,
      3,
      4,
      7,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u96F6\u7684\u5C3D\u5934",
    orderNo: 27,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 260,
    generationRuleId: "launch",
    generationRuleVersion: 8,
    generatorVersion: "reverse-v1"
  },
  {
    id: 28,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      1,
      8,
      4,
      8,
      3,
      7,
      8,
      3,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u96F6\u7684\u5C3D\u5934",
    orderNo: 28,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 335,
    generationRuleId: "launch",
    generationRuleVersion: 8,
    generatorVersion: "reverse-v1"
  },
  {
    id: 29,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      4,
      9,
      9,
      9,
      4,
      5,
      7,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u96F6\u7684\u5C3D\u5934",
    orderNo: 29,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 405,
    generationRuleId: "launch",
    generationRuleVersion: 8,
    generatorVersion: "reverse-v1"
  },
  {
    id: 30,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      1,
      9,
      4,
      8,
      4,
      1,
      8,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u96F6\u7684\u5C3D\u5934",
    orderNo: 30,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 450,
    generationRuleId: "launch",
    generationRuleVersion: 8,
    generatorVersion: "reverse-v1"
  },
  {
    id: 31,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      6,
      7,
      6,
      3,
      6,
      2,
      6,
      7
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EED\u7AE0 \xB7 \u5148\u770B\u5168\u5C40",
    orderNo: 31,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 1366,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 32,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      6,
      5,
      6,
      0,
      8,
      7,
      7,
      4
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7EED\u7AE0 \xB7 \u7559\u51FA\u4E00\u6B65",
    orderNo: 32,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 2,
        to: 5
      }
    ],
    seed: 2014,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 33,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      3,
      9,
      8,
      9,
      8,
      9,
      7,
      2
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EED\u7AE0 \xB7 \u5DEE\u503C\u63A5\u529B",
    orderNo: 33,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 1389,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 34,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      0,
      3,
      0,
      9,
      1,
      5,
      9,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7EED\u7AE0 \xB7 \u4E24\u6B21\u8F6C\u8EAB",
    orderNo: 34,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 2068,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 35,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      5,
      6,
      9,
      9,
      9,
      6,
      7,
      4,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EED\u7AE0 \xB7 \u4E00\u7EBF\u5F52\u96F6",
    orderNo: 35,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 1419,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 36,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      4,
      2,
      0,
      7,
      8,
      5,
      0,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7559\u767D \xB7 \u627E\u51C6\u843D\u70B9",
    orderNo: 36,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 2038,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 37,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      2,
      3,
      9,
      0,
      0,
      7,
      0,
      1,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7559\u767D \xB7 \u501F\u8DEF\u76F8\u9022",
    orderNo: 37,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 2127,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 38,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      4,
      6,
      0,
      0,
      0,
      9,
      7,
      0,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7559\u767D \xB7 \u8FDC\u5904\u7684\u7B54\u6848",
    orderNo: 38,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 2143,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 39,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      7,
      9,
      0,
      0,
      5,
      0,
      8,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7559\u767D \xB7 \u8F6C\u89D2\u76F8\u9047",
    orderNo: 39,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 2373,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 40,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      4,
      9,
      9,
      8,
      0,
      8,
      7,
      0,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7559\u767D \xB7 \u522B\u6025\u7740\u6D88",
    orderNo: 40,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 2420,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 41,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      1,
      8,
      9,
      8,
      9,
      2,
      9,
      1,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5206\u7EC4 \xB7 \u5404\u6709\u5F52\u5904",
    orderNo: 41,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 1107,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 42,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      4,
      7,
      1,
      2,
      9,
      0,
      9,
      9,
      5
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5206\u7EC4 \xB7 \u4E24\u8FB9\u7167\u5E94",
    orderNo: 42,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 2132,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 43,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      8,
      7,
      6,
      5,
      9,
      2,
      2,
      9
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5206\u7EC4 \xB7 \u817E\u51FA\u7A7A\u95F4",
    orderNo: 43,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 1128,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 44,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      0,
      1,
      6,
      6,
      0,
      6,
      9,
      5
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5206\u7EC4 \xB7 \u5408\u6D41\u4E4B\u524D",
    orderNo: 44,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 2658,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 45,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      4,
      3,
      9,
      9,
      9,
      8,
      2,
      5
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u5206\u7EC4 \xB7 \u6B21\u5E8F\u6709\u522B",
    orderNo: 45,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 4,
        to: 1
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 1635,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 46,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      9,
      2,
      1,
      9,
      0,
      1,
      0,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u53D6\u820D \xB7 \u7559\u4E0B\u8FD9\u5BF9",
    orderNo: 46,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 6
      }
    ],
    seed: 2071,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 47,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      1,
      9,
      9,
      1,
      0,
      3,
      6,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u53D6\u820D \xB7 \u5148\u7B97\u540E\u6D88",
    orderNo: 47,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 2210,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 48,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      5,
      0,
      0,
      0,
      4,
      6,
      5,
      4
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u53D6\u820D \xB7 \u7ED9\u7B54\u6848\u8BA9\u8DEF",
    orderNo: 48,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 2552,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 49,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      0,
      0,
      8,
      0,
      2,
      6,
      9,
      9,
      6
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u53D6\u820D \xB7 \u4E24\u4E2A\u8BF1\u60D1",
    orderNo: 49,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 2659,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 50,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      5,
      4,
      8,
      0,
      4,
      9,
      9,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u53D6\u820D \xB7 \u6162\u4E00\u6B65\u51B3\u5B9A",
    orderNo: 50,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 6,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 2,
        to: 5
      }
    ],
    seed: 3132,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 51,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      3,
      3,
      7,
      1,
      9,
      6,
      9,
      1
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u63A8\u6572 \xB7 \u8FDE\u6210\u4E00\u7EBF",
    orderNo: 51,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 1367,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 52,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      0,
      4,
      3,
      0,
      6,
      7,
      8,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u63A8\u6572 \xB7 \u7A7A\u95F4\u6362\u987A\u5E8F",
    orderNo: 52,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 2546,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 53,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      4,
      8,
      9,
      7,
      7,
      8,
      4,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u63A8\u6572 \xB7 \u843D\u70B9\u5148\u884C",
    orderNo: 53,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 1707,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 54,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      3,
      0,
      8,
      0,
      3,
      3,
      3,
      0,
      4
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u63A8\u6572 \xB7 \u5C11\u5373\u662F\u591A",
    orderNo: 54,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 2961,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 55,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      8,
      7,
      8,
      7,
      9,
      9,
      1,
      3,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u63A8\u6572 \xB7 \u987A\u52BF\u76F8\u51CF",
    orderNo: 55,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 1740,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 56,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      5,
      9,
      8,
      7,
      8,
      6,
      8,
      9,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EC8\u7AE0 \xB7 \u5168\u76D8\u7167\u5E94",
    orderNo: 56,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 7
      }
    ],
    seed: 1796,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 57,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      5,
      2,
      9,
      4,
      0,
      0,
      6,
      6,
      0
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7EC8\u7AE0 \xB7 \u7559\u4E00\u6761\u8DEF",
    orderNo: 57,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 6,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 7
      }
    ],
    seed: 2600,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 58,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      7,
      9,
      7,
      4,
      8,
      8,
      8,
      6,
      3
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EC8\u7AE0 \xB7 \u5DEE\u503C\u6210\u73AF",
    orderNo: 58,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 1450,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  },
  {
    id: 59,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      9,
      6,
      6,
      0,
      0,
      5,
      8,
      0,
      8
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7EC8\u7AE0 \xB7 \u6700\u540E\u7684\u7559\u767D",
    orderNo: 59,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 1,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 6,
        to: 3
      },
      {
        from: 8,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 2638,
    generationRuleId: "expansion",
    generationRuleVersion: 2,
    generatorVersion: "reverse-spatial-v2"
  },
  {
    id: 60,
    revision: 1,
    rulesVersion: "normal-v1",
    board: [
      6,
      9,
      2,
      9,
      8,
      8,
      6,
      1,
      5
    ],
    rows: 3,
    cols: 3,
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7EC8\u7AE0 \xB7 \u518D\u6B21\u5F52\u96F6",
    orderNo: 60,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 6
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 1207,
    generationRuleId: "expansion",
    generationRuleVersion: 1,
    generatorVersion: "reverse-v1"
  }
];

// apps/wechat/src/store.ts
var levels = levels_default.map(({ id, revision, rulesVersion, board, rows, cols, optimalSteps, twoStarMax, title, orderNo }) => ({ id, revision, rulesVersion, board: [...board], rows, cols, optimalSteps, twoStarMax, title, orderNo }));
var clone = (value) => JSON.parse(JSON.stringify(value));
function decodeSave(raw) {
  var _a;
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!data || data.version !== 1 || !data.progress || !data.runs || !data.settings || !Number.isInteger(data.current) || !levels.some((l) => l.id === data.current)) throw Error("\u5B58\u6863\u683C\u5F0F\u65E0\u6548");
  for (const [id, score] of Object.entries(data.progress)) {
    const level = levels.find((l) => String(l.id) === id);
    if (!level || !Number.isInteger(score.steps) || score.steps < level.optimalSteps || score.steps > 1e4 || score.stars !== stars(score.steps, level.optimalSteps, level.twoStarMax)) throw Error("\u6210\u7EE9\u8BB0\u5F55\u65E0\u6548");
  }
  let gap = false;
  for (const level of levels) {
    if (!data.progress[level.id]) gap = true;
    else if (gap) throw Error("\u8FDB\u5EA6\u987A\u5E8F\u65E0\u6548");
  }
  const unlocked = ((_a = levels.find((l) => !data.progress[l.id])) == null ? void 0 : _a.id) ?? levels.length;
  if (data.current > unlocked) throw Error("\u5F53\u524D\u5173\u5361\u672A\u89E3\u9501");
  for (const [id, run] of Object.entries(data.runs)) {
    const level = levels.find((l) => String(l.id) === id);
    if (!level || run.levelId !== level.id || run.revision !== level.revision || level.id > unlocked || !Array.isArray(run.moves) || run.moves.length > 1e4) throw Error("\u5BF9\u5C40\u8BB0\u5F55\u65E0\u6548");
    if (cleared(replay(level.board, run.moves))) throw Error("\u5DF2\u5B8C\u6210\u5BF9\u5C40\u4E0D\u5E94\u7559\u5728\u8FDB\u884C\u4E2D");
  }
  for (const key of ["sound", "vibration", "motion"]) if (typeof data.settings[key] !== "boolean") throw Error("\u8BBE\u7F6E\u8BB0\u5F55\u65E0\u6548");
  return clone(data);
}

// apps/wechat/cloud-src/service.ts
var APP_ID = "wx9410c9ad299faea3";
var COLLECTION = "zero_saves_v1";
var emptyState = () => ({ version: 1, progress: {}, verified: {}, runs: {}, updatedAt: 0 });
function mergeRequest(old, event, now = Date.now()) {
  var _a;
  if (!event || !["load", "sync"].includes(event.action)) throw Error("INVALID_REQUEST");
  if (event.action === "load") return { state: old, conflicts: [] };
  if (JSON.stringify(event).length > 75e4) throw Error("SAVE_TOO_LARGE");
  const state = JSON.parse(JSON.stringify({ version: 1, epoch: old.epoch, allowLegacyImport: old.allowLegacyImport, lastOperation: old.lastOperation, progress: old.progress, verified: old.verified, runs: old.runs, updatedAt: old.updatedAt }));
  const input = event.progress ?? {};
  decodeSave({ version: 1, current: 1, progress: input, runs: {}, settings: { sound: true, vibration: true, motion: true }, updatedAt: 0 });
  for (const [id, score] of Object.entries(input)) if (!state.progress[id] || score.steps < state.progress[id].steps) state.progress[id] = { steps: score.steps, stars: score.stars };
  for (const [id, moves] of Object.entries(event.proofs ?? {})) {
    const level = levels.find((l) => String(l.id) === id);
    if (!level || !Array.isArray(moves) || moves.length > 1e4 || !cleared(replay(level.board, moves))) throw Error("INVALID_PROOF");
    const score = { steps: moves.length, stars: stars(moves.length, level.optimalSteps, level.twoStarMax) };
    if (!state.progress[id]) throw Error("INVALID_PROGRESS");
    if (!state.verified[id] || score.steps < state.verified[id].steps) state.verified[id] = score;
  }
  const conflicts = [];
  const changes = event.changes ?? {};
  if (Object.keys(changes).length > 60) throw Error("INVALID_CHANGES");
  for (const [id, change] of Object.entries(changes)) {
    if (!levels.some((l) => String(l.id) === id) || !change || !Number.isSafeInteger(change.base) || change.base < 0 || typeof change.token !== "string" || !/^[a-zA-Z0-9_-]{8,100}$/.test(change.token)) throw Error("INVALID_CHANGE");
    if (change.run !== null) {
      if (((_a = change.run) == null ? void 0 : _a.levelId) !== Number(id)) throw Error("INVALID_RUN");
      decodeSave({ version: 1, current: 1, progress: state.progress, runs: { [id]: change.run }, settings: { sound: true, vibration: true, motion: true }, updatedAt: 0 });
    }
    const previous = state.runs[id];
    if ((previous == null ? void 0 : previous.token) === change.token) continue;
    if (((previous == null ? void 0 : previous.version) ?? 0) !== change.base) {
      conflicts.push(id);
      continue;
    }
    state.runs[id] = { version: ((previous == null ? void 0 : previous.version) ?? 0) + 1, run: change.run === null ? null : { levelId: change.run.levelId, revision: change.run.revision, moves: change.run.moves.map(({ from, to }) => ({ from, to })) }, token: change.token };
  }
  if (JSON.stringify(state).length > 75e4) throw Error("SAVE_TOO_LARGE");
  state.updatedAt = now;
  return { state, conflicts };
}
function accountRequest(old, event, newEpoch, now = Date.now()) {
  var _a, _b;
  if ((event == null ? void 0 : event.protocol) !== 2) throw Error("CLIENT_UPDATE_REQUIRED");
  if (!["load", "sync", "reset", "delete", "create"].includes(event.action)) throw Error("INVALID_REQUEST");
  const absent = () => ({ state: emptyState(), conflicts: [], exists: false });
  if (event.action === "load") {
    if (!old) return absent();
    if (!old.epoch) return { state: { ...old, epoch: newEpoch(), allowLegacyImport: true }, conflicts: [], exists: true, write: true };
    return { state: old, conflicts: [], exists: true };
  }
  if (["reset", "delete", "create"].includes(event.action) && !/^[a-zA-Z0-9_-]{8,100}$/.test(event.operationId ?? "")) throw Error("INVALID_OPERATION");
  if (event.action === "create") {
    if (old) {
      if (((_a = old.lastOperation) == null ? void 0 : _a.action) === "create" && old.lastOperation.token === event.operationId) return { state: old, conflicts: [], exists: true };
      throw Error("ACCOUNT_EXISTS");
    }
    return { state: { ...emptyState(), epoch: newEpoch(), lastOperation: { action: "create", token: event.operationId }, updatedAt: now }, conflicts: [], exists: true, write: true };
  }
  if (!old) return absent();
  if (event.action === "reset" && ((_b = old.lastOperation) == null ? void 0 : _b.action) === "reset" && old.lastOperation.token === event.operationId) return { state: old, conflicts: [], exists: true };
  if (!old.epoch || event.epoch !== old.epoch) return { state: old, conflicts: [], exists: true };
  if (event.action === "delete") return { ...absent(), remove: true };
  if (event.action === "reset") return { state: { ...emptyState(), epoch: newEpoch(), lastOperation: { action: "reset", token: event.operationId }, updatedAt: now }, conflicts: [], exists: true, write: true };
  return { ...mergeRequest(old, event, now), exists: true, write: true };
}

// apps/wechat/cloud-src/index.ts
var import_wx_server_sdk = __toESM(require("wx-server-sdk"), 1);
import_wx_server_sdk.default.init({ env: import_wx_server_sdk.default.DYNAMIC_CURRENT_ENV });
var db = import_wx_server_sdk.default.database();
async function main(event) {
  const context = import_wx_server_sdk.default.getWXContext();
  if (context.APPID !== APP_ID || !context.OPENID || !["wx_client", "wx_devtools"].includes(context.SOURCE)) return { ok: false, code: "UNAUTHORIZED" };
  const owner = (0, import_node_crypto.createHash)("sha256").update(`${context.APPID}:${context.OPENID}`).digest("hex");
  if ((event == null ? void 0 : event.action) !== "load" && (event == null ? void 0 : event.owner) !== owner) return { ok: false, code: "ACCOUNT_CHANGED" };
  try {
    const response = await db.runTransaction(async (transaction) => {
      const doc = transaction.collection(COLLECTION).doc(owner);
      let old;
      try {
        const result2 = await doc.get();
        old = result2.data;
      } catch (error) {
        if (!/document.*(not exist|not found)|DOCUMENT_NOT_EXIST/i.test(error.errMsg || error.message || "")) throw error;
      }
      const result = accountRequest(old, event, import_node_crypto.randomUUID);
      if (result.write) {
        const { _id, ...data } = result.state;
        await doc.set({ data });
      }
      if (result.remove) await doc.remove();
      return { ok: true, protocol: 2, owner, state: result.state, conflicts: result.conflicts, exists: result.exists };
    });
    return response.result ?? response;
  } catch (error) {
    console.error("zeroSave failed", error.code || error.errCode || error.message);
    return { ok: false, code: /^(INVALID_|SAVE_TOO_LARGE|CLIENT_UPDATE_REQUIRED|ACCOUNT_EXISTS)/.test(error.message) ? error.message : "SERVICE_UNAVAILABLE" };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  main
});
