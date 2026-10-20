// @ts-ignore Installed by cloud-side npm, never bundled in the game.
import cloud from 'wx-server-sdk';
import {cleanupBatch} from './cleanup';
cloud.init({env:cloud.DYNAMIC_CURRENT_ENV});
export async function main(event:any){return cleanupBatch(cloud.database(),cloud.getWXContext(),event);}
