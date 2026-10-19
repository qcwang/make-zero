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

// packages/core/levels.json
var levels_default = [
  {
    id: 1,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      1,
      1,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u78B0\u4E00\u4E0B",
    orderNo: 1,
    solution: [
      {
        from: 0,
        to: 1
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u76F8\u540C\u6570\u5B57\u78B0\u5728\u4E00\u8D77\uFF0C\u5C31\u4F1A\u5F52\u96F6",
    intent: "\u76F8\u90BB\u4E24\u4E2A 1\uFF1B\u53EA\u6559\u540C\u6570\u76F8\u78B0\u5F52\u96F6\uFF0C\u9996\u5C40\u4E00\u6B21\u64CD\u4F5C\u5B8C\u6210\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 2,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      2,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8D70\u8FD1\u4E00\u70B9",
    orderNo: 2,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u5148\u8D70\u8FDB\u7A7A\u683C\uFF0C\u518D\u4E0E\u540C\u6570\u76F8\u78B0",
    intent: "\u4E24\u4E2A 2 \u4F4D\u4E8E\u5BF9\u89D2\uFF1B\u5148\u79FB\u5165\u7A7A\u683C\u518D\u76F8\u78B0\uFF0C\u8BA4\u8BC6\u56DB\u5411\u76F8\u90BB\u79FB\u52A8\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 3,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      3,
      1,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E0D\u540C\u4E5F\u80FD\u78B0",
    orderNo: 3,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u4E0D\u540C\u6570\u5B57\u76F8\u9047\uFF0C\u6C38\u8FDC\u5927\u6570\u51CF\u5C0F\u6570",
    intent: "3\u30011\u30012 \u5448\u6298\u89D2\uFF1B3 \u4E0E 1 \u5F97 2\uFF0C\u518D\u4E0E\u53E6\u4E00\u4E2A 2 \u914D\u5BF9\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 4,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      1,
      1,
      2,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u7EC4\u7B54\u6848",
    orderNo: 4,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u4E24\u7EC4\u6570\u5B57\uFF0C\u5148\u6D88\u54EA\u4E00\u7EC4\u90FD\u53EF\u4EE5",
    intent: "1\u30011\u30012\u30012 \u6784\u6210\u4E24\u7EC4\uFF1B\u652F\u6301\u5148\u6D88\u4EFB\u610F\u4E00\u7EC4\uFF0C\u4E0D\u8BBE\u9677\u9631\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 5,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      4,
      1,
      2,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u5DEE\u4E00\u70B9\u76F8\u7B49",
    orderNo: 5,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u8FDE\u7EED\u505A\u5DEE\uFF0C\u8BA9\u6700\u540E\u4E24\u4E2A\u6570\u76F8\u540C",
    intent: "4\u30011\u30012\u30011\uFF1B\u8FDE\u7EED\u4E24\u6B21\u505A\u5DEE\u540E\u6E05\u7A7A\uFF0C\u5B8C\u6210\u72EC\u7ACB\u57FA\u7840\u5C0F\u7ED3\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 6,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      2,
      0,
      0,
      9,
      4,
      8,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5730\u65B9\u53D8\u5927\u4E86",
    orderNo: 6,
    solution: [
      {
        from: 6,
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
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 77325,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 7,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      5,
      9,
      0,
      8,
      0,
      8,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u628A\u7B54\u6848\u7559\u4E0B",
    orderNo: 7,
    solution: [
      {
        from: 3,
        to: 4
      },
      {
        from: 7,
        to: 4
      },
      {
        from: 2,
        to: 5
      },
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
        to: 5
      }
    ],
    seed: 22901,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 8,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      7,
      2,
      2,
      9,
      8,
      2,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u7A7A\u683C\u662F\u5E2E\u624B",
    orderNo: 8,
    solution: [
      {
        from: 4,
        to: 5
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
    seed: 23910,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 9,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      3,
      9,
      0,
      2,
      0,
      0,
      6,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u8FDE\u6D88\u4E24\u6B21",
    orderNo: 9,
    solution: [
      {
        from: 2,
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
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 7
      }
    ],
    seed: 32838,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 10,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      3,
      9,
      2,
      4,
      1,
      1,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u6211\u4F1A\u5F52\u96F6\u4E86",
    orderNo: 10,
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
    seed: 57604,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 3,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 11,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0
    ],
    stones: [
      1
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5C0F\u77F3\u5934",
    orderNo: 11,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 1,
    lesson: "\u77F3\u5757\u6321\u8DEF\uFF0C\u4ECE\u53E6\u4E00\u4FA7\u8D70\u8FC7\u53BB",
    intent: "\u4E24\u6570\u5BF9\u89D2\u76F8\u671B\uFF0C\u77F3\u5757\u5C01\u4F4F\u5176\u4E2D\u4E00\u4E2A\u62D0\u89D2\uFF0C\u53E6\u4E00\u4FA7\u4E24\u6B65\u53EF\u8FBE\uFF1B\u53EA\u6559\u4E0D\u80FD\u7A7F\u77F3\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 12,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      7,
      1,
      9,
      0,
      0,
      7,
      1,
      0,
      3
    ],
    stones: [
      4,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u8F6C\u4E2A\u5F2F",
    orderNo: 12,
    solution: [
      {
        from: 6,
        to: 3
      },
      {
        from: 5,
        to: 2
      },
      {
        from: 3,
        to: 0
      },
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
        from: 5,
        to: 8
      }
    ],
    seed: 27946,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 13,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      7,
      0,
      8,
      2,
      2,
      0,
      3
    ],
    stones: [
      1,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E24\u6761\u8DEF",
    orderNo: 13,
    solution: [
      {
        from: 6,
        to: 3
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
        from: 0,
        to: 3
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
      }
    ],
    seed: 21036,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 14,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      2,
      0,
      2,
      2,
      1,
      0,
      3
    ],
    stones: [
      1,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u95E8\u53E3\u5148\u817E\u7A7A",
    orderNo: 14,
    solution: [
      {
        from: 6,
        to: 3
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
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
        from: 5,
        to: 8
      }
    ],
    seed: 22045,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 15,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      0,
      4,
      0,
      2,
      5,
      0,
      3
    ],
    stones: [
      1,
      4
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u77F3\u8FB9\u78B0\u78B0\u4E50",
    orderNo: 15,
    solution: [
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 102244,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 16,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      0,
      0,
      3,
      3,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u7AD9\u7740\u7B49\u4F60",
    orderNo: 16,
    solution: [
      {
        from: 3,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 1,
    lesson: "\u51B0\u5757\u4E0D\u80FD\u52A8\uFF0C\u628A\u6570\u5B57\u9001\u8FC7\u6765",
    intent: "\u666E\u901A 3 \u4E0E\u51B0 3 \u76F8\u90BB\uFF1B\u53EA\u5F15\u5BFC\u666E\u901A\u6570\u649E\u51B0\u6570\uFF0C\u4E0D\u8981\u6C42\u5C1D\u8BD5\u62D6\u51B0\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 17,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      2,
      0,
      0,
      5,
      3,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u6B21\u9001\u8FBE",
    orderNo: 17,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 5,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u76F8\u51CF\u540E\u4ECD\u662F\u51B0\uFF0C\u518D\u9001\u4E00\u4E2A\u6570\u8FC7\u6765",
    intent: "\u51B0 5\uFF0C\u666E\u901A 2 \u548C 3\uFF1B\u5148\u649E\u540E\u4ECD\u662F\u51B0\uFF0C\u660E\u786E\u4E0D\u662F\u78B0\u4E00\u4E0B\u5C31\u89E3\u51BB\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 18,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      6,
      0,
      1,
      8,
      0,
      7,
      2
    ],
    stones: [
      3
    ],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5148\u914D\u597D\u518D\u9001",
    orderNo: 18,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      },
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
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 41919,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 19,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      7,
      0,
      3,
      0,
      3,
      0,
      1,
      5
    ],
    stones: [
      2
    ],
    ice: [
      0,
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4E24\u5EA7\u51B0\u96D5",
    orderNo: 19,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 130037,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 20,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      5,
      1,
      1,
      0,
      2,
      0,
      8,
      3
    ],
    stones: [
      4
    ],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7ED5\u8DEF\u9001\u51B0",
    orderNo: 20,
    solution: [
      {
        from: 7,
        to: 6
      },
      {
        from: 0,
        to: 1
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
        from: 5,
        to: 8
      }
    ],
    seed: 28099,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 3,
    lesson: "\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u770B\u6E05\u5DEE\u503C\uFF0C\u518D\u51B3\u5B9A\u76F8\u78B0\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 21,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      3,
      0,
      0,
      9,
      2,
      0,
      8,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      3
    ],
    stones: [
      6,
      10
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u56DB\u683C\u4E4B\u5916",
    orderNo: 21,
    solution: [
      {
        from: 7,
        to: 11
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 76622,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 22,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      7,
      9,
      1,
      2,
      1,
      1,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      8,
      9
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5DE6\u53F3\u5408\u7B97",
    orderNo: 22,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 53874,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 23,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      7,
      6,
      0,
      2,
      2,
      9,
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      2,
      10,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E2D\u95F4\u89C1",
    orderNo: 23,
    solution: [
      {
        from: 9,
        to: 5
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 39045,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 24,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      7,
      3,
      6
    ],
    stones: [
      5,
      7
    ],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u89D2\u843D\u7684\u9080\u8BF7",
    orderNo: 24,
    solution: [
      {
        from: 10,
        to: 6
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 6,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 40054,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 25,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      1,
      7,
      0,
      3,
      0,
      9,
      0,
      4,
      4
    ],
    stones: [
      2,
      6
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u9519\u843D\u6210\u5BF9",
    orderNo: 25,
    solution: [
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 1
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 33144,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 26,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      1,
      2,
      0,
      0,
      9,
      5,
      0,
      2,
      6,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      3,
      7,
      10,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E2D\u8F6C\u5C0F\u7AD9",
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
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 8,
        to: 9
      }
    ],
    seed: 81667,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 27,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      2
    ],
    stones: [
      2,
      10
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u628A\u5927\u6570\u53D8\u5C0F",
    orderNo: 27,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 51e3,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 28,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      0,
      0,
      0,
      2,
      2,
      2,
      3,
      7,
      0,
      0,
      2,
      0,
      0,
      9,
      0
    ],
    stones: [
      1,
      9,
      10,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u5148\u5F00\u4E00\u4E2A\u53E3",
    orderNo: 28,
    solution: [
      {
        from: 14,
        to: 15
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 67847,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 29,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      5,
      2,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      1,
      2
    ],
    stones: [
      5,
      9
    ],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u5206\u5934\u5B8C\u6210",
    orderNo: 29,
    solution: [
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 45099,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 30,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      2,
      1,
      0,
      0,
      0,
      6,
      0,
      9,
      2,
      0,
      0,
      5,
      0,
      8,
      4
    ],
    stones: [
      3,
      4,
      5,
      10
    ],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u9001\u5230\u6B63\u786E\u4E00\u8FB9",
    orderNo: 30,
    solution: [
      {
        from: 14,
        to: 13
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 6,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 46108,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 31,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u9694\u7A7A\u51FB\u638C",
    orderNo: 31,
    solution: [
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 1,
    lesson: "\u70B9\u4E00\u4E2A\u78C1\u94C1\uFF0C\u518D\u70B9\u8FDC\u5904\u7684\u540C\u6570\u78C1\u94C1",
    intent: "\u5BF9\u89D2\u540C\u503C\u78C1\u94C1\uFF1B\u987A\u5E8F\u70B9\u4E24\u5757\u76F4\u63A5\u5F52\u96F6\uFF0C\u7A81\u51FA\u4E0E\u642C\u8FD0\u7684\u5DEE\u522B\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 32,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      3,
      0,
      0,
      2,
      4,
      0,
      0,
      0,
      3,
      5,
      0,
      0,
      8
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [
      0,
      3,
      12,
      15
    ],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u9694\u77F3\u76F8\u8BA4",
    orderNo: 32,
    solution: [
      {
        from: 6,
        to: 2
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 0,
        to: 3,
        kind: "magnet"
      },
      {
        from: 12,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 48126,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 33,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      8
    ],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8C03\u5230\u540C\u4E00\u4E2A\u6570",
    orderNo: 33,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u666E\u901A\u6570\u649E\u78C1\u94C1\uFF0C\u8C03\u6210\u4E00\u6837\u7684\u6570\u5B57",
    intent: "\u666E\u901A 2 \u649E\u78C1 5 \u5F97\u78C1 3\uFF0C\u518D\u4E0E\u8FDC\u5904\u78C1 3 \u914D\u5BF9\uFF1B\u9996\u6B21\u8C03\u6570\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 34,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      7,
      0,
      0,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      8
    ],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u7559\u4F4F\u78C1\u6027",
    orderNo: 34,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 1
      },
      {
        from: 1,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u7ED3\u679C\u8DDF\u968F\u76EE\u6807\uFF1A\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1",
    intent: "\u666E\u901A\u6570\u5E94\u649E\u5411\u78C1\u6570\uFF1B\u82E5\u53CD\u5411\uFF0C\u76EE\u6807\u53D8\u666E\u901A\u3002\u7ED3\u679C\u9884\u89C8\u89E3\u91CA\u5C5E\u6027\u8DDF\u76EE\u6807\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 35,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      2,
      0,
      4,
      0,
      6,
      0,
      0,
      0,
      0,
      6,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [
      2,
      4
    ],
    ice: [],
    magnets: [
      1,
      15,
      3,
      12,
      5,
      10
    ],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u8FDE\u70B9\u5C0F\u5E86\u795D",
    orderNo: 35,
    solution: [
      {
        from: 1,
        to: 15,
        kind: "magnet"
      },
      {
        from: 3,
        to: 12,
        kind: "magnet"
      },
      {
        from: 5,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 43234,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 36,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      7,
      5,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      3,
      8
    ],
    stones: [
      6,
      10
    ],
    ice: [],
    magnets: [
      0,
      15
    ],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E24\u8FB9\u4E00\u8D77\u8C03",
    orderNo: 36,
    solution: [
      {
        from: 5,
        to: 4
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 68e3,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 37,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      5,
      1,
      4,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [
      6,
      8
    ],
    ice: [],
    magnets: [
      4,
      3,
      12,
      15
    ],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u9009\u54EA\u4E00\u5BF9",
    orderNo: 37,
    solution: [
      {
        from: 4,
        to: 0
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      },
      {
        from: 3,
        to: 12,
        kind: "magnet"
      }
    ],
    seed: 53171,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 38,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      3,
      0,
      4,
      0,
      0,
      1,
      0,
      0,
      0,
      4,
      7
    ],
    stones: [
      1,
      2,
      9,
      11
    ],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u6E05\u51FA\u4E2D\u592E",
    orderNo: 38,
    solution: [
      {
        from: 10,
        to: 6
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 85856,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 39,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      2,
      9,
      9,
      2,
      0,
      0,
      3,
      9
    ],
    stones: [
      6
    ],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u5148\u505A\u4E00\u534A",
    orderNo: 39,
    solution: [
      {
        from: 2,
        to: 5
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 110622,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 40,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      2,
      0,
      0,
      0,
      3,
      5,
      1,
      0,
      1,
      1,
      0,
      0,
      2,
      3
    ],
    stones: [
      1,
      3,
      5,
      13
    ],
    ice: [],
    magnets: [
      6,
      14,
      0,
      15
    ],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u7559\u7ED9\u8FDC\u65B9",
    orderNo: 40,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 6,
        to: 14,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 48279,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 4,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 41,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      5,
      0,
      0,
      0,
      0,
      8,
      5,
      0,
      6,
      7,
      9,
      0,
      0,
      0,
      3
    ],
    stones: [
      2,
      4
    ],
    ice: [
      15
    ],
    magnets: [
      11,
      0
    ],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u51B0\u524D\u6E05\u573A",
    orderNo: 41,
    solution: [
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 0,
        kind: "magnet"
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 144316,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 42,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      2,
      0,
      0,
      7,
      0,
      0,
      0,
      3,
      0,
      1,
      0,
      9,
      0,
      2,
      3
    ],
    stones: [
      5,
      9
    ],
    ice: [
      1
    ],
    magnets: [
      0,
      15
    ],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u5148\u522B\u5438\u8D70",
    orderNo: 42,
    solution: [
      {
        from: 10,
        to: 11
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 97811,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 43,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      2,
      0,
      2,
      2,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      7,
      1,
      3,
      0
    ],
    stones: [
      2,
      5
    ],
    ice: [],
    magnets: [
      0,
      3,
      12,
      14
    ],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E24\u8FB9\u540C\u65F6\u5F00\u82B1",
    orderNo: 43,
    solution: [
      {
        from: 14,
        to: 15
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 3,
        kind: "magnet"
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 59225,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 44,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      9,
      8,
      2,
      0,
      3,
      5,
      7,
      0
    ],
    stones: [
      4
    ],
    ice: [],
    magnets: [
      0,
      5
    ],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7D27\u51D1\u5C0F\u673A\u5173",
    orderNo: 44,
    solution: [
      {
        from: 5,
        to: 8
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 1,
        to: 0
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
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 123586,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 45,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      0,
      5,
      2,
      1,
      0,
      7,
      6,
      2
    ],
    stones: [
      1
    ],
    ice: [],
    magnets: [
      0,
      8,
      2,
      6
    ],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u78C1\u529B\u4F11\u606F\u7AD9",
    orderNo: 45,
    solution: [
      {
        from: 4,
        to: 5
      },
      {
        from: 7,
        to: 8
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
        from: 0,
        to: 8,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6,
        kind: "magnet"
      }
    ],
    seed: 85e3,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 46,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E00\u6B65\u5230\u90A3\u8FB9",
    orderNo: 46,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 1,
    lesson: "\u8D70\u8FDB\u4F20\u9001\u683C\uFF0C\u4ECE\u53E6\u4E00\u7AEF\u51FA\u6765",
    intent: "\u4E00\u6570\u5728\u5165\u53E3\u65C1\uFF0C\u914D\u5BF9\u6570\u5728\u51FA\u53E3\u65C1\uFF1B\u4E00\u6B21\u4F20\u9001\u3001\u4E00\u6B21\u76F8\u78B0\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 47,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        10
      ]
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4ECE\u53E6\u4E00\u8FB9\u8FDB",
    orderNo: 47,
    solution: [
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u540C\u5B57\u6BCD\u7684\u4E24\u7AEF\u90FD\u53EF\u4EE5\u8FDB\u5165",
    intent: "\u5165\u53E3\u65B9\u5411\u4E0E\u4E0A\u4E00\u5173\u76F8\u53CD\uFF1B\u8BC1\u660E\u540C\u6807\u8BB0\u4E24\u7AEF\u90FD\u53EF\u8FDB\u5165\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 48,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      0,
      4,
      0,
      0,
      1,
      0,
      5
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u51FA\u53E3\u5148\u8BA9\u5F00",
    orderNo: 48,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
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
        from: 4,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u5148\u628A\u51FA\u53E3\u7684\u6570\u5B57\u79FB\u5F00\uFF0C\u518D\u4F20\u4E0B\u4E00\u5757",
    intent: "\u524D\u4E00\u6570\u5B57\u4F20\u8FC7\u53BB\u540E\u5360\u4F4F\u51FA\u53E3\uFF1B\u5148\u5411\u5916\u79FB\u5F00\uFF0C\u518D\u9001\u4E0B\u4E00\u5757\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 49,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      0,
      3,
      9,
      0,
      2,
      7,
      1,
      9,
      0,
      0,
      0,
      5
    ],
    stones: [
      2,
      7
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u5148\u7B97\u597D\u518D\u65C5\u884C",
    orderNo: 49,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 65279,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 50,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      9,
      0,
      3,
      0,
      6,
      8,
      1,
      0,
      2,
      7,
      0,
      0,
      0,
      2
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        12,
        14
      ]
    ],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u8DE8\u8FC7\u77F3\u5899",
    orderNo: 50,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 58369,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 51,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      7,
      5,
      0,
      5,
      0,
      2,
      0,
      0,
      3,
      1,
      0,
      0,
      0,
      4
    ],
    stones: [
      4,
      9
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u51FA\u53E3\u662F\u8D77\u70B9",
    orderNo: 51,
    solution: [
      {
        from: 5,
        to: 6
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 98973,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 52,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      1,
      0,
      2,
      0,
      0,
      0,
      1,
      0,
      0,
      2,
      6,
      0,
      0,
      9,
      1
    ],
    stones: [
      5,
      8,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        4,
        6
      ]
    ],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u6362\u4E2A\u89D2\u5EA6\u9760\u8FD1",
    orderNo: 52,
    solution: [
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 4
      }
    ],
    seed: 60387,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 53,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      0,
      0,
      5,
      3,
      0,
      3,
      9,
      0,
      0,
      5,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [
      5,
      8
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ],
      [
        2,
        13
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u4E24\u6761\u6377\u5F84",
    orderNo: 53,
    solution: [
      {
        from: 10,
        to: 11
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 12
      }
    ],
    seed: 93072,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 54,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      0,
      5,
      0,
      5,
      9,
      9,
      0,
      7
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u77ED\u9014\u65C5\u884C",
    orderNo: 54,
    solution: [
      {
        from: 6,
        to: 3
      },
      {
        from: 3,
        to: 0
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
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 86162,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 55,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      0,
      1,
      0,
      5,
      3,
      4,
      0,
      0,
      0,
      0,
      1
    ],
    stones: [
      2,
      11
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4E00\u5904\u5148\u7528",
    orderNo: 55,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      }
    ],
    seed: 87171,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 56,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      6,
      1,
      0,
      4,
      0,
      1,
      7,
      0,
      9,
      0,
      0,
      0,
      4
    ],
    stones: [
      5,
      10
    ],
    ice: [],
    magnets: [
      15,
      3
    ],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u4F20\u8D70\u518D\u76F8\u5438",
    orderNo: 56,
    solution: [
      {
        from: 6,
        to: 7
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 3,
        kind: "magnet"
      }
    ],
    seed: 104018,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 57,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      0,
      4,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      3
    ],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u817E\u7A7A\u63A5\u5BA2",
    orderNo: 57,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 3,
        kind: "magnet"
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 3,
    lesson: "\u5148\u6D88\u51FA\u53E3\u78C1\u94C1\uFF0C\u7ED9\u4E0B\u4E00\u5757\u8BA9\u8DEF",
    intent: "\u78C1\u6570\u9996\u6B21\u4F20\u5230\u51FA\u53E3\u540E\uFF0C\u5148\u4E0E\u53E6\u4E00\u78C1\u6570\u8FDC\u7A0B\u5F52\u96F6\uFF0C\u518D\u8BA9\u666E\u901A\u6570\u4F20\u5165\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 58,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      9,
      0,
      2,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      1
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        12,
        14
      ]
    ],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E24\u5CB8\u5206\u5DE5",
    orderNo: 58,
    solution: [
      {
        from: 2,
        to: 3
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 66441,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 59,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      2,
      6,
      2,
      0,
      2,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E0D\u5FC5\u5168\u90FD\u4F20",
    orderNo: 59,
    solution: [
      {
        from: 8,
        to: 5
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 5,
        to: 2
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 162478,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 60,
    revision: 3,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      9,
      0,
      5,
      2,
      0,
      0,
      9,
      1,
      0,
      6,
      2,
      0,
      0,
      0,
      1
    ],
    stones: [
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        14,
        6
      ],
      [
        12,
        2
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u9009\u5BF9\u51FA\u53E3",
    orderNo: 60,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 6,
        to: 10
      }
    ],
    seed: 68459,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 5,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 61,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      8,
      8,
      2,
      0,
      0,
      0,
      0,
      1,
      7,
      0,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      3,
      6,
      0,
      0,
      0
    ],
    stones: [
      4,
      5,
      6,
      16
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u65B0\u7684\u5E7F\u573A",
    orderNo: 61,
    solution: [
      {
        from: 2,
        to: 7
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 20,
        to: 21
      }
    ],
    seed: 85306,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 62,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      6,
      1,
      7,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      8,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [
      1,
      7,
      10,
      23
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u5C9B\u95F4\u5FEB\u7EBF",
    orderNo: 62,
    solution: [
      {
        from: 13,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 70477,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 63,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      2,
      9,
      5,
      0,
      4,
      3,
      0,
      0,
      1,
      2,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      8,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      7,
      11,
      13,
      15
    ],
    ice: [
      19,
      4
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u8FDC\u5904\u7684\u51B0",
    orderNo: 63,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 9,
        to: 4
      }
    ],
    seed: 95243,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 64,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      8,
      0,
      0,
      0,
      7,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      5,
      1,
      4,
      3,
      0
    ],
    stones: [
      2,
      3,
      7,
      12,
      17,
      18,
      24
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E2D\u5FC3\u7559\u767D",
    orderNo: 64,
    solution: [
      {
        from: 6,
        to: 11
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      }
    ],
    seed: 127928,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 65,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      2,
      0,
      0,
      1,
      9,
      0,
      0,
      4,
      5,
      9,
      0,
      2,
      0,
      0
    ],
    stones: [
      3,
      4,
      7,
      15
    ],
    ice: [],
    magnets: [
      5,
      10
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u56DE\u5230\u5C0F\u9662",
    orderNo: 65,
    solution: [
      {
        from: 13,
        to: 14
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 113099,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 66,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      2,
      9,
      7,
      1,
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      4,
      0,
      0,
      5,
      1,
      0,
      0,
      0
    ],
    stones: [
      5,
      11,
      12,
      14
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E09\u4E2A\u5C0F\u7B54\u6848",
    orderNo: 66,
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      }
    ],
    seed: 90351,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 67,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      4,
      0,
      2,
      2,
      7
    ],
    stones: [
      2,
      7,
      11,
      12,
      16,
      17,
      18
    ],
    ice: [
      10,
      20
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u51B0\u8FB9\u96C6\u5408",
    orderNo: 67,
    solution: [
      {
        from: 6,
        to: 1
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 20
      }
    ],
    seed: 75522,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 68,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      4,
      1
    ],
    stones: [
      1,
      9,
      11,
      13
    ],
    ice: [],
    magnets: [
      4,
      20,
      23,
      22
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u8FDC\u8FD1\u642D\u914D",
    orderNo: 68,
    solution: [
      {
        from: 14,
        to: 19
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22,
        kind: "magnet"
      }
    ],
    seed: 76531,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 69,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      0,
      0,
      0,
      8,
      0,
      9,
      6,
      2,
      3,
      0,
      8,
      9,
      0,
      0,
      2
    ],
    stones: [
      2,
      3,
      5
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u65B9\u5BF8\u56DE\u65CB",
    orderNo: 69,
    solution: [
      {
        from: 6,
        to: 10
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 8,
        to: 12
      }
    ],
    seed: 93378,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 70,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      0,
      7,
      0,
      0,
      0,
      6,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      4,
      3,
      0,
      4,
      0,
      5,
      4
    ],
    stones: [
      2,
      7,
      8,
      12,
      17,
      20,
      22
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        11,
        13
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5C0F\u5C9B\u5408\u594F",
    orderNo: 70,
    solution: [
      {
        from: 21,
        to: 16
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 19,
        to: 14
      }
    ],
    seed: 94387,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 5,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 71,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      1,
      9,
      1,
      4,
      7,
      5,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      8
    ],
    stones: [
      8,
      12,
      13
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u4E24\u6B21\u5230\u7AD9",
    orderNo: 71,
    solution: [
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 79558,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 72,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      2,
      6,
      2,
      4,
      0,
      0,
      0,
      0,
      0,
      2,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      7
    ],
    stones: [
      7,
      8,
      9,
      23
    ],
    ice: [
      4,
      19
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u5148\u670D\u52A1\u8FD1\u5904",
    orderNo: 72,
    solution: [
      {
        from: 10,
        to: 5
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 18,
        to: 19
      }
    ],
    seed: 143919,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 73,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      3,
      6,
      1,
      3,
      0,
      2,
      8,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      5,
      8,
      9,
      14
    ],
    ice: [
      15
    ],
    magnets: [
      7,
      0
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u7559\u4F4F\u843D\u70B9",
    orderNo: 73,
    solution: [
      {
        from: 7,
        to: 11
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 11,
        to: 0,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 129090,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 74,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      0,
      0,
      5,
      9,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      3,
      1,
      6
    ],
    stones: [
      2,
      9,
      13,
      18
    ],
    ice: [],
    magnets: [
      0,
      24,
      4,
      20,
      12,
      22
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u9694\u7A7A\u4E09\u8FDE",
    orderNo: 74,
    solution: [
      {
        from: 22,
        to: 17
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 0,
        to: 24,
        kind: "magnet"
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 7,
        to: 17,
        kind: "magnet"
      }
    ],
    seed: 130099,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 4,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 75,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      8,
      6,
      6,
      1,
      0,
      2,
      1,
      0,
      9
    ],
    stones: [
      0,
      2,
      3,
      6
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E00\u8D9F\u9001\u5B8C",
    orderNo: 75,
    solution: [
      {
        from: 10,
        to: 11
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 99432,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 4,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 76,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      9,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 3,
        door: 1
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u95E8\u5F00\u4E86",
    orderNo: 76,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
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
    seed: 76,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 1,
    lesson: "\u505C\u5728\u82B1\u74E3\u5F00\u5173\u4E0A\uFF0C\u540C\u6807\u8BB0\u7684\u95E8\u5C31\u6253\u5F00",
    intent: "\u5F00\u5173\u5B89\u6392\u5728\u81EA\u7136\u79FB\u52A8\u8DEF\u5F84\u4E0A\uFF0C\u8E29\u4E0B\u540E\u53EF\u7A7F\u95E8\u914D\u5BF9\uFF1B\u63D0\u4F9B\u72B6\u6001\u53D8\u5316\u6F14\u793A\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 77,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      7,
      1,
      4,
      9,
      0,
      2,
      0,
      0,
      0,
      9,
      7,
      6,
      0,
      0
    ],
    stones: [
      10,
      14,
      15
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u5F00\u4E86\u5C31\u4E0D\u5173",
    orderNo: 77,
    solution: [
      {
        from: 12,
        to: 8
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 101450,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 78,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      1,
      0,
      0,
      0,
      0,
      0,
      5,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u522B\u5728\u5F00\u5173\u4E0A\u5F52\u96F6",
    orderNo: 78,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      }
    ],
    seed: 78,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 2,
    lesson: "\u5F00\u5173\u4E0A\u8981\u7559\u4E0B\u6570\u5B57\uFF0C\u5F52\u96F6\u4E0D\u7B97\u8E29\u4F4F",
    intent: "\u5148\u628A\u975E\u96F6\u6570\u5B57\u7559\u5728\u5F00\u5173\u89E6\u53D1\uFF0C\u518D\u8FD0\u7B97\uFF1B\u9884\u89C8\u63D0\u793A\u201C\u5F52\u96F6\u4E0D\u538B\u4F4F\u5F00\u5173\u201D\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 79,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      4,
      0,
      3,
      9,
      0,
      0,
      9,
      6,
      1,
      0,
      0,
      0,
      7,
      2,
      0
    ],
    stones: [
      2,
      10,
      11,
      15
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u5F00\u95E8\u5C0F\u8DD1",
    orderNo: 79,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      }
    ],
    seed: 166820,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 80,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      9,
      5,
      0,
      0,
      1,
      7,
      0,
      0,
      6,
      4,
      0,
      0,
      3,
      4
    ],
    stones: [
      1,
      8,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u77F3\u5899\u4E0A\u7684\u95E8",
    orderNo: 80,
    solution: [
      {
        from: 2,
        to: 6
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      }
    ],
    seed: 88639,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 6,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 81,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      4,
      9,
      4,
      0,
      0,
      0,
      7,
      1,
      3,
      2,
      0,
      8,
      4,
      0,
      0
    ],
    stones: [
      11,
      14,
      15
    ],
    ice: [
      7
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u5F00\u95E8\u518D\u9001\u51B0",
    orderNo: 81,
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
        to: 3
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 97567,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 82,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      2,
      9,
      8,
      0,
      4,
      7,
      3,
      0,
      6,
      2,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      },
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u4E24\u628A\u5F00\u5173",
    orderNo: 82,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 494526,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 83,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      9,
      0,
      1,
      0,
      0,
      3,
      4,
      0,
      0,
      0,
      2,
      3,
      0,
      0,
      0,
      3,
      4
    ],
    stones: [
      1,
      2,
      3,
      4,
      7,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 12
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u501F\u4E00\u6761\u65B0\u8DEF",
    orderNo: 83,
    solution: [
      {
        from: 8,
        to: 9
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      }
    ],
    seed: 99585,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 84,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      9,
      0,
      9,
      0,
      0,
      0,
      1,
      4,
      9,
      6,
      0,
      9,
      8,
      7
    ],
    stones: [
      3,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u5F00\u4E86\u5C31\u8D70",
    orderNo: 84,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      }
    ],
    seed: 148108,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 85,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      7,
      5,
      4,
      0,
      0,
      0,
      1,
      0,
      3,
      2,
      0,
      0,
      2,
      5
    ],
    stones: [
      1,
      9,
      12,
      13
    ],
    ice: [],
    magnets: [
      4,
      15
    ],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u817E\u51FA\u5F00\u5173\u53E3",
    orderNo: 85,
    solution: [
      {
        from: 3,
        to: 7
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 4,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 10
      }
    ],
    seed: 157036,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 86,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      7,
      0,
      0,
      0,
      6,
      0,
      0,
      5,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      0,
      0,
      3,
      4,
      6,
      9,
      0,
      0
    ],
    stones: [
      2,
      11,
      14,
      18
    ],
    ice: [],
    magnets: [
      5,
      19,
      13,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u7559\u4E00\u5757\u53BB\u5F00\u95E8",
    orderNo: 86,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 19,
        kind: "magnet"
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 12
      }
    ],
    seed: 165964,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 87,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      9,
      0,
      1,
      3,
      0,
      0,
      0,
      0,
      7,
      3,
      4,
      6,
      0,
      2,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        13
      ]
    ],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u5FEB\u7EBF\u8FDB\u95E8",
    orderNo: 87,
    solution: [
      {
        from: 11,
        to: 15
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 13,
        to: 14
      }
    ],
    seed: 143216,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 88,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      7,
      3,
      0,
      1,
      0,
      0,
      9,
      9,
      0,
      0,
      8,
      8,
      1,
      0,
      6
    ],
    stones: [
      10,
      14
    ],
    ice: [
      7
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u7528\u5B8C\u5C31\u5F52\u96F6",
    orderNo: 88,
    solution: [
      {
        from: 8,
        to: 9
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 12,
        to: 13
      }
    ],
    seed: 120468,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 89,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      7,
      9,
      2,
      2,
      6,
      0,
      0,
      4,
      9,
      8,
      0,
      0,
      4,
      1,
      0
    ],
    stones: [
      6,
      7,
      11,
      12
    ],
    ice: [],
    magnets: [
      1,
      9,
      2,
      10
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E24\u5BF9\u89E3\u538B",
    orderNo: 89,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 9,
        kind: "magnet"
      },
      {
        from: 2,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 153153,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 5,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 90,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      9,
      9,
      0,
      1,
      0,
      3,
      2,
      0,
      6,
      0,
      4,
      3,
      0,
      1,
      9
    ],
    stones: [
      1,
      2,
      3,
      9,
      12,
      14,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      },
      {
        switch: 8,
        door: 17
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u5148\u5F00\u54EA\u4E00\u6247",
    orderNo: 90,
    solution: [
      {
        from: 24,
        to: 19
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 130405,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 6,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 91,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      6,
      9,
      0,
      8,
      2,
      5,
      0,
      1,
      4,
      0,
      1,
      0,
      0,
      0,
      9
    ],
    stones: [
      3,
      7,
      12,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u56DE\u5230\u7B2C\u4E00\u6B65",
    orderNo: 91,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 1,
        to: 5
      }
    ],
    seed: 147252,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 92,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      3,
      1,
      0,
      8,
      9,
      0,
      2,
      4
    ],
    stones: [
      5,
      6,
      10
    ],
    ice: [
      3,
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u51B0\u77F3\u901F\u5199",
    orderNo: 92,
    solution: [
      {
        from: 9,
        to: 13
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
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
        to: 3
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 100747,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 93,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      0,
      0,
      6,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      7,
      3,
      5,
      5
    ],
    stones: [
      1,
      7,
      11,
      13
    ],
    ice: [],
    magnets: [
      3,
      20,
      23,
      22
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u8FDC\u65B9\u56DE\u4FE1",
    orderNo: 93,
    solution: [
      {
        from: 12,
        to: 17
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 17,
        to: 22
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22,
        kind: "magnet"
      }
    ],
    seed: 101756,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 94,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      2,
      9,
      0,
      3,
      0,
      0,
      2,
      0,
      2,
      9,
      1,
      0,
      4,
      8,
      2
    ],
    stones: [
      0,
      12
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u95E8\u540E\u5C0F\u7B54\u6848",
    orderNo: 94,
    solution: [
      {
        from: 7,
        to: 11
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 13,
        to: 14
      }
    ],
    seed: 110684,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 95,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      8,
      0,
      4,
      0,
      0,
      7,
      7,
      9,
      5,
      1,
      0,
      0,
      1
    ],
    stones: [
      6,
      7
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ],
      [
        2,
        13
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u51FA\u53E3\u8981\u7559\u4EBA\u5417",
    orderNo: 95,
    solution: [
      {
        from: 5,
        to: 4
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 8
      }
    ],
    seed: 111693,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 96,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      0,
      0,
      0,
      7,
      0,
      0,
      6,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      7,
      6,
      0,
      2,
      9,
      0,
      1,
      0
    ],
    stones: [
      1,
      3,
      5,
      22
    ],
    ice: [],
    magnets: [
      0,
      23,
      4,
      20,
      7,
      18,
      8,
      16
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u78C1\u529B\u70DF\u82B1",
    orderNo: 96,
    solution: [
      {
        from: 7,
        to: 6
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 0,
        to: 24,
        kind: "magnet"
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 6,
        to: 18,
        kind: "magnet"
      },
      {
        from: 8,
        to: 16,
        kind: "magnet"
      }
    ],
    seed: 112702,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 97,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      0,
      0,
      2,
      2,
      0,
      0,
      9,
      8,
      1,
      5,
      0,
      2,
      0,
      2,
      2
    ],
    stones: [
      1,
      2,
      11
    ],
    ice: [
      7,
      15
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u51B0\u524D\u7559\u4E00\u6B65",
    orderNo: 97,
    solution: [
      {
        from: 14,
        to: 15
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 105792,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 98,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      2,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      2,
      3,
      0,
      0,
      2,
      1,
      0,
      9,
      0,
      4
    ],
    stones: [
      2,
      7,
      12,
      13,
      14,
      17,
      23
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u6377\u5F84\u4E0E\u5F2F\u8DEF",
    orderNo: 98,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 22
      }
    ],
    seed: 130558,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 99,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      9,
      0,
      9,
      1,
      0,
      9,
      4,
      9,
      1,
      0,
      0,
      0,
      9,
      3
    ],
    stones: [
      1,
      3,
      12,
      13
    ],
    ice: [
      5
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u8F7B\u88C5\u5165\u573A",
    orderNo: 99,
    solution: [
      {
        from: 2,
        to: 6
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 10,
        to: 9
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 9,
        to: 5
      }
    ],
    seed: 179081,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 5,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 100,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      1,
      2,
      7,
      0,
      3,
      0,
      0,
      0,
      2,
      9,
      2,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      3,
      4,
      0,
      0,
      6
    ],
    stones: [
      4,
      12,
      13,
      14
    ],
    ice: [],
    magnets: [
      5,
      24,
      3,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u767E\u5173\u7EAA\u5FF5",
    orderNo: 100,
    solution: [
      {
        from: 3,
        to: 8
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 24,
        kind: "magnet"
      },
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
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 21
      }
    ],
    seed: 108819,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 101,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      7,
      0,
      0,
      0,
      7,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u987A\u7740\u7BAD\u5934",
    orderNo: 101,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 101,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 1,
    lesson: "\u4ECE\u54EA\u8FB9\u8FDB\u90FD\u884C\uFF0C\u53EA\u80FD\u6CBF\u7BAD\u5934\u79BB\u5F00",
    intent: "\u540C\u6570\u7ECF\u8FC7\u4E00\u683C\u5355\u5411\u5730\u9762\u540E\u76F8\u78B0\uFF1B\u7BAD\u5934\u65B9\u5411\u5C31\u662F\u77ED\u8DEF\u7EBF\u65B9\u5411\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 102,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      6,
      5,
      0,
      9,
      0,
      4,
      0,
      0,
      4,
      1,
      8,
      0,
      2,
      8,
      9
    ],
    stones: [
      3,
      8,
      12
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u4FA7\u9762\u4E5F\u80FD\u8FDB",
    orderNo: 102,
    solution: [
      {
        from: 11,
        to: 7
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 118756,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 103,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      8,
      1,
      0,
      2,
      0,
      0,
      0,
      9,
      0,
      1,
      6,
      4,
      2,
      5,
      9
    ],
    stones: [
      3,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u8F6C\u5F2F\u63D0\u524D\u60F3",
    orderNo: 103,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 12,
        to: 13
      }
    ],
    seed: 191036,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 104,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      0,
      0,
      2,
      8,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u7559\u5728\u8FD9\u91CC\u7B97",
    orderNo: 104,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 6,
        to: 5
      }
    ],
    seed: 104,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 3,
    lesson: "\u5355\u5411\u683C\u4E0A\u7684\u6570\u96BE\u4EE5\u8D70\u5411\u76EE\u6807",
    intent: "\u5355\u5411\u683C\u4E0A\u7684\u6570\u96BE\u4EE5\u8D70\u5411\u76EE\u6807\uFF0C\u4F46\u5176\u4ED6\u6570\u53EF\u649E\u5165\u5B83\uFF0C\u5728\u539F\u5730\u5148\u76F8\u51CF\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 105,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      9,
      2,
      8,
      0,
      0,
      0,
      9,
      1,
      9,
      3,
      0,
      3,
      0,
      2,
      0
    ],
    stones: [
      4,
      11,
      15
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u4E00\u8DEF\u987A\u98CE",
    orderNo: 105,
    solution: [
      {
        from: 14,
        to: 13
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 2,
        to: 6
      }
    ],
    seed: 113864,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 106,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      1,
      0,
      0,
      0,
      0,
      2,
      1,
      4,
      5,
      2,
      5,
      0,
      3,
      7,
      3
    ],
    stones: [
      2,
      3,
      12
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u671D\u5411\u51B0\u5757",
    orderNo: 106,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 122792,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 107,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      0,
      8,
      9,
      1,
      4,
      8,
      3,
      0,
      7,
      0,
      1,
      9,
      6
    ],
    stones: [
      3,
      12
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      }
    ],
    arrows: [
      {
        cell: 6,
        direction: "right"
      },
      {
        cell: 7,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u95E8\u5F00\u7684\u65B9\u5411",
    orderNo: 107,
    solution: [
      {
        from: 4,
        to: 8
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      }
    ],
    seed: 337614,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 108,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      4,
      9,
      6,
      3,
      1,
      2,
      5,
      0,
      4,
      4,
      0,
      0,
      9,
      0
    ],
    stones: [
      15
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        9
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 10,
        direction: "right"
      },
      {
        cell: 11,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u6362\u4E00\u4FA7\u8FDB\u7AD9",
    orderNo: 108,
    solution: [
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 7
      }
    ],
    seed: 211919,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 6,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 109,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      5,
      0,
      0,
      1,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 0,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u7BAD\u5934\u4E5F\u62E6\u4E0D\u4F4F",
    orderNo: 109,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 109,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 2,
    lesson: "\u7BAD\u5934\u7BA1\u79FB\u52A8\uFF0C\u7BA1\u4E0D\u4F4F\u78C1\u94C1\u9694\u7A7A\u914D\u5BF9",
    intent: "\u78C1\u6570\u7AD9\u5728\u5355\u5411\u683C\u4E0A\u4ECD\u53EF\u9694\u7A7A\u5F52\u96F6\uFF1B\u7BAD\u5934\u53EA\u7EA6\u675F\u79FB\u52A8\uFF0C\u4E0D\u7EA6\u675F\u70B9\u9009\u914D\u5BF9\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 110,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      6,
      3,
      4,
      0,
      2,
      1,
      3,
      1,
      9,
      6,
      6,
      0,
      0,
      0,
      1
    ],
    stones: [
      12,
      13,
      14
    ],
    ice: [
      2
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      },
      {
        cell: 10,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u65B9\u5411\u5C0F\u5408\u594F",
    orderNo: 110,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 3,
        to: 2
      }
    ],
    seed: 134747,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 111,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      4,
      7,
      8,
      0,
      0,
      5,
      0,
      0,
      7,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      6,
      6,
      0,
      4,
      0,
      0,
      0,
      0,
      4
    ],
    stones: [
      3,
      4,
      6,
      9,
      29,
      34
    ],
    ice: [],
    magnets: [
      0,
      35,
      5,
      30
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u66F4\u5927\u7684\u7559\u767D",
    orderNo: 111,
    solution: [
      {
        from: 1,
        to: 7
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 11,
        to: 5
      },
      {
        from: 24,
        to: 30
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 30,
        kind: "magnet"
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 27,
        to: 28
      }
    ],
    seed: 127837,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 112,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      0,
      1,
      0,
      0,
      8,
      1,
      7,
      0,
      0,
      0,
      3,
      4,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      6,
      1,
      7,
      0,
      0,
      0,
      0
    ],
    stones: [
      2,
      3,
      8,
      9,
      13,
      25
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u4E09\u5904\u5C0F\u8425\u5730",
    orderNo: 112,
    solution: [
      {
        from: 6,
        to: 0
      },
      {
        from: 12,
        to: 18
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 10,
        to: 4
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 24,
        to: 30
      },
      {
        from: 30,
        to: 31
      }
    ],
    seed: 168441,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 113,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      2,
      0,
      0,
      7,
      0,
      0,
      4,
      4,
      3,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      5,
      3,
      0
    ],
    stones: [
      1,
      2,
      7,
      8,
      16,
      19,
      20,
      26,
      29,
      32
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u4E2D\u7EBF\u901A\u884C",
    orderNo: 113,
    solution: [
      {
        from: 22,
        to: 28
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 18,
        to: 12
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 33,
        to: 34
      },
      {
        from: 34,
        to: 28
      },
      {
        from: 28,
        to: 22
      }
    ],
    seed: 129855,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 114,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      0,
      6,
      5,
      8,
      2,
      6,
      8,
      6,
      4,
      9,
      0,
      7,
      0,
      0,
      0
    ],
    stones: [
      11,
      13,
      14,
      15
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5C0F\u9662\u4E00\u7B14",
    orderNo: 114,
    solution: [
      {
        from: 5,
        to: 1
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 5,
        to: 6
      },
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
        to: 6
      }
    ],
    seed: 162540,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 115,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      1,
      2,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      2,
      1,
      0,
      0,
      0,
      0,
      1,
      4,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      4,
      8,
      18,
      19,
      31
    ],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u4E24\u7AEF\u7684\u51B0",
    orderNo: 115,
    solution: [
      {
        from: 23,
        to: 17
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 30,
        to: 24
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 147711,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 116,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      6,
      0,
      0,
      7,
      1,
      2,
      9,
      0,
      2,
      2,
      0,
      0,
      1,
      8,
      2
    ],
    stones: [
      3,
      8,
      12
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "down"
      },
      {
        cell: 9,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u65B9\u5411\u5C0F\u7EC3\u4E60",
    orderNo: 116,
    solution: [
      {
        from: 7,
        to: 11
      },
      {
        from: 6,
        to: 2
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 188315,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 117,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      1,
      4,
      9,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      4,
      1
    ],
    stones: [
      1,
      2,
      7,
      8,
      9,
      10,
      20,
      26,
      27,
      29
    ],
    ice: [],
    magnets: [
      14,
      35,
      16,
      30
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5438\u8D70\u4E2D\u95F4\u90A3\u5BF9",
    orderNo: 117,
    solution: [
      {
        from: 16,
        to: 22
      },
      {
        from: 34,
        to: 28
      },
      {
        from: 28,
        to: 22
      },
      {
        from: 14,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 125972,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 118,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      9,
      0,
      0,
      0,
      2,
      8,
      2,
      0,
      0,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      4,
      0,
      0,
      2,
      0,
      0,
      3,
      0,
      0,
      0
    ],
    stones: [
      1,
      3,
      8,
      19,
      27,
      31
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u51FA\u53E3\u9519\u4F4D",
    orderNo: 118,
    solution: [
      {
        from: 23,
        to: 17
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      }
    ],
    seed: 134900,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 119,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      9,
      0,
      0,
      8,
      8,
      0,
      9,
      2,
      0,
      2,
      3,
      5,
      0,
      9,
      1
    ],
    stones: [
      2,
      3,
      6
    ],
    ice: [],
    magnets: [
      1,
      14,
      4,
      11
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u4E24\u5C9B\u5FEB\u95EA",
    orderNo: 119,
    solution: [
      {
        from: 12,
        to: 13
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 14,
        kind: "magnet"
      },
      {
        from: 4,
        to: 11,
        kind: "magnet"
      }
    ],
    seed: 127990,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 120,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      2,
      4,
      0,
      0,
      5,
      5,
      2,
      0,
      0,
      0,
      0,
      2,
      1,
      1,
      0,
      0,
      0,
      1,
      0,
      9,
      0,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      2,
      3,
      8,
      9,
      16,
      22
    ],
    ice: [
      24,
      29
    ],
    magnets: [],
    portals: [
      [
        7,
        25
      ],
      [
        10,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u5BBD\u9614\u7684\u7B54\u6848",
    orderNo: 120,
    solution: [
      {
        from: 19,
        to: 18
      },
      {
        from: 13,
        to: 19
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 18,
        to: 12
      },
      {
        from: 12,
        to: 6
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 25,
        to: 24
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 11
      },
      {
        from: 11,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 10
      },
      {
        from: 28,
        to: 29
      }
    ],
    seed: 128999,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 121,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      4,
      9,
      0,
      8,
      0,
      0,
      0,
      3,
      2,
      3,
      1,
      1,
      0,
      1,
      6
    ],
    stones: [
      3
    ],
    ice: [],
    magnets: [
      4,
      15
    ],
    portals: [
      [
        7,
        13
      ]
    ],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u8FDE\u73AF\u63A5\u529B",
    orderNo: 121,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 9
      }
    ],
    seed: 383416,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 122,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      1,
      9,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      7,
      4,
      0,
      0,
      0,
      9,
      0,
      9,
      0,
      4,
      0,
      0,
      9,
      9,
      6
    ],
    stones: [
      3,
      7,
      12,
      13,
      14,
      20
    ],
    ice: [
      24
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 11,
        direction: "up"
      },
      {
        cell: 19,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u51B0\u524D\u7684\u7BAD\u5934",
    orderNo: 122,
    solution: [
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 21,
        to: 22
      }
    ],
    seed: 162693,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 6,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 123,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      4,
      0,
      6,
      0,
      0,
      6,
      0,
      1,
      0,
      0,
      5,
      1,
      0,
      2,
      2,
      0,
      3,
      0,
      0,
      0,
      7,
      8
    ],
    stones: [
      1,
      2,
      9,
      11,
      12,
      15,
      22
    ],
    ice: [],
    magnets: [
      5,
      24
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u5F00\u8DEF\u4E0D\u7ED5\u8DEF",
    orderNo: 123,
    solution: [
      {
        from: 16,
        to: 17
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 24,
        kind: "magnet"
      }
    ],
    seed: 234973,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 6,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 124,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      2,
      9,
      3,
      1,
      5,
      0,
      0,
      3,
      8,
      1,
      0,
      6,
      1,
      9,
      0
    ],
    stones: [
      7,
      11,
      15
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5DEE\u503C\u63A5\u529B",
    orderNo: 124,
    solution: [
      {
        from: 2,
        to: 6
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 196387,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 6,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 125,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      7,
      5,
      0,
      0,
      0,
      0,
      1,
      2,
      0,
      1,
      2,
      1,
      0,
      4,
      2
    ],
    stones: [
      1,
      2,
      3,
      9,
      12,
      13,
      22
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        8,
        18
      ]
    ],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u95E8\u540E\u6362\u8F66",
    orderNo: 125,
    solution: [
      {
        from: 16,
        to: 15
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 16
      }
    ],
    seed: 134044,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 6,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 126,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      1,
      5,
      1,
      3,
      8,
      0,
      0,
      7,
      0,
      7,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      6,
      1,
      0,
      0,
      8
    ],
    stones: [
      9,
      11,
      12,
      13,
      17,
      23
    ],
    ice: [
      4,
      24
    ],
    magnets: [
      16,
      20
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u51B0\u4E0E\u78C1\u5404\u53D6\u6240\u9700",
    orderNo: 126,
    solution: [
      {
        from: 8,
        to: 7
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 7,
        to: 2
      },
      {
        from: 21,
        to: 20
      },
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20,
        kind: "magnet"
      }
    ],
    seed: 142972,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 127,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      9,
      0,
      7,
      2,
      0,
      0,
      9,
      4,
      8,
      2,
      3,
      9,
      2,
      4
    ],
    stones: [
      3
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 5,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u987A\u8DEF\u5F00\u95E8",
    orderNo: 127,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 10,
        to: 9
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      }
    ],
    seed: 159819,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 7,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 128,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      1,
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      4,
      3,
      5,
      0,
      0,
      0,
      0,
      4,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      1,
      7
    ],
    stones: [
      2,
      8,
      9,
      12,
      20,
      27
    ],
    ice: [],
    magnets: [
      6,
      35,
      13,
      30
    ],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 13,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u54EA\u4E2A\u5148\u8FC7",
    orderNo: 128,
    solution: [
      {
        from: 16,
        to: 22
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 30,
        kind: "magnet"
      },
      {
        from: 21,
        to: 15
      },
      {
        from: 34,
        to: 35
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 35,
        to: 29
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 29
      }
    ],
    seed: 144990,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 7,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 129,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      0,
      9,
      5,
      2,
      0,
      9,
      2,
      3,
      1,
      1,
      8,
      2,
      0,
      8
    ],
    stones: [
      2
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u4E00\u6B21\u8FDC\u884C",
    orderNo: 129,
    solution: [
      {
        from: 7,
        to: 6
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 169756,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 130,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      7,
      2,
      0,
      0,
      2,
      0,
      0,
      4,
      0,
      0,
      8,
      0,
      3,
      4,
      5,
      7,
      1,
      9,
      3,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [
      3,
      9,
      12,
      20,
      21,
      23
    ],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u63A5\u529B\u4E0D\u56DE\u5934",
    orderNo: 130,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 162846,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 131,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u8D70\u8FC7\u5C31\u6D88\u5931",
    orderNo: 131,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 131,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 1,
    lesson: "\u6570\u5B57\u79BB\u5F00\u8584\u6865\uFF0C\u6865\u5C31\u4F1A\u6D88\u5931",
    intent: "\u4E24\u4E2A\u540C\u6570\uFF0C\u63A8\u8350\u8DEF\u7EBF\u7A7F\u8FC7\u4E2D\u5FC3\u8584\u6865\uFF1B\u79BB\u6865\u540E\u5C55\u793A\u574D\u584C\uFF0C\u4ECD\u6709\u666E\u901A\u5730\u9762\u53EF\u7ED5\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 132,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      9,
      0,
      0,
      2,
      0,
      0,
      0,
      7
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u5728\u6865\u4E0A\u76F8\u9047",
    orderNo: 132,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 132,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 2,
    lesson: "\u6865\u4E0A\u7559\u4E0B\u975E\u96F6\u6570\u5B57\uFF0C\u6865\u5C31\u4E0D\u4F1A\u584C",
    intent: "\u4E24\u6570\u5148\u5728\u6865\u4E0A\u505A\u975E\u96F6\u76F8\u51CF\uFF0C\u6865\u4ECD\u5728\uFF1B\u7ED3\u679C\u518D\u79BB\u6865\u914D\u5BF9\uFF0C\u533A\u5206\u5360\u636E\u4E0E\u79BB\u5F00\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 133,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      8,
      2,
      0,
      0,
      9,
      5,
      7,
      0,
      7,
      3,
      8,
      0,
      1,
      9
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5148\u5408\u518D\u8FC7",
    orderNo: 133,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 157954,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 134,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      5,
      4,
      0,
      0,
      1,
      2,
      5,
      0,
      8,
      4,
      4,
      0,
      5,
      6
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u6700\u540E\u4E00\u4F4D\u8FC7\u6865",
    orderNo: 134,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 143125,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 135,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      6,
      0,
      0,
      6,
      0,
      5,
      5,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5F52\u96F6\u4E5F\u4F1A\u584C",
    orderNo: 135,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 135,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 1,
    lesson: "\u6865\u4E0A\u5F52\u96F6\uFF0C\u4E5F\u4F1A\u8BA9\u6865\u6D88\u5931",
    intent: "\u4E00\u5BF9\u5728\u6865\u4E0A\u5F52\u96F6\u4F7F\u6865\u574D\u584C\uFF0C\u53E6\u4E00\u5BF9\u5DF2\u5728\u65C1\u8FB9\u76F8\u90BB\uFF1B\u7528\u5B89\u5168\u5C40\u9762\u6559\u5B66\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 136,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      3,
      4,
      2,
      2,
      5,
      9,
      0,
      0,
      3,
      0,
      6,
      0,
      9,
      6
    ],
    stones: [
      1,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5,
      9
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u4E24\u5EA7\u6865\u5404\u4E00\u6B21",
    orderNo: 136,
    solution: [
      {
        from: 12,
        to: 8
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      }
    ],
    seed: 145143,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 137,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      4,
      0,
      8,
      0,
      0,
      9,
      7,
      2,
      0,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      6,
      2,
      6,
      0,
      0,
      0,
      9,
      2
    ],
    stones: [
      3,
      8,
      9,
      10,
      16,
      22
    ],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u51B0\u5728\u5F7C\u5CB8",
    orderNo: 137,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 597535,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 138,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      3,
      8,
      5,
      0,
      4,
      2,
      0,
      2,
      9,
      4,
      0,
      5,
      6,
      8
    ],
    stones: [
      1
    ],
    ice: [],
    magnets: [
      11,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u8DE8\u6865\u540E\u76F8\u5438",
    orderNo: 138,
    solution: [
      {
        from: 9,
        to: 8
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 186756,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 139,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      5,
      6,
      5,
      0,
      0,
      7,
      9,
      0,
      9,
      0,
      9,
      9,
      2,
      9,
      1
    ],
    stones: [
      4,
      8
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u8FC7\u6865\u5C0F\u6B65\u8D70",
    orderNo: 139,
    solution: [
      {
        from: 7,
        to: 11
      },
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
        to: 2
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      }
    ],
    seed: 164008,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 140,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      1,
      8,
      0,
      0,
      9,
      2,
      3,
      0,
      1,
      4,
      0,
      6,
      0,
      4,
      2,
      0,
      4,
      0,
      5,
      4
    ],
    stones: [
      1,
      2,
      4,
      7,
      8,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u628A\u8DEF\u7528\u5728\u6700\u540E",
    orderNo: 140,
    solution: [
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      }
    ],
    seed: 157098,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 8,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 141,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      1,
      4,
      6,
      1,
      0,
      6,
      8,
      6,
      9,
      2,
      4,
      0,
      0,
      9,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [
      5
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u6CBF\u7BAD\u5934\u8FC7\u6865",
    orderNo: 141,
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
        to: 3
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      }
    ],
    seed: 158107,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 142,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      3,
      0,
      4,
      5,
      0,
      5,
      1,
      0,
      6,
      0,
      6,
      2,
      0,
      0,
      0,
      3,
      9,
      6,
      0,
      0,
      9,
      3,
      0,
      0,
      0
    ],
    stones: [
      4,
      9,
      14,
      18,
      19,
      23
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 13,
        door: 7
      }
    ],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u53BB\u7A0B\u6865\uFF0C\u56DE\u7A0B\u95E8",
    orderNo: 142,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 17,
        to: 22
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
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
        from: 6,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 20,
        to: 21
      }
    ],
    seed: 182873,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 143,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      1,
      2,
      2,
      0,
      0,
      3,
      6,
      2,
      4,
      0,
      0,
      8,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      3,
      5,
      4
    ],
    stones: [
      1,
      2,
      6,
      16,
      17,
      19
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        21
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u6865\u65AD\u4E5F\u80FD\u56DE\u6765",
    orderNo: 143,
    solution: [
      {
        from: 8,
        to: 13
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      }
    ],
    seed: 207639,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 144,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      3,
      4,
      6,
      5,
      2,
      5,
      1,
      6,
      0,
      7,
      7,
      0,
      3,
      9,
      2
    ],
    stones: [
      12
    ],
    ice: [],
    magnets: [
      5,
      10
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u78C1\u94C1\u8F7B\u8F7B\u78B0",
    orderNo: 144,
    solution: [
      {
        from: 8,
        to: 9
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 169053,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 145,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      9,
      1,
      6,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      8,
      3,
      9,
      2,
      7
    ],
    stones: [
      5,
      7,
      8,
      15,
      17,
      19
    ],
    ice: [
      4,
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u6865\u5934\u7B49\u7B54\u6848",
    orderNo: 145,
    solution: [
      {
        from: 11,
        to: 6
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 6,
        to: 1
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      },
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 154224,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 146,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      2,
      0,
      0,
      1,
      9,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u6865\u4E0A\u7684\u78C1\u94C1",
    orderNo: 146,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 146,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 2,
    lesson: "\u5148\u5728\u78C1\u94C1\u4E0A\u505A\u51CF\u6CD5\uFF0C\u518D\u9694\u7A7A\u6D88\u6865",
    intent: "\u78C1\u94C1\u4F4D\u4E8E\u8584\u6865\uFF1B\u5148\u8BA9\u666E\u901A\u6570\u5229\u7528\u6865\u4E0A\u843D\u70B9\u8FD0\u7B97\uFF0C\u6700\u540E\u624D\u8FDC\u7A0B\u6D88\u78C1\u4F7F\u6865\u584C\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 147,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      0,
      7,
      0,
      3,
      0,
      0,
      1,
      2,
      0,
      1,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      8,
      0,
      0,
      2,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      3,
      0,
      8
    ],
    stones: [
      2,
      4,
      10,
      14,
      15,
      19,
      20,
      22,
      28,
      32
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        13,
        34
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      8,
      26
    ],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u7559\u4E0B\u4E00\u6761\u901A\u8DEF",
    orderNo: 147,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 29,
        to: 35
      },
      {
        from: 0,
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
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 3
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 34,
        to: 35
      }
    ],
    seed: 156242,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 148,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      5,
      6,
      0,
      0,
      9,
      0,
      0,
      2,
      9,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      3,
      0,
      5,
      3,
      4,
      0,
      5,
      4
    ],
    stones: [
      3,
      4,
      10,
      11,
      12,
      16
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "down"
      }
    ],
    bridges: [
      18
    ],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u5148\u5F00\u518D\u8FC7",
    orderNo: 148,
    solution: [
      {
        from: 17,
        to: 22
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 20
      }
    ],
    seed: 157251,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 149,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      5,
      6,
      0,
      1,
      8,
      7,
      1,
      6,
      1,
      0,
      8,
      8,
      9,
      4,
      2
    ],
    stones: [
      0
    ],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      10
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u8FD1\u5904\u5C31\u80FD\u6D88",
    orderNo: 149,
    solution: [
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 182017,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 7,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 150,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      2,
      0,
      0,
      7,
      7,
      0,
      5,
      7,
      0,
      0,
      0,
      0,
      0,
      7,
      0,
      7,
      5,
      0,
      3,
      3,
      0,
      2,
      0,
      0,
      9,
      4,
      0,
      4,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      2,
      5,
      10,
      14,
      17,
      20,
      22,
      31,
      32
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 9,
        door: 26
      }
    ],
    arrows: [],
    bridges: [
      8
    ],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u6362\u8DEF\u7684\u827A\u672F",
    orderNo: 150,
    solution: [
      {
        from: 3,
        to: 4
      },
      {
        from: 7,
        to: 13
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 30,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 0,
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
        from: 8,
        to: 9
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 27
      },
      {
        from: 9,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      }
    ],
    seed: 175107,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 8,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 151,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      0,
      0,
      0,
      0,
      4,
      0,
      8,
      5,
      6,
      8,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      9,
      0,
      8,
      0,
      0,
      4,
      0,
      0,
      5,
      5,
      0
    ],
    stones: [
      1,
      4,
      6,
      11,
      13,
      14
    ],
    ice: [],
    magnets: [
      0,
      34,
      5,
      30,
      8,
      27,
      10,
      25
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u5927\u76D8\u56DB\u8FDE",
    orderNo: 151,
    solution: [
      {
        from: 34,
        to: 35
      },
      {
        from: 20,
        to: 26
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 26,
        to: 25
      },
      {
        from: 19,
        to: 25
      },
      {
        from: 33,
        to: 27
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 0,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 30,
        kind: "magnet"
      },
      {
        from: 8,
        to: 27,
        kind: "magnet"
      },
      {
        from: 10,
        to: 25,
        kind: "magnet"
      }
    ],
    seed: 160278,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 152,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      2,
      9,
      0,
      1,
      5,
      4,
      0,
      5,
      9,
      3,
      5,
      1,
      5,
      0,
      9
    ],
    stones: [
      3
    ],
    ice: [
      5
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u51B0\u662F\u8BA1\u7B97\u53F0",
    orderNo: 152,
    solution: [
      {
        from: 15,
        to: 14
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 10,
        to: 9
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      }
    ],
    seed: 192963,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 153,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      3,
      0,
      4,
      2,
      1,
      0,
      0,
      0,
      2,
      4,
      0,
      0,
      8,
      3,
      1,
      8,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      7,
      11,
      12,
      17,
      20,
      21,
      23
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        8
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u4F20\u9001\u53EA\u4E3A\u8F6C\u8EAB",
    orderNo: 153,
    solution: [
      {
        from: 13,
        to: 18
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 8,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 209810,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 154,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      1,
      7,
      6,
      0,
      7,
      1,
      0,
      2,
      3,
      7,
      4,
      0,
      7,
      2,
      6
    ],
    stones: [
      12
    ],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u78C1\u94C1\u5F53\u5E95\u5EA7",
    orderNo: 154,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 242495,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 155,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      8,
      0,
      4,
      0,
      0,
      0,
      9,
      2,
      7,
      6,
      7,
      9,
      1,
      5,
      3
    ],
    stones: [
      2
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5F00\u5173\u987A\u8DEF\u8E29",
    orderNo: 155,
    solution: [
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      }
    ],
    seed: 227666,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 156,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      3,
      8,
      3,
      0,
      0,
      9,
      0,
      3,
      4,
      0,
      0,
      9,
      2,
      4,
      0,
      0,
      0,
      0,
      5,
      4,
      0,
      0,
      0,
      9,
      7
    ],
    stones: [
      3,
      9,
      10,
      14,
      16,
      17
    ],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "down"
      },
      {
        cell: 18,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u53CD\u5411\u770B\u7BAD\u5934",
    orderNo: 156,
    solution: [
      {
        from: 7,
        to: 6
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 6,
        to: 1
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 7,
        to: 2
      },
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
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 165323,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 157,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      2,
      9,
      7,
      2,
      9,
      0,
      0,
      3,
      1,
      9,
      0,
      3,
      8,
      1,
      9
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [
      5
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5148\u5728\u6865\u4E0A\u7B97",
    orderNo: 157,
    solution: [
      {
        from: 8,
        to: 12
      },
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
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      }
    ],
    seed: 198008,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 158,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      2,
      1,
      8,
      7,
      4,
      5,
      0,
      0,
      0,
      0,
      6,
      0,
      7,
      0,
      3,
      0,
      9,
      1,
      0,
      0,
      0,
      0,
      0,
      6,
      3
    ],
    stones: [
      7,
      9,
      15,
      20,
      21
    ],
    ice: [
      24
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ],
      [
        8,
        22
      ]
    ],
    gates: [
      {
        switch: 19,
        door: 13
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u4E24\u4E2A\u51FA\u53E3\u4E24\u79CD\u7528\u6CD5",
    orderNo: 158,
    solution: [
      {
        from: 12,
        to: 11
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 214855,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 159,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      2,
      7,
      6,
      8,
      1,
      5,
      1,
      1,
      2,
      0,
      0,
      7,
      0,
      7,
      9
    ],
    stones: [
      13
    ],
    ice: [
      5
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u5C0F\u8303\u56F4\u6536\u675F",
    orderNo: 159,
    solution: [
      {
        from: 15,
        to: 11
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 6
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 3,
        to: 2
      },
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
        to: 6
      },
      {
        from: 6,
        to: 5
      }
    ],
    seed: 247540,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 160,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      9,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      3,
      0,
      5,
      0,
      5,
      0,
      0,
      2,
      7,
      4,
      0,
      0,
      0,
      1
    ],
    stones: [
      1,
      4,
      18,
      19,
      27,
      34
    ],
    ice: [],
    magnets: [
      22,
      35,
      31,
      30
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u5C11\u8D70\u7684\u90A3\u6761\u8DEF",
    orderNo: 160,
    solution: [
      {
        from: 22,
        to: 23
      },
      {
        from: 31,
        to: 32
      },
      {
        from: 24,
        to: 30
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      },
      {
        from: 32,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 169359,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 161,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      9,
      8,
      1,
      0,
      8,
      0,
      2,
      4,
      1,
      4,
      8,
      9,
      8,
      0,
      5,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      4,
      16,
      17,
      18,
      20,
      24
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u56DE\u671B\u521D\u5FC3",
    orderNo: 161,
    solution: [
      {
        from: 13,
        to: 14
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 14,
        to: 9
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 202044,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 162,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      3,
      6,
      4,
      8,
      0,
      6,
      7,
      6,
      4,
      8,
      1,
      9,
      8,
      7,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      4,
      14,
      18,
      20,
      21,
      22
    ],
    ice: [
      0
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u89D2\u843D\u91CC\u7684\u51B0",
    orderNo: 162,
    solution: [
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 13,
        to: 8
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 6,
        to: 1
      },
      {
        from: 1,
        to: 0
      }
    ],
    seed: 203053,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 163,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      2,
      8,
      9,
      7,
      3,
      0,
      1,
      0,
      0,
      8,
      9,
      5,
      0,
      8,
      0,
      0,
      7,
      5,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    stones: [
      6,
      13,
      15,
      16,
      19,
      21,
      23
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u4E00\u77F3\u4E24\u79CD\u8D70\u6CD5",
    orderNo: 163,
    solution: [
      {
        from: 4,
        to: 9
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 14,
        to: 9
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 2,
        to: 7
      },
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
        to: 7
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 12,
        to: 11
      }
    ],
    seed: 188224,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 164,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      8,
      9,
      7,
      0,
      6,
      7,
      1,
      9,
      0,
      4,
      0,
      0,
      9,
      0,
      8,
      0,
      0,
      0,
      0,
      1,
      2,
      4,
      0,
      0
    ],
    stones: [
      4,
      9,
      14,
      16,
      17,
      18
    ],
    ice: [],
    magnets: [
      1,
      13
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u5C0F\u78C1\u529B\u5DE5\u574A",
    orderNo: 164,
    solution: [
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 11
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 1,
        to: 11,
        kind: "magnet"
      }
    ],
    seed: 181314,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 165,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      7,
      9,
      5,
      0,
      5,
      1,
      9,
      6,
      9,
      9,
      6,
      0,
      0,
      0,
      9
    ],
    stones: [
      12,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5,
      10
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u4E24\u6865\u77ED\u6B4C",
    orderNo: 165,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 6,
        to: 2
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 277351,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 166,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      0,
      6,
      9,
      0,
      0,
      2,
      9,
      4,
      3,
      0,
      0,
      7,
      0,
      4,
      0,
      1,
      6,
      3,
      5,
      0,
      0,
      9,
      0,
      0
    ],
    stones: [
      4,
      5,
      10,
      15,
      20,
      23
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        11
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u62D0\u89D2\u4F20\u9001",
    orderNo: 166,
    solution: [
      {
        from: 22,
        to: 21
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 2
      }
    ],
    seed: 222927,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 167,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      0,
      9,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      5,
      9,
      4,
      4,
      0,
      2,
      7,
      9,
      0,
      0,
      3,
      9,
      3,
      1,
      9
    ],
    stones: [
      2,
      3,
      4,
      8,
      14,
      19
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u95E8\u5F00\u5373\u76F8\u9022",
    orderNo: 167,
    solution: [
      {
        from: 12,
        to: 13
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 17
      },
      {
        from: 17,
        to: 22
      }
    ],
    seed: 279369,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 168,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      0,
      1,
      0,
      0,
      0,
      1,
      9,
      1,
      0,
      0,
      0,
      1,
      0,
      6,
      9,
      6,
      2,
      1,
      6,
      8,
      0,
      0,
      2,
      9,
      0
    ],
    stones: [
      0,
      2,
      8,
      10,
      21,
      24
    ],
    ice: [],
    magnets: [
      6,
      18
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "right"
      },
      {
        cell: 11,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u628A\u78C1\u6027\u7559\u5230\u6700\u540E",
    orderNo: 168,
    solution: [
      {
        from: 13,
        to: 12
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 12,
        to: 17
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 6,
        to: 18,
        kind: "magnet"
      }
    ],
    seed: 272459,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 169,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      7,
      3,
      9,
      0,
      9,
      0,
      5,
      3,
      0,
      0,
      9,
      2,
      9,
      0,
      2,
      0,
      5,
      0,
      0,
      0,
      2,
      6,
      0,
      0
    ],
    stones: [
      4,
      9,
      10,
      14,
      18,
      20
    ],
    ice: [
      12
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      6
    ],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u51B0\u6865\u5C0F\u54C1",
    orderNo: 169,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 17,
        to: 22
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 16,
        to: 21
      }
    ],
    seed: 225954,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 170,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      1,
      2,
      3,
      0,
      6,
      0,
      0,
      2,
      8,
      7,
      1,
      0,
      0,
      1,
      9,
      0,
      5,
      9,
      0,
      0,
      1,
      6,
      8,
      0
    ],
    stones: [
      4,
      12,
      13,
      19,
      24
    ],
    ice: [
      8
    ],
    magnets: [
      5,
      18
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u65B9\u5BF8\u6709\u7B54\u6848",
    orderNo: 170,
    solution: [
      {
        from: 11,
        to: 16
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 14,
        to: 9
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 18,
        kind: "magnet"
      },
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
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 10,
        to: 15
      }
    ],
    seed: 195287,
    chapter: "\u5DEE\u503C\u8FF7\u9635",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 171,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      2,
      6,
      5,
      3,
      0,
      0,
      0,
      3,
      1,
      0,
      0,
      0,
      0,
      0,
      9,
      8,
      0,
      0,
      9,
      3,
      6,
      0,
      1,
      5
    ],
    stones: [
      5,
      6,
      10,
      13,
      17,
      18
    ],
    ice: [
      4,
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u4E24\u8FB9\u5404\u81EA\u5F00\u5DE5",
    orderNo: 171,
    solution: [
      {
        from: 9,
        to: 14
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 3
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 15,
        to: 20
      },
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 204215,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 172,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      3,
      0,
      0,
      0,
      0,
      5,
      4,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      5,
      3,
      0,
      0,
      4,
      0,
      5,
      0,
      0,
      5,
      3,
      0,
      0,
      4,
      0,
      3,
      4,
      0
    ],
    stones: [
      2,
      8,
      9,
      14,
      16,
      20,
      23,
      26,
      30,
      32
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        13,
        15
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u4E00\u8D9F\u642C\u4E00\u4E2A\u7B54\u6848",
    orderNo: 172,
    solution: [
      {
        from: 22,
        to: 21
      },
      {
        from: 31,
        to: 25
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 18
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 25,
        to: 19
      },
      {
        from: 19,
        to: 13
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 33,
        to: 34
      },
      {
        from: 34,
        to: 28
      }
    ],
    seed: 181467,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 8,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 173,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      7,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      7,
      0,
      7,
      8,
      3,
      6,
      5,
      1,
      2,
      8
    ],
    stones: [
      3,
      9,
      10,
      11,
      12,
      14
    ],
    ice: [],
    magnets: [
      0,
      24,
      18,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 8,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u5F00\u95E8\u6570\u522B\u6025\u7740\u6D88",
    orderNo: 173,
    solution: [
      {
        from: 17,
        to: 16
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 24,
        kind: "magnet"
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      }
    ],
    seed: 214152,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 174,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      4,
      3,
      9,
      8,
      0,
      1,
      5,
      0,
      1,
      0,
      9,
      1,
      5,
      9,
      0,
      3,
      4,
      0,
      0,
      0,
      8,
      0,
      0,
      0,
      0
    ],
    stones: [
      4,
      9,
      14,
      17,
      18,
      21
    ],
    ice: [],
    magnets: [
      0,
      12,
      1,
      10,
      2,
      11
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u78C1\u529B\u534F\u594F",
    orderNo: 174,
    solution: [
      {
        from: 8,
        to: 7
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 7,
        to: 2
      },
      {
        from: 0,
        to: 12,
        kind: "magnet"
      },
      {
        from: 1,
        to: 10,
        kind: "magnet"
      },
      {
        from: 2,
        to: 11,
        kind: "magnet"
      }
    ],
    seed: 246837,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 8,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 175,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      1,
      4,
      0,
      0,
      4,
      4,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      1,
      0,
      0,
      0,
      2,
      8,
      1,
      0,
      0,
      0,
      7,
      3,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      2,
      3,
      8,
      9,
      16,
      22
    ],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 1,
        direction: "down"
      },
      {
        cell: 4,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u5165\u53E3\u5148\u505A\u51CF\u6CD5",
    orderNo: 175,
    solution: [
      {
        from: 12,
        to: 6
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 18,
        to: 12
      },
      {
        from: 12,
        to: 6
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 11
      },
      {
        from: 11,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 208251,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 8,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 176,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      2,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      3,
      4,
      0,
      7,
      9,
      4,
      0,
      0,
      6,
      4,
      3,
      5,
      0,
      5,
      9
    ],
    stones: [
      2,
      3,
      4,
      9,
      12,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 8,
        door: 17
      }
    ],
    arrows: [],
    bridges: [
      7
    ],
    optimalSteps: 18,
    twoStarMax: 20,
    title: "\u7559\u6865\u7ED9\u8C01",
    orderNo: 176,
    solution: [
      {
        from: 1,
        to: 6
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      }
    ],
    seed: 193422,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 9,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 18,
    optimalProven: false
  },
  {
    id: 177,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      0,
      1,
      0,
      0,
      4,
      9,
      2,
      0,
      3,
      1,
      9,
      4,
      1,
      8,
      9,
      0,
      0,
      6,
      9,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      3,
      4,
      8,
      16,
      17,
      20
    ],
    ice: [
      18
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 12,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u4E00\u6761\u76F4\u89C2\u8DEF\u7EBF",
    orderNo: 177,
    solution: [
      {
        from: 6,
        to: 11
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 19,
        to: 18
      }
    ],
    seed: 202350,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 178,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      9,
      0,
      3,
      0,
      0,
      4,
      2,
      2,
      0,
      5,
      0,
      4,
      1,
      2,
      9,
      0,
      0,
      2,
      3,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      1,
      8,
      15,
      16,
      27,
      31
    ],
    ice: [],
    magnets: [
      17,
      35,
      21,
      30
    ],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      29,
      22
    ],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u4E24\u6B21\u8FC7\u7AD9",
    orderNo: 178,
    solution: [
      {
        from: 17,
        to: 23
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 30,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 14,
        to: 20
      },
      {
        from: 26,
        to: 20
      },
      {
        from: 29,
        to: 28
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 20,
        to: 19
      },
      {
        from: 19,
        to: 13
      },
      {
        from: 7,
        to: 13
      }
    ],
    seed: 211278,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 179,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      6,
      7,
      9,
      3,
      6,
      1,
      9,
      6,
      5,
      0,
      9,
      0,
      0,
      0,
      3,
      2,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0
    ],
    stones: [
      12,
      13,
      14,
      17,
      18,
      21
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u65B9\u5BF8\u4E4B\u95F4",
    orderNo: 179,
    solution: [
      {
        from: 15,
        to: 10
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 8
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
        from: 2,
        to: 1
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 5
      }
    ],
    seed: 196449,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 9,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 180,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      1,
      2,
      0,
      2,
      9,
      0,
      0,
      1,
      0,
      0,
      2,
      6,
      0,
      0,
      3,
      2,
      0,
      0,
      6,
      0,
      7,
      4,
      4,
      3,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      3,
      6,
      7,
      18,
      20,
      27
    ],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        9,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 19,
    twoStarMax: 21,
    title: "\u7A7A\u95F4\u6307\u6325\u5BB6",
    orderNo: 180,
    solution: [
      {
        from: 22,
        to: 23
      },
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
        from: 16,
        to: 15
      },
      {
        from: 2,
        to: 8
      },
      {
        from: 21,
        to: 15
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 19,
        to: 25
      },
      {
        from: 10,
        to: 9
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 8,
        to: 14
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 609246,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 10,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 19,
    optimalProven: false
  },
  {
    id: 181,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      9,
      1,
      7,
      1,
      8,
      3,
      9,
      2,
      9,
      0,
      9,
      0,
      8,
      1,
      0,
      0,
      0,
      2,
      6,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      10,
      15,
      16,
      17,
      23,
      24
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u5F52\u96F6\u5F88\u7B80\u5355",
    orderNo: 181,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      }
    ],
    seed: 238062,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 182,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      9,
      0,
      0,
      0,
      5,
      6,
      2,
      5,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      7,
      8,
      7,
      8,
      3,
      0,
      0,
      1,
      1,
      0,
      8,
      0
    ],
    stones: [
      1,
      11,
      13,
      18,
      20,
      30
    ],
    ice: [],
    magnets: [
      0,
      34,
      5,
      31,
      7,
      28,
      10,
      25
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u5927\u76D8\u5C0F\u9B54\u672F",
    orderNo: 182,
    solution: [
      {
        from: 32,
        to: 33
      },
      {
        from: 26,
        to: 32
      },
      {
        from: 32,
        to: 31
      },
      {
        from: 33,
        to: 34
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 19,
        to: 25
      },
      {
        from: 27,
        to: 28
      },
      {
        from: 4,
        to: 10
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 0,
        to: 34,
        kind: "magnet"
      },
      {
        from: 5,
        to: 31,
        kind: "magnet"
      },
      {
        from: 7,
        to: 28,
        kind: "magnet"
      },
      {
        from: 10,
        to: 25,
        kind: "magnet"
      }
    ],
    seed: 199476,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 183,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      0,
      0,
      3,
      5,
      4,
      6,
      0,
      4,
      0,
      4,
      8,
      5,
      0,
      3,
      2,
      0,
      8,
      1,
      6,
      4,
      0,
      0,
      0,
      1,
      0
    ],
    stones: [
      0,
      1,
      15,
      20,
      21
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        8,
        22
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 14,
        direction: "up"
      },
      {
        cell: 7,
        direction: "right"
      }
    ],
    bridges: [
      12
    ],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u4E0D\u8D70\u56DE\u5934\u8DEF",
    orderNo: 183,
    solution: [
      {
        from: 4,
        to: 9
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      }
    ],
    seed: 691463,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 184,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      6,
      2,
      9,
      0,
      9,
      1,
      7,
      4,
      0,
      0,
      9,
      1,
      1,
      0,
      3,
      7,
      7,
      9,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      4,
      9,
      14,
      19,
      20,
      21
    ],
    ice: [
      6
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u7ED9\u51B0\u9001\u793C",
    orderNo: 184,
    solution: [
      {
        from: 15,
        to: 10
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 12,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 7,
        to: 6
      }
    ],
    seed: 296522,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 185,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2,
      0,
      7,
      0,
      4,
      5,
      8,
      8,
      5,
      6,
      3,
      2,
      0,
      0,
      3,
      8
    ],
    stones: [
      1,
      2,
      3,
      4,
      12,
      21,
      22
    ],
    ice: [],
    magnets: [
      5,
      24,
      17,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u4E24\u79CD\u6E05\u573A\u65B9\u5F0F",
    orderNo: 185,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 24,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      }
    ],
    seed: 202503,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 186,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      5,
      6,
      9,
      0,
      4,
      7,
      8,
      7,
      0,
      9,
      8,
      9,
      0,
      0,
      5,
      9,
      0,
      0,
      0,
      8,
      5,
      0
    ],
    stones: [
      1,
      11,
      15,
      16,
      19,
      21,
      24
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      6
    ],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u6865\u4E0A\u7684\u6700\u540E\u4E00\u6B65",
    orderNo: 186,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 12,
        to: 17
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 12,
        to: 17
      },
      {
        from: 17,
        to: 22
      }
    ],
    seed: 211431,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 187,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      3,
      2,
      9,
      5,
      8,
      0,
      6,
      0,
      3,
      9,
      0,
      0,
      2,
      5,
      3,
      0,
      0,
      8,
      7,
      0,
      0,
      0,
      5,
      0
    ],
    stones: [
      11,
      16,
      20,
      21,
      22,
      24
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        17
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u4E00\u6B21\u65C5\u884C",
    orderNo: 187,
    solution: [
      {
        from: 9,
        to: 8
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 18,
        to: 13
      }
    ],
    seed: 196602,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 188,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      4,
      3,
      9,
      2,
      6,
      7,
      2,
      0,
      8,
      9,
      0,
      0,
      1,
      2,
      1,
      0,
      0,
      4,
      7,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      10,
      11,
      15,
      16,
      20,
      21
    ],
    ice: [
      4,
      24
    ],
    magnets: [
      12,
      0,
      9,
      18
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "right"
      },
      {
        cell: 18,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u51B0\u78C1\u8F6E\u821E",
    orderNo: 188,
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 12,
        kind: "magnet"
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 205530,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 189,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      2,
      9,
      0,
      0,
      0,
      2,
      7,
      1,
      0,
      0,
      9,
      9,
      4,
      1,
      3,
      0,
      2,
      6,
      0,
      9,
      0,
      9,
      0,
      0
    ],
    stones: [
      3,
      5,
      9,
      16,
      19,
      21
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u7B2C\u4E00\u6B21\u7684\u611F\u89C9",
    orderNo: 189,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 22,
        to: 17
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 12
      }
    ],
    seed: 198620,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 9,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 190,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      0,
      0,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      4,
      2,
      0,
      0,
      2,
      0,
      5,
      5,
      0,
      0,
      3,
      0,
      0,
      4,
      6,
      7,
      0,
      0,
      6,
      7
    ],
    stones: [
      1,
      4,
      14,
      18,
      21,
      24
    ],
    ice: [],
    magnets: [
      29,
      35,
      26,
      30
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      29,
      26
    ],
    optimalSteps: 18,
    twoStarMax: 20,
    title: "\u6700\u540E\u4E00\u573A\u70ED\u8EAB",
    orderNo: 190,
    solution: [
      {
        from: 20,
        to: 19
      },
      {
        from: 19,
        to: 13
      },
      {
        from: 34,
        to: 35
      },
      {
        from: 31,
        to: 30
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 278819,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 10,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 18,
    optimalProven: false
  },
  {
    id: 191,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      2,
      3,
      9,
      0,
      8,
      8,
      6,
      0,
      5,
      4,
      1,
      9,
      4,
      1,
      8,
      0,
      1,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0
    ],
    stones: [
      3,
      17,
      18,
      19,
      21,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u56DE\u671B\u8D77\u70B9",
    orderNo: 191,
    solution: [
      {
        from: 20,
        to: 15
      },
      {
        from: 12,
        to: 7
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 13,
        to: 8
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
        from: 11,
        to: 6
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 5
      }
    ],
    seed: 279828,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7B97\u4E24\u4E09\u6B65\uFF0C\u518D\u9009\u62E9\u4ECE\u54EA\u4E00\u7EC4\u5F00\u59CB\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 192,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      2,
      2,
      3,
      0,
      2,
      0,
      9,
      8,
      0,
      0,
      0,
      7,
      9,
      1,
      0,
      5,
      6,
      0,
      6,
      0,
      0,
      0,
      8,
      1
    ],
    stones: [
      4,
      6,
      9,
      10,
      11,
      15,
      22
    ],
    ice: [
      12
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u66FE\u7ECF\u7684\u62D0\u5F2F",
    orderNo: 192,
    solution: [
      {
        from: 23,
        to: 18
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 17,
        to: 12
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 3,
        to: 8
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 8,
        to: 7
      },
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
        to: 7
      },
      {
        from: 7,
        to: 12
      }
    ],
    seed: 225404,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 193,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      2,
      9,
      2,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      5,
      3,
      5,
      9,
      0,
      0,
      1,
      2,
      0,
      8
    ],
    stones: [
      5,
      9,
      10,
      12,
      13,
      19
    ],
    ice: [],
    magnets: [
      3,
      15,
      16,
      18
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u9694\u7A7A\u7684\u7B54\u6848",
    orderNo: 193,
    solution: [
      {
        from: 22,
        to: 23
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 23,
        to: 18
      },
      {
        from: 8,
        to: 3
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 3,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 16,
        to: 18,
        kind: "magnet"
      }
    ],
    seed: 226413,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 194,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      3,
      6,
      7,
      8,
      0,
      0,
      8,
      0,
      1,
      2,
      6,
      3,
      1,
      3,
      1,
      0,
      2,
      0,
      5,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      20,
      21,
      22,
      23,
      24
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ],
      [
        8,
        16
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 19,
        direction: "up"
      },
      {
        cell: 17,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u8D70\u5F97\u66F4\u806A\u660E",
    orderNo: 194,
    solution: [
      {
        from: 10,
        to: 5
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 17,
        to: 12
      }
    ],
    seed: 227422,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C",
    intent: "\u9012\u8FDB\u5173\uFF1A\u7559\u51FA\u4F20\u9001\u51FA\u53E3\uFF0C\u89C4\u5212\u4E24\u7AEF\u7684\u5DEE\u503C\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 195,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      0,
      0,
      3,
      0,
      4,
      9,
      9,
      2,
      1,
      3,
      5,
      9,
      4,
      7,
      9
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u5F00\u95E8\u89C1\u96F6",
    orderNo: 195,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 12,
        to: 8
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 10,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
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
        to: 6
      }
    ],
    seed: 458082,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F",
    intent: "\u5DE9\u56FA\u5173\uFF1A\u7559\u51FA\u5F00\u95E8\u7684\u6570\u5B57\uFF0C\u518D\u89C4\u5212\u5F52\u96F6\u987A\u5E8F\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 196,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      4,
      4,
      0,
      0,
      9,
      1,
      5,
      0,
      0,
      0,
      2,
      3,
      0,
      9,
      3,
      1,
      1,
      0,
      1,
      0,
      9,
      2,
      0,
      0,
      8
    ],
    stones: [
      2,
      3,
      17,
      22,
      23
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 8,
        door: 12
      }
    ],
    arrows: [],
    bridges: [
      7
    ],
    optimalSteps: 19,
    twoStarMax: 21,
    title: "\u8DEF\u7559\u7ED9\u7B54\u6848",
    orderNo: 196,
    solution: [
      {
        from: 4,
        to: 9
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 19,
        to: 18
      },
      {
        from: 18,
        to: 13
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 11
      },
      {
        from: 11,
        to: 16
      }
    ],
    seed: 205683,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u5B89\u6392\u4E24\u5CB8\u7684\u6570\u5B57\uFF0C\u518D\u51B3\u5B9A\u4F55\u65F6\u79BB\u6865\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 19,
    optimalProven: false
  },
  {
    id: 197,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      0,
      7,
      2,
      9,
      7,
      2,
      6,
      0,
      5,
      9,
      1,
      0,
      8,
      0,
      2,
      6,
      0,
      1,
      0,
      0,
      1,
      0,
      0,
      0
    ],
    stones: [
      14,
      19,
      20,
      22,
      23,
      24
    ],
    ice: [
      3,
      18
    ],
    magnets: [],
    portals: [
      [
        1,
        17
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u518D\u9001\u4E00\u5757\u51B0",
    orderNo: 197,
    solution: [
      {
        from: 11,
        to: 12
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 16,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 1
      },
      {
        from: 17,
        to: 18
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 214611,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57",
    intent: "\u9012\u8FDB\u5173\uFF1A\u5148\u7ED9\u51B0\u6676\u914D\u597D\u5DEE\u503C\uFF0C\u7559\u610F\u6700\u540E\u4E00\u7EC4\u6570\u5B57\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 198,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      0,
      0,
      0,
      0,
      6,
      1,
      0,
      0,
      0,
      0,
      2,
      2,
      5,
      0,
      0,
      0,
      4,
      6,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      1,
      0,
      0,
      6,
      0,
      8,
      4,
      1,
      0,
      6
    ],
    stones: [
      1,
      4,
      16,
      19,
      27,
      34
    ],
    ice: [],
    magnets: [
      29,
      35,
      17,
      31
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 17,
    twoStarMax: 19,
    title: "\u5168\u76D8\u76F8\u4E92\u7167\u5E94",
    orderNo: 198,
    solution: [
      {
        from: 18,
        to: 24
      },
      {
        from: 31,
        to: 30
      },
      {
        from: 24,
        to: 30
      },
      {
        from: 29,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 30,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      },
      {
        from: 32,
        to: 33
      }
    ],
    seed: 231458,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 17,
    optimalProven: false
  },
  {
    id: 199,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      5,
      1,
      9,
      0,
      9,
      6,
      9,
      0,
      0,
      0,
      1,
      4,
      0,
      0,
      2,
      9,
      8,
      0,
      0,
      9,
      4,
      3,
      0,
      0
    ],
    stones: [
      4,
      8,
      9,
      13,
      18,
      23
    ],
    ice: [],
    magnets: [
      0,
      6,
      2,
      11
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u6700\u540E\u4E00\u58F0\u8F7B\u54CD",
    orderNo: 199,
    solution: [
      {
        from: 11,
        to: 10
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 17,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 7,
        to: 2
      },
      {
        from: 12,
        to: 11
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 11,
        kind: "magnet"
      },
      {
        from: 2,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 272062,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 9,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u9012\u8FDB\u5173\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 200,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      3,
      7,
      6,
      0,
      9,
      4,
      0,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      1,
      1,
      5,
      7,
      0,
      0,
      0,
      1,
      8,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      4
    ],
    stones: [
      4,
      12,
      13,
      19,
      21,
      29
    ],
    ice: [],
    magnets: [
      6,
      35,
      34,
      18
    ],
    portals: [
      [
        8,
        27
      ],
      [
        10,
        25
      ]
    ],
    gates: [
      {
        switch: 7,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 20,
    twoStarMax: 22,
    title: "\u4E07\u7269\u5F52\u96F6",
    orderNo: 200,
    solution: [
      {
        from: 18,
        to: 24
      },
      {
        from: 34,
        to: 28
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 35,
        kind: "magnet"
      },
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
        to: 3
      },
      {
        from: 3,
        to: 9
      },
      {
        from: 9,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 8
      },
      {
        from: 27,
        to: 28
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      },
      {
        from: 28,
        to: 24,
        kind: "magnet"
      }
    ],
    seed: 296828,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 10,
    lesson: "\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9",
    intent: "\u7AE0\u672B\u6311\u6218\uFF1A\u78C1\u94C1\u5148\u8C03\u6570\uFF0C\u518D\u5224\u65AD\u4F55\u65F6\u914D\u5BF9\u3002\u6570\u5B57\u62C6\u5206\u4E0E\u9519\u4F4D\u6446\u653E\u589E\u52A0\u987A\u5E8F\u9009\u62E9\uFF0C\u5173\u95ED\u95F2\u7F6E\u7ED5\u884C\u53E3\u3002",
    referenceSteps: 20,
    optimalProven: false
  }
];

// packages/core/levels-original.json
var levels_original_default = [
  {
    id: 1,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      1,
      1,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u78B0\u4E00\u4E0B",
    orderNo: 1,
    solution: [
      {
        from: 0,
        to: 1
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u76F8\u540C\u6570\u5B57\u78B0\u5728\u4E00\u8D77\uFF0C\u5C31\u4F1A\u5F52\u96F6",
    intent: "\u76F8\u90BB\u4E24\u4E2A 1\uFF1B\u53EA\u6559\u540C\u6570\u76F8\u78B0\u5F52\u96F6\uFF0C\u9996\u5C40\u4E00\u6B21\u64CD\u4F5C\u5B8C\u6210\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 2,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      2,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8D70\u8FD1\u4E00\u70B9",
    orderNo: 2,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u5148\u8D70\u8FDB\u7A7A\u683C\uFF0C\u518D\u4E0E\u540C\u6570\u76F8\u78B0",
    intent: "\u4E24\u4E2A 2 \u4F4D\u4E8E\u5BF9\u89D2\uFF1B\u5148\u79FB\u5165\u7A7A\u683C\u518D\u76F8\u78B0\uFF0C\u8BA4\u8BC6\u56DB\u5411\u76F8\u90BB\u79FB\u52A8\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 3,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      3,
      1,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E0D\u540C\u4E5F\u80FD\u78B0",
    orderNo: 3,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u4E0D\u540C\u6570\u5B57\u76F8\u9047\uFF0C\u6C38\u8FDC\u5927\u6570\u51CF\u5C0F\u6570",
    intent: "3\u30011\u30012 \u5448\u6298\u89D2\uFF1B3 \u4E0E 1 \u5F97 2\uFF0C\u518D\u4E0E\u53E6\u4E00\u4E2A 2 \u914D\u5BF9\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 4,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      1,
      1,
      2,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u7EC4\u7B54\u6848",
    orderNo: 4,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u4E24\u7EC4\u6570\u5B57\uFF0C\u5148\u6D88\u54EA\u4E00\u7EC4\u90FD\u53EF\u4EE5",
    intent: "1\u30011\u30012\u30012 \u6784\u6210\u4E24\u7EC4\uFF1B\u652F\u6301\u5148\u6D88\u4EFB\u610F\u4E00\u7EC4\uFF0C\u4E0D\u8BBE\u9677\u9631\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 5,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      4,
      1,
      2,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u5DEE\u4E00\u70B9\u76F8\u7B49",
    orderNo: 5,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 3
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u8FDE\u7EED\u505A\u5DEE\uFF0C\u8BA9\u6700\u540E\u4E24\u4E2A\u6570\u76F8\u540C",
    intent: "4\u30011\u30012\u30011\uFF1B\u8FDE\u7EED\u4E24\u6B21\u505A\u5DEE\u540E\u6E05\u7A7A\uFF0C\u5B8C\u6210\u72EC\u7ACB\u57FA\u7840\u5C0F\u7ED3\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 6,
    revision: 2,
    rulesVersion: "adventure-v1",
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
      3,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5730\u65B9\u53D8\u5927\u4E86",
    orderNo: 6,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u68CB\u76D8\u53D8\u5927\u4E86\uFF0C\u5148\u627E\u76F8\u90BB\u7684\u540C\u6570",
    intent: "\u4E24\u5BF9\u540C\u6570\u5206\u5E03\u4E8E\u4E24\u4E2A\u76F8\u90BB\u5C0F\u533A\u57DF\uFF1B\u68CB\u76D8\u5347\u7EA7\u4F46\u601D\u8003\u66F4\u8F7B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 7,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      0,
      0,
      1,
      3,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u628A\u7B54\u6848\u7559\u4E0B",
    orderNo: 7,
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
        to: 5
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "L \u5F62\u77ED\u94FE\uFF1B\u6BD4\u8F83\u4E24\u79CD\u76F8\u51CF\u65B9\u5411\uFF0C\u8BA9\u7ED3\u679C\u9760\u8FD1\u4E0B\u4E00\u5757\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 8,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      5,
      0,
      2,
      0,
      1,
      0,
      2,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u7A7A\u683C\u662F\u5E2E\u624B",
    orderNo: 8,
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
        from: 5,
        to: 4
      },
      {
        from: 7,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "\u4E2D\u5FC3\u7A7A\u683C\u8FDE\u63A5\u4E24\u81C2\uFF1B\u505A\u4E00\u6B21\u4FA7\u79FB\u5EFA\u7ACB\u76F8\u9047\u4F4D\u7F6E\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 9,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      3,
      0,
      0,
      2,
      0,
      0,
      2,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8FDE\u6D88\u4E24\u6B21",
    orderNo: 9,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 7
      }
    ],
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 1,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "\u76F8\u90BB\u540C\u6570\u5BF9\u6E05\u7A7A\u540E\u9732\u51FA\u53E6\u4E00\u5BF9\uFF0C\u63D0\u4F9B\u7B80\u77ED\u6210\u529F\u53CD\u9988\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 10,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      6,
      2,
      0,
      1,
      1,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6211\u4F1A\u5F52\u96F6\u4E86",
    orderNo: 10,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
        to: 6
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
    seed: 0,
    chapter: "\u7B2C\u4E00\u6B21\u5F52\u96F6",
    difficulty: 2,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "\u4E24\u4E2A\u4E09\u6570\u8FD0\u7B97\u7EC4\u5206\u522B\u5F97\u5230\u540C\u503C\uFF1B\u4E2D\u5FC3\u4F1A\u5408\uFF0C\u9996\u6B21\u81EA\u4E3B\u5B8C\u6210\u4E24\u6BB5\u63A8\u7406\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 11,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0
    ],
    stones: [
      1
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5C0F\u77F3\u5934",
    orderNo: 11,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 1,
    lesson: "\u77F3\u5757\u6321\u8DEF\uFF0C\u4ECE\u53E6\u4E00\u4FA7\u8D70\u8FC7\u53BB",
    intent: "\u4E24\u6570\u5BF9\u89D2\u76F8\u671B\uFF0C\u77F3\u5757\u5C01\u4F4F\u5176\u4E2D\u4E00\u4E2A\u62D0\u89D2\uFF0C\u53E6\u4E00\u4FA7\u4E24\u6B65\u53EF\u8FBE\uFF1B\u53EA\u6559\u4E0D\u80FD\u7A7F\u77F3\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 12,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      1,
      2,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      4
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u8F6C\u4E2A\u5F2F",
    orderNo: 12,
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
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u77F3\u5757\u65C1\u5E03\u7F6E\u62D0\u89D2\u914D\u5BF9\uFF1B\u5148\u628A\u5DEE\u503C\u7559\u5728\u8F6C\u89D2\u5916\u4FA7\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 13,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      0,
      2,
      0,
      1,
      0,
      0,
      3
    ],
    stones: [
      1,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u4E24\u6761\u8DEF",
    orderNo: 13,
    solution: [
      {
        from: 0,
        to: 3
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
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u4E24\u6761\u77ED\u8DEF\u90FD\u53EF\u901A\u5173\uFF0C\u5176\u4E2D\u4E00\u6761\u642C\u8FD0\u66F4\u5C11\uFF1B\u5141\u8BB8\u63A2\u7D22\u800C\u4E0D\u60E9\u7F5A\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 14,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      2,
      1,
      2,
      2,
      0,
      0,
      3
    ],
    stones: [
      1,
      7
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u95E8\u53E3\u5148\u817E\u7A7A",
    orderNo: 14,
    solution: [
      {
        from: 4,
        to: 5
      },
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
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
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 3,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u6570\u5B57\u5360\u636E\u552F\u4E00\u4F1A\u5408\u53E3\uFF1B\u5148\u6D88\u5165\u53E3\u5904\u7684\u4E00\u5BF9\uFF0C\u518D\u63A5\u4E0A\u5269\u4F59\u5DEE\u503C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 15,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      0,
      4,
      0,
      2,
      0,
      0,
      2
    ],
    stones: [
      4
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u77F3\u8FB9\u78B0\u78B0\u4E50",
    orderNo: 15,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 1,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u4E24\u7EC4\u90FD\u5728\u77F3\u5757\u8FD1\u4FA7\uFF0C\u51E0\u4E4E\u65E0\u9700\u7ED5\u8DEF\uFF1B\u505C\u6B62\u5F3A\u5316\u201C\u89C1\u77F3\u5FC5\u7ED5\u201D\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 16,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      0,
      0,
      3,
      3,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u7AD9\u7740\u7B49\u4F60",
    orderNo: 16,
    solution: [
      {
        from: 3,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 1,
    lesson: "\u51B0\u5757\u4E0D\u80FD\u52A8\uFF0C\u628A\u6570\u5B57\u9001\u8FC7\u6765",
    intent: "\u666E\u901A 3 \u4E0E\u51B0 3 \u76F8\u90BB\uFF1B\u53EA\u5F15\u5BFC\u666E\u901A\u6570\u649E\u51B0\u6570\uFF0C\u4E0D\u8981\u6C42\u5C1D\u8BD5\u62D6\u51B0\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 17,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      2,
      0,
      0,
      5,
      3,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u6B21\u9001\u8FBE",
    orderNo: 17,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 5,
        to: 4
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u76F8\u51CF\u540E\u4ECD\u662F\u51B0\uFF0C\u518D\u9001\u4E00\u4E2A\u6570\u8FC7\u6765",
    intent: "\u51B0 5\uFF0C\u666E\u901A 2 \u548C 3\uFF1B\u5148\u649E\u540E\u4ECD\u662F\u51B0\uFF0C\u660E\u786E\u4E0D\u662F\u78B0\u4E00\u4E0B\u5C31\u89E3\u51BB\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 18,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      6,
      0,
      0,
      1,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5148\u914D\u597D\u518D\u9001",
    orderNo: 18,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u51B0\u6570\u5728\u89D2\u843D\uFF0C\u5916\u4FA7\u4E09\u6570\u5148\u7EC4\u6210\u5339\u914D\u503C\uFF0C\u518D\u9001\u5165\u56FA\u5B9A\u7EC8\u70B9\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 19,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      0,
      0,
      3,
      0,
      4,
      0,
      0,
      4
    ],
    stones: [],
    ice: [
      0,
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u5EA7\u51B0\u96D5",
    orderNo: 19,
    solution: [
      {
        from: 3,
        to: 0
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 2,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u4E24\u4E2A\u51B0\u76EE\u6807\u914D\u4E24\u5757\u666E\u901A\u6570\uFF0C\u76EE\u6807\u90FD\u8FD1\uFF1B\u7528\u8F7B\u91CF\u5206\u914D\u4EE3\u66FF\u66F4\u591A\u6B65\u9AA4\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 20,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      1,
      1,
      7,
      0,
      2,
      0,
      0,
      3
    ],
    stones: [
      4
    ],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u7ED5\u8DEF\u9001\u51B0",
    orderNo: 20,
    solution: [
      {
        from: 3,
        to: 0
      },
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
        from: 5,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7ED5\u8FC7\u53BB\uFF0C\u9001\u8FC7\u6765",
    difficulty: 3,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u51B0\u5728\u77F3\u540E\uFF0C\u4FA7\u8FB9\u77ED\u8DEF\uFF1B\u5148\u5728\u5916\u4FA7\u7B97\u51FA\u7B54\u6848\uFF0C\u518D\u4E00\u6B21\u9001\u8FBE\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 21,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      5
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u56DB\u683C\u4E4B\u5916",
    orderNo: 21,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 1,
    lesson: "\u5148\u5728\u5404\u81EA\u7684\u5C0F\u533A\u57DF\u91CC\u505A\u51CF\u6CD5",
    intent: "\u4E24\u5BF9\u6570\u5B57\u5206\u522B\u4F4D\u4E8E\u5DE6\u4E0A\u3001\u53F3\u4E0B\u8FD1\u90BB\u533A\u57DF\uFF1B\u65B0\u68CB\u76D8\u7B2C\u4E00\u5173\u76F4\u63A5\u6D88\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 22,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      8,
      2,
      1,
      1,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5DE6\u53F3\u5408\u7B97",
    orderNo: 22,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "\u5DE6\u53F3\u5404\u505A\u4E00\u6BB5\u77ED\u5DEE\u503C\u94FE\uFF0C\u628A\u7ED3\u679C\u653E\u5728\u4E2D\u95F4\u76F8\u90BB\u683C\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 23,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      7,
      3,
      2,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4E2D\u95F4\u89C1",
    orderNo: 23,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 5,
        to: 6
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u4E24\u5757\u77F3\u628A\u5BBD\u8DEF\u6536\u6210\u4E24\u4E2A\u5165\u53E3\uFF1B\u9009\u9760\u4E2D\u90E8\u7684\u843D\u70B9\uFF0C\u51CF\u5C11\u8DE8\u76D8\u642C\u8FD0\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 24,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      7,
      3,
      4
    ],
    stones: [],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u89D2\u843D\u7684\u9080\u8BF7",
    orderNo: 24,
    solution: [
      {
        from: 6,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u5BF9\u89D2\u4E24\u51B0\u5404\u9700\u4E0D\u540C\u7B54\u6848\uFF1B\u4E24\u7EC4\u666E\u901A\u6570\u5148\u660E\u786E\u670D\u52A1\u54EA\u4E00\u89D2\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 25,
    revision: 2,
    rulesVersion: "adventure-v1",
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
      4,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E00\u773C\u4E24\u5BF9",
    orderNo: 25,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 1,
    lesson: "\u5148\u627E\u5C40\u90E8\u5173\u7CFB\uFF0C\u518D\u8BA9\u7B54\u6848\u76F8\u9022",
    intent: "\u7F29\u56DE\u5C0F\u76D8\uFF0C\u4E24\u5BF9\u53EF\u76F4\u63A5\u5904\u7406\uFF1B\u7AE0\u4E2D\u4F11\u606F\u5E76\u63D0\u4F9B\u5C3A\u5BF8\u53CD\u5DEE\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 26,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      8,
      2,
      0,
      2,
      0,
      5,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      7,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E2D\u8F6C\u5C0F\u7AD9",
    orderNo: 26,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u4E24\u7EC4\u5171\u7528\u4E00\u4E2A\u4E2D\u8F6C\u7A7A\u683C\uFF1B\u5B8C\u6210\u4E00\u7EC4\u540E\u53E6\u4E00\u7EC4\u518D\u8FDB\u7AD9\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 27,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u628A\u5927\u6570\u53D8\u5C0F",
    orderNo: 27,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u51B0\u76EE\u6807\u8F83\u5C0F\uFF1B\u7528\u4E24\u4E2A\u5C40\u90E8\u8FD0\u7B97\u9010\u6B21\u964D\u4F4E\u5F85\u9001\u6570\u5B57\uFF0C\u800C\u975E\u9010\u4E2A\u8FDC\u9001\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 28,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      1,
      0,
      0,
      0,
      2,
      2,
      2,
      3,
      7,
      0,
      0,
      2,
      0,
      0,
      0,
      9
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u5148\u5F00\u4E00\u4E2A\u53E3",
    orderNo: 28,
    solution: [
      {
        from: 5,
        to: 6
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 3,
    lesson: "\u770B\u597D\u7A7A\u4F4D\uFF0C\u7ED5\u8FC7\u77F3\u5757\u518D\u76F8\u9022",
    intent: "\u6570\u5B57\u5835\u4F4F\u77F3\u95F4\u7A84\u53E3\uFF1B\u5148\u5728\u5835\u53E3\u5904\u5F52\u96F6\uFF0C\u8BA9\u4E24\u4FA7\u6B8B\u503C\u4F1A\u5408\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 29,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      5,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      6,
      2
    ],
    stones: [],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5206\u5934\u5B8C\u6210",
    orderNo: 29,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 2,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u4E24\u4E2A\u72EC\u7ACB\u51B0\u76EE\u6807\uFF0C\u4EFB\u610F\u5148\u540E\u5747\u53EF\uFF1B\u964D\u4F4E\u5BF9\u5168\u5C40\u987A\u5E8F\u7684\u8981\u6C42\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 30,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      2,
      1,
      0,
      0,
      0,
      6,
      0,
      9,
      2,
      0,
      0,
      0,
      3,
      0,
      4
    ],
    stones: [
      5,
      10
    ],
    ice: [
      0,
      15
    ],
    magnets: [],
    portals: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u9001\u5230\u6B63\u786E\u4E00\u8FB9",
    orderNo: 30,
    solution: [
      {
        from: 6,
        to: 2
      },
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u7A7A\u95F4\u6253\u5F00",
    difficulty: 4,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u4E24\u6761\u901A\u9053\u5404\u901A\u5411\u4E00\u4E2A\u51B0\u76EE\u6807\uFF1B\u5F00\u5C40\u51B3\u5B9A\u4E24\u7EC4\u7ED3\u679C\u843D\u5728\u54EA\u8FB9\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 31,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    optimalSteps: 1,
    twoStarMax: 3,
    title: "\u9694\u7A7A\u51FB\u638C",
    orderNo: 31,
    solution: [
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 1,
    lesson: "\u70B9\u4E00\u4E2A\u78C1\u94C1\uFF0C\u518D\u70B9\u8FDC\u5904\u7684\u540C\u6570\u78C1\u94C1",
    intent: "\u5BF9\u89D2\u540C\u503C\u78C1\u94C1\uFF1B\u987A\u5E8F\u70B9\u4E24\u5757\u76F4\u63A5\u5F52\u96F6\uFF0C\u7A81\u51FA\u4E0E\u642C\u8FD0\u7684\u5DEE\u522B\u3002",
    referenceSteps: 1,
    optimalProven: false
  },
  {
    id: 32,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      5
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [
      0,
      3,
      12,
      15
    ],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u9694\u77F3\u76F8\u8BA4",
    orderNo: 32,
    solution: [
      {
        from: 0,
        to: 3,
        kind: "magnet"
      },
      {
        from: 12,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 1,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u56DB\u77F3\u5F62\u6210\u5B8C\u6574\u9694\u5899\uFF0C\u4E24\u4FA7\u5404\u6709\u5339\u914D\u78C1\u94C1\uFF1B\u4E24\u6B21\u8FDC\u7A0B\u914D\u5BF9\u8DE8\u8D8A\u9694\u65AD\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 33,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      8
    ],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8C03\u5230\u540C\u4E00\u4E2A\u6570",
    orderNo: 33,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u666E\u901A\u6570\u649E\u78C1\u94C1\uFF0C\u8C03\u6210\u4E00\u6837\u7684\u6570\u5B57",
    intent: "\u666E\u901A 2 \u649E\u78C1 5 \u5F97\u78C1 3\uFF0C\u518D\u4E0E\u8FDC\u5904\u78C1 3 \u914D\u5BF9\uFF1B\u9996\u6B21\u8C03\u6570\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 34,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      7,
      0,
      0,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      8
    ],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u7559\u4F4F\u78C1\u6027",
    orderNo: 34,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 1
      },
      {
        from: 1,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u7ED3\u679C\u8DDF\u968F\u76EE\u6807\uFF1A\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1",
    intent: "\u666E\u901A\u6570\u5E94\u649E\u5411\u78C1\u6570\uFF1B\u82E5\u53CD\u5411\uFF0C\u76EE\u6807\u53D8\u666E\u901A\u3002\u7ED3\u679C\u9884\u89C8\u89E3\u91CA\u5C5E\u6027\u8DDF\u76EE\u6807\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 35,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      4,
      0,
      6,
      0,
      0,
      0,
      0,
      6,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      15,
      3,
      12,
      5,
      10
    ],
    portals: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u8FDE\u70B9\u5C0F\u5E86\u795D",
    orderNo: 35,
    solution: [
      {
        from: 0,
        to: 15,
        kind: "magnet"
      },
      {
        from: 3,
        to: 12,
        kind: "magnet"
      },
      {
        from: 5,
        to: 10,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 1,
    lesson: "\u4E09\u5BF9\u78C1\u94C1\uFF0C\u8BD5\u8BD5\u8FDE\u7EED\u9694\u7A7A\u5F52\u96F6",
    intent: "\u4E09\u5BF9\u4E0D\u540C\u503C\u78C1\u94C1\u6563\u5E03\u68CB\u76D8\uFF0C\u4E09\u6B21\u9694\u7A7A\u6D88\u9664\uFF0C\u7EAF\u7CB9\u91CA\u653E\u8282\u594F\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 36,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      2,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      3,
      8
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      15
    ],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4E24\u8FB9\u4E00\u8D77\u8C03",
    orderNo: 36,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u4E24\u7AEF\u78C1\u94C1\u90FD\u4E0D\u76F4\u63A5\u76F8\u540C\uFF1B\u6BCF\u4FA7\u7528\u666E\u901A\u6570\u8C03\u51FA\u4E00\u4E2A\u5171\u540C\u503C\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 37,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      1,
      0,
      4,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      3,
      12,
      15
    ],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u9009\u54EA\u4E00\u5BF9",
    orderNo: 37,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      },
      {
        from: 3,
        to: 12,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 3,
    lesson: "\u5148\u60F3\u60F3\uFF1A\u54EA\u5757\u78C1\u94C1\u8FD8\u8981\u7528\u6765\u505A\u51CF\u6CD5",
    intent: "\u540C\u503C\u78C1\u94C1\u6709\u591A\u4E2A\u5019\u9009\uFF1B\u4FDD\u7559\u9760\u8FD1\u666E\u901A\u6570\u7684\u4E00\u5757\u4F5C\u4E3A\u540E\u7EED\u8FD0\u7B97\u76EE\u6807\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 38,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      3,
      1,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      1,
      9
    ],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u6E05\u51FA\u4E2D\u592E",
    orderNo: 38,
    solution: [
      {
        from: 5,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u78C1\u94C1\u5360\u7740\u77F3\u95F4\u4F1A\u5408\u683C\uFF1B\u5148\u8FDC\u7A0B\u6D88\u78C1\uFF0C\u518D\u8BA9\u666E\u901A\u6570\u5B57\u7A7F\u8FC7\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 39,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      7,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5148\u505A\u4E00\u534A",
    orderNo: 39,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 2,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u53EA\u6709\u4E00\u4E2A\u78C1\u6570\u9700\u8981\u8C03\u6574\uFF0C\u53E6\u4E00\u4E2A\u76F4\u63A5\u7B49\u5019\uFF1B\u56DE\u5C0F\u76D8\u5F3A\u5316\u4E00\u6B21\u5224\u65AD\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 40,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      2,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      2,
      3
    ],
    stones: [
      1,
      5,
      13
    ],
    ice: [],
    magnets: [
      6,
      14,
      0,
      15
    ],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u7559\u7ED9\u8FDC\u65B9",
    orderNo: 40,
    solution: [
      {
        from: 6,
        to: 14,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u9694\u7A7A\u76F8\u9022",
    difficulty: 4,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u77F3\u5757\u5212\u51FA\u4E24\u4FA7\u77ED\u901A\u9053\uFF1B\u4E00\u5BF9\u78C1\u94C1\u7528\u4E8E\u817E\u53E3\uFF0C\u4E00\u5BF9\u7528\u4E8E\u6700\u7EC8\u8DE8\u533A\u5F52\u96F6\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 41,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      0,
      0,
      0,
      2,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [
      11,
      0
    ],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u51B0\u524D\u6E05\u573A",
    orderNo: 41,
    solution: [
      {
        from: 11,
        to: 0,
        kind: "magnet"
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u5148\u6E05\u6389\u6321\u5728\u51B0\u524D\u7684\u4E00\u5BF9\u78C1\u94C1\uFF0C\u518D\u7531\u4E24\u5757\u666E\u901A\u6570\u8C03\u503C\u9001\u51B0\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 42,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      2,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      2,
      3
    ],
    stones: [],
    ice: [
      1
    ],
    magnets: [
      0,
      15
    ],
    portals: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5148\u522B\u5438\u8D70",
    orderNo: 42,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u5148\u7B97\u597D\u6570\u5B57\uFF0C\u518D\u9001\u5230\u51B0\u5757",
    intent: "\u540C\u503C\u78C1\u94C1\u4E4B\u4E00\u4E5F\u662F\u51B0\u76EE\u6807\u9644\u8FD1\u7684\u6570\u503C\u8D44\u6E90\uFF1B\u987B\u5148\u670D\u52A1\u51B0\u76EE\u6807\u518D\u914D\u4F59\u6570\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 43,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      2,
      0,
      2,
      2,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      7,
      1,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      3,
      12,
      15
    ],
    portals: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E24\u8FB9\u540C\u65F6\u5F00\u82B1",
    orderNo: 43,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 3,
        kind: "magnet"
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u4E24\u4E2A\u4E92\u4E0D\u5E72\u6270\u7684\u78C1\u94C1\u8C03\u6570\u7EC4\uFF0C\u53EF\u4EFB\u9009\u5148\u540E\uFF0C\u907F\u514D\u603B\u662F\u731C\u552F\u4E00\u987A\u5E8F\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 44,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      1,
      0,
      2,
      0,
      0,
      5,
      0,
      4
    ],
    stones: [
      4
    ],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u7D27\u51D1\u5C0F\u673A\u5173",
    orderNo: 44,
    solution: [
      {
        from: 1,
        to: 0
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
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u628A\u666E\u901A\u6570\u649E\u5411\u78C1\u94C1\uFF0C\u518D\u914D\u5BF9",
    intent: "\u5C0F\u7A7A\u95F4\u4E2D\u4FDD\u7559\u78C1\u6570\u5F53\u8BA1\u7B97\u5E95\u5EA7\uFF1B\u5B8C\u6210\u5C40\u90E8\u76F8\u51CF\u540E\u518D\u8FDC\u7A0B\u6536\u5C3E\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 45,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      0,
      5,
      0,
      0,
      0,
      5,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8,
      2,
      6
    ],
    portals: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u78C1\u529B\u4F11\u606F\u7AD9",
    orderNo: 45,
    solution: [
      {
        from: 0,
        to: 8,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 1,
    lesson: "\u4E24\u6B21\u9694\u7A7A\u914D\u5BF9\uFF0C\u8F7B\u677E\u5F52\u96F6",
    intent: "\u4E24\u5BF9\u73B0\u6210\u78C1\u94C1\uFF0C\u7ED9\u65B0\u673A\u5236\u6559\u5B66\u524D\u7559\u51FA\u8F7B\u677E\u5173\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 46,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E00\u6B65\u5230\u90A3\u8FB9",
    orderNo: 46,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 1,
    lesson: "\u8D70\u8FDB\u4F20\u9001\u683C\uFF0C\u4ECE\u53E6\u4E00\u7AEF\u51FA\u6765",
    intent: "\u4E00\u6570\u5728\u5165\u53E3\u65C1\uFF0C\u914D\u5BF9\u6570\u5728\u51FA\u53E3\u65C1\uFF1B\u4E00\u6B21\u4F20\u9001\u3001\u4E00\u6B21\u76F8\u78B0\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 47,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        10
      ]
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4ECE\u53E6\u4E00\u8FB9\u8FDB",
    orderNo: 47,
    solution: [
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u540C\u5B57\u6BCD\u7684\u4E24\u7AEF\u90FD\u53EF\u4EE5\u8FDB\u5165",
    intent: "\u5165\u53E3\u65B9\u5411\u4E0E\u4E0A\u4E00\u5173\u76F8\u53CD\uFF1B\u8BC1\u660E\u540C\u6807\u8BB0\u4E24\u7AEF\u90FD\u53EF\u8FDB\u5165\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 48,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      0,
      4,
      0,
      0,
      1,
      0,
      5
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u51FA\u53E3\u5148\u8BA9\u5F00",
    orderNo: 48,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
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
        from: 4,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u5148\u628A\u51FA\u53E3\u7684\u6570\u5B57\u79FB\u5F00\uFF0C\u518D\u4F20\u4E0B\u4E00\u5757",
    intent: "\u524D\u4E00\u6570\u5B57\u4F20\u8FC7\u53BB\u540E\u5360\u4F4F\u51FA\u53E3\uFF1B\u5148\u5411\u5916\u79FB\u5F00\uFF0C\u518D\u9001\u4E0B\u4E00\u5757\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 49,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5148\u7B97\u597D\u518D\u65C5\u884C",
    orderNo: 49,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 2,
    lesson: "\u5148\u7B97\u51FA\u7B54\u6848\uFF0C\u518D\u9001\u53BB\u53E6\u4E00\u8FB9",
    intent: "\u5165\u53E3\u4FA7\u4E09\u6570\u5148\u538B\u7F29\u4E3A\u4E00\u4E2A\u7B54\u6848\uFF0C\u53EA\u4F20\u4E00\u6B21\u5C31\u80FD\u5B8C\u6210\u53E6\u4E00\u4FA7\u914D\u5BF9\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 50,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      9,
      3,
      0,
      0,
      2,
      1,
      0,
      0,
      3,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        12,
        14
      ]
    ],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u8DE8\u8FC7\u77F3\u5899",
    orderNo: 50,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 0,
    chapter: "\u4ECE\u8FD9\u91CC\u5230\u90A3\u91CC",
    difficulty: 3,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u5B8C\u6574\u77F3\u5899\u5206\u6210\u4E24\u533A\uFF0C\u5148\u5728\u5404\u533A\u5408\u6570\uFF0C\u518D\u8BA9\u4E00\u4FA7\u7ED3\u679C\u4F20\u8FC7\u53BB\u4F1A\u5408\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 51,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u51FA\u53E3\u662F\u8D77\u70B9",
    orderNo: 51,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 2,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u5148\u4F20\u4E00\u6570\u5230\u51FA\u53E3\uFF0C\u518D\u5411\u65C1\u8FB9\u76EE\u6807\u79FB\u52A8\uFF0C\u5F62\u6210\u65B0\u7684\u5C40\u90E8\u8FD0\u7B97\u8D77\u70B9\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 52,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      1,
      2,
      0,
      0,
      0,
      1,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      0
    ],
    stones: [
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        4,
        6
      ]
    ],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u6362\u4E2A\u89D2\u5EA6\u9760\u8FD1",
    orderNo: 52,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 10
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 3,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u77F3\u5757\u963B\u6321\u76EE\u6807\u7684\u6B63\u9762\uFF0C\u4F20\u9001\u51FA\u53E3\u63D0\u4F9B\u4FA7\u9762\u5165\u53E3\uFF0C\u5F3A\u8C03\u65B9\u5411\u800C\u975E\u8DDD\u79BB\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 53,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ],
      [
        2,
        13
      ]
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u4E24\u6761\u6377\u5F84",
    orderNo: 53,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 12
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 2,
    lesson: "A \u901A\u5F80 A\uFF0CB \u901A\u5F80 B",
    intent: "\u4E24\u5BF9\u4F20\u9001\u4F7F\u7528\u4E0D\u540C\u5F62\u72B6\u6807\u8BB0\uFF0C\u6BCF\u7EC4\u6570\u5B57\u53EA\u9700\u7528\u4E00\u6761\uFF1B\u6559\u5B66\u591A\u5BF9\u8BC6\u522B\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 54,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u77ED\u9014\u65C5\u884C",
    orderNo: 54,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 7,
        to: 8
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 1,
    lesson: "\u4E00\u6B21\u4F20\u9001\uFF0C\u4E00\u6B21\u76F8\u9022",
    intent: "\u540C\u6570\u4E00\u6B21\u4F20\u9001\u540E\u76F8\u78B0\uFF0C\u5C0F\u76D8\u4F11\u606F\uFF1B\u4E0D\u589E\u52A0\u65B0\u7684\u51FA\u53E3\u89C4\u5219\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 55,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E00\u5904\u5148\u7528",
    orderNo: 55,
    solution: [
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 3,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u4E24\u4E2A\u5C40\u90E8\u7ED3\u679C\u5171\u7528\u4F20\u9001\uFF1B\u5148\u8BA9\u7B2C\u4E00\u5757\u5728\u51FA\u53E3\u4FA7\u53C2\u4E0E\u76F8\u51CF\uFF0C\u817E\u51FA\u51FA\u53E3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 56,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      1,
      7,
      0,
      0,
      0,
      0,
      0,
      5
    ],
    stones: [],
    ice: [],
    magnets: [
      15,
      3
    ],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4F20\u8D70\u518D\u76F8\u5438",
    orderNo: 56,
    solution: [
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 3,
        kind: "magnet"
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 2,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u666E\u901A\u6570\u7ECF\u4F20\u9001\u9760\u8FD1\u78C1\u76EE\u6807\u5E76\u8C03\u6570\uFF0C\u6700\u540E\u8FDC\u7A0B\u5F52\u96F6\uFF0C\u4E24\u4E2A\u673A\u5236\u5404\u53F8\u5176\u804C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 57,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      0,
      4,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      3
    ],
    portals: [
      [
        1,
        14
      ]
    ],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u817E\u7A7A\u63A5\u5BA2",
    orderNo: 57,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 3,
        kind: "magnet"
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 3,
    lesson: "\u5148\u6D88\u51FA\u53E3\u78C1\u94C1\uFF0C\u7ED9\u4E0B\u4E00\u5757\u8BA9\u8DEF",
    intent: "\u78C1\u6570\u9996\u6B21\u4F20\u5230\u51FA\u53E3\u540E\uFF0C\u5148\u4E0E\u53E6\u4E00\u78C1\u6570\u8FDC\u7A0B\u5F52\u96F6\uFF0C\u518D\u8BA9\u666E\u901A\u6570\u4F20\u5165\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 58,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      9,
      2,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      1
    ],
    stones: [
      1,
      5,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        12,
        14
      ]
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u4E24\u5CB8\u5206\u5DE5",
    orderNo: 58,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 3,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u77F3\u5899\u4E24\u5CB8\u5404\u81EA\u505A\u77ED\u94FE\uFF0C\u53EA\u8BA9\u6700\u540E\u6B8B\u503C\u8DE8\u5CB8\uFF0C\u907F\u514D\u6574\u7EC4\u6570\u5B57\u6765\u56DE\u8FD0\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 59,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      0,
      2,
      4,
      0,
      0,
      2,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4E0D\u5FC5\u5168\u90FD\u4F20",
    orderNo: 59,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 1,
        to: 2
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 2,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u4E00\u7EC4\u5C31\u5730\u6D88\u9664\uFF0C\u4E00\u7EC4\u7528\u4F20\u9001\uFF1B\u6253\u7834\u770B\u89C1\u673A\u5173\u5C31\u8981\u53CD\u590D\u4F7F\u7528\u7684\u4E60\u60EF\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 60,
    revision: 2,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      5,
      2,
      0,
      0,
      9,
      1,
      0,
      6,
      2,
      0,
      0,
      0,
      1
    ],
    stones: [
      5,
      9
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        14,
        6
      ],
      [
        12,
        2
      ]
    ],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u9009\u5BF9\u51FA\u53E3",
    orderNo: 60,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 6,
        to: 10
      }
    ],
    seed: 0,
    chapter: "\u6377\u5F84\u7684\u4E24\u7AEF",
    difficulty: 4,
    lesson: "\u5148\u7559\u51FA\u51FA\u53E3\uFF0C\u518D\u5B89\u6392\u4F20\u9001",
    intent: "\u4E24\u6761\u4F20\u9001\u901A\u5411\u4E0D\u540C\u4F1A\u5408\u70B9\uFF1B\u6839\u636E\u540E\u7EED\u76F8\u51CF\u4F4D\u7F6E\u9009\u62E9\uFF0C\u4E0D\u6309\u8DDD\u79BB\u76F2\u9009\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 61,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      7,
      7,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      6,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u65B0\u7684\u5E7F\u573A",
    orderNo: 61,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 20,
        to: 21
      }
    ],
    seed: 61,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 1,
    lesson: "\u5E7F\u573A\u53D8\u5927\uFF0C\u5148\u627E\u8EAB\u8FB9\u7684\u540C\u6570",
    intent: "\u4E09\u5BF9\u76F8\u90BB\u6570\u5206\u5728\u4E09\u4E2A\u5C0F\u533A\u57DF\uFF0C\u4E0D\u8981\u6C42\u8DE8\u5E7F\u573A\u8D70\u8DEF\uFF1B\u5C3A\u5BF8\u5347\u7EA7\u53EA\u5E26\u89C6\u89C9\u53D8\u5316\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 62,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      6,
      6,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5C9B\u95F4\u5FEB\u7EBF",
    orderNo: 62,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 62,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 2,
    lesson: "\u4E24\u4E2A\u8FD0\u7B97\u533A\u7531\u4E00\u5BF9\u4F20\u9001\u8854\u63A5",
    intent: "\u4E24\u4E2A\u8FD0\u7B97\u533A\u7531\u4E00\u5BF9\u4F20\u9001\u8854\u63A5\uFF0C\u5148\u7B97\u5C40\u90E8\u518D\u4F20\u4E00\u6B21\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 63,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      5,
      1,
      4,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      19,
      4
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u8FDC\u5904\u7684\u51B0",
    orderNo: 63,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 63,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u51B0\u76EE\u6807\u8DDD\u79BB\u8F83\u8FDC",
    intent: "\u4E24\u4E2A\u51B0\u76EE\u6807\u8DDD\u79BB\u8F83\u8FDC\uFF0C\u5206\u522B\u5728\u8FD1\u5904\u5236\u7B54\u6848\u548C\u7ECF\u4F20\u9001\u9001\u7B54\u6848\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 64,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      8,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      4,
      3,
      0
    ],
    stones: [
      7,
      12,
      17
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E2D\u5FC3\u7559\u767D",
    orderNo: 64,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      }
    ],
    seed: 64,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 3,
    lesson: "\u6570\u5B57\u6CBF\u4E2D\u5FC3\u56DB\u5468\u5206\u5E03",
    intent: "\u6570\u5B57\u6CBF\u4E2D\u5FC3\u56DB\u5468\u5206\u5E03\uFF1B\u5148\u6D88\u8FD1\u90BB\u4E00\u7EC4\uFF0C\u91CA\u653E\u8DE8\u533A\u4F1A\u5408\u4F4D\u7F6E\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 65,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      0,
      0,
      1,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      8
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u56DE\u5230\u5C0F\u9662",
    orderNo: 65,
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
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 65,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 1,
    lesson: "\u5355\u6B21\u8C03\u6570\u540E\u78C1\u94C1\u914D\u5BF9",
    intent: "\u5355\u6B21\u8C03\u6570\u540E\u78C1\u94C1\u914D\u5BF9\uFF0C\u4ECE\u5927\u76D8\u56DE\u5C0F\u76D8\u5F97\u5230\u8F7B\u677E\u611F\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 66,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      2,
      0,
      7,
      1,
      0,
      0,
      5,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      5,
      1,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4E09\u4E2A\u5C0F\u7B54\u6848",
    orderNo: 66,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 16
      },
      {
        from: 16,
        to: 17
      }
    ],
    seed: 66,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 3,
    lesson: "\u4E09\u4E2A\u4E09\u6570\u7EC4\u5404\u81EA\u5F52\u96F6",
    intent: "\u4E09\u4E2A\u4E09\u6570\u7EC4\u5404\u81EA\u5F52\u96F6\uFF0C\u7EC4\u5185\u7B97\u6CD5\u4E0D\u540C\u4F46\u4E92\u4E0D\u4F9D\u8D56\uFF0C\u8BAD\u7EC3\u62C6\u9898\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 67,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      1,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      2,
      2,
      7
    ],
    stones: [
      7,
      12,
      17
    ],
    ice: [
      10,
      20
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u51B0\u8FB9\u96C6\u5408",
    orderNo: 67,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 20
      }
    ],
    seed: 67,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u51B0\u76EE\u6807\u5171\u7528\u4E00\u6761\u77ED\u5165\u53E3",
    intent: "\u4E24\u4E2A\u51B0\u76EE\u6807\u5171\u7528\u4E00\u6761\u77ED\u5165\u53E3\uFF1B\u5148\u5206\u914D\u6240\u9700\u6570\u503C\uFF0C\u518D\u51B3\u5B9A\u5148\u9001\u54EA\u4E00\u8FB9\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 68,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      1,
      4,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      20,
      23,
      22
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u8FDC\u8FD1\u642D\u914D",
    orderNo: 68,
    solution: [
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22,
        kind: "magnet"
      }
    ],
    seed: 68,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 3,
    lesson: "\u4E00\u5BF9\u78C1\u94C1\u76F4\u63A5\u6E05",
    intent: "\u4E00\u5BF9\u78C1\u94C1\u76F4\u63A5\u6E05\uFF0C\u4E00\u5BF9\u987B\u7531\u8DE8\u533A\u6765\u7684\u666E\u901A\u6570\u8C03\u503C\uFF1B\u5148\u5FEB\u540E\u60F3\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 69,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      6,
      0,
      0,
      1,
      6,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u56DB\u683C\u56DE\u65CB",
    orderNo: 69,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 8,
        to: 12
      }
    ],
    seed: 69,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 2,
    lesson: "\u56DE\u5230\u4E2D\u76D8",
    intent: "\u56DE\u5230\u4E2D\u76D8\uFF0C\u53EA\u9009\u4E00\u4E2A\u5165\u53E3\u65B9\u5411\uFF1B\u7F29\u77ED\u601D\u8003\u6DF1\u5EA6\u4F5C\u4E3A\u6311\u6218\u524D\u7F13\u51B2\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 70,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      1,
      1,
      4,
      0,
      4,
      3,
      0,
      0,
      0,
      5,
      4
    ],
    stones: [
      2,
      7,
      12,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        11,
        13
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u5C0F\u5C9B\u5408\u594F",
    orderNo: 70,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 11
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      },
      {
        from: 19,
        to: 14
      }
    ],
    seed: 70,
    chapter: "\u5C0F\u5C9B\u5408\u4F5C",
    difficulty: 4,
    lesson: "\u4E00\u9053\u77F3\u5899\u5212\u5206\u4E24\u533A",
    intent: "\u4E00\u9053\u77F3\u5899\u5212\u5206\u4E24\u533A\uFF0C\u6BCF\u533A\u5206\u4E24\u7EC4\u8FD0\u7B97\uFF0C\u6700\u7EC8\u5404\u7559\u4E00\u6570\uFF0C\u7ECF\u4F20\u9001\u4F1A\u5408\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 71,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      3,
      0,
      0,
      0,
      1,
      4,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E24\u6B21\u5230\u7AD9",
    orderNo: 71,
    solution: [
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 71,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 2,
    lesson: "\u4E00\u5904\u51B0\u76EE\u6807\u9700\u8981\u4E24\u6B21\u649E\u51FB",
    intent: "\u4E00\u5904\u51B0\u76EE\u6807\u9700\u8981\u4E24\u6B21\u649E\u51FB\uFF1B\u5148\u628A\u5165\u53E3\u4FA7\u6570\u5B57\u5408\u6210\u4E24\u4E2A\u5F85\u9001\u7ED3\u679C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 72,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      2,
      6,
      2,
      4,
      2,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4,
      19
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u5148\u670D\u52A1\u8FD1\u5904",
    orderNo: 72,
    solution: [
      {
        from: 2,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 18,
        to: 19
      }
    ],
    seed: 72,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 3,
    lesson: "\u5C31\u8FD1\u5904\u7406\u4E00\u51B0",
    intent: "\u5C31\u8FD1\u5904\u7406\u4E00\u51B0\uFF0C\u5F97\u5230\u7A7A\u4F4D\u540E\u518D\u7EC4\u7EC7\u901A\u5F80\u8FDC\u51B0\u7684\u4F20\u9001\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 73,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      6,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [
      11,
      0
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u7559\u4F4F\u843D\u70B9",
    orderNo: 73,
    solution: [
      {
        from: 11,
        to: 0,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 73,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5148\u6E05\u6389\u51B0\u524D\u7684\u6570\u5B57",
    intent: "\u78C1\u94C1\u5148\u6E05\u6389\u51B0\u524D\u7684\u6570\u5B57\uFF0C\u5269\u4E0B\u7684\u5DEE\u503C\u5FC5\u987B\u7559\u5728\u9760\u51B0\u7684\u4E00\u4FA7\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 74,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      0,
      0,
      0,
      4,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      4,
      0,
      0,
      0,
      5
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      24,
      4,
      20,
      7,
      17
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u9694\u7A7A\u4E09\u8FDE",
    orderNo: 74,
    solution: [
      {
        from: 0,
        to: 24,
        kind: "magnet"
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 7,
        to: 17,
        kind: "magnet"
      }
    ],
    seed: 74,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 1,
    lesson: "\u4E09\u5BF9\u78C1\u94C1\u5206\u5E03\u8FDC\u5904",
    intent: "\u4E09\u5BF9\u78C1\u94C1\u5206\u5E03\u8FDC\u5904\uFF1B\u5927\u76D8\u4E09\u6B21\u64CD\u4F5C\u6E05\u7A7A\uFF0C\u76F4\u63A5\u5BF9\u6297\u5927\u76D8\u5FC5\u62D6\u6C93\u7684\u9884\u671F\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 75,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      6,
      6,
      0,
      0,
      2,
      1,
      0,
      2
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E00\u8D9F\u9001\u5B8C",
    orderNo: 75,
    solution: [
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 75,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 2,
    lesson: "\u5148\u628A\u591A\u4E2A\u666E\u901A\u6570\u538B\u6210\u4E00\u5757\u5339\u914D\u503C",
    intent: "\u5148\u628A\u591A\u4E2A\u666E\u901A\u6570\u538B\u6210\u4E00\u5757\u5339\u914D\u503C\uFF0C\u53EA\u8FDB\u884C\u4E00\u6B21\u5FC5\u8981\u7684\u4F20\u9001\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 76,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      9,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 3,
        door: 1
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u95E8\u5F00\u4E86",
    orderNo: 76,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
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
    seed: 76,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 1,
    lesson: "\u505C\u5728\u82B1\u74E3\u5F00\u5173\u4E0A\uFF0C\u540C\u6807\u8BB0\u7684\u95E8\u5C31\u6253\u5F00",
    intent: "\u5F00\u5173\u5B89\u6392\u5728\u81EA\u7136\u79FB\u52A8\u8DEF\u5F84\u4E0A\uFF0C\u8E29\u4E0B\u540E\u53EF\u7A7F\u95E8\u914D\u5BF9\uFF1B\u63D0\u4F9B\u72B6\u6001\u53D8\u5316\u6F14\u793A\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 77,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      7,
      0,
      0,
      6,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5F00\u4E86\u5C31\u4E0D\u5173",
    orderNo: 77,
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
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 77,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 2,
    lesson: "\u6570\u5B57\u79BB\u5F00\u5F00\u5173\u53BB\u53C2\u4E0E\u6D88\u9664",
    intent: "\u6570\u5B57\u79BB\u5F00\u5F00\u5173\u53BB\u53C2\u4E0E\u6D88\u9664\uFF0C\u53E6\u4E00\u5757\u7A0D\u540E\u7A7F\u95E8\uFF1B\u786E\u8BA4\u65E0\u9700\u7559\u4EBA\u538B\u677F\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 78,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      1,
      0,
      0,
      0,
      0,
      0,
      5,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u522B\u5728\u5F00\u5173\u4E0A\u5F52\u96F6",
    orderNo: 78,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      }
    ],
    seed: 78,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 2,
    lesson: "\u5F00\u5173\u4E0A\u8981\u7559\u4E0B\u6570\u5B57\uFF0C\u5F52\u96F6\u4E0D\u7B97\u8E29\u4F4F",
    intent: "\u5148\u628A\u975E\u96F6\u6570\u5B57\u7559\u5728\u5F00\u5173\u89E6\u53D1\uFF0C\u518D\u8FD0\u7B97\uFF1B\u9884\u89C8\u63D0\u793A\u201C\u5F52\u96F6\u4E0D\u538B\u4F4F\u5F00\u5173\u201D\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 79,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      5,
      5,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5F00\u95E8\u5C0F\u8DD1",
    orderNo: 79,
    solution: [
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 12,
        to: 13
      }
    ],
    seed: 79,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 1,
    lesson: "\u4E00\u6B65\u8E29\u5F00\u5173\u540E\u4E24\u7EC4\u8FD1\u90BB\u914D\u5BF9",
    intent: "\u4E00\u6B65\u8E29\u5F00\u5173\u540E\u4E24\u7EC4\u8FD1\u90BB\u914D\u5BF9\uFF0C\u65E0\u95E8\u540E\u590D\u6742\u8FD0\u7B97\uFF0C\u5F3A\u5316\u8F7B\u677E\u4F53\u9A8C\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 80,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      4,
      0,
      0,
      3,
      4
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u77F3\u5899\u4E0A\u7684\u95E8",
    orderNo: 80,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      }
    ],
    seed: 80,
    chapter: "\u6253\u5F00\u65B0\u8DEF",
    difficulty: 3,
    lesson: "\u4E09\u77F3\u52A0\u4E00\u95E8\u6784\u6210\u5B8C\u6574\u9694\u65AD",
    intent: "\u4E09\u77F3\u52A0\u4E00\u95E8\u6784\u6210\u5B8C\u6574\u9694\u65AD\uFF1B\u5148\u89E6\u53D1\u5F00\u5173\uFF0C\u518D\u8BA9\u4E24\u4FA7\u6B8B\u503C\u901A\u8FC7\u95E8\u4F1A\u5408\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 81,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      5,
      0,
      0,
      1,
      0,
      0,
      3,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      7
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u5F00\u95E8\u518D\u9001\u51B0",
    orderNo: 81,
    solution: [
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 81,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 2,
    lesson: "\u95E8\u6321\u5728\u51B0\u76EE\u6807\u7684\u77ED\u5165\u53E3",
    intent: "\u95E8\u6321\u5728\u51B0\u76EE\u6807\u7684\u77ED\u5165\u53E3\uFF0C\u666E\u901A\u6570\u5148\u8E29\u5F00\u5173\u518D\u8C03\u6210\u5339\u914D\u503C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 82,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      2,
      0,
      0,
      0,
      4,
      6,
      0,
      0,
      0,
      2,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      },
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4E24\u628A\u5F00\u5173",
    orderNo: 82,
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
        to: 3
      },
      {
        from: 3,
        to: 7
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 82,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 2,
    lesson: "\u2160 \u5F00 \u2160 \u95E8\uFF0C\u2161 \u5F00 \u2161 \u95E8",
    intent: "\u4E24\u7EC4\u95E8\u5404\u670D\u52A1\u4E00\u7EC4\u6570\uFF0C\u65E0\u76F8\u4E92\u9501\u5B9A\uFF1B\u9996\u6B21\u8FA8\u8BA4\u4E24\u5957\u5F00\u5173\u6807\u8BB0\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 83,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      0,
      2,
      3,
      0,
      0,
      0,
      3,
      4
    ],
    stones: [
      2,
      7,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 12
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u501F\u4E00\u6761\u65B0\u8DEF",
    orderNo: 83,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      }
    ],
    seed: 83,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 3,
    lesson: "\u77F3\u5899\u4E2D\u7684\u95E8\u6253\u5F00\u540E\u5F62\u6210\u77ED\u901A\u8DEF",
    intent: "\u77F3\u5899\u4E2D\u7684\u95E8\u6253\u5F00\u540E\u5F62\u6210\u77ED\u901A\u8DEF\uFF1B\u5F00\u95E8\u7684\u6570\u5B57\u4E5F\u662F\u6700\u7EC8\u4F1A\u5408\u8D44\u6E90\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 84,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      7,
      0,
      0,
      1,
      0,
      0,
      0,
      4,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5F00\u4E86\u5C31\u8D70",
    orderNo: 84,
    solution: [
      {
        from: 0,
        to: 3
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
        from: 8,
        to: 7
      }
    ],
    seed: 84,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 1,
    lesson: "\u5F00\u5173\u8FB9\u76F4\u63A5\u914D\u5BF9",
    intent: "\u5F00\u5173\u8FB9\u76F4\u63A5\u914D\u5BF9\uFF0C\u95E8\u53EA\u8D1F\u8D23\u4E00\u6B21\u901A\u884C\uFF1B\u7528\u5C0F\u76D8\u5DE9\u56FA\u6C38\u4E45\u5F00\u95E8\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 85,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      3,
      0,
      0,
      2,
      0,
      0,
      3,
      2,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      15
    ],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u817E\u51FA\u5F00\u5173\u53E3",
    orderNo: 85,
    solution: [
      {
        from: 4,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 10
      }
    ],
    seed: 85,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u5360\u636E\u5F00\u5173\u65C1\u7684\u6700\u4F73\u843D\u70B9",
    intent: "\u78C1\u94C1\u5360\u636E\u5F00\u5173\u65C1\u7684\u6700\u4F73\u843D\u70B9\uFF0C\u5148\u8FDC\u7A0B\u6E05\u9664\uFF0C\u518D\u642C\u6570\u8E29\u5F00\u5173\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 86,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      7,
      0,
      0,
      0,
      6,
      0,
      0,
      5,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      24,
      13,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u7559\u4E00\u5757\u53BB\u5F00\u95E8",
    orderNo: 86,
    solution: [
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 24,
        kind: "magnet"
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 7,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 20,
        kind: "magnet"
      },
      {
        from: 0,
        to: 1
      }
    ],
    seed: 86,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 3,
    lesson: "\u5148\u7528\u4E00\u78C1\u6570\u8E29\u5F00\u5173",
    intent: "\u5148\u7528\u4E00\u78C1\u6570\u8E29\u5F00\u5173\uFF0C\u518D\u8FDC\u7A0B\u914D\u5BF9\uFF1B\u5982\u679C\u5148\u5438\u8D70\uFF0C\u5269\u4F59\u6570\u5B57\u5F00\u95E8\u66F4\u7ED5\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 87,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      3,
      4,
      0,
      0,
      2,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        13
      ]
    ],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u5FEB\u7EBF\u8FDB\u95E8",
    orderNo: 87,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 10
      }
    ],
    seed: 87,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 3,
    lesson: "\u95E8\u963B\u6321\u4F20\u9001\u5165\u53E3\u7684\u77ED\u8FDB\u8DEF",
    intent: "\u95E8\u963B\u6321\u4F20\u9001\u5165\u53E3\u7684\u77ED\u8FDB\u8DEF\uFF0C\u5F00\u95E8\u540E\u4F20\u9001\u4E00\u6B21\u5B8C\u6210\u8DE8\u533A\u6536\u5C3E\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 88,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      0,
      0,
      0,
      1,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      8,
      8,
      0,
      0
    ],
    stones: [],
    ice: [
      7
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u7528\u5B8C\u5C31\u5F52\u96F6",
    orderNo: 88,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 12,
        to: 13
      }
    ],
    seed: 88,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 2,
    lesson: "\u5F00\u5173\u4E0A\u7684\u6570\u5B57\u79BB\u5F00\u540E\u76F4\u63A5\u670D\u52A1\u51B0\u76EE\u6807",
    intent: "\u5F00\u5173\u4E0A\u7684\u6570\u5B57\u79BB\u5F00\u540E\u76F4\u63A5\u670D\u52A1\u51B0\u76EE\u6807\uFF0C\u8BA4\u8BC6\u540C\u4E00\u6570\u5B57\u53EF\u627F\u62C5\u4E24\u79CD\u804C\u8D23\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 89,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      1,
      0,
      7,
      0,
      0,
      0,
      0,
      1,
      7
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      7,
      2,
      8
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u5BF9\u89E3\u538B",
    orderNo: 89,
    solution: [
      {
        from: 0,
        to: 7,
        kind: "magnet"
      },
      {
        from: 2,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 89,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 1,
    lesson: "\u4E24\u6B21\u70B9\u51FB\u914D\u5BF9\u5B8C\u6210",
    intent: "\u4E24\u6B21\u70B9\u51FB\u914D\u5BF9\u5B8C\u6210\uFF0C\u907F\u514D\u8FDB\u5165\u7AE0\u672B\u524D\u8FDE\u7EED\u627F\u538B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 90,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      9,
      9,
      0,
      1,
      0,
      3,
      2,
      0,
      2,
      0,
      4,
      3,
      0,
      0,
      0
    ],
    stones: [
      2,
      12,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      },
      {
        switch: 8,
        door: 17
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5148\u5F00\u54EA\u4E00\u6247",
    orderNo: 90,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 90,
    chapter: "\u5148\u540E\u6709\u5E8F",
    difficulty: 4,
    lesson: "\u4E24\u95E8\u63A7\u5236\u4E2D\u592E\u77ED\u5ECA\u7684\u4E24\u4E2A\u53E3",
    intent: "\u4E24\u95E8\u63A7\u5236\u4E2D\u592E\u77ED\u5ECA\u7684\u4E24\u4E2A\u53E3\uFF1B\u5148\u5F00\u4FBF\u4E8E\u540E\u7EED\u8E29\u53E6\u4E00\u5F00\u5173\u7684\u95E8\uFF0C\u518D\u6C47\u5408\u6B8B\u503C\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 91,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      7,
      6,
      7,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u56DE\u5230\u7B2C\u4E00\u6B65",
    orderNo: 91,
    solution: [
      {
        from: 0,
        to: 2
      },
      {
        from: 1,
        to: 3
      }
    ],
    seed: 91,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 1,
    lesson: "\u4E24\u7EC4\u5C0F\u6570\u77ED\u914D\u5BF9",
    intent: "\u4E24\u7EC4\u5C0F\u6570\u77ED\u914D\u5BF9\uFF0C\u7528\u719F\u6089\u753B\u9762\u4F53\u73B0\u5DF2\u7ECF\u638C\u63E1\u7684\u80FD\u529B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 92,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      1,
      0,
      7,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      2,
      4
    ],
    stones: [
      5,
      10
    ],
    ice: [
      3,
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u51B0\u77F3\u901F\u5199",
    orderNo: 92,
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
        to: 3
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 92,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 2,
    lesson: "\u4E24\u4E2A\u8FD1\u5904\u51B0\u76EE\u6807\u548C\u4E00\u6761\u77ED\u7ED5\u8DEF",
    intent: "\u4E24\u4E2A\u8FD1\u5904\u51B0\u76EE\u6807\u548C\u4E00\u6761\u77ED\u7ED5\u8DEF\uFF0C\u8003\u5206\u914D\u800C\u4E0D\u8003\u957F\u94FE\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 93,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      0,
      0,
      0,
      6,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      6,
      0,
      2,
      5,
      5
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      20,
      23,
      22
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u8FDC\u65B9\u56DE\u4FE1",
    orderNo: 93,
    solution: [
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22,
        kind: "magnet"
      }
    ],
    seed: 93,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 3,
    lesson: "\u4E00\u4E2A\u666E\u901A\u5DEE\u503C\u8DE8\u533A",
    intent: "\u4E00\u4E2A\u666E\u901A\u5DEE\u503C\u8DE8\u533A\uFF0C\u8C03\u597D\u4E00\u5BF9\u78C1\u94C1\uFF1B\u53E6\u4E00\u5BF9\u76F4\u63A5\u5B8C\u6210\uFF0C\u5F62\u6210\u5FEB\u6162\u4EA4\u66FF\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 94,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      2,
      7,
      0,
      0,
      0,
      0,
      3,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u95E8\u540E\u5C0F\u7B54\u6848",
    orderNo: 94,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      }
    ],
    seed: 94,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 2,
    lesson: "\u4E00\u6B21\u5F00\u95E8\u52A0\u4E24\u6B21\u5C40\u90E8\u8FD0\u7B97",
    intent: "\u4E00\u6B21\u5F00\u95E8\u52A0\u4E24\u6B21\u5C40\u90E8\u8FD0\u7B97\uFF0C\u6362\u6210\u7B80\u6D01\u7684\u72B6\u6001\u9898\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 95,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      0,
      0,
      8,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      4,
      1,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        14
      ],
      [
        2,
        13
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u51FA\u53E3\u8981\u7559\u4EBA\u5417",
    orderNo: 95,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 8
      }
    ],
    seed: 95,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u51FA\u53E3\u9644\u8FD1\u5404\u6709\u540E\u7EED\u76EE\u6807",
    intent: "\u4E24\u4E2A\u51FA\u53E3\u9644\u8FD1\u5404\u6709\u540E\u7EED\u76EE\u6807\uFF1B\u5148\u670D\u52A1\u51FA\u53E3\u9644\u8FD1\u76EE\u6807\u518D\u9001\u4E0B\u4E00\u5757\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 96,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      1,
      0,
      0,
      0,
      7,
      0,
      6,
      0,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      6,
      0,
      7,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      24,
      4,
      20,
      6,
      18,
      8,
      16
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u78C1\u529B\u70DF\u82B1",
    orderNo: 96,
    solution: [
      {
        from: 0,
        to: 24,
        kind: "magnet"
      },
      {
        from: 4,
        to: 20,
        kind: "magnet"
      },
      {
        from: 6,
        to: 18,
        kind: "magnet"
      },
      {
        from: 8,
        to: 16,
        kind: "magnet"
      }
    ],
    seed: 96,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 1,
    lesson: "\u56DB\u5BF9\u73B0\u6210\u78C1\u94C1",
    intent: "\u56DB\u5BF9\u73B0\u6210\u78C1\u94C1\uFF0C\u4E0D\u505A\u8C03\u6570\uFF0C\u8FDE\u7EED\u5B8C\u6210\u7ED9\u51FA\u534A\u7A0B\u5E86\u795D\u7684\u524D\u594F\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 97,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      0,
      0,
      0,
      2,
      0,
      0,
      7,
      7,
      0,
      0,
      0,
      2,
      2,
      0,
      3
    ],
    stones: [],
    ice: [
      7,
      15
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u51B0\u524D\u7559\u4E00\u6B65",
    orderNo: 97,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 97,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 3,
    lesson: "\u4E00\u6570\u5148\u8E29\u5F00\u5173",
    intent: "\u4E00\u6570\u5148\u8E29\u5F00\u5173\uFF0C\u518D\u4F5C\u4E3A\u4E24\u6B21\u9001\u51B0\u4E2D\u7684\u7B2C\u4E00\u6B21\uFF1B\u53E6\u4E00\u7EC4\u5E76\u884C\u5C31\u5730\u5904\u7406\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 98,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      2,
      1,
      0,
      6,
      0,
      4
    ],
    stones: [
      2,
      7,
      12,
      17
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u6377\u5F84\u4E0E\u5F2F\u8DEF",
    orderNo: 98,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 22
      }
    ],
    seed: 98,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 3,
    lesson: "\u4E00\u7EC4\u9002\u5408\u7ED5\u77ED\u8DEF",
    intent: "\u4E00\u7EC4\u9002\u5408\u7ED5\u77ED\u8DEF\uFF0C\u4E00\u7EC4\u9002\u5408\u4F20\u9001\uFF1B\u8BC6\u522B\u4E24\u7C7B\u8DDD\u79BB\uFF0C\u4E0D\u5F3A\u8FEB\u5168\u8D70\u540C\u4E00\u8DEF\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 99,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      0,
      0,
      1,
      8,
      0,
      0,
      7,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u8F7B\u88C5\u5165\u573A",
    orderNo: 99,
    solution: [
      {
        from: 3,
        to: 4
      },
      {
        from: 7,
        to: 4
      }
    ],
    seed: 99,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 1,
    lesson: "\u4E24\u6570\u4F9D\u6B21\u649E\u5165\u4E00\u4E2A\u51B0\u76EE\u6807",
    intent: "\u4E24\u6570\u4F9D\u6B21\u649E\u5165\u4E00\u4E2A\u51B0\u76EE\u6807\uFF0C\u6240\u6709\u76EE\u6807\u8FD1\u90BB\uFF0C\u6311\u6218\u524D\u51CF\u538B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 100,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      1,
      2,
      0,
      0,
      6,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      2,
      0,
      0,
      0,
      3,
      4,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      24,
      8,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u767E\u5173\u7EAA\u5FF5",
    orderNo: 100,
    solution: [
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 24,
        kind: "magnet"
      },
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
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      },
      {
        from: 16,
        to: 21
      }
    ],
    seed: 100,
    chapter: "\u534A\u7A0B\u6E38\u56ED",
    difficulty: 4,
    lesson: "\u5148\u8BA9\u78C1\u94C1\u5F00\u95E8\uFF0C\u518D\u8BA9\u5B83\u9694\u7A7A\u5F52\u96F6",
    intent: "\u4E00\u78C1\u6570\u5148\u5F00\u95E8\uFF0C\u4E00\u5BF9\u78C1\u94C1\u6E05\u901A\u9053\uFF0C\u666E\u901A\u6570\u5C40\u90E8\u505A\u5DEE\uFF0C\u53E6\u4E00\u5BF9\u8FDC\u7A0B\u6536\u5C3E\uFF1B\u5E86\u795D\u7B2C 100 \u5173\u5B8C\u6210\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 101,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      7,
      0,
      0,
      0,
      7,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u987A\u7740\u7BAD\u5934",
    orderNo: 101,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 5
      }
    ],
    seed: 101,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 1,
    lesson: "\u4ECE\u54EA\u8FB9\u8FDB\u90FD\u884C\uFF0C\u53EA\u80FD\u6CBF\u7BAD\u5934\u79BB\u5F00",
    intent: "\u540C\u6570\u7ECF\u8FC7\u4E00\u683C\u5355\u5411\u5730\u9762\u540E\u76F8\u78B0\uFF1B\u7BAD\u5934\u65B9\u5411\u5C31\u662F\u77ED\u8DEF\u7EBF\u65B9\u5411\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 102,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      5,
      1,
      0,
      0,
      0,
      4,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4FA7\u9762\u4E5F\u80FD\u8FDB",
    orderNo: 102,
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
        to: 5
      }
    ],
    seed: 102,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 2,
    lesson: "\u6570\u5B57\u4ECE\u7BAD\u5934\u4FA7\u9762\u8FDB\u5165",
    intent: "\u6570\u5B57\u4ECE\u7BAD\u5934\u4FA7\u9762\u8FDB\u5165\uFF0C\u968F\u540E\u6CBF\u7BAD\u5934\u79FB\u51FA\uFF1B\u660E\u786E\u53EA\u9650\u5236\u79BB\u5F00\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 103,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      1,
      3,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u8F6C\u5F2F\u63D0\u524D\u60F3",
    orderNo: 103,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 103,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 2,
    lesson: "\u4E24\u4E2A\u5355\u5411\u683C\u5F62\u6210\u4E00\u6B21\u6298\u8F6C",
    intent: "\u4E24\u4E2A\u5355\u5411\u683C\u5F62\u6210\u4E00\u6B21\u6298\u8F6C\uFF1B\u5728\u8FDB\u5165\u524D\u9009\u597D\u6570\u5B57\u4F1A\u5408\u4F4D\u7F6E\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 104,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      0,
      0,
      2,
      8,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u7559\u5728\u8FD9\u91CC\u7B97",
    orderNo: 104,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 6,
        to: 5
      }
    ],
    seed: 104,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 3,
    lesson: "\u5355\u5411\u683C\u4E0A\u7684\u6570\u96BE\u4EE5\u8D70\u5411\u76EE\u6807",
    intent: "\u5355\u5411\u683C\u4E0A\u7684\u6570\u96BE\u4EE5\u8D70\u5411\u76EE\u6807\uFF0C\u4F46\u5176\u4ED6\u6570\u53EF\u649E\u5165\u5B83\uFF0C\u5728\u539F\u5730\u5148\u76F8\u51CF\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 105,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      7,
      6,
      0,
      0,
      6,
      0,
      7,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4E00\u8DEF\u987A\u98CE",
    orderNo: 105,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 7
      },
      {
        from: 2,
        to: 5
      }
    ],
    seed: 105,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 1,
    lesson: "\u7BAD\u5934\u5929\u7136\u671D\u5411\u914D\u5BF9\u6570\u5B57",
    intent: "\u7BAD\u5934\u5929\u7136\u671D\u5411\u914D\u5BF9\u6570\u5B57\uFF0C\u51E0\u4E4E\u4E0D\u589E\u52A0\u989D\u5916\u51B3\u7B56\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 106,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      2,
      4,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u671D\u5411\u51B0\u5757",
    orderNo: 106,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 106,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 3,
    lesson: "\u5148\u628A\u5408\u9002\u6570\u503C\u7559\u5728\u901A\u5411\u51B0\u5757\u7684\u7BAD\u5934\u524D",
    intent: "\u5148\u628A\u5408\u9002\u6570\u503C\u7559\u5728\u901A\u5411\u51B0\u5757\u7684\u7BAD\u5934\u524D\uFF0C\u4E00\u6B21\u8FDB\u5165\u4FBF\u53EF\u9001\u8FBE\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 107,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      2,
      0,
      0,
      0,
      6,
      0,
      1,
      4,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      }
    ],
    arrows: [
      {
        cell: 6,
        direction: "right"
      },
      {
        cell: 7,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u95E8\u5F00\u7684\u65B9\u5411",
    orderNo: 107,
    solution: [
      {
        from: 4,
        to: 0
      },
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
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 107,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 3,
    lesson: "\u5148\u7528\u81EA\u7531\u533A\u57DF\u6570\u5B57\u5F00\u95E8",
    intent: "\u5148\u7528\u81EA\u7531\u533A\u57DF\u6570\u5B57\u5F00\u95E8\uFF0C\u518D\u901A\u8FC7\u6307\u5411\u95E8\u7684\u5355\u5411\u683C\uFF0C\u907F\u514D\u8FDB\u5165\u540E\u53D7\u56F0\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 108,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      2,
      0,
      3,
      0,
      0,
      4,
      4,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        9
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 10,
        direction: "right"
      },
      {
        cell: 11,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6362\u4E00\u4FA7\u8FDB\u7AD9",
    orderNo: 108,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 7
      }
    ],
    seed: 108,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 3,
    lesson: "\u4F20\u9001\u51FA\u53E3\u5728\u7BAD\u5934\u4FA7\u9762",
    intent: "\u4F20\u9001\u51FA\u53E3\u5728\u7BAD\u5934\u4FA7\u9762\uFF0C\u5229\u7528\u51FA\u53E3\u6539\u53D8\u8FDB\u5165\u65B9\u5411\uFF0C\u51CF\u5C11\u7ED5\u884C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 109,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      5,
      0,
      0,
      1,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 0,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u7BAD\u5934\u4E5F\u62E6\u4E0D\u4F4F",
    orderNo: 109,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 0
      },
      {
        from: 0,
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 109,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 2,
    lesson: "\u7BAD\u5934\u7BA1\u79FB\u52A8\uFF0C\u7BA1\u4E0D\u4F4F\u78C1\u94C1\u9694\u7A7A\u914D\u5BF9",
    intent: "\u78C1\u6570\u7AD9\u5728\u5355\u5411\u683C\u4E0A\u4ECD\u53EF\u9694\u7A7A\u5F52\u96F6\uFF1B\u7BAD\u5934\u53EA\u7EA6\u675F\u79FB\u52A8\uFF0C\u4E0D\u7EA6\u675F\u70B9\u9009\u914D\u5BF9\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 110,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      3,
      4,
      0,
      2,
      1,
      3,
      0,
      0,
      6,
      5,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      2
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 6,
        direction: "down"
      },
      {
        cell: 10,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u65B9\u5411\u5C0F\u5408\u594F",
    orderNo: 110,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 7,
        to: 3
      },
      {
        from: 3,
        to: 2
      }
    ],
    seed: 110,
    chapter: "\u6362\u4E2A\u65B9\u5411",
    difficulty: 4,
    lesson: "\u5148\u5728\u4E24\u4FA7\u7B97\u51FA\u4E2D\u95F4\u503C",
    intent: "\u5148\u5728\u4E24\u4FA7\u7B97\u51FA\u4E2D\u95F4\u503C\uFF0C\u518D\u51B3\u5B9A\u54EA\u4E00\u4E2A\u8FDB\u5355\u5411\u901A\u9053\uFF0C\u6700\u7EC8\u9001\u81F3\u51B0\u76EE\u6807\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 111,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      4,
      0,
      0,
      0,
      0,
      3,
      0,
      7,
      7,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      6,
      0,
      3,
      0,
      0,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      35,
      5,
      30
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u66F4\u5927\u7684\u7559\u767D",
    orderNo: 111,
    solution: [
      {
        from: 0,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 30,
        kind: "magnet"
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 27,
        to: 28
      }
    ],
    seed: 111,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 1,
    lesson: "\u5927\u68CB\u76D8\u4E5F\u53EF\u4EE5\u51E0\u6B65\u5F52\u96F6",
    intent: "\u4E24\u5BF9\u666E\u901A\u6570\u8FD1\u90BB\u6D88\uFF0C\u4E24\u5BF9\u78C1\u6570\u8FDC\u7A0B\u6D88\uFF0C\u6574\u76D8\u4E0D\u9700\u957F\u8DDD\u79BB\u642C\u8FD0\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 112,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      1,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      8,
      0,
      0,
      0,
      0,
      6,
      1,
      7,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u4E09\u5904\u5C0F\u8425\u5730",
    orderNo: 112,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 24,
        to: 30
      },
      {
        from: 30,
        to: 31
      }
    ],
    seed: 112,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 2,
    lesson: "\u4E09\u4E2A\u5C40\u90E8\u8FD0\u7B97\u7EC4",
    intent: "\u4E09\u4E2A\u5C40\u90E8\u8FD0\u7B97\u7EC4\uFF0C\u4E24\u7EC4\u5C31\u5730\u6E05\uFF0C\u6700\u540E\u4E00\u7EC4\u501F\u4F20\u9001\u5B8C\u6210\u8DE8\u533A\u914D\u5BF9\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 113,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      4,
      3,
      0,
      0,
      0,
      0,
      4,
      4,
      0,
      0,
      0,
      0,
      5,
      3,
      0
    ],
    stones: [
      2,
      8,
      20,
      26,
      32
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u4E2D\u7EBF\u901A\u884C",
    orderNo: 113,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 33,
        to: 34
      },
      {
        from: 34,
        to: 28
      },
      {
        from: 28,
        to: 22
      }
    ],
    seed: 113,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 3,
    lesson: "\u4E94\u77F3\u4E00\u95E8\u5F62\u6210\u4E2D\u7EBF\u9694\u65AD",
    intent: "\u4E94\u77F3\u4E00\u95E8\u5F62\u6210\u4E2D\u7EBF\u9694\u65AD\uFF1B\u4E24\u8FB9\u6570\u5B57\u9760\u8FD1\u95E8\u53E3\u5E03\u7F6E\uFF0C\u5F00\u95E8\u540E\u77ED\u8DDD\u4F1A\u5408\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 114,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      1,
      0,
      0,
      3,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u5C0F\u9662\u4E00\u7B14",
    orderNo: 114,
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
    seed: 114,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 1,
    lesson: "\u4E00\u6761\u77ED\u5DEE\u503C\u94FE\u6E05\u7A7A",
    intent: "\u4E00\u6761\u77ED\u5DEE\u503C\u94FE\u6E05\u7A7A\uFF0C\u7ACB\u5373\u4ECE\u5927\u76D8\u6062\u590D\u5230\u4E00\u773C\u53EF\u8BFB\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 115,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      1,
      2,
      4,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E24\u7AEF\u7684\u51B0",
    orderNo: 115,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 115,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 3,
    lesson: "\u6BCF\u5BF9\u4F20\u9001\u670D\u52A1\u4E00\u4E2A\u51B0\u76EE\u6807",
    intent: "\u6BCF\u5BF9\u4F20\u9001\u670D\u52A1\u4E00\u4E2A\u51B0\u76EE\u6807\uFF0C\u4E24\u4E2A\u5B50\u9898\u72EC\u7ACB\uFF0C\u4E0D\u5F3A\u8FEB\u5168\u5C40\u641C\u7D22\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 116,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      7,
      7
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "down"
      },
      {
        cell: 9,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u65B9\u5411\u5C0F\u7EC3\u4E60",
    orderNo: 116,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 116,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 2,
    lesson: "\u4E24\u6761\u77ED\u7BAD\u5934\u8DEF\u7EBF\u5404\u505A\u4E00\u6B21\u8FD0\u7B97",
    intent: "\u4E24\u6761\u77ED\u7BAD\u5934\u8DEF\u7EBF\u5404\u505A\u4E00\u6B21\u8FD0\u7B97\uFF0C\u56DE\u987E\u65B9\u5411\u5224\u65AD\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 117,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      1,
      1,
      4,
      0,
      0,
      0,
      0,
      0,
      4,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1
    ],
    stones: [
      2,
      8,
      20,
      26
    ],
    ice: [],
    magnets: [
      14,
      35,
      22,
      30
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u5438\u8D70\u4E2D\u95F4\u90A3\u5BF9",
    orderNo: 117,
    solution: [
      {
        from: 14,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 117,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 3,
    lesson: "\u77F3\u5757\u5F62\u6210\u4E2D\u592E\u7A84\u53E3",
    intent: "\u77F3\u5757\u5F62\u6210\u4E2D\u592E\u7A84\u53E3\uFF0C\u78C1\u94C1\u5148\u79FB\u9664\u5835\u53E3\uFF0C\u518D\u8BA9\u4E24\u8FB9\u77ED\u94FE\u8FDE\u63A5\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 118,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      9,
      0,
      0,
      0,
      0,
      6,
      2,
      0,
      0,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      4,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      4,
      0,
      0,
      2,
      0,
      0,
      3,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u51FA\u53E3\u9519\u4F4D",
    orderNo: 118,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      }
    ],
    seed: 118,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 3,
    lesson: "\u4E24\u51FA\u53E3\u63A5\u5411\u4E0D\u540C\u7BAD\u5934\u5165\u53E3",
    intent: "\u4E24\u51FA\u53E3\u63A5\u5411\u4E0D\u540C\u7BAD\u5934\u5165\u53E3\uFF0C\u5148\u6BD4\u8F83\u51FA\u53E3\u540E\u7684\u53EF\u8FBE\u76EE\u6807\u518D\u51B3\u5B9A\u4F20\u54EA\u7EC4\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 119,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      7,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      7,
      0
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      14,
      4,
      11
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u5C9B\u5FEB\u95EA",
    orderNo: 119,
    solution: [
      {
        from: 1,
        to: 14,
        kind: "magnet"
      },
      {
        from: 4,
        to: 11,
        kind: "magnet"
      }
    ],
    seed: 119,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 1,
    lesson: "\u4E24\u6B21\u8FDC\u7A0B\u5F52\u96F6",
    intent: "\u4E24\u6B21\u8FDC\u7A0B\u5F52\u96F6\uFF0C\u7528\u6781\u77ED\u5173\u4E3A\u672C\u7AE0\u6536\u5C3E\u7559\u4F53\u529B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 120,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      2,
      4,
      0,
      0,
      5,
      5,
      2,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      0,
      1,
      8,
      0,
      0,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      24,
      29
    ],
    magnets: [],
    portals: [
      [
        7,
        25
      ],
      [
        10,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5BBD\u9614\u7684\u7B54\u6848",
    orderNo: 120,
    solution: [
      {
        from: 18,
        to: 12
      },
      {
        from: 12,
        to: 6
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 25,
        to: 24
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 11
      },
      {
        from: 11,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 10
      },
      {
        from: 28,
        to: 29
      }
    ],
    seed: 120,
    chapter: "\u5BBD\u9614\u800C\u8F7B\u5DE7",
    difficulty: 4,
    lesson: "\u4E24\u5C40\u90E8\u7EC4\u5206\u522B\u5236\u6210\u7B54\u6848",
    intent: "\u4E24\u5C40\u90E8\u7EC4\u5206\u522B\u5236\u6210\u7B54\u6848\uFF0C\u5229\u7528\u4E24\u5BF9\u4F20\u9001\u4EA4\u6362\u4E00\u5757\u5173\u952E\u6B8B\u503C\uFF0C\u518D\u5404\u81EA\u9001\u51B0\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 121,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      1,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      15
    ],
    portals: [
      [
        7,
        13
      ]
    ],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4E09\u6B65\u63A5\u529B",
    orderNo: 121,
    solution: [
      {
        from: 4,
        to: 15,
        kind: "magnet"
      },
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 10
      },
      {
        from: 10,
        to: 9
      }
    ],
    seed: 121,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 2,
    lesson: "\u5148\u5438\u8D70\u5F00\u5173\u5165\u53E3\u7684\u78C1\u94C1",
    intent: "\u5148\u5438\u8D70\u5F00\u5173\u5165\u53E3\u7684\u78C1\u94C1\uFF0C\u518D\u8E29\u5F00\u5173\uFF0C\u6700\u540E\u4F20\u9001\u4F1A\u5408\uFF1B\u4E09\u4E2A\u52A8\u4F5C\u7A7A\u95F4\u4E0A\u987A\u6392\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 122,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      2,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      9,
      9,
      0,
      3
    ],
    stones: [],
    ice: [
      24
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 11,
        direction: "up"
      },
      {
        cell: 19,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u51B0\u524D\u7684\u7BAD\u5934",
    orderNo: 122,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 21,
        to: 22
      }
    ],
    seed: 122,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 3,
    lesson: "\u4F20\u9001\u628A\u666E\u901A\u6570\u9001\u5230\u7BAD\u5934\u5165\u53E3",
    intent: "\u4F20\u9001\u628A\u666E\u901A\u6570\u9001\u5230\u7BAD\u5934\u5165\u53E3\uFF0C\u5B8C\u6210\u539F\u5730\u8C03\u503C\u540E\u5411\u51B0\u76EE\u6807\u63A8\u8FDB\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 123,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      2,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      5
    ],
    stones: [
      2,
      12,
      22
    ],
    ice: [],
    magnets: [
      5,
      24
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u5F00\u8DEF\u4E0D\u7ED5\u8DEF",
    orderNo: 123,
    solution: [
      {
        from: 5,
        to: 24,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 16
      }
    ],
    seed: 123,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 3,
    lesson: "\u78C1\u94C1\u6E05\u9664\u5F00\u5173\u65C1\u5835\u53E3",
    intent: "\u78C1\u94C1\u6E05\u9664\u5F00\u5173\u65C1\u5835\u53E3\uFF0C\u95E8\u6253\u5F00\u77F3\u5ECA\uFF0C\u666E\u901A\u6570\u77ED\u8DDD\u5408\u6D41\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 124,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      0,
      2,
      4,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u53EA\u7B97\u4E09\u4E2A\u6570",
    orderNo: 124,
    solution: [
      {
        from: 0,
        to: 3
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 124,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 1,
    lesson: "\u5C0F\u6570\u5B57\u4E09\u6570\u7EC4\u72EC\u7ACB\u5F52\u96F6",
    intent: "\u5C0F\u6570\u5B57\u4E09\u6570\u7EC4\u72EC\u7ACB\u5F52\u96F6\uFF0C\u65E0\u673A\u5173\uFF0C\u523B\u610F\u4E2D\u65AD\u7EC4\u5408\u5B66\u4E60\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 125,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      1,
      3,
      0,
      0,
      1,
      2,
      1,
      0,
      4,
      2
    ],
    stones: [
      2,
      12,
      22
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        8,
        18
      ]
    ],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u95E8\u540E\u6362\u8F66",
    orderNo: 125,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 16
      }
    ],
    seed: 125,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 3,
    lesson: "\u5F00\u95E8\u83B7\u5F97\u9760\u8FD1\u4F20\u9001\u5165\u53E3\u7684\u65B0\u7AD9\u4F4D",
    intent: "\u5F00\u95E8\u83B7\u5F97\u9760\u8FD1\u4F20\u9001\u5165\u53E3\u7684\u65B0\u7AD9\u4F4D\uFF1B\u77F3\u5757\u8BA9\u6B64\u7AD9\u4F4D\u533A\u522B\u4E8E\u957F\u7ED5\u884C\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 126,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      1,
      2,
      1,
      3,
      8,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      8
    ],
    stones: [],
    ice: [
      4,
      24
    ],
    magnets: [
      15,
      20
    ],
    portals: [
      [
        6,
        18
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u51B0\u4E0E\u78C1\u5404\u53D6\u6240\u9700",
    orderNo: 126,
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 10,
        to: 15
      },
      {
        from: 15,
        to: 20,
        kind: "magnet"
      }
    ],
    seed: 126,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u5C40\u90E8\u5DEE\u503C\u5206\u522B\u9001\u51B0\u548C\u8C03\u78C1",
    intent: "\u4E24\u4E2A\u5C40\u90E8\u5DEE\u503C\u5206\u522B\u9001\u51B0\u548C\u8C03\u78C1\uFF1B\u4F20\u9001\u53EA\u642C\u8FD0\u5176\u4E2D\u4E00\u4E2A\uFF0C\u4E0D\u5168\u76D8\u5F80\u8FD4\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 127,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      1,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 5,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u987A\u8DEF\u5F00\u95E8",
    orderNo: 127,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      },
      {
        from: 15,
        to: 14
      }
    ],
    seed: 127,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 2,
    lesson: "\u7BAD\u5934\u901A\u9053\u51FA\u53E3\u65C1\u5C31\u662F\u5F00\u5173",
    intent: "\u7BAD\u5934\u901A\u9053\u51FA\u53E3\u65C1\u5C31\u662F\u5F00\u5173\uFF0C\u628A\u5F00\u95E8\u548C\u6570\u503C\u4F1A\u5408\u5B89\u6392\u5728\u540C\u4E00\u6BB5\u8DEF\u7EBF\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 128,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      1,
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      4,
      3,
      0,
      0,
      0,
      0,
      0,
      4,
      5,
      5,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      6,
      35,
      13,
      30
    ],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 13,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u54EA\u4E2A\u5148\u8FC7",
    orderNo: 128,
    solution: [
      {
        from: 6,
        to: 7
      },
      {
        from: 28,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 13
      },
      {
        from: 13,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 128,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 4,
    lesson: "\u7B2C\u4E00\u5757\u8FC7\u4F20\u9001\u540E\u9700\u5148\u5B8C\u6210\u78C1\u914D\u5BF9",
    intent: "\u7B2C\u4E00\u5757\u8FC7\u4F20\u9001\u540E\u9700\u5148\u5B8C\u6210\u78C1\u914D\u5BF9\uFF0C\u624D\u80FD\u7ED9\u7B2C\u4E8C\u5757\u7559\u51FA\u63A5\u8FD1\u5355\u5411\u683C\u7684\u4F4D\u7F6E\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 129,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      4,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      7,
      0,
      0,
      1
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4E00\u6B21\u8FDC\u884C",
    orderNo: 129,
    solution: [
      {
        from: 12,
        to: 8
      },
      {
        from: 8,
        to: 4
      },
      {
        from: 4,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 129,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 2,
    lesson: "\u56DB\u5757\u666E\u901A\u6570\u5148\u5408\u6210\u4E00\u4E2A\u7B54\u6848",
    intent: "\u56DB\u5757\u666E\u901A\u6570\u5148\u5408\u6210\u4E00\u4E2A\u7B54\u6848\uFF0C\u4EC5\u4F20\u4E00\u6B21\u9001\u51B0\uFF0C\u51CF\u8F7B\u4FE1\u606F\u5BC6\u5EA6\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 130,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      5,
      0,
      0,
      0,
      2,
      0,
      0,
      4,
      0,
      1,
      0,
      0,
      3,
      4,
      5,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u63A5\u529B\u4E0D\u56DE\u5934",
    orderNo: 130,
    solution: [
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 130,
    chapter: "\u673A\u5173\u63A5\u529B",
    difficulty: 3,
    lesson: "\u5F00\u95E8\u6570\u79BB\u5F00\u5F00\u5173\u540E\u76F4\u63A5\u52A0\u5165\u5DEE\u503C\u94FE",
    intent: "\u5F00\u95E8\u6570\u79BB\u5F00\u5F00\u5173\u540E\u76F4\u63A5\u52A0\u5165\u5DEE\u503C\u94FE\uFF0C\u94FE\u5C3E\u6CBF\u7BAD\u5934\u9001\u51B0\uFF1B\u7AE0\u672B\u4EE5\u6D41\u7545\u89E3\u6CD5\u7ED3\u675F\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 131,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u8D70\u8FC7\u5C31\u6D88\u5931",
    orderNo: 131,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 131,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 1,
    lesson: "\u6570\u5B57\u79BB\u5F00\u8584\u6865\uFF0C\u6865\u5C31\u4F1A\u6D88\u5931",
    intent: "\u4E24\u4E2A\u540C\u6570\uFF0C\u63A8\u8350\u8DEF\u7EBF\u7A7F\u8FC7\u4E2D\u5FC3\u8584\u6865\uFF1B\u79BB\u6865\u540E\u5C55\u793A\u574D\u584C\uFF0C\u4ECD\u6709\u666E\u901A\u5730\u9762\u53EF\u7ED5\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 132,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      9,
      0,
      0,
      2,
      0,
      0,
      0,
      7
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u5728\u6865\u4E0A\u76F8\u9047",
    orderNo: 132,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 132,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 2,
    lesson: "\u6865\u4E0A\u7559\u4E0B\u975E\u96F6\u6570\u5B57\uFF0C\u6865\u5C31\u4E0D\u4F1A\u584C",
    intent: "\u4E24\u6570\u5148\u5728\u6865\u4E0A\u505A\u975E\u96F6\u76F8\u51CF\uFF0C\u6865\u4ECD\u5728\uFF1B\u7ED3\u679C\u518D\u79BB\u6865\u914D\u5BF9\uFF0C\u533A\u5206\u5360\u636E\u4E0E\u79BB\u5F00\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 133,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      1,
      3,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5148\u5408\u518D\u8FC7",
    orderNo: 133,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 11
      }
    ],
    seed: 133,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 2,
    lesson: "\u4E09\u77F3\u52A0\u4E00\u6865\u6784\u6210\u5206\u9694\u7EBF",
    intent: "\u4E09\u77F3\u52A0\u4E00\u6865\u6784\u6210\u5206\u9694\u7EBF\uFF1B\u628A\u8D77\u5CB8\u6570\u5B57\u5408\u6210\u4E00\u5757\u540E\u8FC7\u6865\uFF0C\u4E0D\u5206\u6279\u8FD0\u8F93\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 134,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      0,
      1,
      0,
      2,
      2,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      1
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6700\u540E\u4E00\u4F4D\u8FC7\u6865",
    orderNo: 134,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 134,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 3,
    lesson: "\u6865\u4E24\u4FA7\u5206\u522B\u53EF\u5C31\u5730\u6D88\u4E00\u7EC4",
    intent: "\u6865\u4E24\u4FA7\u5206\u522B\u53EF\u5C31\u5730\u6D88\u4E00\u7EC4\uFF1B\u6700\u540E\u53EA\u8BA9\u4E00\u4E2A\u6B8B\u503C\u901A\u8FC7\uFF0C\u907F\u514D\u5C01\u8DEF\u540E\u5269\u6570\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 135,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      6,
      0,
      0,
      6,
      0,
      5,
      5,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5F52\u96F6\u4E5F\u4F1A\u584C",
    orderNo: 135,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 6,
        to: 7
      }
    ],
    seed: 135,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 1,
    lesson: "\u6865\u4E0A\u5F52\u96F6\uFF0C\u4E5F\u4F1A\u8BA9\u6865\u6D88\u5931",
    intent: "\u4E00\u5BF9\u5728\u6865\u4E0A\u5F52\u96F6\u4F7F\u6865\u574D\u584C\uFF0C\u53E6\u4E00\u5BF9\u5DF2\u5728\u65C1\u8FB9\u76F8\u90BB\uFF1B\u7528\u5B89\u5168\u5C40\u9762\u6559\u5B66\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 136,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      2,
      0,
      3,
      6,
      0,
      6,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      1,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5,
      9
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E24\u5EA7\u6865\u5404\u4E00\u6B21",
    orderNo: 136,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      }
    ],
    seed: 136,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 3,
    lesson: "\u4E00\u6761\u5206\u9694\u7EBF\u4E0A\u7559\u4E24\u5EA7\u8584\u6865",
    intent: "\u4E00\u6761\u5206\u9694\u7EBF\u4E0A\u7559\u4E24\u5EA7\u8584\u6865\uFF1B\u4E24\u7EC4\u7ED3\u679C\u5404\u7528\u4E00\u5EA7\uFF0C\u63D0\u524D\u5206\u914D\u51FA\u53E3\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 137,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      5,
      1,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      5,
      4,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u51B0\u5728\u5F7C\u5CB8",
    orderNo: 137,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 137,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 3,
    lesson: "\u6865\u662F\u8FD1\u8DEF",
    intent: "\u6865\u662F\u8FD1\u8DEF\uFF0C\u7ED5\u8DEF\u4ECD\u53EF\u8D70\uFF1B\u5148\u5236\u6210\u51B0\u7684\u5339\u914D\u503C\u518D\u8FC7\u6865\uFF0C\u8BA9\u6700\u77ED\u8DEF\u7EBF\u81EA\u7136\u6E05\u6670\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 138,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      0,
      1,
      6,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      11,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u8DE8\u6865\u540E\u76F8\u5438",
    orderNo: 138,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 138,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 3,
    lesson: "\u666E\u901A\u6570\u8FC7\u6865\u8C03\u78C1",
    intent: "\u666E\u901A\u6570\u8FC7\u6865\u8C03\u78C1\uFF0C\u6865\u584C\u540E\u4E24\u78C1\u4ECD\u53EF\u8FDC\u7A0B\u6E05\u7A7A\uFF0C\u4F53\u9A8C\u5C01\u8DEF\u5E76\u975E\u603B\u662F\u5931\u8D25\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 139,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      9,
      2,
      0,
      0,
      0,
      0,
      0,
      7,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u8FC7\u6865\u5C0F\u6B65\u8D70",
    orderNo: 139,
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
      }
    ],
    seed: 139,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 2,
    lesson: "\u4E09\u6570\u4E00\u6761\u77ED\u94FE",
    intent: "\u4E09\u6570\u4E00\u6761\u77ED\u94FE\uFF0C\u53EA\u9700\u51B3\u5B9A\u5728\u54EA\u4E00\u4FA7\u76F8\u51CF\uFF1B\u4E0D\u518D\u6DFB\u52A0\u7B2C\u4E8C\u4E2A\u673A\u5173\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 140,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      4,
      0,
      0,
      0,
      0,
      4,
      2,
      0,
      0,
      0,
      5,
      4
    ],
    stones: [
      2,
      7,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u628A\u8DEF\u7528\u5728\u6700\u540E",
    orderNo: 140,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      },
      {
        from: 24,
        to: 19
      }
    ],
    seed: 140,
    chapter: "\u8DEF\u53EA\u8D70\u4E00\u6B21",
    difficulty: 4,
    lesson: "\u56DB\u77F3\u4E00\u6865\u5B8C\u5168\u9694\u5F00\u4E24\u5CB8",
    intent: "\u56DB\u77F3\u4E00\u6865\u5B8C\u5168\u9694\u5F00\u4E24\u5CB8\uFF0C\u4E24\u5CB8\u5148\u6D88\u5C40\u90E8\uFF0C\u6700\u540E\u6B8B\u503C\u4E00\u6B21\u8FC7\u6865\u4F1A\u5408\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 141,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      0,
      0,
      1,
      0,
      2,
      2,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [
      5
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6CBF\u7BAD\u5934\u8FC7\u6865",
    orderNo: 141,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 141,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 2,
    lesson: "\u7BAD\u5934\u5728\u6865\u524D",
    intent: "\u7BAD\u5934\u5728\u6865\u524D\uFF0C\u63D0\u9192\u5148\u9009\u597D\u51C6\u5907\u8FC7\u6865\u7684\u7ED3\u679C\uFF1B\u6865\u540E\u76F4\u63A5\u63A5\u76EE\u6807\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 142,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      3,
      4,
      0,
      0,
      0,
      0,
      4,
      0,
      1,
      0,
      6,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      6,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 13,
        door: 7
      }
    ],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u53BB\u7A0B\u6865\uFF0C\u56DE\u7A0B\u95E8",
    orderNo: 142,
    solution: [
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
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
        from: 6,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 20,
        to: 21
      }
    ],
    seed: 142,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 3,
    lesson: "\u6570\u5B57\u901A\u8FC7\u8584\u6865\u5230\u5F00\u5173",
    intent: "\u6570\u5B57\u901A\u8FC7\u8584\u6865\u5230\u5F00\u5173\uFF0C\u5F00\u51FA\u53E6\u4E00\u6761\u77ED\u8DEF\uFF0C\u540E\u7EED\u6570\u5B57\u8D70\u95E8\u800C\u975E\u539F\u6865\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 143,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      5,
      0,
      2,
      4,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      1,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        7,
        21
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u6865\u65AD\u4E5F\u80FD\u56DE\u6765",
    orderNo: 143,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
      },
      {
        from: 8,
        to: 7
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      }
    ],
    seed: 143,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 3,
    lesson: "\u5148\u7ECF\u6865\u8FDB\u5165\u8FD0\u7B97\u533A",
    intent: "\u5148\u7ECF\u6865\u8FDB\u5165\u8FD0\u7B97\u533A\uFF0C\u505A\u5DEE\u540E\u7ECF\u4F20\u9001\u8FD4\u56DE\u53E6\u4E00\u4F1A\u5408\u70B9\uFF0C\u907F\u514D\u65E0\u610F\u4E49\u539F\u8DEF\u5F80\u8FD4\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 144,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      5,
      1,
      0,
      0,
      2,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      4,
      8
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u78C1\u94C1\u8F7B\u8F7B\u78B0",
    orderNo: 144,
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
        to: 8,
        kind: "magnet"
      }
    ],
    seed: 144,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 1,
    lesson: "\u4E00\u6B21\u5C40\u90E8\u8C03\u503C\u3001\u4E00\u6B21\u8FDC\u7A0B\u914D\u5BF9",
    intent: "\u4E00\u6B21\u5C40\u90E8\u8C03\u503C\u3001\u4E00\u6B21\u8FDC\u7A0B\u914D\u5BF9\uFF0C\u79FB\u9664\u8DEF\u7EBF\u72B6\u6001\u8D1F\u62C5\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 145,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      2,
      1,
      6,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      7
    ],
    stones: [],
    ice: [
      4,
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      12
    ],
    optimalSteps: 9,
    twoStarMax: 11,
    title: "\u6865\u5934\u7B49\u7B54\u6848",
    orderNo: 145,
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 145,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 3,
    lesson: "\u5148\u6D88\u8FD1\u5CB8\u51B0\u76EE\u6807",
    intent: "\u5148\u6D88\u8FD1\u5CB8\u51B0\u76EE\u6807\uFF0C\u518D\u5E26\u6700\u7EC8\u6570\u503C\u8FC7\u6865\u670D\u52A1\u8FDC\u5CB8\uFF0C\u660E\u786E\u5148\u540E\u670D\u52A1\u987A\u5E8F\u3002",
    referenceSteps: 9,
    optimalProven: false
  },
  {
    id: 146,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      2,
      0,
      0,
      1,
      9,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u6865\u4E0A\u7684\u78C1\u94C1",
    orderNo: 146,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 146,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 2,
    lesson: "\u5148\u5728\u78C1\u94C1\u4E0A\u505A\u51CF\u6CD5\uFF0C\u518D\u9694\u7A7A\u6D88\u6865",
    intent: "\u78C1\u94C1\u4F4D\u4E8E\u8584\u6865\uFF1B\u5148\u8BA9\u666E\u901A\u6570\u5229\u7528\u6865\u4E0A\u843D\u70B9\u8FD0\u7B97\uFF0C\u6700\u540E\u624D\u8FDC\u7A0B\u6D88\u78C1\u4F7F\u6865\u584C\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 147,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      3,
      0,
      0,
      1,
      2,
      0,
      1,
      0,
      0,
      6,
      0,
      0,
      0,
      0,
      0,
      8,
      0,
      0,
      0,
      0,
      0,
      1,
      2,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      6
    ],
    stones: [
      2,
      14,
      20,
      32
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        13,
        34
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      8,
      26
    ],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u7559\u4E0B\u4E00\u6761\u901A\u8DEF",
    orderNo: 147,
    solution: [
      {
        from: 0,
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
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 3
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 34,
        to: 35
      }
    ],
    seed: 147,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 3,
    lesson: "\u4E24\u5EA7\u6865\u4E0E\u4E00\u5BF9\u4F20\u9001\u63D0\u4F9B\u4E09\u6761\u8DE8\u533A\u529E\u6CD5",
    intent: "\u4E24\u5EA7\u6865\u4E0E\u4E00\u5BF9\u4F20\u9001\u63D0\u4F9B\u4E09\u6761\u8DE8\u533A\u529E\u6CD5\uFF1B\u628A\u9700\u8981\u6700\u540E\u6C47\u5408\u7684\u6570\u7559\u7ED9\u4F20\u9001\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 148,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      4,
      3,
      4,
      3,
      5,
      4
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "down"
      }
    ],
    bridges: [
      18
    ],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5148\u5F00\u518D\u8FC7",
    orderNo: 148,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 24,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 20
      }
    ],
    seed: 148,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 4,
    lesson: "\u8E29\u5F00\u5173\u6253\u5F00\u6865\u540E\u51FA\u53E3",
    intent: "\u8E29\u5F00\u5173\u6253\u5F00\u6865\u540E\u51FA\u53E3\uFF0C\u518D\u8FDB\u5165\u7BAD\u5934\u4E0E\u8584\u6865\u77ED\u901A\u9053\uFF1B\u64CD\u4F5C\u987A\u5E8F\u53EF\u5728\u76D8\u9762\u4E0A\u8FFD\u8E2A\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 149,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      0,
      0,
      6,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      10
    ],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u8FD1\u5904\u5C31\u80FD\u6D88",
    orderNo: 149,
    solution: [
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 149,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 2,
    lesson: "\u4E24\u5757\u666E\u901A\u6570\u5C31\u5730\u5408\u503C",
    intent: "\u4E24\u5757\u666E\u901A\u6570\u5C31\u5730\u5408\u503C\uFF0C\u53E6\u4E00\u5757\u534F\u52A9\u9001\u51B0\uFF1B\u8584\u6865\u53EA\u7528\u4E00\u6B21\uFF0C\u4E0D\u9700\u5168\u5C40\u91CD\u6392\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 150,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      2,
      0,
      0,
      7,
      7,
      0,
      5,
      7,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      2,
      0,
      0,
      3,
      0,
      0,
      2,
      0,
      0,
      5,
      4,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [
      2,
      14,
      20,
      32
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 9,
        door: 26
      }
    ],
    arrows: [],
    bridges: [
      8
    ],
    optimalSteps: 13,
    twoStarMax: 15,
    title: "\u6362\u8DEF\u7684\u827A\u672F",
    orderNo: 150,
    solution: [
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 15
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 27,
        to: 26
      },
      {
        from: 26,
        to: 25
      },
      {
        from: 25,
        to: 24
      },
      {
        from: 24,
        to: 18
      },
      {
        from: 18,
        to: 12
      },
      {
        from: 12,
        to: 6
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 3,
        to: 4
      }
    ],
    seed: 150,
    chapter: "\u6539\u9053\u9AD8\u624B",
    difficulty: 5,
    lesson: "\u5148\u8FC7\u6865\u5F00\u95E8\uFF0C\u6865\u65AD\u540E\u4ECE\u95E8\u53E3\u8D70",
    intent: "\u5206\u9694\u7EBF\u542B\u95E8\u4E0E\u8584\u6865\u4E24\u5904\u901A\u9053\uFF1B\u7528\u4E00\u6570\u8FC7\u6865\u5F00\u95E8\uFF0C\u968F\u540E\u4E24\u5CB8\u901A\u8FC7\u95E8\u505A\u77ED\u8DDD\u534F\u4F5C\u3002",
    referenceSteps: 13,
    optimalProven: false
  },
  {
    id: 151,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      3,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      3,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      5
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      35,
      5,
      30,
      8,
      27,
      10,
      25
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5927\u76D8\u56DB\u8FDE",
    orderNo: 151,
    solution: [
      {
        from: 0,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 30,
        kind: "magnet"
      },
      {
        from: 8,
        to: 27,
        kind: "magnet"
      },
      {
        from: 10,
        to: 25,
        kind: "magnet"
      }
    ],
    seed: 151,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 1,
    lesson: "\u56DB\u5BF9\u76F4\u63A5\u8FDC\u7A0B\u5F52\u96F6",
    intent: "\u56DB\u5BF9\u76F4\u63A5\u8FDC\u7A0B\u5F52\u96F6\uFF0C\u7D27\u8DDF\u7B2C 150 \u5173\u91CA\u653E\u538B\u529B\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 152,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      0,
      0,
      1,
      5,
      1,
      0,
      0,
      2,
      0,
      0,
      0,
      4,
      0,
      0
    ],
    stones: [],
    ice: [
      5
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u51B0\u662F\u8BA1\u7B97\u53F0",
    orderNo: 152,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      }
    ],
    seed: 152,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 3,
    lesson: "\u51B0\u76EE\u6807\u63A5\u53D7\u8FDE\u7EED\u4E09\u6B21\u8C03\u503C",
    intent: "\u51B0\u76EE\u6807\u63A5\u53D7\u8FDE\u7EED\u4E09\u6B21\u8C03\u503C\uFF1B\u56FA\u5B9A\u6570\u5B57\u627F\u62C5\u6574\u4E2A\u5DEE\u503C\u94FE\uFF0C\u800C\u975E\u53EA\u5F53\u6700\u7EC8\u6536\u4EF6\u4EBA\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 153,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      9,
      0,
      0,
      1,
      2,
      2,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [
      7,
      12,
      17
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        8
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4F20\u9001\u53EA\u4E3A\u8F6C\u8EAB",
    orderNo: 153,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 8,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 14
      },
      {
        from: 14,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 153,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 3,
    lesson: "\u4F20\u9001\u4E24\u7AEF\u8DDD\u79BB\u4E0D\u8FDC\u4F46\u5206\u5C45\u77F3\u5757\u4E24\u4FA7",
    intent: "\u4F20\u9001\u4E24\u7AEF\u8DDD\u79BB\u4E0D\u8FDC\u4F46\u5206\u5C45\u77F3\u5757\u4E24\u4FA7\uFF0C\u4EF7\u503C\u5728\u8FDB\u5165\u89D2\u5EA6\uFF0C\u800C\u975E\u8DE8\u5F88\u8FDC\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 154,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      0,
      0,
      2,
      7,
      1,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u78C1\u94C1\u5F53\u5E95\u5EA7",
    orderNo: 154,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 154,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 3,
    lesson: "\u591A\u4E2A\u666E\u901A\u6570\u8F6E\u6D41\u649E\u540C\u4E00\u78C1\u76EE\u6807",
    intent: "\u591A\u4E2A\u666E\u901A\u6570\u8F6E\u6D41\u649E\u540C\u4E00\u78C1\u76EE\u6807\uFF0C\u6700\u540E\u4E00\u6B21\u8C03\u503C\u624D\u914D\u5BF9\uFF1B\u78C1\u94C1\u4E5F\u662F\u7A33\u5B9A\u843D\u70B9\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 155,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      0,
      0,
      1,
      0,
      0,
      0,
      5,
      2
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5F00\u5173\u987A\u8DEF\u8E29",
    orderNo: 155,
    solution: [
      {
        from: 0,
        to: 3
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
        from: 8,
        to: 7
      }
    ],
    seed: 155,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 1,
    lesson: "\u81EA\u7136\u914D\u5BF9\u8DEF\u7EBF\u987A\u4FBF\u5F00\u95E8",
    intent: "\u81EA\u7136\u914D\u5BF9\u8DEF\u7EBF\u987A\u4FBF\u5F00\u95E8\uFF0C\u65E0\u9700\u4E13\u95E8\u6D3E\u4E00\u5757\u6570\u53BB\u670D\u52A1\u5F00\u5173\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 156,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      2,
      1,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      5,
      4,
      0,
      0,
      0,
      0,
      2
    ],
    stones: [],
    ice: [
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 8,
        direction: "down"
      },
      {
        cell: 13,
        direction: "down"
      },
      {
        cell: 18,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u53CD\u5411\u770B\u7BAD\u5934",
    orderNo: 156,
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
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      }
    ],
    seed: 156,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 3,
    lesson: "\u4ECE\u51B0\u76EE\u6807\u53CD\u63A8\u6700\u540E\u4E00\u4E2A\u7BAD\u5934",
    intent: "\u4ECE\u51B0\u76EE\u6807\u53CD\u63A8\u6700\u540E\u4E00\u4E2A\u7BAD\u5934\uFF0C\u518D\u627E\u53EF\u751F\u6210\u6240\u9700\u6570\u503C\u7684\u4F4D\u7F6E\uFF1B\u5F15\u5BFC\u5012\u63A8\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 157,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      2,
      0,
      0,
      1,
      9,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      3,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "down"
      }
    ],
    bridges: [
      5
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u5148\u5728\u6865\u4E0A\u7B97",
    orderNo: 157,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 10
      },
      {
        from: 10,
        to: 14
      }
    ],
    seed: 157,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 3,
    lesson: "\u5148\u5728\u6865\u4E0A\u76F8\u51CF\uFF0C\u6700\u540E\u518D\u79BB\u5F00",
    intent: "\u6865\u4E0A\u8FDE\u7EED\u76F8\u51CF\u4F46\u4FDD\u6301\u975E\u96F6\uFF0C\u6700\u7EC8\u4E00\u6B21\u79BB\u6865\u6CBF\u7BAD\u5934\u6536\u5C3E\uFF1B\u6865\u4E0D\u662F\u53EA\u7528\u6765\u7ECF\u8FC7\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 158,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      2,
      1,
      5,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      6,
      2,
      1,
      0,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      3
    ],
    stones: [],
    ice: [
      24
    ],
    magnets: [],
    portals: [
      [
        6,
        18
      ],
      [
        8,
        22
      ]
    ],
    gates: [
      {
        switch: 19,
        door: 13
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u4E24\u4E2A\u51FA\u53E3\u4E24\u79CD\u7528\u6CD5",
    orderNo: 158,
    solution: [
      {
        from: 2,
        to: 1
      },
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 8
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 158,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 4,
    lesson: "\u4E00\u5BF9\u4F20\u9001\u7528\u4E8E\u9760\u8FD1\u5F00\u5173",
    intent: "\u4E00\u5BF9\u4F20\u9001\u7528\u4E8E\u9760\u8FD1\u5F00\u5173\uFF0C\u4E00\u5BF9\u7528\u4E8E\u9001\u51B0\uFF1B\u5148\u8BC6\u522B\u804C\u8D23\uFF0C\u518D\u9009\u8FD0\u8F93\u987A\u5E8F\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 159,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      1,
      0,
      3,
      6,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5C0F\u8303\u56F4\u6536\u675F",
    orderNo: 159,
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
        from: 5,
        to: 4
      }
    ],
    seed: 159,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 2,
    lesson: "\u5168\u90E8\u666E\u901A\u6570\u9760\u8FD1\u51B0\u76EE\u6807",
    intent: "\u5168\u90E8\u666E\u901A\u6570\u9760\u8FD1\u51B0\u76EE\u6807\uFF0C\u505A\u4E00\u6BB5\u660E\u786E\u77ED\u94FE\uFF0C\u56DE\u5230\u6838\u5FC3\u7B97\u672F\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 160,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      9,
      0,
      0,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      0,
      0,
      5,
      2,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      5,
      0,
      0,
      2,
      2,
      0,
      4,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      23,
      35,
      32,
      30
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u5C11\u8D70\u7684\u90A3\u6761\u8DEF",
    orderNo: 160,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      },
      {
        from: 32,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 160,
    chapter: "\u4E00\u9898\u4E00\u53D1\u73B0",
    difficulty: 5,
    lesson: "\u7BAD\u5934\u7EA6\u675F\u4E24\u5904\u51FA\u53E3",
    intent: "\u7BAD\u5934\u7EA6\u675F\u4E24\u5904\u51FA\u53E3\uFF0C\u5148\u5229\u7528\u78C1\u94C1\u817E\u51FA\u63A5\u8FD1\u70B9\uFF0C\u518D\u628A\u4E24\u7EC4\u5DEE\u503C\u9001\u5230\u5404\u81EA\u51FA\u53E3\u4FA7\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 161,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      7,
      0,
      1,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4E24\u6B65\u56DE\u521D\u5FC3",
    orderNo: 161,
    solution: [
      {
        from: 0,
        to: 2
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 161,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 1,
    lesson: "\u4E09\u6570\u77ED\u94FE\u6E05\u7A7A",
    intent: "\u4E09\u6570\u77ED\u94FE\u6E05\u7A7A\uFF0C\u4EE5\u6781\u5C0F\u573A\u666F\u627F\u63A5\u4E0A\u4E00\u7AE0\u6311\u6218\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 162,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      3,
      2,
      0,
      0,
      2,
      1,
      0,
      0,
      8
    ],
    stones: [],
    ice: [
      0
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u89D2\u843D\u91CC\u7684\u51B0",
    orderNo: 162,
    solution: [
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
        to: 1
      },
      {
        from: 1,
        to: 0
      }
    ],
    seed: 162,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 2,
    lesson: "\u51B0\u5728\u89D2\u843D",
    intent: "\u51B0\u5728\u89D2\u843D\uFF0C\u666E\u901A\u6570\u56F4\u6210\u77ED\u94FE\uFF1B\u6700\u540E\u4E00\u51CF\u7684\u65B9\u5411\u51B3\u5B9A\u662F\u5426\u8FD8\u9700\u642C\u8FD0\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 163,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      2,
      0,
      0,
      0,
      1,
      0,
      1,
      4
    ],
    stones: [
      4
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u4E00\u77F3\u4E24\u79CD\u8D70\u6CD5",
    orderNo: 163,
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
        from: 5,
        to: 8
      },
      {
        from: 8,
        to: 7
      }
    ],
    seed: 163,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 3,
    lesson: "\u4E24\u6761\u53EF\u884C\u89E3\u5206\u522B\u5148\u7ED5\u8DEF\u548C\u5148\u76F8\u51CF",
    intent: "\u4E24\u6761\u53EF\u884C\u89E3\u5206\u522B\u5148\u7ED5\u8DEF\u548C\u5148\u76F8\u51CF\uFF0C\u9F13\u52B1\u6BD4\u8F83\uFF0C\u4E0D\u9760\u6B7B\u5C40\u5236\u9020\u96BE\u5EA6\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 164,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      1,
      8,
      2,
      0,
      1,
      0,
      3,
      9,
      0
    ],
    stones: [],
    ice: [],
    magnets: [
      1,
      7
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5C0F\u78C1\u529B\u5DE5\u574A",
    orderNo: 164,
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
        from: 4,
        to: 7
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 1,
        to: 7,
        kind: "magnet"
      }
    ],
    seed: 164,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u78C1\u76EE\u6807\u65C1\u5404\u6709\u4E24\u4E2A\u666E\u901A\u6570",
    intent: "\u4E24\u4E2A\u78C1\u76EE\u6807\u65C1\u5404\u6709\u4E24\u4E2A\u666E\u901A\u6570\uFF0C\u627E\u5230\u4E24\u8FB9\u90FD\u80FD\u5F97\u5230\u7684\u540C\u4E00\u6570\u503C\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 165,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      0,
      5,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      9,
      0,
      0,
      0,
      0,
      9
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5,
      10
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u4E24\u6865\u77ED\u6B4C",
    orderNo: 165,
    solution: [
      {
        from: 5,
        to: 1
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 10,
        to: 14
      },
      {
        from: 14,
        to: 15
      }
    ],
    seed: 165,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 2,
    lesson: "\u4E24\u5BF9\u6570\u5B57\u5404\u7528\u4E00\u6865\u72EC\u7ACB\u5B8C\u6210",
    intent: "\u4E24\u5BF9\u6570\u5B57\u5404\u7528\u4E00\u6865\u72EC\u7ACB\u5B8C\u6210\uFF0C\u6865\u7684\u72B6\u6001\u76F4\u89C2\u4E14\u4E92\u4E0D\u5F71\u54CD\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 166,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      6,
      0,
      3,
      0,
      2,
      1,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        1,
        7
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 4,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u62D0\u89D2\u4F20\u9001",
    orderNo: 166,
    solution: [
      {
        from: 0,
        to: 1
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
        from: 5,
        to: 2
      }
    ],
    seed: 166,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 3,
    lesson: "\u4F20\u9001\u4E0E\u5355\u5411\u683C\u5360\u4E09\u4E2A\u4E0D\u540C\u5730\u9762\u683C",
    intent: "\u4F20\u9001\u4E0E\u5355\u5411\u683C\u5360\u4E09\u4E2A\u4E0D\u540C\u5730\u9762\u683C\uFF0C\u9009\u5BF9\u8FDB\u5165\u65B9\u5411\u5373\u53EF\u7F29\u6210\u77ED\u89E3\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 167,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      9,
      0,
      0,
      2,
      0,
      0,
      0,
      6,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 4,
        door: 5
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u95E8\u5F00\u5373\u76F8\u9022",
    orderNo: 167,
    solution: [
      {
        from: 0,
        to: 3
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
        from: 8,
        to: 7
      }
    ],
    seed: 167,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 1,
    lesson: "\u5148\u8E29\u5F00\u5173\u540E\u5C31\u8FD1\u6D88\u4E24\u7EC4",
    intent: "\u5148\u8E29\u5F00\u5173\u540E\u5C31\u8FD1\u6D88\u4E24\u7EC4\uFF0C\u7EAF\u7CB9\u4EAB\u53D7\u5DF2\u638C\u63E1\u7684\u673A\u5236\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 168,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      0,
      1,
      0,
      0,
      1,
      9,
      1,
      0,
      0,
      1,
      0,
      0,
      0,
      4,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      5,
      15
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 9,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u628A\u78C1\u6027\u7559\u5230\u6700\u540E",
    orderNo: 168,
    solution: [
      {
        from: 1,
        to: 5
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 6,
        to: 5
      },
      {
        from: 13,
        to: 9
      },
      {
        from: 9,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 168,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 4,
    lesson: "\u4E00\u78C1\u76EE\u6807\u5728\u5355\u5411\u683C\u4E0A",
    intent: "\u4E00\u78C1\u76EE\u6807\u5728\u5355\u5411\u683C\u4E0A\uFF0C\u666E\u901A\u6570\u6309\u987A\u5E8F\u649E\u5165\uFF1B\u78C1\u6027\u76EE\u6807\u7559\u5230\u672B\u5C3E\u9694\u7A7A\u6E05\u9664\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 169,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      8,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      5
    ],
    stones: [],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      4
    ],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u51B0\u6865\u5C0F\u54C1",
    orderNo: 169,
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
        to: 5
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 169,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 2,
    lesson: "\u51B0\u5728\u6865\u65C1",
    intent: "\u51B0\u5728\u6865\u65C1\uFF1B\u5408\u51FA\u7B54\u6848\u540E\u4E00\u6B21\u7ECF\u8FC7\u6865\uFF0C\u907F\u514D\u591A\u9001\u51E0\u8D9F\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 170,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      5,
      1,
      2,
      0,
      6,
      0,
      0,
      2,
      7,
      0,
      0,
      0,
      7,
      0,
      0,
      6
    ],
    stones: [],
    ice: [
      7
    ],
    magnets: [
      4,
      15
    ],
    portals: [],
    gates: [
      {
        switch: 5,
        door: 6
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 7,
    twoStarMax: 9,
    title: "\u65B9\u5BF8\u6709\u7B54\u6848",
    orderNo: 170,
    solution: [
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 15,
        kind: "magnet"
      },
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
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 8,
        to: 12
      }
    ],
    seed: 170,
    chapter: "\u5C0F\u76D8\u5927\u667A\u6167",
    difficulty: 3,
    lesson: "\u78C1\u6570\u5148\u8E29\u5F00\u5173\u540E\u8C03\u503C\u914D\u5BF9",
    intent: "\u78C1\u6570\u5148\u8E29\u5F00\u5173\u540E\u8C03\u503C\u914D\u5BF9\uFF0C\u5269\u4F59\u666E\u901A\u6570\u9001\u51B0\uFF1B\u7528\u4E2D\u7B49\u96BE\u5EA6\u7ED3\u675F\u7F29\u76D8\u7AE0\u3002",
    referenceSteps: 7,
    optimalProven: false
  },
  {
    id: 171,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      7,
      2,
      0,
      2,
      3,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      6,
      2,
      0,
      1,
      3
    ],
    stones: [],
    ice: [
      4,
      24
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 8,
    twoStarMax: 10,
    title: "\u4E24\u8FB9\u5404\u81EA\u5F00\u5DE5",
    orderNo: 171,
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
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 20,
        to: 21
      },
      {
        from: 21,
        to: 22
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 171,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 2,
    lesson: "\u4E24\u4E2A\u72EC\u7ACB\u51B0\u76EE\u6807",
    intent: "\u4E24\u4E2A\u72EC\u7ACB\u51B0\u76EE\u6807\uFF0C\u65E0\u5171\u4EAB\u5173\u952E\u6570\uFF0C\u91CD\u65B0\u6269\u76D8\u4F46\u4E0D\u7ED9\u590D\u6742\u4F9D\u8D56\u3002",
    referenceSteps: 8,
    optimalProven: false
  },
  {
    id: 172,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      5,
      3,
      0,
      4,
      0,
      0,
      5,
      4,
      0,
      5,
      3,
      0,
      0,
      0,
      0,
      3,
      4,
      0
    ],
    stones: [
      2,
      8,
      14,
      20,
      26,
      32
    ],
    ice: [],
    magnets: [],
    portals: [
      [
        13,
        15
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u4E00\u8D9F\u642C\u4E00\u4E2A\u7B54\u6848",
    orderNo: 172,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 18
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 25,
        to: 19
      },
      {
        from: 19,
        to: 13
      },
      {
        from: 15,
        to: 21
      },
      {
        from: 21,
        to: 27
      },
      {
        from: 27,
        to: 33
      },
      {
        from: 33,
        to: 34
      },
      {
        from: 34,
        to: 28
      }
    ],
    seed: 172,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 3,
    lesson: "\u4E00\u9053\u5B8C\u6574\u77F3\u5899",
    intent: "\u4E00\u9053\u5B8C\u6574\u77F3\u5899\uFF0C\u4E24\u5CB8\u5404\u6709\u77ED\u94FE\uFF1B\u4E24\u5CB8\u538B\u7F29\u540E\u53EA\u4F20\u4E00\u4E2A\u6700\u7EC8\u7ED3\u679C\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 173,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      7,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      7,
      7,
      0,
      4,
      0,
      1,
      0,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      24,
      18,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [
      {
        cell: 5,
        direction: "right"
      },
      {
        cell: 8,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u5F00\u95E8\u6570\u522B\u6025\u7740\u6D88",
    orderNo: 173,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 6
      },
      {
        from: 6,
        to: 24,
        kind: "magnet"
      },
      {
        from: 1,
        to: 2
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      }
    ],
    seed: 173,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 3,
    lesson: "\u4E00\u78C1\u6570\u987B\u5148\u7ECF\u7BAD\u5934\u8E29\u5F00\u5173",
    intent: "\u4E00\u78C1\u6570\u987B\u5148\u7ECF\u7BAD\u5934\u8E29\u5F00\u5173\uFF0C\u518D\u53C2\u4E0E\u8FDC\u7A0B\u6D88\u9664\uFF1B\u53E6\u4E00\u5BF9\u8D1F\u8D23\u65E9\u671F\u51CF\u8D1F\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 174,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      4,
      3,
      2,
      0,
      0,
      0,
      3,
      2,
      4
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      8,
      1,
      6,
      2,
      7
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u4E09\u5BF9\u5C31\u597D",
    orderNo: 174,
    solution: [
      {
        from: 0,
        to: 8,
        kind: "magnet"
      },
      {
        from: 1,
        to: 6,
        kind: "magnet"
      },
      {
        from: 2,
        to: 7,
        kind: "magnet"
      }
    ],
    seed: 174,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 1,
    lesson: "\u4E09\u6B21\u8FDC\u7A0B\u914D\u5BF9",
    intent: "\u4E09\u6B21\u8FDC\u7A0B\u914D\u5BF9\uFF0C\u4E0D\u6DFB\u666E\u901A\u6570\uFF0C\u6062\u590D\u5FEB\u901F\u6210\u529F\u8282\u594F\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 175,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      1,
      4,
      0,
      0,
      4,
      4,
      2,
      0,
      0,
      0,
      0,
      2,
      1,
      0,
      0,
      0,
      0,
      2,
      7,
      0,
      0,
      0,
      0,
      7,
      3,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 1,
        direction: "down"
      },
      {
        cell: 4,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u5165\u53E3\u5148\u505A\u51CF\u6CD5",
    orderNo: 175,
    solution: [
      {
        from: 18,
        to: 12
      },
      {
        from: 12,
        to: 6
      },
      {
        from: 6,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 11
      },
      {
        from: 11,
        to: 5
      },
      {
        from: 5,
        to: 4
      },
      {
        from: 4,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 175,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 3,
    lesson: "\u4E24\u4E2A\u5165\u53E3\u9644\u8FD1\u5404\u81EA\u7B97\u51FA\u53EF\u9001\u503C",
    intent: "\u4E24\u4E2A\u5165\u53E3\u9644\u8FD1\u5404\u81EA\u7B97\u51FA\u53EF\u9001\u503C\uFF0C\u4F20\u9001\u540E\u6CBF\u77ED\u7BAD\u5934\u8DEF\u7EBF\u9001\u51B0\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 176,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      8,
      0,
      0,
      0,
      0,
      1,
      2,
      0,
      0,
      0,
      3,
      0,
      0,
      2,
      0,
      4,
      4,
      0,
      4,
      0,
      3,
      5,
      0,
      0,
      0
    ],
    stones: [
      2,
      12,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 8,
        door: 17
      }
    ],
    arrows: [],
    bridges: [
      7
    ],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u7559\u6865\u7ED9\u8C01",
    orderNo: 176,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 16
      },
      {
        from: 16,
        to: 21
      },
      {
        from: 21,
        to: 20
      },
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      }
    ],
    seed: 176,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 4,
    lesson: "\u77F3\u3001\u95E8\u3001\u6865\u7EC4\u6210\u4E94\u683C\u9694\u65AD",
    intent: "\u77F3\u3001\u95E8\u3001\u6865\u7EC4\u6210\u4E94\u683C\u9694\u65AD\uFF1B\u5148\u5206\u914D\u8FC7\u6865\u5F00\u95E8\u8005\uFF0C\u518D\u5B89\u6392\u95E8\u540E\u5DEE\u503C\u94FE\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 177,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      1,
      0,
      4,
      4,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [
      15
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 10,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u4E00\u6761\u76F4\u89C2\u8DEF\u7EBF",
    orderNo: 177,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 8
      },
      {
        from: 8,
        to: 9
      },
      {
        from: 9,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 15
      }
    ],
    seed: 177,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 2,
    lesson: "\u7BAD\u5934\u671D\u5411\u51B0\u76EE\u6807",
    intent: "\u7BAD\u5934\u671D\u5411\u51B0\u76EE\u6807\uFF0C\u552F\u4E00\u9700\u8981\u60F3\u7684\u662F\u5165\u53E3\u5904\u7684\u76EE\u6807\u6570\u503C\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 178,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      9,
      3,
      0,
      0,
      0,
      4,
      2,
      2,
      0,
      4,
      0,
      4,
      1,
      2,
      0,
      0,
      0,
      2,
      3,
      0,
      0,
      0,
      0,
      3
    ],
    stones: [],
    ice: [],
    magnets: [
      17,
      35,
      21,
      30
    ],
    portals: [
      [
        7,
        28
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      29,
      22
    ],
    optimalSteps: 15,
    twoStarMax: 17,
    title: "\u4E24\u6B21\u8FC7\u7AD9",
    orderNo: 178,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 35,
        kind: "magnet"
      },
      {
        from: 12,
        to: 18
      },
      {
        from: 18,
        to: 24
      },
      {
        from: 24,
        to: 25
      },
      {
        from: 25,
        to: 19
      },
      {
        from: 19,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 22
      },
      {
        from: 22,
        to: 21
      },
      {
        from: 21,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 178,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 3,
    lesson: "\u4E24\u7EC4\u5148\u540E\u4F7F\u7528\u540C\u4E00\u4F20\u9001",
    intent: "\u4E24\u7EC4\u5148\u540E\u4F7F\u7528\u540C\u4E00\u4F20\u9001\uFF0C\u5206\u522B\u5728\u4E0D\u540C\u8584\u6865\u65C1\u63A5\u7B97\uFF1B\u78C1\u914D\u5BF9\u53CA\u65F6\u91CA\u653E\u51FA\u53E3\u3002",
    referenceSteps: 15,
    optimalProven: false
  },
  {
    id: 179,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      5,
      1,
      0,
      2,
      2,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 3,
    twoStarMax: 5,
    title: "\u56DB\u683C\u8303\u56F4\u5185",
    orderNo: 179,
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
        to: 3
      }
    ],
    seed: 179,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 1,
    lesson: "\u6570\u5B57\u96C6\u4E2D\u5728\u4E00\u4E2A 2\xD72 \u533A\u57DF",
    intent: "\u6570\u5B57\u96C6\u4E2D\u5728\u4E00\u4E2A 2\xD72 \u533A\u57DF\uFF0C\u7EAF\u8FD0\u7B97\u77ED\u94FE\uFF0C\u7ED9\u6700\u9AD8\u6311\u6218\u524D\u7559\u767D\u3002",
    referenceSteps: 3,
    optimalProven: false
  },
  {
    id: 180,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      1,
      2,
      0,
      0,
      7,
      0,
      0,
      1,
      0,
      0,
      2,
      6,
      0,
      0,
      4,
      4,
      2,
      0,
      6,
      0,
      0,
      0,
      4,
      3,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      29,
      24
    ],
    magnets: [],
    portals: [
      [
        9,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [
      {
        switch: 13,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 16,
    twoStarMax: 18,
    title: "\u7A7A\u95F4\u6307\u6325\u5BB6",
    orderNo: 180,
    solution: [
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 19
      },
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
        to: 8
      },
      {
        from: 8,
        to: 14
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 9
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      }
    ],
    seed: 180,
    chapter: "\u7A7A\u95F4\u7F16\u6392",
    difficulty: 5,
    lesson: "\u4E00\u7EC4\u6570\u5B57\u5148\u89E6\u53D1\u5F00\u5173",
    intent: "\u4E00\u7EC4\u6570\u5B57\u5148\u89E6\u53D1\u5F00\u5173\uFF0C\u4E24\u5BF9\u4F20\u9001\u5206\u522B\u670D\u52A1\u4E24\u51B0\uFF1B\u5F00\u95E8\u540E\u7684\u4E2D\u592E\u8FD1\u8DEF\u652F\u6301\u4E00\u6B21\u5FC5\u8981\u7684\u8DE8\u7EC4\u8C03\u503C\u3002",
    referenceSteps: 16,
    optimalProven: false
  },
  {
    id: 181,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      9,
      9,
      8,
      8
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u5F52\u96F6\u5F88\u7B80\u5355",
    orderNo: 181,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 181,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 1,
    lesson: "\u4E24\u7EC4\u73B0\u6210\u540C\u6570",
    intent: "\u4E24\u7EC4\u73B0\u6210\u540C\u6570\uFF0C\u63A5\u4F4F\u7B2C 180 \u5173\u540E\u7684\u9AD8\u538B\u529B\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 182,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      7,
      0,
      0,
      0,
      0,
      6,
      0,
      5,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      4,
      0,
      0,
      5,
      0,
      0,
      6,
      0,
      0,
      7,
      0
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      34,
      5,
      31,
      7,
      28,
      10,
      25
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u5927\u76D8\u5C0F\u9B54\u672F",
    orderNo: 182,
    solution: [
      {
        from: 0,
        to: 34,
        kind: "magnet"
      },
      {
        from: 5,
        to: 31,
        kind: "magnet"
      },
      {
        from: 7,
        to: 28,
        kind: "magnet"
      },
      {
        from: 10,
        to: 25,
        kind: "magnet"
      }
    ],
    seed: 182,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 1,
    lesson: "\u56DB\u5BF9\u78C1\u94C1\u8DE8\u76D8\u6E05\u7A7A",
    intent: "\u56DB\u5BF9\u78C1\u94C1\u8DE8\u76D8\u6E05\u7A7A\uFF0C\u540C\u6837\u7684\u5927\u68CB\u76D8\u53EA\u9700\u56DB\u6B21\u64CD\u4F5C\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 183,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      0,
      0,
      3,
      5,
      4,
      0,
      0,
      4,
      0,
      4,
      8,
      1,
      0,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        8,
        22
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 14,
        direction: "up"
      },
      {
        cell: 7,
        direction: "right"
      }
    ],
    bridges: [
      12
    ],
    optimalSteps: 11,
    twoStarMax: 13,
    title: "\u4E0D\u8D70\u56DE\u5934\u8DEF",
    orderNo: 183,
    solution: [
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 14
      },
      {
        from: 14,
        to: 9
      },
      {
        from: 9,
        to: 4
      },
      {
        from: 4,
        to: 3
      },
      {
        from: 3,
        to: 2
      },
      {
        from: 2,
        to: 7
      },
      {
        from: 7,
        to: 8
      },
      {
        from: 22,
        to: 23
      }
    ],
    seed: 183,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 3,
    lesson: "\u6865\u5230\u8FD0\u7B97\u533A\u3001\u7BAD\u5934\u5230\u5165\u53E3\u3001\u4F20\u9001\u5230\u7EC8\u70B9",
    intent: "\u6865\u5230\u8FD0\u7B97\u533A\u3001\u7BAD\u5934\u5230\u5165\u53E3\u3001\u4F20\u9001\u5230\u7EC8\u70B9\uFF0C\u5F62\u6210\u987A\u8DEF\u7684\u4E09\u6BB5\u4EFB\u52A1\u3002",
    referenceSteps: 11,
    optimalProven: false
  },
  {
    id: 184,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      0,
      2,
      0,
      0,
      6,
      4,
      0,
      0,
      0
    ],
    stones: [],
    ice: [
      4
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u7ED9\u51B0\u9001\u793C",
    orderNo: 184,
    solution: [
      {
        from: 1,
        to: 4
      },
      {
        from: 5,
        to: 4
      }
    ],
    seed: 184,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 1,
    lesson: "\u4E24\u5757\u666E\u901A\u6570\u4E0E\u4E00\u4E2A\u51B0\u76EE\u6807",
    intent: "\u4E24\u5757\u666E\u901A\u6570\u4E0E\u4E00\u4E2A\u51B0\u76EE\u6807\uFF0C\u65E0\u5C94\u8DEF\uFF0C\u77ED\u5C0F\u9001\u6570\u9898\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 185,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      8,
      8,
      5,
      6,
      0,
      2,
      0,
      0,
      0,
      2
    ],
    stones: [
      2,
      12,
      22
    ],
    ice: [],
    magnets: [
      5,
      24,
      17,
      20
    ],
    portals: [],
    gates: [
      {
        switch: 6,
        door: 7
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u4E24\u79CD\u6E05\u573A\u65B9\u5F0F",
    orderNo: 185,
    solution: [
      {
        from: 5,
        to: 24,
        kind: "magnet"
      },
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 18
      },
      {
        from: 18,
        to: 17
      },
      {
        from: 17,
        to: 20,
        kind: "magnet"
      },
      {
        from: 15,
        to: 16
      }
    ],
    seed: 185,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 3,
    lesson: "\u4E00\u4FA7\u7528\u78C1\u94C1\u817E\u7A7A",
    intent: "\u4E00\u4FA7\u7528\u78C1\u94C1\u817E\u7A7A\uFF0C\u4E00\u4FA7\u7528\u5F00\u95E8\u901A\u884C\uFF0C\u5148\u8BC6\u522B\u4E0D\u540C\u533A\u57DF\u7684\u89E3\u51B3\u65B9\u5F0F\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 186,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      7,
      0,
      0,
      0,
      2,
      0,
      2,
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      9
    ],
    stones: [
      1,
      9,
      13
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [
      5
    ],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u6865\u4E0A\u7684\u6700\u540E\u4E00\u6B65",
    orderNo: 186,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 15,
        to: 11
      },
      {
        from: 11,
        to: 7
      },
      {
        from: 7,
        to: 6
      },
      {
        from: 6,
        to: 5
      }
    ],
    seed: 186,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 3,
    lesson: "\u5206\u9694\u7EBF\u4E0A\u7684\u8584\u6865\u4F5C\u4E3A\u6700\u540E\u5F52\u96F6\u843D\u70B9",
    intent: "\u5206\u9694\u7EBF\u4E0A\u7684\u8584\u6865\u4F5C\u4E3A\u6700\u540E\u5F52\u96F6\u843D\u70B9\uFF1B\u53CC\u65B9\u6700\u540E\u6B8B\u503C\u5728\u6865\u4E0A\u76F8\u78B0\uFF0C\u5168\u76D8\u4E0E\u6865\u540C\u65F6\u6E05\u573A\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 187,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      6,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      3,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        5,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u4E00\u6B21\u65C5\u884C",
    orderNo: 187,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 15,
        to: 11
      }
    ],
    seed: 187,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 1,
    lesson: "\u5C31\u5730\u7B97\u4E00\u534A",
    intent: "\u5C31\u5730\u7B97\u4E00\u534A\uFF0C\u4E00\u6B21\u4F20\u9001\u63A5\u4E0A\u53E6\u4E00\u534A\uFF0C\u7B80\u5355\u6E05\u6670\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 188,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      3,
      6,
      0,
      2,
      6,
      0,
      2,
      7,
      0,
      8,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      4,
      0,
      3
    ],
    stones: [],
    ice: [
      4,
      24
    ],
    magnets: [
      7,
      0,
      9,
      18
    ],
    portals: [],
    gates: [],
    arrows: [
      {
        cell: 6,
        direction: "right"
      },
      {
        cell: 18,
        direction: "right"
      }
    ],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u51B0\u78C1\u8F6E\u821E",
    orderNo: 188,
    solution: [
      {
        from: 1,
        to: 6
      },
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 0,
        kind: "magnet"
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 8,
        to: 3
      },
      {
        from: 3,
        to: 4
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 24
      },
      {
        from: 22,
        to: 23
      },
      {
        from: 23,
        to: 24
      }
    ],
    seed: 188,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 4,
    lesson: "\u666E\u901A\u6570\u5148\u5728\u65B9\u5411\u683C\u9644\u8FD1\u8C03\u78C1",
    intent: "\u666E\u901A\u6570\u5148\u5728\u65B9\u5411\u683C\u9644\u8FD1\u8C03\u78C1\uFF0C\u78C1\u94C1\u817E\u51FA\u51B0\u524D\u4F4D\u7F6E\u540E\uFF0C\u5269\u4F59\u6570\u503C\u518D\u9001\u51B0\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 189,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      7,
      7,
      0,
      0,
      0,
      6,
      0,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u7B2C\u4E00\u6B21\u7684\u611F\u89C9",
    orderNo: 189,
    solution: [
      {
        from: 0,
        to: 1
      },
      {
        from: 5,
        to: 8
      }
    ],
    seed: 189,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 1,
    lesson: "\u4E24\u7EC4\u76F4\u63A5\u914D\u5BF9",
    intent: "\u4E24\u7EC4\u76F4\u63A5\u914D\u5BF9\uFF0C\u65E0\u673A\u5173\uFF1B\u51C6\u5907\u6536\u675F\u800C\u975E\u6301\u7EED\u5806\u96BE\u5EA6\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 190,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      0,
      0,
      0,
      0,
      5,
      1,
      0,
      0,
      0,
      0,
      1,
      2,
      2,
      0,
      0,
      4,
      2,
      0,
      0,
      0,
      0,
      5,
      5,
      0,
      0,
      3,
      0,
      0,
      4,
      1,
      0,
      0,
      0,
      0,
      1
    ],
    stones: [],
    ice: [],
    magnets: [
      29,
      35,
      26,
      30
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [
      29,
      26
    ],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u6700\u540E\u4E00\u573A\u70ED\u8EAB",
    orderNo: 190,
    solution: [
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 35,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 30,
        kind: "magnet"
      }
    ],
    seed: 190,
    chapter: "\u7EC8\u7AE0\u524D\u7684\u6E38\u4E50\u573A",
    difficulty: 5,
    lesson: "\u5148\u4FDD\u7559\u6865\u4E0A\u78C1\u6570\u4F9B\u5C40\u90E8\u8BA1\u7B97",
    intent: "\u5148\u4FDD\u7559\u6865\u4E0A\u78C1\u6570\u4F9B\u5C40\u90E8\u8BA1\u7B97\uFF0C\u4F20\u9001\u5B8C\u6210\u8DE8\u533A\u8C03\u6570\uFF0C\u6700\u540E\u8FDC\u7A0B\u5F52\u96F6\u8BA9\u6865\u4E00\u8D77\u574D\u584C\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 191,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 2,
    cols: 2,
    board: [
      2,
      6,
      4,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u4ECE\u4E24\u683C\u5F00\u59CB",
    orderNo: 191,
    solution: [
      {
        from: 1,
        to: 0
      },
      {
        from: 0,
        to: 2
      }
    ],
    seed: 191,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 1,
    lesson: "\u4E09\u6570\u77ED\u94FE",
    intent: "\u4E09\u6570\u77ED\u94FE\uFF0C\u547C\u5E94\u6700\u521D\u201C\u4E0D\u540C\u6570\u5B57\u4E5F\u80FD\u5F52\u96F6\u201D\u7684\u53D1\u73B0\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 192,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      7,
      2,
      2,
      0,
      0,
      4,
      0,
      0,
      1
    ],
    stones: [
      4
    ],
    ice: [
      8
    ],
    magnets: [],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 4,
    twoStarMax: 6,
    title: "\u66FE\u7ECF\u7684\u62D0\u5F2F",
    orderNo: 192,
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
        from: 5,
        to: 8
      }
    ],
    seed: 192,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 2,
    lesson: "\u5148\u5F62\u6210\u5339\u914D\u6570",
    intent: "\u5148\u5F62\u6210\u5339\u914D\u6570\uFF0C\u518D\u7ED5\u4E00\u4E2A\u77ED\u62D0\u89D2\u9001\u51B0\uFF0C\u56DE\u671B\u6700\u521D\u4E24\u7C7B\u5143\u7D20\u3002",
    referenceSteps: 4,
    optimalProven: false
  },
  {
    id: 193,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      9,
      2,
      0,
      5,
      0,
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      5,
      2,
      0,
      2
    ],
    stones: [],
    ice: [],
    magnets: [
      3,
      12,
      13,
      15
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 6,
    twoStarMax: 8,
    title: "\u9694\u7A7A\u7684\u7B54\u6848",
    orderNo: 193,
    solution: [
      {
        from: 3,
        to: 12,
        kind: "magnet"
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
        to: 5
      },
      {
        from: 5,
        to: 9
      },
      {
        from: 9,
        to: 13
      },
      {
        from: 13,
        to: 15,
        kind: "magnet"
      }
    ],
    seed: 193,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 3,
    lesson: "\u4E00\u5BF9\u76F4\u63A5\u6D88\u3001\u4E00\u5BF9\u5148\u8C03\u503C",
    intent: "\u4E00\u5BF9\u76F4\u63A5\u6D88\u3001\u4E00\u5BF9\u5148\u8C03\u503C\uFF0C\u8BA9\u719F\u7EC3\u73A9\u5BB6\u81EA\u5DF1\u9009\u62E9\u5148\u5FEB\u540E\u6162\u6216\u53CD\u8FC7\u6765\u3002",
    referenceSteps: 6,
    optimalProven: false
  },
  {
    id: 194,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      6,
      0,
      0,
      0,
      8,
      2,
      0,
      0,
      0,
      1,
      1,
      6,
      5,
      0,
      2,
      0,
      0,
      2,
      0,
      5,
      0,
      0,
      0,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [
      [
        6,
        18
      ],
      [
        8,
        16
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 19,
        direction: "up"
      },
      {
        cell: 17,
        direction: "up"
      }
    ],
    bridges: [],
    optimalSteps: 10,
    twoStarMax: 12,
    title: "\u8D70\u5F97\u66F4\u806A\u660E",
    orderNo: 194,
    solution: [
      {
        from: 0,
        to: 5
      },
      {
        from: 5,
        to: 10
      },
      {
        from: 10,
        to: 11
      },
      {
        from: 11,
        to: 6
      },
      {
        from: 18,
        to: 19
      },
      {
        from: 19,
        to: 14
      },
      {
        from: 4,
        to: 9
      },
      {
        from: 9,
        to: 8
      },
      {
        from: 16,
        to: 17
      },
      {
        from: 17,
        to: 12
      }
    ],
    seed: 194,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 3,
    lesson: "\u4E24\u51FA\u53E3\u63A5\u4E0D\u540C\u65B9\u5411\u8DEF\u7EBF",
    intent: "\u4E24\u51FA\u53E3\u63A5\u4E0D\u540C\u65B9\u5411\u8DEF\u7EBF\uFF0C\u9009\u597D\u8FD0\u7B97\u843D\u70B9\u540E\u6BCF\u7EC4\u53EA\u4F20\u4E00\u6B21\u3002",
    referenceSteps: 10,
    optimalProven: false
  },
  {
    id: 195,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      1,
      0,
      0,
      2,
      0,
      6,
      9,
      0,
      0
    ],
    stones: [],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 1,
        door: 2
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u5F00\u95E8\u89C1\u96F6",
    orderNo: 195,
    solution: [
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
    seed: 195,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 1,
    lesson: "\u5C0F\u76D8\u4E00\u6B21\u5F00\u95E8\u3001\u4E24\u7EC4\u6E05\u7A7A",
    intent: "\u5C0F\u76D8\u4E00\u6B21\u5F00\u95E8\u3001\u4E24\u7EC4\u6E05\u7A7A\uFF1B\u7EC8\u7AE0\u4E2D\u6BB5\u660E\u786E\u4F11\u606F\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 196,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 5,
    cols: 5,
    board: [
      4,
      4,
      0,
      0,
      0,
      1,
      5,
      0,
      0,
      0,
      2,
      3,
      0,
      4,
      0,
      1,
      1,
      0,
      0,
      0,
      7,
      0,
      0,
      0,
      0
    ],
    stones: [
      2,
      17,
      22
    ],
    ice: [],
    magnets: [],
    portals: [],
    gates: [
      {
        switch: 8,
        door: 12
      }
    ],
    arrows: [],
    bridges: [
      7
    ],
    optimalSteps: 12,
    twoStarMax: 14,
    title: "\u8DEF\u7559\u7ED9\u7B54\u6848",
    orderNo: 196,
    solution: [
      {
        from: 20,
        to: 15
      },
      {
        from: 15,
        to: 10
      },
      {
        from: 10,
        to: 5
      },
      {
        from: 5,
        to: 0
      },
      {
        from: 0,
        to: 1
      },
      {
        from: 1,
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
        from: 8,
        to: 13
      },
      {
        from: 13,
        to: 12
      },
      {
        from: 12,
        to: 11
      },
      {
        from: 11,
        to: 16
      }
    ],
    seed: 196,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 4,
    lesson: "\u4E94\u683C\u5206\u9694\u7EBF\u63D0\u4F9B\u95E8\u4E0E\u6865\u4E24\u6761\u8DEF",
    intent: "\u4E94\u683C\u5206\u9694\u7EBF\u63D0\u4F9B\u95E8\u4E0E\u6865\u4E24\u6761\u8DEF\uFF1B\u6865\u5148\u670D\u52A1\u5F00\u95E8\u8005\uFF0C\u95E8\u518D\u670D\u52A1\u6700\u540E\u4F1A\u5408\u8005\u3002",
    referenceSteps: 12,
    optimalProven: false
  },
  {
    id: 197,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 4,
    cols: 4,
    board: [
      8,
      0,
      7,
      7,
      1,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      5
    ],
    stones: [],
    ice: [
      3,
      15
    ],
    magnets: [],
    portals: [
      [
        1,
        14
      ]
    ],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 5,
    twoStarMax: 7,
    title: "\u518D\u9001\u4E00\u5757\u51B0",
    orderNo: 197,
    solution: [
      {
        from: 0,
        to: 4
      },
      {
        from: 4,
        to: 5
      },
      {
        from: 5,
        to: 1
      },
      {
        from: 14,
        to: 15
      },
      {
        from: 2,
        to: 3
      }
    ],
    seed: 197,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 2,
    lesson: "\u4E24\u51B0\u4E00\u4E2A\u5C31\u8FD1\u89E3\u51B3\u3001\u4E00\u4E2A\u77ED\u9014\u4F20\u9001\u89E3\u51B3",
    intent: "\u4E24\u51B0\u4E00\u4E2A\u5C31\u8FD1\u89E3\u51B3\u3001\u4E00\u4E2A\u77ED\u9014\u4F20\u9001\u89E3\u51B3\uFF0C\u7A33\u6B65\u5B8C\u6210\u800C\u4E0D\u518D\u53E0\u65B0\u89C4\u5219\u3002",
    referenceSteps: 5,
    optimalProven: false
  },
  {
    id: 198,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      5,
      0,
      0,
      0,
      0,
      6,
      1,
      0,
      0,
      0,
      0,
      2,
      2,
      5,
      0,
      0,
      0,
      4,
      0,
      0,
      0,
      0,
      0,
      5,
      0,
      0,
      1,
      0,
      0,
      6,
      2,
      0,
      4,
      1,
      0,
      6
    ],
    stones: [],
    ice: [],
    magnets: [
      29,
      35,
      17,
      30
    ],
    portals: [
      [
        7,
        28
      ],
      [
        10,
        25
      ]
    ],
    gates: [],
    arrows: [
      {
        cell: 29,
        direction: "up"
      },
      {
        cell: 26,
        direction: "down"
      }
    ],
    bridges: [],
    optimalSteps: 14,
    twoStarMax: 16,
    title: "\u5168\u76D8\u76F8\u4E92\u7167\u5E94",
    orderNo: 198,
    solution: [
      {
        from: 29,
        to: 35,
        kind: "magnet"
      },
      {
        from: 0,
        to: 6
      },
      {
        from: 6,
        to: 12
      },
      {
        from: 12,
        to: 13
      },
      {
        from: 13,
        to: 7
      },
      {
        from: 28,
        to: 29
      },
      {
        from: 29,
        to: 23
      },
      {
        from: 23,
        to: 17
      },
      {
        from: 17,
        to: 30,
        kind: "magnet"
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 10
      },
      {
        from: 25,
        to: 26
      },
      {
        from: 26,
        to: 32
      },
      {
        from: 32,
        to: 33
      }
    ],
    seed: 198,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 4,
    lesson: "\u4E24\u7EC4\u8C03\u6570\u5171\u4EAB\u4E00\u4E2A\u51FA\u53E3\u4FA7\u4F4D\u7F6E",
    intent: "\u4E24\u7EC4\u8C03\u6570\u5171\u4EAB\u4E00\u4E2A\u51FA\u53E3\u4FA7\u4F4D\u7F6E\uFF0C\u5148\u7528\u78C1\u94C1\u817E\u4F4D\uFF0C\u6309\u7BAD\u5934\u65B9\u5411\u5B89\u6392\u4E24\u6B21\u63A5\u7B97\u3002",
    referenceSteps: 14,
    optimalProven: false
  },
  {
    id: 199,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 3,
    cols: 3,
    board: [
      2,
      0,
      1,
      0,
      0,
      0,
      1,
      2,
      0
    ],
    stones: [],
    ice: [],
    magnets: [
      0,
      7,
      2,
      6
    ],
    portals: [],
    gates: [],
    arrows: [],
    bridges: [],
    optimalSteps: 2,
    twoStarMax: 4,
    title: "\u6700\u540E\u4E00\u58F0\u8F7B\u54CD",
    orderNo: 199,
    solution: [
      {
        from: 0,
        to: 7,
        kind: "magnet"
      },
      {
        from: 2,
        to: 6,
        kind: "magnet"
      }
    ],
    seed: 199,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 1,
    lesson: "\u4E24\u6B21\u9694\u7A7A\u914D\u5BF9",
    intent: "\u4E24\u6B21\u9694\u7A7A\u914D\u5BF9\uFF0C\u77ED\u6682\u505C\u987F\uFF0C\u4E3A\u6700\u7EC8\u5173\u63D0\u4F9B\u660E\u786E\u7684\u60C5\u7EEA\u8D77\u70B9\u3002",
    referenceSteps: 2,
    optimalProven: false
  },
  {
    id: 200,
    revision: 1,
    rulesVersion: "adventure-v1",
    rows: 6,
    cols: 6,
    board: [
      8,
      3,
      7,
      6,
      0,
      9,
      4,
      0,
      0,
      1,
      0,
      2,
      0,
      0,
      0,
      1,
      1,
      5,
      0,
      0,
      0,
      0,
      1,
      8,
      7,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      0,
      0,
      0,
      4
    ],
    stones: [],
    ice: [],
    magnets: [
      6,
      35,
      28,
      24
    ],
    portals: [
      [
        8,
        27
      ],
      [
        10,
        25
      ]
    ],
    gates: [
      {
        switch: 7,
        door: 14
      }
    ],
    arrows: [],
    bridges: [],
    optimalSteps: 18,
    twoStarMax: 20,
    title: "\u4E07\u7269\u5F52\u96F6",
    orderNo: 200,
    solution: [
      {
        from: 6,
        to: 7
      },
      {
        from: 7,
        to: 35,
        kind: "magnet"
      },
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
        to: 3
      },
      {
        from: 3,
        to: 9
      },
      {
        from: 9,
        to: 15
      },
      {
        from: 15,
        to: 14
      },
      {
        from: 14,
        to: 8
      },
      {
        from: 27,
        to: 28
      },
      {
        from: 5,
        to: 11
      },
      {
        from: 11,
        to: 17
      },
      {
        from: 17,
        to: 23
      },
      {
        from: 23,
        to: 22
      },
      {
        from: 22,
        to: 16
      },
      {
        from: 16,
        to: 10
      },
      {
        from: 25,
        to: 24
      },
      {
        from: 28,
        to: 24,
        kind: "magnet"
      }
    ],
    seed: 200,
    chapter: "\u5F52\u96F6\u4E4B\u65C5",
    difficulty: 5,
    lesson: "\u5F00\u95E8\u3001\u4F20\u9001\u3001\u8C03\u78C1\uFF0C\u5B8C\u6210\u6700\u540E\u7684\u5408\u594F",
    intent: "\u4E09\u6BB5\u5F0F\u7EC8\u5C40\uFF1A\u4E00\u78C1\u6570\u5148\u8E29\u5F00\u5173\uFF0C\u7B2C\u4E00\u5BF9\u78C1\u94C1\u5F52\u96F6\u817E\u51FA\u8FD1\u8DEF\uFF1B\u4E24\u7EC4\u666E\u901A\u6570\u7ECF\u5404\u81EA\u4F20\u9001\u63A5\u7B97\uFF1B\u628A\u6700\u540E\u7ED3\u679C\u649E\u5411\u4FDD\u7559\u7684\u4E24\u78C1\u76EE\u6807\uFF0C\u518D\u9694\u7A7A\u914D\u5BF9\u6536\u675F\u3002",
    referenceSteps: 18,
    optimalProven: false
  }
];

// packages/core/index.ts
function validBoard(board, rows = 3, cols = 3) {
  return Number.isInteger(rows) && Number.isInteger(cols) && rows > 0 && cols > 0 && Array.isArray(board) && board.length === rows * cols && board.every((n) => Number.isInteger(n) && n >= 0 && n <= 9);
}
function adjacent(from, to, rows = 3, cols = 3) {
  return Number.isInteger(from) && Number.isInteger(to) && from >= 0 && to >= 0 && from < rows * cols && to < rows * cols && Math.abs(Math.floor(from / cols) - Math.floor(to / cols)) + Math.abs(from % cols - to % cols) === 1;
}
function cleared(board) {
  return board.every((n) => n === 0);
}
function stars(steps, optimal, twoStarMax) {
  return steps <= optimal ? 3 : steps <= twoStarMax ? 2 : 1;
}

// packages/core/catalog.ts
var levels = levels_default;
var originalLevels = levels_original_default;
var CATALOG_VERSION = 2;
function levelRevision(id, revision) {
  const before = originalLevels[id - 1], now = levels[id - 1];
  if (!before || !now) return;
  if (revision === void 0 || revision === before.revision) return before;
  return revision === now.revision ? now : void 0;
}
function scoreFor(level, steps) {
  return { steps, stars: stars(steps, level.optimalSteps, level.twoStarMax), ...level.revision !== originalLevels[level.id - 1].revision ? { revision: level.revision } : {} };
}
function betterScore(id, next, previous) {
  if (!previous) return true;
  const a = levelRevision(id, next.revision), b = levelRevision(id, previous.revision);
  if (!a || !b) return false;
  return next.stars > previous.stars || next.stars === previous.stars && (a.revision > b.revision || a.revision === b.revision && next.steps < previous.steps);
}

// apps/wechat/cloud-src/index.ts
var import_node_crypto = require("node:crypto");

// packages/core/adventure.ts
var CAMPAIGN = "adventure-60-v1";
function validateLevel(l) {
  if (!validBoard(l.board, l.rows, l.cols) || ![2, 3, 4, 5, 6].includes(l.rows) || l.rows !== l.cols) throw Error("\u68CB\u76D8\u683C\u5F0F\u65E0\u6548");
  const valid = (i) => Number.isInteger(i) && i >= 0 && i < l.board.length;
  const unique = (a) => a.every(valid) && new Set(a).size === a.length;
  const stones = l.stones ?? [], ice = l.ice ?? [], magnets = l.magnets ?? [], portals = l.portals ?? [], gates = l.gates ?? [], arrows = l.arrows ?? [], bridges = l.bridges ?? [];
  const ground = [...portals.flat(), ...gates.flatMap((g) => [g.switch, g.door]), ...arrows.map((a) => a.cell), ...bridges];
  if (!unique(stones) || !unique(ice) || !unique(magnets) || !unique(ground) || portals.some((p) => p.length !== 2) || arrows.some((a) => !["up", "right", "down", "left"].includes(a.direction))) throw Error("\u673A\u5173\u4F4D\u7F6E\u65E0\u6548");
  if (stones.some((i) => l.board[i] || ground.includes(i)) || ice.some((i) => !l.board[i] || magnets.includes(i) || ground.includes(i)) || magnets.some((i) => !l.board[i]) || [...portals.flat(), ...gates.flatMap((g) => [g.switch, g.door])].some((i) => l.board[i])) throw Error("\u673A\u5173\u4E0D\u80FD\u91CD\u53E0");
}
function initialPosition(l) {
  var _a, _b;
  validateLevel(l);
  return { board: [...l.board], kinds: l.board.map((_, i) => {
    var _a2, _b2;
    return ((_a2 = l.ice) == null ? void 0 : _a2.includes(i)) ? "ice" : ((_b2 = l.magnets) == null ? void 0 : _b2.includes(i)) ? "magnet" : "normal";
  }), ...((_a = l.gates) == null ? void 0 : _a.length) ? { openGates: [] } : {}, ...((_b = l.bridges) == null ? void 0 : _b.length) ? { collapsedBridges: [] } : {} };
}
function validatePosition(l, p) {
  var _a;
  const open = p.openGates ?? [], collapsed = p.collapsedBridges ?? [];
  if (!validBoard(p.board, l.rows, l.cols) || p.kinds.length !== p.board.length || p.kinds.some((k) => !["normal", "ice", "magnet"].includes(k)) || (l.stones ?? []).some((i) => p.board[i]) || new Set(open).size !== open.length || new Set(collapsed).size !== collapsed.length || open.some((i) => {
    var _a2;
    return !Number.isInteger(i) || i < 0 || i >= (((_a2 = l.gates) == null ? void 0 : _a2.length) ?? 0);
  }) || collapsed.some((i) => {
    var _a2;
    return !((_a2 = l.bridges) == null ? void 0 : _a2.includes(i)) || p.board[i];
  }) || ((_a = l.gates) == null ? void 0 : _a.some((g, i) => !open.includes(i) && p.board[g.door]))) throw Error("\u68CB\u5C40\u683C\u5F0F\u65E0\u6548");
}
function arrowTarget(l, cell, direction) {
  return cell + (direction === "up" ? -l.cols : direction === "down" ? l.cols : direction === "left" ? -1 : 1);
}
function settle(l, before, next) {
  var _a, _b;
  if ((_a = l.bridges) == null ? void 0 : _a.length) next.collapsedBridges = [...before.collapsedBridges ?? [], ...l.bridges.filter((i) => {
    var _a2;
    return before.board[i] && !next.board[i] && !((_a2 = before.collapsedBridges) == null ? void 0 : _a2.includes(i));
  })].sort((a, b) => a - b);
  if ((_b = l.gates) == null ? void 0 : _b.length) next.openGates = l.gates.flatMap((g, i) => {
    var _a2;
    return ((_a2 = before.openGates) == null ? void 0 : _a2.includes(i)) || next.board[g.switch] ? [i] : [];
  });
  return next;
}
function applyAction(l, p, m) {
  var _a, _b, _c, _d, _e;
  validatePosition(l, p);
  const { from, to } = m, n = p.board.length;
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= n || to >= n || from === to || !p.board[from]) throw Error("\u8BF7\u9009\u62E9\u4E00\u4E2A\u6570\u5B57");
  const next = { board: [...p.board], kinds: [...p.kinds], ...p.openGates ? { openGates: [...p.openGates] } : {}, ...p.collapsedBridges ? { collapsedBridges: [...p.collapsedBridges] } : {} };
  if (m.kind === "magnet") {
    if (p.kinds[from] !== "magnet" || p.kinds[to] !== "magnet" || p.board[from] !== p.board[to]) throw Error("\u8BF7\u9009\u62E9\u4E24\u4E2A\u76F8\u540C\u6570\u5B57\u7684\u78C1\u94C1");
    next.board[from] = next.board[to] = 0;
    next.kinds[from] = next.kinds[to] = "normal";
    return settle(l, p, next);
  }
  if (m.kind !== void 0) throw Error("\u64CD\u4F5C\u7C7B\u578B\u65E0\u6548");
  if (p.kinds[from] === "ice") throw Error("\u51B0\u5757\u4E0D\u80FD\u79FB\u52A8\uFF0C\u628A\u5176\u4ED6\u6570\u5B57\u9001\u8FC7\u6765");
  if (!adjacent(from, to, l.rows, l.cols)) throw Error("\u53EA\u80FD\u79FB\u52A8\u5230\u4E0A\u4E0B\u5DE6\u53F3\u76F8\u90BB\u683C");
  if ((_a = l.stones) == null ? void 0 : _a.includes(to)) throw Error("\u77F3\u5757\u6321\u8DEF\uFF0C\u6362\u4E00\u6761\u8DEF\u8BD5\u8BD5");
  if ((_b = p.collapsedBridges) == null ? void 0 : _b.includes(to)) throw Error("\u8584\u6865\u5DF2\u7ECF\u6D88\u5931\uFF0C\u6362\u6761\u8DEF\u6216\u64A4\u9500");
  if ((_c = l.gates) == null ? void 0 : _c.some((g, i) => {
    var _a2;
    return g.door === to && !((_a2 = p.openGates) == null ? void 0 : _a2.includes(i));
  })) throw Error("\u95E8\u8FD8\u6CA1\u5F00\uFF0C\u5148\u8BA9\u6570\u5B57\u505C\u5728\u540C\u6807\u8BB0\u5F00\u5173\u4E0A");
  const arrow = (_d = l.arrows) == null ? void 0 : _d.find((a) => a.cell === from);
  if (arrow && arrowTarget(l, from, arrow.direction) !== to) throw Error("\u53EA\u80FD\u6CBF\u7BAD\u5934\u65B9\u5411\u79BB\u5F00\uFF1B\u5176\u4ED6\u6570\u5B57\u4ECD\u80FD\u649E\u8FDB\u6765");
  const value = Math.abs(p.board[from] - p.board[to]);
  const kind = p.board[to] ? p.kinds[to] : p.kinds[from];
  next.board[from] = 0;
  next.kinds[from] = "normal";
  next.board[to] = value;
  next.kinds[to] = value ? kind : "normal";
  const pair = (_e = l.portals) == null ? void 0 : _e.find((pair2) => pair2.includes(to));
  if (pair && value) {
    const exit = pair[0] === to ? pair[1] : pair[0];
    if (next.board[exit]) throw Error("\u4F20\u9001\u51FA\u53E3\u88AB\u5360\uFF0C\u8BF7\u5148\u817E\u7A7A");
    next.board[to] = 0;
    next.kinds[to] = "normal";
    next.board[exit] = value;
    next.kinds[exit] = kind;
  }
  return settle(l, p, next);
}
function replayLevel(l, moves) {
  if (!Array.isArray(moves) || moves.length > 1e4) throw Error("\u64CD\u4F5C\u8BB0\u5F55\u65E0\u6548");
  return moves.reduce((p, m) => applyAction(l, p, m), initialPosition(l));
}

// apps/wechat/src/tutorials.ts
var mechanics = ["stone", "ice", "magnet", "portal", "gate", "arrow", "bridge"];

// apps/wechat/src/store.ts
function nickname(value) {
  if (typeof value !== "string") throw Error("\u8BF7\u8F93\u5165\u6635\u79F0");
  const name = value.trim();
  if (!name || Array.from(name).length > 12 || /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/u.test(name)) throw Error("\u6635\u79F0\u9700\u4E3A 1\uFF5E12 \u4E2A\u53EF\u89C1\u5B57\u7B26");
  return name;
}
function validProfile(value) {
  try {
    return !!value && nickname(value.nickname) === value.nickname && Number.isSafeInteger(value.updatedAt) && value.updatedAt >= 0;
  } catch {
    return false;
  }
}
var clone = (value) => JSON.parse(JSON.stringify(value));
function decodeSave(raw) {
  var _a;
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!data || data.version !== 1 || data.campaign !== CAMPAIGN || !data.progress || !data.runs || !data.settings || !Number.isInteger(data.current) || !levels.some((l) => l.id === data.current)) throw Error("\u5B58\u6863\u683C\u5F0F\u65E0\u6548");
  for (const [id, score] of Object.entries(data.progress)) {
    const level = levelRevision(Number(id), score.revision);
    if (!level || String(level.id) !== id || !Number.isInteger(score.steps) || score.steps < Math.ceil(level.board.filter(Boolean).length / 2) || score.steps > 1e4 || score.stars !== stars(score.steps, level.optimalSteps, level.twoStarMax)) throw Error("\u6210\u7EE9\u8BB0\u5F55\u65E0\u6548");
  }
  let gap = false;
  for (const level of levels) {
    if (!data.progress[level.id]) gap = true;
    else if (gap) throw Error("\u8FDB\u5EA6\u987A\u5E8F\u65E0\u6548");
  }
  const unlocked = ((_a = levels.find((l) => !data.progress[l.id])) == null ? void 0 : _a.id) ?? levels.length;
  if (data.current > unlocked) throw Error("\u5F53\u524D\u5173\u5361\u672A\u89E3\u9501");
  for (const [id, run] of Object.entries(data.runs)) {
    const level = levelRevision(Number(id), run.revision);
    if (!level || String(level.id) !== id || run.levelId !== level.id || run.revision !== level.revision || level.id > unlocked || !Array.isArray(run.moves) || run.moves.length > 1e4) throw Error("\u5BF9\u5C40\u8BB0\u5F55\u65E0\u6548");
    if (cleared(replayLevel(level, run.moves).board)) throw Error("\u5DF2\u5B8C\u6210\u5BF9\u5C40\u4E0D\u5E94\u7559\u5728\u8FDB\u884C\u4E2D");
  }
  for (const key of ["sound", "vibration", "motion"]) if (typeof data.settings[key] !== "boolean") throw Error("\u8BBE\u7F6E\u8BB0\u5F55\u65E0\u6548");
  const decoded = clone(data);
  if (!validProfile(decoded.profile)) delete decoded.profile;
  return { ...decoded, tutorials: Object.fromEntries(mechanics.filter((k) => {
    var _a2;
    return ["introduced", "learned"].includes((_a2 = data.tutorials) == null ? void 0 : _a2[k]);
  }).map((k) => [k, data.tutorials[k]])) };
}

// apps/wechat/cloud-src/moderation.ts
var gameNicknameChecker = (openapi) => (input) => openapi.wxa.game.contentSpam.msgSecCheck(input);
async function checkNickname(value, openid, call) {
  var _a, _b;
  const content = nickname(value);
  let result;
  try {
    result = await call({ openid, scene: 1, version: 2, content });
  } catch (error) {
    const code2 = (error == null ? void 0 : error.errCode) ?? (error == null ? void 0 : error.errcode);
    console.error("nickname moderation failed", typeof code2 === "number" ? code2 : "UNKNOWN");
    if (code2 === 87014) throw Error("NICKNAME_REJECTED");
    if (code2 === 750031) throw Error("MODERATION_NOT_SUPPORTED");
    throw Error(typeof code2 === "number" && Number.isSafeInteger(code2) ? `MODERATION_API_${code2}` : "MODERATION_UNAVAILABLE");
  }
  const code = (result == null ? void 0 : result.errCode) ?? (result == null ? void 0 : result.errcode);
  if (code === 87014) throw Error("NICKNAME_REJECTED");
  if (code === 750031) throw Error("MODERATION_NOT_SUPPORTED");
  if (code !== 0) throw Error(typeof code === "number" && Number.isSafeInteger(code) ? `MODERATION_API_${code}` : "MODERATION_UNAVAILABLE");
  if (((_a = result == null ? void 0 : result.result) == null ? void 0 : _a.suggest) === "risky") throw Error("NICKNAME_REJECTED");
  if (((_b = result == null ? void 0 : result.result) == null ? void 0 : _b.suggest) !== "pass") throw Error("MODERATION_UNAVAILABLE");
}

// apps/wechat/cloud-src/service.ts
var APP_ID = "wx9410c9ad299faea3";
var COLLECTION = "zero_saves_v1";
var emptyState = () => ({ version: 1, campaign: CAMPAIGN, progress: {}, verified: {}, runs: {}, updatedAt: 0 });
function mergeRequest(old, event, now = Date.now()) {
  var _a, _b;
  if (!event || !["load", "sync"].includes(event.action)) throw Error("INVALID_REQUEST");
  if (event.action === "load") return { state: old, conflicts: [] };
  if (JSON.stringify(event).length > 75e4) throw Error("SAVE_TOO_LARGE");
  const state = JSON.parse(JSON.stringify({ version: 1, campaign: CAMPAIGN, legacy: old.legacy, epoch: old.epoch, allowLegacyImport: old.allowLegacyImport, lastOperation: old.lastOperation, progress: old.progress, verified: old.verified, runs: old.runs, updatedAt: old.updatedAt }));
  const input = event.progress ?? {};
  if (old.profile) state.profile = { ...old.profile };
  if (event.profile !== void 0) {
    if (!validProfile(event.profile) || event.profile.updatedAt > now + 3e5) throw Error("INVALID_PROFILE");
    if (!state.profile || event.profile.updatedAt > state.profile.updatedAt) state.profile = { nickname: event.profile.nickname, updatedAt: event.profile.updatedAt };
  }
  decodeSave({ version: 1, campaign: CAMPAIGN, current: 1, progress: input, runs: {}, settings: { sound: true, vibration: true, motion: true }, updatedAt: 0 });
  for (const [id, score] of Object.entries(input)) if (betterScore(Number(id), score, state.progress[id])) state.progress[id] = { steps: score.steps, stars: score.stars, ...score.revision !== void 0 ? { revision: score.revision } : {} };
  for (const [id, moves] of Object.entries(event.proofs ?? {})) {
    const level = levelRevision(Number(id), (_a = event.proofRevisions) == null ? void 0 : _a[id]);
    if (!level || !Array.isArray(moves) || moves.length > 1e4 || !cleared(replayLevel(level, moves).board)) throw Error("INVALID_PROOF");
    const score = scoreFor(level, moves.length);
    if (!state.progress[id]) throw Error("INVALID_PROGRESS");
    if (betterScore(Number(id), score, state.verified[id])) state.verified[id] = score;
  }
  const conflicts = [];
  const changes = event.changes ?? {};
  if (Object.keys(changes).length > levels.length) throw Error("INVALID_CHANGES");
  for (const [id, change] of Object.entries(changes)) {
    if (!levels.some((l) => String(l.id) === id) || !change || !Number.isSafeInteger(change.base) || change.base < 0 || typeof change.token !== "string" || !/^[a-zA-Z0-9_-]{8,100}$/.test(change.token)) throw Error("INVALID_CHANGE");
    if (change.run !== null) {
      if (((_b = change.run) == null ? void 0 : _b.levelId) !== Number(id)) throw Error("INVALID_RUN");
      decodeSave({ version: 1, campaign: CAMPAIGN, current: 1, progress: state.progress, runs: { [id]: change.run }, settings: { sound: true, vibration: true, motion: true }, updatedAt: 0 });
    }
    const previous = state.runs[id];
    if ((previous == null ? void 0 : previous.token) === change.token) continue;
    if (((previous == null ? void 0 : previous.version) ?? 0) !== change.base) {
      conflicts.push(id);
      continue;
    }
    state.runs[id] = { version: ((previous == null ? void 0 : previous.version) ?? 0) + 1, run: change.run === null ? null : { levelId: change.run.levelId, revision: change.run.revision, moves: change.run.moves.map((move) => ({ ...move })) }, token: change.token };
  }
  if (JSON.stringify(state).length > 75e4) throw Error("SAVE_TOO_LARGE");
  state.updatedAt = now;
  return { state, conflicts };
}
function accountRequest(old, event, newEpoch, now = Date.now()) {
  var _a, _b;
  if ((event == null ? void 0 : event.protocol) !== 4 || event.campaign !== CAMPAIGN) throw Error("CLIENT_UPDATE_REQUIRED");
  if (!["load", "sync", "reset", "delete", "create"].includes(event.action)) throw Error("INVALID_REQUEST");
  const absent = () => ({ state: emptyState(), conflicts: [], exists: false });
  if (event.action === "load") {
    if (!old) return absent();
    if (old.campaign !== CAMPAIGN) return { state: { ...emptyState(), legacy: old, epoch: newEpoch(), allowLegacyImport: true, updatedAt: now }, conflicts: [], exists: true, write: true };
    if (!old.epoch) return { state: { ...old, epoch: newEpoch(), allowLegacyImport: true }, conflicts: [], exists: true, write: true };
    return { state: old, conflicts: [], exists: true };
  }
  if (["reset", "delete", "create"].includes(event.action) && !/^[a-zA-Z0-9_-]{8,100}$/.test(event.operationId ?? "")) throw Error("INVALID_OPERATION");
  if (event.action === "create") {
    if (old) {
      if (((_a = old.lastOperation) == null ? void 0 : _a.action) === "create" && old.lastOperation.token === event.operationId) {
        if (old.campaign !== CAMPAIGN) return { state: { ...emptyState(), legacy: old, epoch: newEpoch(), allowLegacyImport: true, lastOperation: old.lastOperation, updatedAt: now }, conflicts: [], exists: true, write: true };
        return { state: old, conflicts: [], exists: true };
      }
      throw Error("ACCOUNT_EXISTS");
    }
    return { state: { ...emptyState(), epoch: newEpoch(), lastOperation: { action: "create", token: event.operationId }, updatedAt: now }, conflicts: [], exists: true, write: true };
  }
  if (!old) return absent();
  if (event.action === "reset" && ((_b = old.lastOperation) == null ? void 0 : _b.action) === "reset" && old.lastOperation.token === event.operationId) {
    if (old.campaign !== CAMPAIGN) return { state: { ...emptyState(), epoch: newEpoch(), lastOperation: old.lastOperation, updatedAt: now }, conflicts: [], exists: true, write: true };
    return { state: old, conflicts: [], exists: true };
  }
  if (old.campaign !== CAMPAIGN) {
    if (old.epoch && event.epoch === old.epoch && event.action === "delete") return { ...absent(), remove: true };
    if (old.epoch && event.epoch === old.epoch && event.action === "reset") return { state: { ...emptyState(), epoch: newEpoch(), lastOperation: { action: "reset", token: event.operationId }, updatedAt: now }, conflicts: [], exists: true, write: true };
    return { state: { ...emptyState(), legacy: old, epoch: newEpoch(), allowLegacyImport: true, updatedAt: now }, conflicts: [], exists: true, write: true };
  }
  if (!old.epoch || event.epoch !== old.epoch) return { state: old, conflicts: [], exists: true };
  if (event.action === "delete") return { ...absent(), remove: true };
  if (event.action === "reset") return { state: { ...emptyState(), ...old.profile ? { profile: old.profile } : {}, epoch: newEpoch(), lastOperation: { action: "reset", token: event.operationId }, updatedAt: now }, conflicts: [], exists: true, write: true };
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
    if (event.action === "checkNickname") await checkNickname(event.nickname, context.OPENID, gameNicknameChecker(import_wx_server_sdk.default.openapi));
    else if (event.action === "sync" && event.profile) await checkNickname(event.profile.nickname, context.OPENID, gameNicknameChecker(import_wx_server_sdk.default.openapi));
    const response = await db.runTransaction(async (transaction) => {
      const doc = transaction.collection(COLLECTION).doc(owner);
      let old;
      try {
        const result2 = await doc.get();
        old = result2.data;
      } catch (error) {
        if (!/document.*(not exist|not found)|DOCUMENT_NOT_EXIST/i.test(error.errMsg || error.message || "")) throw error;
      }
      if (old && event.catalogVersion !== CATALOG_VERSION && (Object.entries(old.progress ?? {}).some(([id, s]) => {
        var _a;
        return s.revision !== void 0 && s.revision !== ((_a = originalLevels[Number(id) - 1]) == null ? void 0 : _a.revision);
      }) || Object.entries(old.runs ?? {}).some(([id, r]) => {
        var _a;
        return r.run && r.run.revision !== ((_a = originalLevels[Number(id) - 1]) == null ? void 0 : _a.revision);
      }))) throw Error("CLIENT_UPDATE_REQUIRED");
      const result = accountRequest(old, event.action === "checkNickname" ? { ...event, action: "load" } : event, import_node_crypto.randomUUID);
      if (result.write) {
        const { _id, ...data } = result.state;
        await doc.set({ data });
      }
      if (result.remove) await doc.remove();
      return { ok: true, protocol: 4, catalogVersion: CATALOG_VERSION, owner, state: result.state, conflicts: result.conflicts, exists: result.exists };
    });
    return response.result ?? response;
  } catch (error) {
    console.error("zeroSave failed", error.code || error.errCode || error.message);
    return { ok: false, code: /^(NICKNAME_REJECTED|MODERATION_NOT_SUPPORTED|MODERATION_API_-?\d+$|MODERATION_UNAVAILABLE|INVALID_|SAVE_TOO_LARGE|CLIENT_UPDATE_REQUIRED|ACCOUNT_EXISTS)/.test(error.message) ? error.message : "SERVICE_UNAVAILABLE" };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  main
});
