import { test,expect,type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import type { SeedLevel } from '../../packages/core/generator';
import type { Move } from '../../packages/core/index';

const levels:SeedLevel[]=JSON.parse(readFileSync(new URL('../../packages/core/levels.json',import.meta.url),'utf8'));
const deadEnd17:Move[]=[{from:0,to:3},{from:3,to:6},{from:5,to:2},{from:2,to:1},{from:1,to:4},{from:7,to:8}];

async function prepareLevel(page:Page,id:number,moves?:Move[]){
  await page.goto('/');
  await expect(page.getByRole('button',{name:'开始游戏'})).toBeVisible();
  // Use valid API submissions in an isolated test account; never alter the seed boards.
  await page.evaluate(async({previous,target,moves})=>{
    const post=async(url:string,body:unknown,method='POST')=>{
      const response=await fetch(`/api${url}`,{method,headers:{'Content-Type':'application/json','X-Zero-Client':'web-v1'},body:JSON.stringify(body)});
      if(!response.ok)throw Error(`测试准备失败：${response.status}`);
      return response.json();
    };
    for(const level of previous){
      const {run}=await post('/runs',{levelId:level.id,requestId:crypto.randomUUID()});
      await post(`/runs/${run.id}/complete`,{baseVersion:run.saveVersion,moves:level.solution});
    }
    const {run}=await post('/runs',{levelId:target,requestId:crypto.randomUUID()});
    if(moves)await post(`/runs/${run.id}/save`,{baseVersion:run.saveVersion,moves},'PUT');
  },{previous:levels.slice(0,id-1),target:id,moves});
  await page.reload();
  await page.getByRole('button',{name:'继续游戏'}).click();
  await expect(page.locator('#board')).toBeVisible();
}

async function move(page:Page,from:number,direction:string){
  await page.locator(`[data-cell="${from}"]`).focus();
  await page.keyboard.press(direction);
}

test('第17关单个6的旧存档自动提示死局，关闭后仍有说明且可以重开',async({page})=>{
  await prepareLevel(page,17,deadEnd17);
  const dialog=page.getByRole('dialog',{name:'这个局面无法归零'});
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('棋盘只剩一个数字 6');
  await expect(page.locator('#steps')).toHaveText('6');
  await page.screenshot({path:'test-results/dead-end-mobile.png'});
  await dialog.getByRole('button',{name:'关闭',exact:true}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#hint-text')).toHaveText('这个局面无法归零');
  await expect(page.locator('#hint-sub')).toContainText('撤销上一步');
  await expect(page.locator('[data-cell="4"]')).toBeDisabled();
  await page.getByRole('button',{name:'提示 免费'}).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button',{name:'重新开始',exact:true}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#steps')).toHaveText('0');
  for(const [index,value] of levels[16].board.entries())await expect(page.locator(`[data-cell="${index}"]`)).toHaveAttribute('aria-label',new RegExp(`数字${value}`));
  await page.locator('.sync').click();
  await expect(page.locator('.sync')).toContainText('进度已存档');
  await page.reload();
  await page.getByRole('button',{name:'继续游戏'}).click();
  await expect(page.locator('#steps')).toHaveText('0');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('落子形成多数字死局后自动提示，撤销恢复并可正常通关',async({page})=>{
  await prepareLevel(page,2);
  await move(page,1,'ArrowRight');
  const dialog=page.getByRole('dialog',{name:'这个局面无法归零'});
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('当前剩余数字已经无法全部消除');
  await dialog.getByRole('button',{name:'撤销上一步'}).click();
  await expect(page.locator('#steps')).toHaveText('0');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('[data-cell="0"]')).toBeEnabled();
  await page.getByRole('button',{name:'提示 免费'}).click();
  await expect(page.locator('#hint-text')).toContainText('箭头');
  await move(page,0,'ArrowRight');
  await move(page,1,'ArrowRight');
  await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
  await expect(page.locator('.result .stars')).toHaveAttribute('aria-label','3星');
});

test('搜索预算不足时不误报死局，玩家仍能继续操作',async({page})=>{
  await page.addInitScript(()=>{
    (window as any).Worker=class {
      onmessage?: (event:unknown)=>void;
      postMessage({requestId}:{requestId:string}){setTimeout(()=>this.onmessage?.({data:{requestId,result:{status:'unknown',visited:1}}}),0);}
      terminate(){}
    };
  });
  await prepareLevel(page,2);
  await page.getByRole('button',{name:'提示 免费'}).click();
  await expect(page.locator('#hint-text')).toContainText('暂时未找到提示');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('[data-cell="0"]')).toBeEnabled();
  await move(page,0,'ArrowRight');
  await expect(page.locator('#steps')).toHaveText('1');
  await move(page,1,'ArrowRight');
  await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
});

test('棋盘变化后忽略旧求解任务的迟到死局结果',async({page})=>{
  await page.addInitScript(()=>{
    (window as any).solverReplies=[];
    (window as any).Worker=class {
      onmessage?: (event:unknown)=>void;
      postMessage({requestId}:{requestId:string}){
        (window as any).solverReplies.push(()=>this.onmessage?.({data:{requestId,result:{status:'unsolvable',visited:20}}}));
      }
      // Deliberately deliver even after termination to exercise the stale-result guard.
      terminate(){}
    };
  });
  await prepareLevel(page,2);
  await move(page,0,'ArrowRight');
  await expect(page.locator('#steps')).toHaveText('1');
  await page.evaluate(()=>(window as any).solverReplies[0]());
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#hint-text')).not.toHaveText('这个局面无法归零');
  await expect(page.locator('[data-cell="1"]')).toBeEnabled();
  await move(page,1,'ArrowRight');
  await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
});
