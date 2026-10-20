import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkNickname,gameNicknameChecker} from '../apps/wechat/cloud-src/moderation';
import {CloudSync,type Transport} from '../apps/wechat/src/cloud';
import {LocalStore} from '../apps/wechat/src/store';
import {emptyState} from '../apps/wechat/cloud-src/service';

test('SDK 3.0.1 代理正确保留小游戏接口路径与请求参数',async()=>{
  // Mirrors getCallableObject in the pinned wx-server-sdk 3.0.1:
  // Function properties (including bind) come from the INTERNAL callable.
  const intrinsic=new Set(Object.getOwnPropertyNames(Function.prototype));
  const calls:any[]=[];
  const callable=(context:any,data:any)=>{
    if(!Array.isArray(context.paths))throw Error('missing SDK API path');
    calls.push({api:context.paths.join('.'),data});
    return Promise.resolve({errCode:0,result:{suggest:'pass'}});
  };
  const proxy=(paths:string[]):any=>new Proxy(function(){},{
    get(_target,prop:string){return intrinsic.has(prop)?(callable as any)[prop]:proxy([...paths,prop]);},
    apply(_target,thisArg,args){return callable.call(thisArg,{paths},...args as [any]);}
  });
  const openapi=proxy([]);
  await checkNickname('星河','trusted-id',gameNicknameChecker(openapi));
  assert.deepEqual(calls,[{api:'wxa.game.contentSpam.msgSecCheck',data:{openid:'trusted-id',scene:1,version:2,content:'星河'}}]);
});

test('SDK 内容违规异常和未开通异常保留可区分的错误',async()=>{
  await assert.rejects(checkNickname('昵称','id',async()=>{throw {errCode:87014};}),/NICKNAME_REJECTED/);
  await assert.rejects(checkNickname('昵称','id',async()=>{throw {errCode:750031};}),/MODERATION_NOT_SUPPORTED/);
});

test('小游戏昵称使用资料场景；只允许明确通过的结果',async()=>{
  await checkNickname(' 星河 ','trusted-openid',async input=>{
    assert.deepEqual(input,{openid:'trusted-openid',scene:1,version:2,content:'星河'});
    return {errCode:0,result:{suggest:'pass'}};
  });
  await assert.rejects(checkNickname('昵称','id',async()=>({errcode:0,result:{suggest:'risky'}})),/NICKNAME_REJECTED/);
  for(const reply of [{errcode:0},{errcode:0,result:{suggest:'review'}},{result:{suggest:'pass'}}]){
    await assert.rejects(checkNickname('昵称','id',async()=>reply),/MODERATION_UNAVAILABLE/);
  }
  await assert.rejects(checkNickname('昵称','id',async()=>{throw Error('timeout');}),/MODERATION_UNAVAILABLE/);
  await assert.rejects(checkNickname('昵称','id',async()=>({errcode:40003})),/MODERATION_API_40003/);
});

test('自由改名在客户端被拒绝且不发送请求',async()=>{
  const store=new LocalStore({get(){},set(){},remove(){}});store.ensureProfile();const before=structuredClone(store.data.profile);
  let calls=0;const sync=new CloudSync(store,async()=>{calls++;throw Error('must not call');});
  await assert.rejects(sync.rename('任意用户输入'),/暂不支持自定义昵称/);
  assert.throws(()=>store.rename('任意用户输入'),/暂不支持自定义昵称/);
  assert.equal(calls,0);assert.deepEqual(store.data.profile,before);sync.pause();
});
