import { readFile } from 'node:fs/promises';
import { database,migrate } from '../apps/server/src/db';
import { validateConfig } from '../packages/core/generator';
const [id,versionText,file]=process.argv.slice(2);const version=Number(versionText);
if(!id||!Number.isInteger(version)||version<1||!file)throw Error('用法：npm run rules:save -- 名称 版本 配置.json');
const config=JSON.parse(await readFile(file,'utf8'));validateConfig(config);
const db=await database();try{await migrate(db);await db.query(`INSERT INTO generation_rules VALUES($1,$2,'normal-v1','reverse-v1',$3,'draft')`,[id,version,JSON.stringify(config)]);console.log('生成配置已保存；同版本不可覆盖');}finally{await db.close();}
