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

// apps/wechat/cloud-src/cleanup-entry.ts
var cleanup_entry_exports = {};
__export(cleanup_entry_exports, {
  main: () => main
});
module.exports = __toCommonJS(cleanup_entry_exports);
var import_wx_server_sdk = __toESM(require("wx-server-sdk"), 1);

// apps/wechat/src/store.ts
function systemNickname(seed) {
  const value = typeof seed === "string" ? seed : "";
  if (/^游客[1-9][0-9]{5}$/.test(value)) return value;
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ (char.codePointAt(0) ?? 0), 16777619) >>> 0;
  return `\u6E38\u5BA2${1e5 + hash % 9e5}`;
}
function sanitizeNicknames(value) {
  if (Array.isArray(value)) return value.map((item) => sanitizeNicknames(item));
  if (typeof value === "string" && /^[\s]*[\[{]/.test(value)) {
    try {
      return JSON.stringify(sanitizeNicknames(JSON.parse(value)));
    } catch {
      return value;
    }
  }
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === "nickname" ? systemNickname(item) : sanitizeNicknames(item)]));
  return value;
}

// apps/wechat/cloud-src/cleanup.ts
async function cleanupBatch(db, context, event) {
  var _a;
  if (context.OPENID || ["wx_client", "wx_devtools"].includes(context.SOURCE)) return { ok: false, code: "UNAUTHORIZED" };
  if ((event == null ? void 0 : event.confirm) !== "REPLACE_CUSTOM_NICKNAMES") return { ok: false, code: "CONFIRM_REQUIRED" };
  const after = event.after ?? "";
  if (typeof after !== "string" || after && !/^[a-f0-9]{64}$/.test(after)) return { ok: false, code: "INVALID_CURSOR" };
  const collection = db.collection("zero_saves_v1");
  const query = after ? collection.where({ _id: db.command.gt(after) }) : collection;
  const page = await query.orderBy("_id", "asc").limit(20).get();
  let changed = 0;
  for (const row of page.data) {
    changed += await db.runTransaction(async (transaction) => {
      const doc = transaction.collection("zero_saves_v1").doc(row._id);
      const { data: current } = await doc.get();
      const safe = sanitizeNicknames(current);
      if (safe.profile) safe.profile = { nickname: systemNickname(row._id), updatedAt: 0 };
      if (JSON.stringify(safe) === JSON.stringify(current)) return 0;
      const { _id, ...data } = safe;
      await doc.set({ data });
      return 1;
    });
  }
  return { ok: true, scanned: page.data.length, changed, done: page.data.length < 20, after: ((_a = page.data.at(-1)) == null ? void 0 : _a._id) ?? after };
}

// apps/wechat/cloud-src/cleanup-entry.ts
import_wx_server_sdk.default.init({ env: import_wx_server_sdk.default.DYNAMIC_CURRENT_ENV });
async function main(event) {
  return cleanupBatch(import_wx_server_sdk.default.database(), import_wx_server_sdk.default.getWXContext(), event);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  main
});
