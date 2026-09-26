import './style.css';
import { GameStore } from './store';
import { ApiError } from './api';
import { GameBoard } from './board';
import { icon } from './icons';
import { sound } from './sound';
import { applyMove,cleared,replay,solve,stars,type Move,type SolveResult } from '../../../packages/core/index';
import type { LocalRun } from '../../../packages/core/contracts';

const app=document.querySelector<HTMLDivElement>('#app')!;
const store=new GameStore();
type Screen='loading'|'error'|'home'|'levels'|'game'|'result'|'complete';
type Modal=''|'settings'|'rules'|'restart'|'dead-end'|'score'|'conflict'|'identity'|'new-guest'|'leave'|'invalid'|'account'|'recover';
let screen:Screen='loading',modal:Modal='',currentId='',busy=false,loadError='',notice='',hint:Move|undefined,hintBusy=false,hintMessage='',hintWorker:Worker|undefined,boardView:GameBoard|undefined,effect:{index:number;zero:boolean;time:number}|undefined;
let combo=0,noticeTimer=0,conflictChoice:''|'local'|'cloud'='',dismissedConflict='',leaveAction:(()=>void)|undefined,previousFocus:HTMLElement|null=null;
let positionKey='',positionResult:SolveResult|undefined,deadEndNotified='';
let accountNickname='',accountError='';
let settings={sound:true,vibration:false};try{settings={...settings,...JSON.parse(localStorage.getItem('zero-settings')||'{}')};}catch{/* Use defaults. */}
const esc=(s:unknown)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const pad=(n:number)=>String(n).padStart(2,'0');
const current=():LocalRun|undefined=>store.data.runs[currentId];
const positionId=(local:LocalRun)=>`${local.run.id}:${JSON.stringify(local.moves)}`;
const isDeadEnd=()=>positionResult?.status==='unsolvable';
const gameHint=(local:LocalRun)=>isDeadEnd()?'这个局面无法归零':hintMessage||(['相同数字碰撞，就会归零。','两个数字相遇，永远大数减小数。','数字也可以移动到空格。'][local.run.levelId-1]||'让棋盘上的所有数字归零');
const best=(local:LocalRun)=>store.data.progress.find(p=>p.levelId===local.run.levelId&&p.levelRevision===local.run.levelRevision);
const totalStars=()=>store.data.levels.reduce((sum,l)=>sum+(l.bestStars||0),0);
const completed=()=>store.data.levels.filter(l=>l.bestStars).length;
const levelCount=()=>store.data.levels.length;
const maxStars=()=>levelCount()*3;
const nextLevel=(orderNo:number)=>store.data.levels.find(l=>l.orderNo>orderNo);
const starRow=(n:number,cls='')=>`<div class="stars ${cls}" aria-label="${n}星">${[1,2,3].map(i=>`<span class="${i>n?'off':''}" aria-hidden="true">★</span>`).join('')}</div>`;
const button=(action:string,label:string,secondary=false,disabled=false)=>`<button class="btn ${secondary?'secondary':''}" data-action="${action}" ${disabled?'disabled':''}>${label}</button>`;
const top=(title='',back=true)=>`<header class="top">${back?`<button class="icon" data-action="home" aria-label="返回首页">${icon('back')}</button>`:'<span class="wordmark">ZERO<span>归零</span></span>'}<b>${title}</b><button class="icon" data-action="settings" aria-label="设置">${icon('settings')}</button></header>`;
const sync=()=>`<button class="sync ${store.offline||store.localFailure||store.identityLost||store.conflicts.has(currentId)?'warn':''}" data-action="sync">${icon('archive')}<span>${esc(store.status(screen==='game'||screen==='result'?currentId:undefined))}</span></button>`;
const brand=(home=false)=>`<div class="brand ${home?'large':''}"><h1>归零</h1><span>Z E R O</span></div>`;
function homeHtml(){const recent=store.recent(),next=store.data.levels.find(l=>l.unlocked&&!l.bestStars),all=levelCount()>0&&completed()===levelCount();
  return `${top('',false)}<main class="home"><div class="home-intro">${brand(true)}<p>规则只有减法，<br>难的是你先减谁。</p></div><div class="home-art" aria-label="5减5等于0"><div class="art-tile">5</div><span>−</span><div class="art-tile">5</div><span>=</span><strong>0</strong></div><div class="home-bottom">${recent?`<div class="resume"><div><small>接着上次的灵感</small><b>第 ${pad(recent.run.levelId)} 关 <span>· ${recent.moves.length} 步</span></b></div><span>${completed()}<small> / ${levelCount()}</small></span></div>`:completed()?`<div class="resume"><div><small>每一步，都离零更近</small><b>已完成 ${completed()} / ${levelCount()} 关</b></div><span class="gold">★ ${totalStars()}</span></div>`:'<p class="gentle-note">把所有数字，轻轻归零。</p>'}${button('play',busy?'正在开始…':`${recent?'继续游戏':all?'重温关卡':next&&next.id>1?`挑战第 ${pad(next.id)} 关`:'开始游戏'} ${icon('arrow')}`,false,busy||store.identityLost)}${button('levels',`${icon('grid')} 选择关卡`,true)}${sync()}</div></main>`;
}
function levelsHtml(){const recent=store.recent();return `${top('选择关卡')}<main class="level-page"><div class="section-title"><span class="eyebrow">一步一步，走向零</span><h1>${levelCount()} 个小小挑战</h1><div class="progress-card"><span>已完成 <b>${completed()}</b><small> / ${levelCount()}</small></span><span class="gold">★ <b>${totalStars()}</b><small> / ${maxStars()}</small></span></div><div class="progress-track"><i style="width:${completed()/Math.max(1,levelCount())*100}%"></i></div></div><div class="levels">${store.data.levels.map(l=>`<button class="level ${l.bestStars?'done':l.unlocked?'current':'locked'}" data-level="${l.id}" aria-label="第${l.id}关，${l.bestStars?`${l.bestStars}星`:l.unlocked?'已解锁':'未解锁'}" ${!l.unlocked?'aria-disabled="true"':''}><b>${pad(l.id)}</b>${l.bestStars?`<small class="mini-stars">${'★'.repeat(l.bestStars)}<span>${'☆'.repeat(3-l.bestStars)}</span></small>`:l.unlocked?`<small>${recent?.run.levelId===l.id?'进行中':'可挑战'}</small>`:icon('lock')}</button>`).join('')}</div><div class="level-legend"><span><i class="dot green"></i>已完成</span><span><i class="dot yellow"></i>可挑战</span><span>${icon('lock')}待解锁</span></div><p class="bottom-note">通关即可解锁下一关<br>星星，留给喜欢多想一步的你。</p>${sync()}</main>`;}
function gameHtml(local:LocalRun){const l=local.run.level,b=best(local);
  return `${top(`第 ${pad(l.id)} 关`)}<main class="game"><div class="game-title">${brand()}<p>${esc(l.title)}</p></div><div class="metrics"><div><small>当前步数</small><b id="steps">${local.moves.length}</b></div><button data-action="score"><small>三星目标 <span>ⓘ</span></small><b>${l.optimalSteps}<em> 步</em></b></button><div><small>历史最佳</small><b class="small">${b?`${b.bestSteps} 步`:'未通关'}</b></div></div><div class="board-shell"><canvas id="board" aria-hidden="true"></canvas><div id="board-access" role="group" aria-label="3乘3棋盘。聚焦数字后，用方向键向相邻格移动。"></div></div><div class="hintbox ${isDeadEnd()?'dead-end':''}" aria-live="polite"><strong id="hint-text">${esc(gameHint(local))}</strong><small id="hint-sub">${isDeadEnd()?'撤销上一步，或重开本关再试一次':hint?'跟着箭头试试，提示不扣星':local.moves.length===0&&l.id<=3?'拖动数字到相邻格，松手完成一步':'可拖动，也可先点数字再点相邻格'}</small></div><div class="tools"><button class="tool" data-action="undo" ${!local.moves.length?'disabled':''}>${icon('undo')}<b>撤销</b><small>不限次数</small></button><button class="tool" data-action="restart">${icon('restart')}<b>重开</b><small>重新想一想</small></button><button class="tool hint-tool" data-action="hint" ${hintBusy?'disabled':''}>${icon('hint')}<b>${hintBusy?'思考中…':'提示'}</b><small>免费 · 不扣星</small></button></div>${sync()}<p class="landscape-note">竖屏游玩，体验更好</p></main>`;
}
function resultHtml(local:LocalRun){const l=local.run.level,confirmed=local.run.status==='completed',n=confirmed?local.run.stars!:stars(local.moves.length,l.optimalSteps,l.twoStarMax),b=best(local),final=!nextLevel(l.orderNo);
  return `${top(`第 ${pad(l.id)} 关`)}<main class="result"><div class="result-head"><span class="eyebrow">每一步，都有意义</span><div class="result-zero">0<span>✦</span></div><h1>${confirmed?'全部归零！':'全部归零，等待确认'}</h1><p>${confirmed?n===3?'刚刚好，一步也不多。':n===2?'漂亮，再想一步就更好。':'每一次尝试，都值得。':'本局已完成，联网后确认成绩。'}</p></div>${starRow(n)}${!confirmed?'<small class="pending-label">预计星级 · 以云端确认为准</small>':''}<div class="result-metrics"><div><small>本次步数</small><b>${local.moves.length}</b></div><div><small>最优步数</small><b>${l.optimalSteps}</b></div><div><small>历史最佳</small><b>${b?.bestSteps??'—'}</b></div></div><p class="result-note">${confirmed?(n===3?'✦ 达成三星，收下这份小小的成就感':b&&b.bestSteps<local.moves.length?'历史最佳已保留，随时再来挑战':'已保存本次最佳成绩'):store.invalid.has(local.run.id)?'记录校验未通过，请查看保存状态':store.offline?'暂时离线，下一关将在成绩确认后解锁':'正在等待成绩确认，下一关尚未解锁'}</p><div class="result-actions">${button(confirmed?(final?'complete':'next'):'sync',busy?'正在开始…':confirmed?`${final?'查看旅程':'下一关'} ${icon('arrow')}`:store.syncing?'正在确认成绩…':'重新提交成绩',false,busy||(!confirmed&&store.syncing))}${button('replay','再试一次',true,busy||!confirmed)}<button class="text-link" data-action="levels">返回选关</button></div>${sync()}</main>`;
}
function completeHtml(){return `${top('旅程完成')}<main class="completion"><div class="completion-mark">${levelCount()}<small>关，全部归零</small></div><h1>零，是新的开始。</h1><p>谢谢你走过这 ${levelCount()} 个小小挑战。<br>那些多想一步的瞬间，都有了答案。</p><div class="completion-stats"><span>获得星星 <b>★ ${totalStars()} <small>/ ${maxStars()}</small></b></span><span>三星关卡 <b>${store.data.levels.filter(l=>l.bestStars===3).length}<small> / ${levelCount()}</small></b></span></div>${button('levels','重温关卡 · 寻找更少步数')}${button('home','回到首页',true)}</main>`;}
function loadingHtml(error=false){return `${top('',false)}<main class="loading"><div class="brand-zero ${error?'failure':''}">${error?'!':'0'}</div><h1>${error?'连接暂时走远了':'归零'}</h1><p>${error?esc(loadError||'暂时无法连接，请检查网络后重试。'):'为你准备一段安静的解谜时光'}</p>${error?button('retry',busy?'连接中…':'重新连接',false,busy):'<div class="loader" aria-label="正在加载"></div><b>正在连接与恢复进度…</b>'}<small>首次进入与开始新关卡需要联网<br>已有进度不会因连接失败而被清除</small></main>`;}
function render(){
  const focusCell=(document.activeElement as HTMLElement)?.dataset.cell;
  boardView?.dispose();boardView=undefined;
  if(screen==='game'&&current())analyzePosition(current()!);
  const local=current();let html=screen==='home'?homeHtml():screen==='levels'?levelsHtml():screen==='game'&&local?gameHtml(local):screen==='result'&&local?resultHtml(local):screen==='complete'?completeHtml():loadingHtml(screen==='error');
  app.innerHTML=`<div class="desktop-decoration" aria-hidden="true"><span>留一点空白，<br>给下一步灵感。</span><i>ZERO · 数字策略解谜</i></div><div class="screen">${html}</div><div id="modal-root"></div><div class="toast ${notice?'visible':''}" role="status">${esc(notice)}</div>`;
  app.querySelectorAll<HTMLElement>('[data-action]').forEach(el=>el.addEventListener('click',()=>{void action(el.dataset.action!);}));
  app.querySelectorAll<HTMLElement>('[data-level]').forEach(el=>el.addEventListener('click',()=>{const id=Number(el.dataset.level),l=store.data.levels.find(l=>l.id===id)!;if(!l.unlocked){toast(`先完成第 ${pad(id-1)} 关，再来试试`);return;}void start(id);}));
  if(screen==='game'&&local){const board=replay(local.run.level.board,local.moves);boardView=new GameBoard(app.querySelector('#board')!,app.querySelector('#board-access')!,{board,hint:hint||(local.moves.length===0&&local.run.levelId<=3?{from:0,to:1}:undefined),effect,onMove:commit,onPreview:text=>{const node=app.querySelector('#hint-text');if(node)node.textContent=isDeadEnd()?gameHint(local):text||gameHint(local);},onInvalid:()=>toast('只能移动到上下左右的相邻格'),locked:!!modal||isDeadEnd()});if(focusCell)app.querySelector<HTMLButtonElement>(`[data-cell="${focusCell}"]`)?.focus({preventScroll:true});}
  if(modal)renderModal();
  showDeadEnd();
}
function toast(text:string){notice=text;clearTimeout(noticeTimer);const el=app.querySelector('.toast');if(el){el.textContent=text;el.classList.add('visible');}noticeTimer=window.setTimeout(()=>{notice='';app.querySelector('.toast')?.classList.remove('visible');},2400);}
function cancelHint(){hintWorker?.terminate();hintWorker=undefined;hint=undefined;hintBusy=false;hintMessage='';positionKey='';positionResult=undefined;deadEndNotified='';}
function analyzePosition(local:LocalRun){
  const key=positionId(local);if(key===positionKey)return;
  hintWorker?.terminate();hintWorker=undefined;hint=undefined;hintBusy=false;
  positionKey=key;deadEndNotified='';
  // A tiny search catches proven cases such as a lone number immediately.
  // More expensive checks run off the UI thread; unknown never means dead end.
  positionResult=solve(replay(local.run.level.board,local.moves),{maxStates:1,timeoutMs:5});
  if(positionResult.status==='unknown')runPositionSolver(local);
}
function runPositionSolver(local:LocalRun){
  const key=positionKey,requestId=crypto.randomUUID();
  const finish=(result:SolveResult)=>{
    hintWorker?.terminate();hintWorker=undefined;positionResult=result;
    const requested=hintBusy;hintBusy=false;
    if(requested){
      if(result.status==='solved'&&result.moves.length){hint=result.moves[0];hintMessage='试试把这个数字，移向箭头那一格。';}
      else hintMessage=result.status==='unsolvable'?'这个局面无法归零':'暂时未找到提示，你也可以继续试试。';
    }
    if(result.status==='unsolvable'||requested)render();
  };
  try{
    const worker=new Worker(new URL('./hint.worker.ts',import.meta.url),{type:'module'});hintWorker=worker;
    const active=()=>hintWorker===worker&&screen==='game'&&current()?.run.id===local.run.id&&positionKey===key&&positionId(current()!)===key;
    worker.onmessage=(e:MessageEvent<{requestId:string;result:SolveResult}>)=>{if(active()&&e.data.requestId===requestId)finish(e.data.result);};
    worker.onerror=e=>{e.preventDefault();if(active())finish({status:'unknown',visited:0});};
    worker.postMessage({requestId,board:replay(local.run.level.board,local.moves)});
  }catch{finish({status:'unknown',visited:0});}
}
function showDeadEnd(force=false){
  if(screen!=='game'||!isDeadEnd()||modal||(!force&&deadEndNotified===positionKey))return;
  deadEndNotified=positionKey;openModal('dead-end');
}
function commit(move:Move){const local=current();if(!local||modal||isDeadEnd()||local.run.status==='completed')return;const board=replay(local.run.level.board,local.moves);let next;try{next=applyMove(board,move);}catch{toast('只能移动到上下左右的相邻格');return;}cancelHint();const zero=board[move.to]===board[move.from];combo=zero?combo+1:0;hintMessage=zero?combo>1?`归零 × ${combo}，思路很顺！`:'刚刚好，归零！':board[move.to]?`${Math.max(board[move.from],board[move.to])} − ${Math.min(board[move.from],board[move.to])} = ${next[move.to]}`:'';
  effect={index:move.to,zero,time:performance.now()};sound(zero?'zero':board[move.to]?'subtract':'move',settings.sound,settings.vibration);store.update(local.run.id,[...local.moves,move]);render();
  if(cleared(next)){const id=currentId;window.setTimeout(()=>{if(screen==='game'&&currentId===id){screen='result';cancelHint();sound('win',settings.sound,settings.vibration);render();}},350);}
}
async function requestHint(){const local=current();if(!local||hintBusy)return;analyzePosition(local);
  if(isDeadEnd()){showDeadEnd(true);return;}
  if(positionResult?.status==='solved'){hint=positionResult.moves[0];hintMessage=hint?'试试把这个数字，移向箭头那一格。':'';render();return;}
  hintBusy=true;hintMessage='正在想下一步，你可以继续思考…';render();
  if(!hintWorker)runPositionSolver(local);
}
async function start(id:number,forceNew=false,revision?:number){if(busy)return;busy=true;render();try{const local=await store.start(id,revision,forceNew);currentId=local.run.id;screen=cleared(replay(local.run.level.board,local.moves))?'result':'game';combo=0;effect=undefined;cancelHint();window.scrollTo(0,0);}catch(e){toast(e instanceof Error?e.message:'开始失败，请重试');if(e instanceof ApiError&&e.status===401)openModal('identity');}finally{busy=false;render();}}
function navigate(next:Screen){const go=()=>{cancelHint();void store.sync();screen=next;modal='';window.scrollTo(0,0);render();};if(store.unsafe()){leaveAction=go;openModal('leave');}else go();}
async function boot(replace=false){busy=true;screen='loading';modal='';render();try{await store.boot(replace);screen='home';}catch(e){loadError=e instanceof Error?e.message:'网络暂时不可用';screen=store.identityLost?'home':'error';if(store.identityLost)modal='identity';}finally{busy=false;render();}}
async function action(name:string){const local=current();switch(name){
  case 'home':navigate('home');break;
  case 'levels':navigate('levels');break;
  case 'play':{if(store.identityLost){openModal('identity');break;}const recent=store.recent();if(recent){cancelHint();effect=undefined;currentId=recent.run.id;screen=cleared(replay(recent.run.level.board,recent.moves))?'result':'game';render();}else{const next=store.data.levels.find(l=>l.unlocked&&!l.bestStars);if(next)await start(next.id);else navigate('levels');}break;}
  case 'retry':await boot();break;
  case 'settings':openModal('settings');break;
  case 'account':accountNickname=store.data.profile?.nickname||'';accountError='';openModal('account');break;
  case 'recover':accountNickname=store.data.profile?.nickname||'';accountError='';openModal('recover');break;
  case 'undo':if(local?.moves.length){if(modal==='dead-end')modal='';cancelHint();effect=undefined;combo=0;store.update(currentId,local.moves.slice(0,-1));render();}break;
  case 'restart':if(!local?.moves.length)toast('已经在起点了');else openModal('restart');break;
  case 'restart-confirm':if(local){cancelHint();effect=undefined;combo=0;store.update(currentId,[]);closeModal();render();}break;
  case 'hint':await requestHint();break;
  case 'score':openModal('score');break;
  case 'next':if(local?.run.status==='completed'){const next=nextLevel(local.run.level.orderNo);if(next)await start(next.id);}break;
  case 'replay':if(local?.run.status==='completed')await start(local.run.levelId,true,local.run.levelRevision);break;
  case 'complete':navigate('complete');break;
  case 'close':if(!busy)closeModal();break;
  case 'rules':openModal('rules');break;
  case 'rules-back':openModal('settings');break;
  case 'sound':settings.sound=!settings.sound;saveSettings();sound('zero',settings.sound,false);renderModal();break;
  case 'vibration':if('vibrate' in navigator){settings.vibration=!settings.vibration;saveSettings();if(settings.vibration)navigator.vibrate(18);renderModal();}break;
  case 'sync':if(store.identityLost){openModal('identity');break;}if(store.conflicts.has(currentId)){openModal('conflict');break;}if(store.invalid.has(currentId)){openModal('invalid');break;}store.persist();await store.sync();if(!store.offline&&!store.identityLost)try{await store.refresh();}catch{toast('云端暂时无法连接，请稍后重试');}break;
  case 'conflict-local':conflictChoice='local';renderModal();break;
  case 'conflict-cloud':conflictChoice='cloud';renderModal();break;
  case 'conflict-confirm':if(!conflictChoice||busy)break;busy=true;renderModal();try{await store.resolveConflict(currentId,conflictChoice);if(current()?.run.status==='completed')screen='result';closeModal();}catch(e){toast(e instanceof Error?e.message:'同步失败，两份记录均已保留');}finally{busy=false;render();}break;
  case 'reconnect':await boot();break;
  case 'new-guest':openModal('new-guest');break;
  case 'new-guest-confirm':await boot(true);break;
  case 'leave-anyway':closeModal();leaveAction?.();leaveAction=undefined;break;
  case 'stay':closeModal();store.persist();void store.sync();break;
}}
async function submitAccount(kind:'bind'|'recover'){
  if(busy)return;busy=true;accountError='';renderModal();const previousUser=store.data.userId;
  try{
    if(kind==='recover'){
      await store.recoverAccount(accountNickname);
      cancelHint();currentId='';effect=undefined;screen='home';modal='';
      toast(`已找回 ${store.data.profile?.nickname} 的成绩`);
    }else{
      await store.bindAccount(accountNickname);modal='account';toast('昵称已绑定，记住昵称即可找回成绩');
    }
  }catch(e){
    accountError=e instanceof Error?e.message:'暂时无法连接，请重试';
    if(store.data.userId!==previousUser){cancelHint();currentId='';screen='home';accountError='账号已验证，读取成绩暂时失败，请重试。';}
  }finally{busy=false;render();}
}
function accountHtml(){
  const profile=store.data.profile;
  const error=accountError?`<p class="form-error" role="alert">${esc(accountError)}</p>`:'';
  const nicknameField=`<label for="account-nickname">昵称 / 唯一标识</label><input id="account-nickname" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="2" maxlength="20" value="${esc(accountNickname)}" placeholder="例如：归零玩家2026" ${busy?'disabled':''}>`;
  if(modal==='recover')return `<p>输入之前绑定的昵称，即可找回已同步的成绩、星星和进行中的对局。</p><form id="recover-form" class="account-form">${nicknameField}${error}<div class="modal-help">找回后会切换到该昵称，当前游客成绩不会自动合并。</div><button class="btn" type="submit" ${busy?'disabled':''}>${busy?'正在找回…':'找回并继续'}</button></form>`;
  if(store.identityLost)return `<p>当前登录状态已失效，请先输入已绑定的昵称找回。<br>如从未绑定昵称，需要原浏览器的有效登录状态才能保留并绑定旧成绩。</p>${button('recover','找回成绩')}${button('reconnect','重新连接',true)}`;
  if(profile?.bound)return `<div class="account-summary"><small>已绑定昵称 / 唯一标识</small><strong>${esc(profile.nickname)}</strong></div><p>记住这个昵称，清理浏览器数据或换设备后，直接输入昵称即可找回已同步的成绩。</p><div class="modal-help">昵称是唯一的找回凭据，知道昵称的人也能访问对应进度。</div>${error}${button('close','继续游戏')}${button('recover','找回其他账号',true)}`;
  return `<p>给现有成绩绑定一个唯一昵称。<br>以后输入昵称，就能接着玩。</p><form id="bind-form" class="account-form">${nicknameField}<small class="field-help">2–20 个字，可使用文字、数字、下划线和短横线；英文字母不区分大小写。</small>${error}<button class="btn" type="submit" ${busy?'disabled':''}>${busy?'正在绑定…':'确认绑定'}</button></form><button class="text-link" data-action="recover" ${busy?'disabled':''}>已有昵称，找回成绩</button>`;
}
function saveSettings(){try{localStorage.setItem('zero-settings',JSON.stringify(settings));}catch{toast('偏好暂未保存，本次仍会生效');}}
function openModal(next:Modal){previousFocus=document.activeElement as HTMLElement;boardView?.cancel();if(['account','recover'].includes(next))cancelHint();modal=next;if(next==='conflict')conflictChoice='';renderModal();}
function closeModal(){if(modal==='conflict')dismissedConflict=currentId;accountError='';modal='';const root=app.querySelector('#modal-root');if(root)root.innerHTML='';app.querySelector<HTMLElement>('.screen')!.inert=false;render();previousFocus?.focus?.();}
function renderModal(){const root=app.querySelector('#modal-root');if(!root||!modal)return;const local=current();let title='',content='',back=false;
  if(['account','recover'].includes(modal)){title=modal==='recover'?'找回已有成绩':'账号与成绩';content=accountHtml();}
  if(modal==='settings'){title='设置';content=`<p class="modal-intro">按自己的节奏，慢慢归零。</p><div class="settings-card"><button class="setting-row" data-action="sound"><span>${icon('sound')}音效</span><i class="toggle ${settings.sound?'on':''}" role="switch" aria-label="音效" aria-checked="${settings.sound}"></i></button><button class="setting-row" data-action="vibration" ${'vibrate' in navigator?'':'disabled'}><span>${icon('vibrate')}轻震反馈${'vibrate' in navigator?'':'<small>当前设备不支持</small>'}</span><i class="toggle ${settings.vibration?'on':''}" role="switch" aria-label="轻震反馈" aria-checked="${settings.vibration}"></i></button><button class="setting-row" data-action="rules"><span>${icon('book')}怎么玩</span>${icon('arrow')}</button></div><div class="save-card">${icon('cloud')}<b>账号与成绩</b><p>${store.data.profile?.bound?`已绑定昵称：${esc(store.data.profile.nickname)}。凭昵称，可以在其他设备找回已同步的成绩。`:'为当前游客绑定昵称，清理浏览器数据或换设备后也能找回已同步的成绩。'}</p>${button('account',store.data.profile?.bound?'管理账号':'绑定昵称')}${button('recover','找回成绩',true)}</div><p class="version">归零 ZERO · 1.0.0<br><span>${levelCount()} 关 · 每一步都算数</span></p>`;}
  if(modal==='rules'){title='怎么玩';back=true;content=`<p class="modal-intro">一个目标：让棋盘上的全部数字归零。</p><div class="rules-list">${[['上下左右，走一步','数字只能移动到相邻格，不能斜走或跨格。'],['空格，也是一条路','移入空格时数值不变，搬运同样计一步。'],['大数减小数','两个数字相遇，结果是两数的绝对差。'],['结果留在目标格','出发的格子变空，方向决定结果的位置。'],['相同数字，一起归零','例如 5 − 5 = 0，两个数字都会消失。'],['全部清空，就通关','没有倒计时，也没有步数上限。'],['随时撤销，放心尝试','撤销免费不限次，步数随之退回；提示不扣星。'],['挑战更少的步数','最优步数获得三星，多 1～2 步通常为二星，其余为一星。具体以本关评分说明为准。']].map(([t,d],i)=>`<div><i>${pad(i+1)}</i><section><b>${t}</b><p>${d}</p></section></div>`).join('')}</div>${button('close','明白了，去试试')}`;}
  if(modal==='restart'){title='换个思路，重新开始？';content=`<div class="modal-mark">${icon('restart')}</div><p>本关的 ${local?.moves.length||0} 步操作将被清空。<br>历史最佳成绩会为你保留。</p>${button('restart-confirm','重新开始')}${button('close','继续思考',true)}`;}
  if(modal==='dead-end'&&local){title='这个局面无法归零';const remaining=replay(local.run.level.board,local.moves).filter(Boolean);content=`<div class="modal-mark">${icon('hint')}</div><p>${remaining.length===1?`棋盘只剩一个数字 ${remaining[0]}，<br>移动到空格也无法把它消除。`:'当前剩余数字已经无法全部消除。'}<br>可以撤销上一步，换个顺序再试试。</p><div class="modal-help">撤销会退回一步；重新开始会清空本关的 ${local.moves.length} 步操作，历史最佳成绩保留。</div>${button('undo','撤销上一步',false,!local.moves.length)}${button('restart-confirm','重新开始',true)}`;}
  if(modal==='score'&&local){title='每一步，都算数';const l=local.run.level;content=`<p>第 ${pad(l.id)} 关 · 评分说明</p><div class="score-lines"><div><span>★★★</span><b>${l.optimalSteps} 步</b></div><div><span>★★☆</span><b>${l.optimalSteps+1}–${l.twoStarMax} 步</b></div><div><span>★☆☆</span><b>${l.twoStarMax+1} 步及以上</b></div></div><p>撤销返还步数，提示不扣星。<br>完成即可解锁下一关，无星星门槛。</p>${button('close','明白了')}`;}
  if(modal==='conflict'&&local){title='发现两份不同的进度';const cloud=store.conflicts.get(currentId);content=`<p>可能在另一页面继续过游戏。<br>请选择这次要接着走的思路，两份副本都会保留。</p><button class="choice ${conflictChoice==='local'?'chosen':''}" data-action="conflict-local" aria-pressed="${conflictChoice==='local'}"><b>本机记录 <span>${local.moves.length} 步</span></b><small>本机保存于 ${new Date(local.savedAt).toLocaleTimeString('zh-CN')}</small></button><button class="choice ${conflictChoice==='cloud'?'chosen':''}" data-action="conflict-cloud" aria-pressed="${conflictChoice==='cloud'}"><b>云端记录 <span>${cloud?.moves.length??'—'} 步</span></b><small>云端保存于 ${cloud?new Date(cloud.updatedAt).toLocaleTimeString('zh-CN'):'读取中'}</small></button><small class="modal-note">步数更少可能来自撤销，不代表记录更旧。</small>${button('conflict-confirm',busy?'正在保存…':'使用所选记录',false,!conflictChoice||busy)}${button('close','稍后处理',true,busy)}`;}
  if(modal==='identity'){title='游客身份需要恢复';content=`<div class="modal-mark">${icon('cloud')}</div><p>当前会话已失效或与本机记录不同。<br>旧记录会保留，不会写入新的游客身份。</p><div class="modal-help">已绑定昵称的账号，可凭昵称找回成绩。未绑定的旧游客需要原浏览器的有效登录状态。</div>${button('recover','找回成绩')}${button('reconnect','重新连接',true)}${button('new-guest','选择新的起点',true)}`;}
  if(modal==='new-guest'){title='开始一个新的旅程？';content=`<p>新游客拥有独立进度，旧云端成绩不会合并。旧本机副本会隔离保留。已绑定的旧账号仍可凭昵称找回。</p>${button('new-guest-confirm','确认，开始新游客')}${button('reconnect','继续尝试恢复',true)}`;}
  if(modal==='leave'){title='这段灵感，还没保存好';content=`<p>最新操作尚未保存在本机或云端。<br>离开或刷新可能丢失这段进度。</p>${button('stay','留下并重试')}${button('leave-anyway','仍要离开',true)}`;}
  if(modal==='invalid'){title='记录暂未通过校验';content=`<p>${esc(store.invalid.get(currentId)||'此记录无法提交')}</p><div class="modal-help">完整操作路径已保留。请保留此页面及本机数据，避免丢失问题记录。</div>${button('close','返回查看')}`;}
  root.innerHTML=`<div class="veil"><section class="modal ${modal==='settings'||modal==='rules'?'tall':''}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header>${back?`<button class="icon small-icon" data-action="rules-back" aria-label="返回设置">${icon('back')}</button>`:'<span></span>'}<h2 id="modal-title">${title}</h2><button class="icon small-icon" data-action="close" aria-label="关闭" ${busy?'disabled':''}>${icon('close')}</button></header><div class="modal-body">${content}</div></section></div>`;
  app.querySelector<HTMLElement>('.screen')!.inert=true;
  root.querySelectorAll<HTMLElement>('[data-action]').forEach(el=>el.addEventListener('click',()=>{void action(el.dataset.action!);}));
  root.querySelector('.veil')?.addEventListener('click',e=>{if(e.target===e.currentTarget&&!busy)closeModal();});
  root.querySelector<HTMLInputElement>('#account-nickname')?.addEventListener('input',e=>{accountNickname=(e.target as HTMLInputElement).value;});
  root.querySelector<HTMLFormElement>('#bind-form')?.addEventListener('submit',e=>{e.preventDefault();void submitAccount('bind');});
  root.querySelector<HTMLFormElement>('#recover-form')?.addEventListener('submit',e=>{e.preventDefault();void submitAccount('recover');});
  (root.querySelector<HTMLElement>('.account-form input:not([disabled])')||root.querySelector<HTMLElement>('button:not([disabled])'))?.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{if(!modal)return;if(e.key==='Escape'&&!busy){e.preventDefault();if(modal==='rules')openModal('settings');else closeModal();}if(e.key==='Tab'){const nodes=[...app.querySelectorAll<HTMLElement>('.modal button:not([disabled]), .modal input:not([disabled])')];if(!nodes.length)return;const first=nodes[0],last=nodes.at(-1)!;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
store.addEventListener('change',()=>{
  if(store.identityLost&&screen!=='loading'&&!modal){openModal('identity');return;}
  if(store.conflicts.has(currentId)&&dismissedConflict!==currentId&&!modal){openModal('conflict');return;}
  if(screen==='game'){
    if(current()?.run.status==='completed'){screen='result';cancelHint();render();return;}
    const el=app.querySelector('.sync span');if(el)el.textContent=store.status(currentId);
  }else if(screen!=='loading'&&screen!=='error'&&!modal){render();}
});
void boot();
