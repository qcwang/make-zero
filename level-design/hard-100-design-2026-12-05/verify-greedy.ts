import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const dir=new URL('./',import.meta.url);
const dataText=fs.readFileSync(new URL('design-data.json',dir),'utf8');
const data=JSON.parse(dataText);
const input=fs.readFileSync(new URL('verification-input.txt',dir),'utf8');
const allRows=JSON.parse(execFileSync(new URL('check-greedy',dir).pathname,[],{input,encoding:'utf8'}));
const rows=allRows.filter((r:any)=>r.id<=100);assert.equal(rows.length,100);assert.equal(data.version,'hard-100-proposal-v5');
for(const [i,r] of rows.entries()){assert.equal(r.id,data.levels[i].id);if(r.id>=3)assert.equal(r.selectionWins,0);}
const challenges=rows.slice(2),holdoutWins=challenges.reduce((n:number,r:any)=>n+r.holdoutWins,0);
const result={result:'PASS',version:data.version,designSha256:createHash('sha256').update(dataText).digest('hex'),challengeLevels:98,trialsPerLevel:128,selection:{seed:81371,wins:0,trials:12544},holdout:{seed:194901,wins:holdoutWins,trials:12544},note:'留出种子未参与候选筛选；贪心通过次数不等同于真人通关率。',levels:rows};
fs.writeFileSync(new URL('greedy-validation.json',dir),JSON.stringify(result,null,2));
console.log(`PASS 固定种子 0/12544；未参与筛选的留出种子 ${holdoutWins}/12544。`);
