import { test,expect,type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';

const newNickname=()=>`玩家${randomUUID().slice(0,8)}`;
async function move(page:Page,from:number,direction:string){await page.locator(`[data-cell="${from}"]`).focus();await page.keyboard.press(direction);}
async function begin(page:Page){await page.goto('/');await page.getByRole('button',{name:'开始游戏',exact:true}).click();}
async function bind(page:Page,nickname=newNickname()){
  await page.getByRole('button',{name:'设置',exact:true}).click();
  await page.getByRole('dialog').getByRole('button',{name:'绑定昵称',exact:true}).click();
  await page.getByLabel('昵称 / 唯一标识',{exact:true}).fill(nickname);
  await page.getByRole('button',{name:'确认绑定',exact:true}).click();
  await expect(page.locator('.account-summary strong')).toHaveText(nickname);
  await expect(page.getByRole('dialog').locator('input')).toHaveCount(0);
  const userId=await page.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).userId);
  await page.getByRole('dialog').getByRole('button',{name:'继续游戏',exact:true}).click();
  return {nickname,userId};
}
async function openRecovery(page:Page){
  await page.getByRole('button',{name:'设置',exact:true}).click();
  await page.getByRole('dialog').getByRole('button',{name:'找回成绩',exact:true}).click();
}
async function fillRecovery(page:Page,account:{nickname:string}){
  await expect(page.getByRole('dialog').locator('input')).toHaveCount(1);
  await page.getByLabel('昵称 / 唯一标识',{exact:true}).fill(account.nickname);
  await page.getByRole('button',{name:'找回并继续'}).click();
}

test('清除Cookie和本机数据后，只输入昵称找回成绩和正在玩的对局',async({page,context})=>{
  await begin(page);await move(page,0,'ArrowRight');
  await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'下一关'}).click();await move(page,0,'ArrowRight');
  await page.locator('.sync').click();await expect(page.locator('.sync')).toContainText('进度已存档');
  const account=await bind(page);
  await context.clearCookies();await page.addInitScript(()=>localStorage.clear());await page.reload();
  await expect(page.getByRole('button',{name:'开始游戏',exact:true})).toBeVisible();
  await openRecovery(page);
  await fillRecovery(page,{nickname:'不存在'+randomUUID().slice(0,8)});
  await expect(page.getByRole('alert')).toContainText('未找到这个昵称');
  await fillRecovery(page,account);await expect(page.getByRole('dialog')).toHaveCount(0);
  const restored=await page.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!));
  expect(restored.userId).toBe(account.userId);expect(restored.progress[0].bestStars).toBe(3);
  await page.getByRole('button',{name:'继续游戏'}).click();
  await expect(page.locator('.top>b')).toHaveText('第 02 关');await expect(page.locator('#steps')).toHaveText('1');
  await move(page,1,'ArrowRight');await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
});

test('会话失效时可找回同一账号，保留并补交原本未同步的操作',async({page,context})=>{
  await begin(page);const account=await bind(page);
  await context.setOffline(true);await move(page,0,'ArrowDown');
  await expect(page.locator('#steps')).toHaveText('1');
  await context.clearCookies();await context.setOffline(false);await page.reload();
  await expect(page.getByRole('heading',{name:'游客身份需要恢复'})).toBeVisible();
  await page.getByRole('dialog').getByRole('button',{name:'找回成绩',exact:true}).click();
  await fillRecovery(page,account);await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button',{name:'继续游戏'}).click();await expect(page.locator('#steps')).toHaveText('1');
  await expect(page.locator('.sync')).toContainText('进度已存档');
  await page.reload();await page.getByRole('button',{name:'继续游戏'}).click();await expect(page.locator('#steps')).toHaveText('1');
});

test('新设备找回时不合并原游客成绩，同设备的旧页面停止写入并保留新账号缓存',async({page,browser})=>{
  await begin(page);await move(page,0,'ArrowRight');await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
  const account=await bind(page);
  const device=await browser.newContext({baseURL:new URL(page.url()).origin,viewport:{width:390,height:844},reducedMotion:'reduce'});
  try{
    const next=await device.newPage();await begin(next);await move(next,0,'ArrowRight');
    await next.getByRole('button',{name:'下一关'}).click();await move(next,0,'ArrowRight');await move(next,1,'ArrowRight');
    await expect(next.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
    const previousUser=await next.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).userId);
    const oldPage=await device.newPage();await oldPage.goto('/');await oldPage.getByRole('button',{name:'挑战第 03 关'}).click();
    await next.getByRole('button',{name:'返回首页',exact:true}).click();await openRecovery(next);
    await fillRecovery(next,account);await expect(next.getByRole('dialog')).toHaveCount(0);
    const restored=await next.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!));
    expect(restored.userId).toBe(account.userId);expect(restored.progress).toHaveLength(1);
    expect(restored.archives.some((a:any)=>a.userId===previousUser)).toBe(true);
    await expect(oldPage.getByRole('heading',{name:'游客身份需要恢复'})).toBeVisible();
    await oldPage.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
    expect(await oldPage.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).userId)).toBe(account.userId);
    await next.getByRole('button',{name:'选择关卡'}).click();await expect(next.getByRole('button',{name:'第3关，未解锁',exact:true})).toBeVisible();
    await page.reload();await page.getByRole('button',{name:'设置',exact:true}).click();await expect(page.locator('.save-card')).toContainText(account.nickname);
  }finally{await device.close();}
});

test('重名有明确提示，窄屏只需填写昵称即可找回',async({page,browser})=>{
  await begin(page);const account=await bind(page);
  const other=await browser.newContext({baseURL:new URL(page.url()).origin,viewport:{width:320,height:568}});
  try{
    const next=await other.newPage();await next.goto('/');await next.getByRole('button',{name:'设置',exact:true}).click();await next.getByRole('dialog').getByRole('button',{name:'绑定昵称',exact:true}).click();
    await next.getByLabel('昵称 / 唯一标识',{exact:true}).fill(account.nickname);
    await next.getByRole('button',{name:'确认绑定',exact:true}).click();await expect(next.getByRole('alert')).toContainText('这个昵称已被使用');
    await expect(next.getByLabel('昵称 / 唯一标识',{exact:true})).toHaveValue(account.nickname);
    await next.getByRole('button',{name:'已有昵称，找回成绩'}).click();
    await next.getByLabel('昵称 / 唯一标识',{exact:true}).fill(account.nickname);
    expect(await next.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await expect(next.getByRole('dialog')).not.toContainText('恢复码');
    await next.screenshot({path:'test-results/nickname-recovery-small.png'});
    await fillRecovery(next,account);await expect(next.getByRole('dialog')).toHaveCount(0);
    expect(await next.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).userId)).toBe(account.userId);
  }finally{await other.close();}
});
