# H5 本地开发与演示预算

[返回体验说明](../README.md) · [资料清单](knowledge-sources.md)

## 本地开发

需要Node.js 22.13+。使用已有package-lock安装：

```sh
npm ci
npm run test:v2
npm run test:links
npm run test:rules
npx tsc --noEmit
npm run build
```

启动预览用 `npm run dev -- --port 3010`，打开 http://localhost:3010/ 。首次本地 D1需要应用生成迁移。完成build后可执行：

```sh
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_solid_morph.sql
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_bored_boom_boom.sql
```

以上首次初始化命令不要对已应用的迁移重复执行。生产由Sites部署流程管理Drizzle迁移，不在请求处理时建表。

本地默认不启用付费生成：仍可检查页面、OCR、链接解析和失败提示。配置名见 `.env.example`。生产密钥用Sites运行时secret配置，不放网页、Git、URL或README。生产开关 `BEAUTYPROOF_PAID_ENABLED=true`，模型固定为 `deepseek-flash`，官方地址固定为 `https://api.deepseek.com/chat/completions`。


以下为比赛版配置。核价期限已经过去，任何新的真实调用都需要先复核服务状态和原账本。

## 一元演示预算

本轮项目API总支出上限人民币1元，其中真实测试最多0.6元；不是每人1元，也不是每天自动重置。

生产D1中的 `api_calls` 表用单条原子SQL按预算条件插入预留，同时用主键防止相同输入并发扣费。输入按UTF-8字节数加协议余量保守估计，输出最多1200 tokens，均按高峰未命中价格预留。收到usage后按峰值输入/输出价记账；实际账单可能更低。网络超时或usage缺失时不释放预留，不自动重试。

官方价格核阅于2026-09-14：[DeepSeek价格页](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)。Flash高峰输入2元、输出8元/百万tokens；闲时更低。价格审核有效期至北京时间2026-09-21 00:00，过期暂停新的付费调用，需人工重新核价，不自动提高或重置预算。历史记账保留原值，不按新价格回写。

公开只读 `GET /api/status` 提供服务就绪、未配置、价格失效、额度不足、存储不可用状态，不公开密钥或用户内容。输入页提前提示不可用状态，仍允许尝试获取同版本相同内容的已有缓存。状态查询不是额度预留，实际调用以原子预算检查为准。

测试与公开网站共享一个生产账本；不要另建带真实密钥的本地账本，否则不能保证跨环境1元总上限。管理员 `GET /api/budget` 需私密 `x-beautyproof-test` 请求头，返回费用与调用汇总，不公开用户内容。测试请求带同一凭证才计入test分组。

## 代码组织

`app/page.tsx` 输入流程；`app/report-v2.tsx` 简洁报告；`app/api/resolve` 平台读取；`lib/server/analysis-v2.ts` 检索与V4分析；`lib/shared/report.ts` 校验；`lib/shared/knowledge.ts` 资料和成分；`lib/shared/budget.ts` 费用策略；`db/schema.ts` 与 `drizzle/` 持久化；`lib/client/extraction.ts` 浏览器OCR/ASR。

生产沿用Sites Cloudflare Workers + D1，不需要本机常驻服务。GitHub用于保存源码，GitHub Pages本身不能运行本项目的服务端检测API。
