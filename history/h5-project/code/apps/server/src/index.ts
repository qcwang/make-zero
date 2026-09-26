import { database,migrate,seed } from './db';
import { buildApp } from './app';
import fastifyStatic from '@fastify/static';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
if(process.env.NODE_ENV==='production' && (!process.env.APP_ORIGIN?.startsWith('https://') || !process.env.DATABASE_URL))throw Error('生产环境需要 HTTPS APP_ORIGIN 和 DATABASE_URL');
const db=await database();await migrate(db);await seed(db);
const app=await buildApp(db,{logger:true});
if(existsSync(resolve('dist/web'))) {
  await app.register(fastifyStatic,{root:resolve('dist/web')});
  app.setNotFoundHandler((req,reply)=>req.url.startsWith('/api/')?reply.code(404).send({error:'接口不存在'}):reply.sendFile('index.html'));
}
app.addHook('onClose',()=>db.close());
for(const signal of ['SIGINT','SIGTERM'] as const)process.once(signal,()=>{void app.close();});
await app.listen({port:Number(process.env.PORT||3001),host:process.env.HOST||'127.0.0.1'});
