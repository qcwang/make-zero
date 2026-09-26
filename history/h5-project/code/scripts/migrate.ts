import { database,migrate,seed } from '../apps/server/src/db';
const db=await database();try{await migrate(db);await seed(db);console.log('数据库迁移及关卡初始化完成');}finally{await db.close();}
