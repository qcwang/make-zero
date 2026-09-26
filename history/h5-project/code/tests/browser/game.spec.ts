import { test,expect,type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
const levels=JSON.parse(readFileSync(new URL('../../packages/core/levels.json',import.meta.url),'utf8'));
async function drag(page:Page,from:number,to:number){const box=await page.locator('#board').boundingBox();if(!box)throw Error('棋盘不可见');const center=(i:number)=>({x:box.x+(61+i%3*102)*box.width/326,y:box.y+(61+Math.floor(i/3)*102)*box.height/326});const a=center(from),b=center(to);await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(b.x,b.y,{steps:5});await page.mouse.up();await page.waitForTimeout(80);}
async function begin(page:Page){await page.goto('/');await page.getByRole('button',{name:'开始游戏'}).click();await expect(page.locator('#board')).toBeVisible();}
test('手机首页、锁定关卡、设置、键盘操作和完整60关旅程',async({page})=>{
  test.setTimeout(180000);
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');await expect(page.getByRole('button',{name:'开始游戏'})).toBeVisible();await page.screenshot({path:'test-results/home-mobile.png'});
  await page.getByRole('button',{name:'选择关卡'}).click();await expect(page.locator('.level')).toHaveCount(60);await page.getByRole('button',{name:'第2关，未解锁',exact:true}).click({force:true});await expect(page.locator('.toast')).toContainText('先完成');
  await page.getByRole('button',{name:'设置',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'怎么玩'}).click();await expect(page.locator('.rules-list>div')).toHaveCount(8);await page.getByRole('button',{name:'明白了，去试试'}).click();
  await page.getByRole('button',{name:'第1关，已解锁',exact:true}).click();await page.screenshot({path:'test-results/game-mobile.png'});
  await page.locator('[data-cell="0"]').focus();await page.keyboard.press('ArrowRight');await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
  for(let i=1;i<levels.length;i++){
    await page.getByRole('button',{name:'下一关',exact:false}).click();await expect(page.locator('#board')).toBeVisible();
    for(const m of levels[i].solution)await drag(page,m.from,m.to);
    await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();
    await expect(page.locator('.result .stars')).toHaveAttribute('aria-label','3星');
    if(levels[i].id===30){await expect(page.getByRole('button',{name:'下一关',exact:false})).toBeVisible();await expect(page.getByRole('button',{name:'查看旅程'})).toHaveCount(0);}
  }
  await page.getByRole('button',{name:'查看旅程'}).click();await expect(page.getByRole('heading',{name:'零，是新的开始。'})).toBeVisible();await expect(page.locator('.completion-stats')).toContainText('180');
  await page.screenshot({path:'test-results/complete-mobile.png'});expect(errors).toEqual([]);
});
test('拖拽预览不计步、非法移动、撤销、重开、提示和刷新续玩',async({page})=>{
  await begin(page);await drag(page,0,4);await expect(page.locator('#steps')).toHaveText('0');
  await drag(page,0,3);await expect(page.locator('#steps')).toHaveText('1');await page.getByRole('button',{name:'撤销 不限次数'}).click();await expect(page.locator('#steps')).toHaveText('0');
  const box=(await page.locator('#board').boundingBox())!;await page.mouse.move(box.x+61*box.width/326,box.y+61*box.height/326);await page.mouse.down();await page.mouse.move(box.x+163*box.width/326,box.y+61*box.height/326);await expect(page.locator('#hint-text')).toContainText('2 − 2 = 0');await expect(page.locator('#steps')).toHaveText('0');await page.mouse.move(box.x+61*box.width/326,box.y+61*box.height/326);await page.mouse.up();
  await drag(page,0,3);await page.getByRole('button',{name:'重开 重新想一想'}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'继续思考'}).click();await expect(page.locator('#steps')).toHaveText('1');
  await page.reload();await page.getByRole('button',{name:'继续游戏'}).click();await expect(page.locator('#steps')).toHaveText('1');await page.getByRole('button',{name:'提示 免费'}).click();await expect(page.locator('#hint-text')).toContainText('箭头');
  await page.getByRole('button',{name:'重开 重新想一想'}).click();await page.getByRole('button',{name:'重新开始',exact:true}).click();await expect(page.locator('#steps')).toHaveText('0');
});
test('断网通关保留本机记录，联网后补交并解锁',async({page,context})=>{await begin(page);await context.setOffline(true);await drag(page,0,1);await expect(page.getByRole('heading',{name:'全部归零，等待确认'})).toBeVisible();await expect(page.getByRole('button',{name:'下一关'})).toHaveCount(0);const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).runs);expect(Object.values(saved).some((r:any)=>r.pendingComplete)).toBe(true);await page.screenshot({path:'test-results/offline-mobile.png'});await context.setOffline(false);await expect(page.getByRole('heading',{name:'全部归零！',exact:true})).toBeVisible();await page.getByRole('button',{name:'下一关'}).click();await expect(page.locator('.top>b')).toHaveText('第 02 关');});
test('两个页面冲突保留双方副本，明确选择本机继续',async({page,context})=>{
  await begin(page);const other=await context.newPage();await other.goto('/');await other.getByRole('button',{name:'继续游戏'}).click();
  await drag(page,0,3);await page.locator('.sync').click();await expect(page.locator('.sync')).toContainText('进度已存档');
  await drag(other,1,4);await other.locator('.sync').click();await expect(other.getByRole('heading',{name:'发现两份不同的进度'})).toBeVisible();await expect(other.getByRole('button',{name:'使用所选记录'})).toBeDisabled();
  await other.getByRole('button',{name:/本机记录/}).click();await other.getByRole('button',{name:'使用所选记录'}).click();await expect(other.getByRole('dialog')).toHaveCount(0);await expect(other.locator('#steps')).toHaveText('1');const archiveCount=await other.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).archives.length);expect(archiveCount).toBeGreaterThan(0);await other.close();
});
test('清除Cookie后保留旧记录，确认后创建独立游客',async({page,context})=>{await begin(page);await drag(page,0,3);const old=await page.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!).userId);await context.clearCookies();await page.reload();await expect(page.getByRole('heading',{name:'游客身份需要恢复'})).toBeVisible();await page.getByRole('button',{name:'选择新的起点'}).click();await page.getByRole('button',{name:'确认，开始新游客'}).click();await expect(page.getByRole('button',{name:'开始游戏'})).toBeVisible();const data=await page.evaluate(()=>JSON.parse(localStorage.getItem('zero-v1')!));expect(data.userId).not.toBe(old);expect(data.archives.some((a:any)=>a.userId===old)).toBe(true);});
test('本地存储失败且断网时，离开前明确提示未保存风险',async({page,context})=>{await begin(page);await context.setOffline(true);await page.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='zero-v1')throw new DOMException('Storage full','QuotaExceededError');original.call(this,key,value);};});await drag(page,0,3);await expect(page.locator('.sync')).toContainText('本机保存失败');await page.getByRole('button',{name:'返回首页',exact:true}).click();await expect(page.getByRole('heading',{name:'这段灵感，还没保存好'})).toBeVisible();await page.getByRole('button',{name:'留下并重试'}).click();await expect(page.locator('#steps')).toHaveText('1');});
test('窄屏与桌面无横向溢出，设置不会丢失棋盘',async({page})=>{await page.setViewportSize({width:320,height:568});await begin(page);await drag(page,0,3);await page.getByRole('button',{name:'设置',exact:true}).click();await page.locator('[data-action="sound"]').click();await page.getByRole('button',{name:'关闭',exact:true}).click();await expect(page.locator('#steps')).toHaveText('1');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:'test-results/game-small.png',fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:'test-results/game-desktop.png'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);});
