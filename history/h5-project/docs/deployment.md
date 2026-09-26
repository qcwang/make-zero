# 部署与运行

全部运行命令均在项目的 `code/` 目录执行（从项目根目录先执行 `cd code`）。文档集中在 `docs/`；Dockerfile、compose.yaml 和环境配置示例位于 `code/`。

## PostgreSQL 与同域 HTTPS

1. 准备 PostgreSQL 17（表结构也可用于兼容版本），创建独立数据库和应用用户。
2. 配置环境变量 `DATABASE_URL`、`APP_ORIGIN=https://你的域名`、`NODE_ENV=production`。
3. `npm ci && npm run build`，再 `npm start`。启动时执行幂等迁移与首版内容导入。
4. 通过 HTTPS 反向代理将网站请求转到 `127.0.0.1:3001`，包括 `/api`。保持原始 `Origin`；数据库不对公网开放。

使用容器时，在运行环境中配置 `POSTGRES_PASSWORD` 和 HTTPS `APP_ORIGIN`，执行 `docker compose up -d --build`。数据库使用 `zero-db` 持久卷。密码用于连接 URL 时必须完成 URL 编码；示例建议使用足够长的随机字母数字密码。

生产 Cookie 自动带有 Secure、HttpOnly、SameSite=Strict；本地 HTTP 开发不启用 Secure。写请求必须包含应用标记，浏览器跨域来源被拒绝。不要添加允许任意来源携带 Cookie 的 CORS 配置。

默认每个来源 IP 每分钟 120 次请求；可用 `RATE_LIMIT_MAX` 配置。多用户生产服务若位于代理后，应在可信代理边界配置真实客户端 IP 或代理侧限流，避免所有用户被归为同一 IP。默认不信任客户端伪造的转发头。

找回账号接口限制每个来源 IP 每分钟 10 次，绑定昵称接口每分钟 30 次。当前按产品要求只凭昵称找回，没有额外密码或恢复码校验，知道昵称即可访问该账号进度。代理和访问日志不要采集这些接口的请求正文或响应正文。

已有版本升级时，启动流程按顺序执行 `001_initial.sql`、`002_account_recovery.sql`、`003_nickname_only.sql`。迁移保留原用户、昵称和成绩，移除不再使用的恢复码摘要；备份应包含 `account_recovery`，否则无法通过昵称找回。

`GET /api/health` 检查 API 与数据库连接。应用日志不记录 Cookie 和授权令牌。监控 5xx、409 冲突、422 回放拒绝和数据库容量。

## 备份与恢复

生产使用 PostgreSQL 的标准工具，示例：

```sh
pg_dump --format=custom --file=zero-backup.dump "$DATABASE_URL"
# 在独立的恢复演练库中执行，不能对正在提供服务的库试恢复
pg_restore --no-owner --dbname="$RESTORE_DATABASE_URL" zero-backup.dump
```

配置每日备份，备份文件保存在数据库宿主以外的位置，限制读取权限并设置保留周期。发布前用独立数据库做一次恢复演练，核对关卡数、用户进度、完成对局与未完成路径。

PGlite 仅用于本地开发。停止服务后备份整个 `.data/postgres` 文件夹，恢复到另一个目录并通过 `DATA_DIR` 指向该目录；不能在运行时复制目录来代替一致性备份，也不能让两个服务进程共享一个 PGlite 数据目录。

## 发布前仍需现场确认

- 在 iOS Safari、Android Chrome 以及目标微信 / 抖音内置浏览器真机测试触控、后台恢复、静音和安全区域。
- 实际部署环境的 HTTPS、Secure Cookie、代理来源、数据库持久卷及备份恢复。
- 人工试玩 60 关，评估难度和提示等待；自动最优解证明不代替体验评审。

关闭页面后的离线重开不作保证。跨设备找回要求事先绑定昵称，并访问连接同一数据库的服务。公共发布前应提供与昵称、会话和游戏成绩处理方式一致的隐私说明。

实现参考：[Fastify 服务器配置](https://fastify.dev/docs/latest/Reference/Server/)、[PGlite API](https://pglite.dev/docs/api)。

## 30关升级至60关

更新代码和关卡数据后构建前端，并重启后端。启动初始化会追加31–60关及对应规则，不覆盖原1–30关或用户进度。发布后验证目录为60关、第30关之后可进入31、第60关完成页上限180星。逐关内容与验收重点见[扩展设计说明](《归零》第30–60关设计说明.md)。
