import {nickname} from '../src/store';

type Check=(input:{openid:string;scene:number;version:number;content:string})=>Promise<any>;
// Keep the SDK's callable proxy invocation consistent with the official example.
export const gameNicknameChecker=(openapi:any):Check=>input=>openapi.wxa.game.contentSpam.msgSecCheck(input);
export async function checkNickname(value:unknown,openid:string,call:Check){
  const content=nickname(value);
  let result;
  try{result=await call({openid,scene:1,version:2,content});}
  catch(error:any){
    const code=error?.errCode??error?.errcode;
    // Preserve numeric diagnostics without logging nickname, OPENID or tokens.
    console.error('nickname moderation failed',typeof code==='number'?code:'UNKNOWN');
    if(code===87014)throw Error('NICKNAME_REJECTED');
    if(code===750031)throw Error('MODERATION_NOT_SUPPORTED');
    throw Error(typeof code==='number'&&Number.isSafeInteger(code)?`MODERATION_API_${code}`:'MODERATION_UNAVAILABLE');
  }
  // Cloud SDK uses camelCase; accept the documented HTTPS spelling too.
  const code=result?.errCode??result?.errcode;
  if(code===87014)throw Error('NICKNAME_REJECTED');
  if(code===750031)throw Error('MODERATION_NOT_SUPPORTED');
  if(code!==0)throw Error(typeof code==='number'&&Number.isSafeInteger(code)?`MODERATION_API_${code}`:'MODERATION_UNAVAILABLE');
  if(result?.result?.suggest==='risky')throw Error('NICKNAME_REJECTED');
  if(result?.result?.suggest!=='pass')throw Error('MODERATION_UNAVAILABLE');
}
