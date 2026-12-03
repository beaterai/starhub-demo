# 星枢助手 (StarHub) · 研发效能个人助手演示站

> 本站点为 Beater 的个人专属静态交互展示站（HTML + CSS + 原生 JS），聚焦**研发效能个人助手**场景，覆盖代码评审、CI/CD 发布门禁、线上告警排障、工作区长期记忆、审批中心与研发工位环境联动，无需后端服务与 API Key 即可开箱演示。

## 目录结构

```text
starhub-demo/
├── public/                 # 静态站点目录（Cloudflare Pages / Vercel 直接指向这里）
│   ├── index.html          # 桌面端工作台入口
│   ├── mobile.html         # 移动端演示入口（/mobile）
│   ├── styles.css          # 桌面端样式与深海青蓝配色变量（:root / [data-theme="dark"]）
│   ├── mobile.css          # 移动端样式与深浅色变量
│   ├── data.js             # 研发效能场景演示数据（协作成员、群聊协同、记忆库、审批与工位设备）
│   ├── views.js            # 桌面端视图渲染与内联几何 SVG 品牌徽标
│   ├── app.js              # 桌面端主逻辑、路由与状态持久化
│   └── mobile.js           # 移动端主逻辑与底部审批抽屉
├── src/worker.js           # Cloudflare Workers 路由入口（支持 /mobile）
├── wrangler.jsonc          # Cloudflare Workers 部署配置（name: beater-starhub-demo）
└── vercel.json             # Vercel 一键部署配置
```

## 本地预览

```bash
# 方式 1：Python
python -m http.server 8790 --directory public

# 方式 2：Node.js
npx serve public -l 8790
```

打开浏览器访问：
- 桌面端：`http://localhost:8790/`
- 手机端：`http://localhost:8790/mobile.html`
