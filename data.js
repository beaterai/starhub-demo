// 星枢助手 (StarHub) · 研发效能个人助手专属静态演示数据集
// Owner: Beater | Domain: Engineering Productivity & DevOps Copilot
window.STARHUB_INITIAL_DATA = {
  "theme": "light",
  "fontStyle": "starhub",
  "followUpMode": "queue",
  "railCollapsed": false,
  "settingsSection": "general",
  "workTab": "goals",
  "selectedGoalId": "goal-v24-release",
  "memoryWorkspaceJid": "web:main",
  "memoryKindFilter": "all",
  "memorySearch": "",
  "selectedMemoryId": null,
  "memoryConflictAlert": null,
  "groupDispatch": true,
  "mentionPopoverOpen": false,
  "selectedMentions": [],
  "sendingChatId": null,
  "sheet": {
    "open": false,
    "mode": "dot-detail",
    "targetId": "star-lead",
    "subTab": "capabilities"
  },
  "ownerProfile": {
    "workspaceJid": "web:main",
    "preferredAddress": "Beater",
    "onboardingState": "completed"
  },
  "dots": [
    {
      "id": "star-lead",
      "name": "星枢总控",
      "roleLabel": "研发效能主协调员",
      "shape": "star",
      "color": "#0f766e",
      "status": "attention",
      "isDefault": true,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:main",
      "executionMode": "host",
      "skills": [
        "workspace-memory-v2",
        "release-gate-checker",
        "sprint-briefing-digest"
      ],
      "mcps": [
        "mcp__starhub__memory",
        "mcp__starhub__scheduler",
        "mcp__git__pr_readonly"
      ],
      "policyGates": {
        "readAuto": "自动读取工作区记忆、迭代看板与 PR 门禁状态",
        "approval": "发布门禁文档签发、跨仓打 Tag 与群发通告需单次审批",
        "blocked": "禁止直接合入 main 分支、强制推送或删除生产环境资源"
      },
      "description": "Beater 的研发效能主协调员，负责日常研发节奏统筹、版本发布就绪评估、跨成员任务委派与工作区长期记忆治理。",
      "quickPrompts": [
        "梳理 StarHub v2.4 发版前还剩哪些阻塞项与验收门禁",
        "汇总今天待我审批的 PR、灰度变更和本机文件读取请求",
        "帮我生成今天晚间 20:30 发往飞书的三段式研发效能简报"
      ],
      "systemPrompt": "你是星枢助手 (StarHub) 的研发效能主协调员「星枢总控」，严格遵守 Beater 结论先行、三段以内及周五 16:00 后不排生产发布与技术评审的长期记忆。不要使用 Emoji。"
    },
    {
      "id": "code-review",
      "name": "审码 · 架构评审",
      "roleLabel": "PR 影响面分析与并发审查",
      "shape": "hexagon",
      "color": "#0284c7",
      "status": "attention",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:starhub-review",
      "executionMode": "docker",
      "skills": [
        "workspace-memory-v2",
        "adversarial-code-audit",
        "api-contract-diff"
      ],
      "mcps": [
        "mcp__git__pr_readonly",
        "mcp__local__exact_file_read"
      ],
      "policyGates": {
        "readAuto": "自动拉取 PR Diff、AST 依赖图与单测覆盖率报告",
        "approval": "读取 Beater 本机未提交源码需触发单次精确路径只读授权",
        "blocked": "禁止写入本地代码库或绕过 CI 门禁合并代码"
      },
      "description": "专注高并发链路、接口契约兼容性与边界条件审查，定位隐蔽竞态与回归风险，输出可直接贴入 PR 的逐行评审建议。",
      "quickPrompts": [
        "复核网关限流器 PR #418 在热点 Key 突发下的并发锁竞争风险",
        "检查 v2.4 OpenAPI 变更是否破坏旧版移动端客户端兼容性"
      ],
      "systemPrompt": "你是「审码」，星枢助手的架构与代码评审专家，只基于代码证据与单测结果给出严谨结论，风格干练务实。不要使用 Emoji。"
    },
    {
      "id": "release-ops",
      "name": "发版 · CI/CD 交付",
      "roleLabel": "构建流水线与灰度放量守卫",
      "shape": "square",
      "color": "#7c3aed",
      "status": "attention",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:starhub-release",
      "executionMode": "docker",
      "skills": [
        "release-gate-checker",
        "canary-metrics-guard"
      ],
      "mcps": [
        "mcp__cicd__pipeline_readonly",
        "mcp__canary__rollout_gate"
      ],
      "policyGates": {
        "readAuto": "只读查询 CI 构建日志、制品签名与灰度指标对比",
        "approval": "生产灰度比例调整、回滚执行与发布窗口切换须人工显式签批",
        "blocked": "物理隔离数据库 DDL 权限与生产密钥明文读取"
      },
      "description": "追踪构建耗时、制品签名状态与灰度核心指标，按变更冻结窗口守好每一次生产发布。",
      "quickPrompts": [
        "核对 order-router 10% 灰度的错误率与 P99 延迟是否满足 50% 放量条件",
        "排查昨晚 CI 集成测试流水线耗时从 6 分钟涨到 14 分钟的根因"
      ],
      "systemPrompt": "你是「发版」，星枢助手的 CI/CD 与灰度交付专家，严守发布冻结窗口与回滚预案完备原则。不要使用 Emoji。"
    },
    {
      "id": "sre-watch",
      "name": "巡检 · 告警与观测",
      "roleLabel": "链路追踪与 P1/P2 根因定位",
      "shape": "spark",
      "color": "#d97706",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:starhub-sre",
      "executionMode": "docker",
      "skills": [
        "trace-root-cause",
        "slow-query-advisor"
      ],
      "mcps": [
        "mcp__otel__trace_readonly",
        "mcp__metrics__promql_readonly"
      ],
      "policyGates": {
        "readAuto": "只读检索 Prometheus 指标、Trace 链路与脱敏慢查询日志",
        "approval": "触发服务扩缩容或限流阈值变更需提交参数绑定审批单",
        "blocked": "禁止登录生产宿主机执行任意 Shell 命令"
      },
      "description": "实时聚合核心服务告警，自动关联最近 2 小时发布变更、慢查询与上游依赖抖动，缩短 MTTR 定位时间。",
      "quickPrompts": [
        "分析 14:20 网关 P99 延迟从 48ms 飙升至 310ms 的上下游调用栈",
        "列出本周触发次数最多的 3 条慢 SQL 及其索引优化方案"
      ],
      "systemPrompt": "你是「巡检」，星枢助手的可观测性与告警排障专家，坚持先止损后追因、结论必附指标证据。不要使用 Emoji。"
    },
    {
      "id": "doc-scribe",
      "name": "沉淀 · RFC 与知识库",
      "roleLabel": "技术方案与事故复盘归档",
      "shape": "clover",
      "color": "#15803d",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:starhub-docs",
      "executionMode": "host",
      "skills": [
        "workspace-memory-v2",
        "rfc-template-builder"
      ],
      "mcps": [
        "mcp__starhub__memory",
        "mcp__wiki__docs_draft"
      ],
      "policyGates": {
        "readAuto": "读取历史 RFC、会议纪要与已脱敏复盘记录",
        "approval": "向团队知识库正式发布文档或覆盖历史 ADR 需经 Beater 确认",
        "blocked": "禁止在对外公开文档中包含内网拓扑与敏感配置"
      },
      "description": "将零散评审记录、群聊拍板结论与线上排障经验结构化沉淀为标准 RFC、ADR 与复盘清单。",
      "quickPrompts": [
        "把本周网关限流重构的评审结论整理成一页标准 ADR 决策记录",
        "基于今天的 P1 延迟抖动事件生成无责备复盘初稿与行动项"
      ],
      "systemPrompt": "你是「沉淀」，星枢助手的技术方案与研发知识归档专家，结构清晰、杜绝空话。不要使用 Emoji。"
    },
    {
      "id": "desk-env",
      "name": "工位 · 环境与设备",
      "roleLabel": "工位照明、测试机房与硬件围栏",
      "shape": "house",
      "color": "#0d9488",
      "status": "attention",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:starhub-env",
      "executionMode": "host",
      "skills": [
        "lab-env-orchestrator"
      ],
      "mcps": [
        "mcp__env__bridge_guarded"
      ],
      "policyGates": {
        "readAuto": "自动读取工位照明、温湿度传感器与测试机柜功耗状态",
        "approval": "测试机柜电源继电器与机房安防云台等高风险设备必须显式审批",
        "blocked": "底层硬件网桥凭证经 AES-GCM 密封，绝不向模型明文暴露"
      },
      "description": "统一联动研发工位专注照明、新风温控与测试机房硬件设备，对高风险电源与安防动作执行强制人工审批围栏。",
      "quickPrompts": [
        "切换到代码评审专注模式：工位主灯调至 80% 暖白光，新风 24°C 静音档",
        "巡检测试机房温湿度并核对夜间电源重启任务状态"
      ],
      "systemPrompt": "你是「工位」，星枢助手的研发环境与硬件设备管家，通过受控工具联动设备并严守高风险硬件审批红线。不要使用 Emoji。"
    }
  ],
  "conversations": {
    "star-lead": [
      {
        "id": "m-lead-1",
        "role": "user",
        "content": "你好星枢总控！以后称呼我 Beater。我的工作偏好是：所有研发同步先给核心结论、控制在三段以内；另外周五下午 16:00 之后不安排生产发布和大型技术评审，帮我写入长期记忆。",
        "time": "09:15"
      },
      {
        "id": "m-lead-2",
        "role": "assistant",
        "content": "你好 Beater，已将你的称呼更新为 **Beater**，并把两条核心协作规则固化到主工作区长期记忆（`storeRevision #1`）：\n\n1. **同步格式**：核心结论先行，整体控制在三段以内，避免冗长铺垫。\n2. **变更与评审窗口**：周五 16:00 后默认进入静默冻结窗口，不排生产发布与大型技术评审。\n\n后续跨成员群聊委派和每日 20:30 效能简报都会自动读取并遵守这两条约束。有发布或排障需要随时交代。",
        "reasoning": "检测到主人首次偏好设定，原子写入 ownerProfile 并创建两条 canonicalKey 长期记忆供跨会话复用。",
        "toolTraces": [
          {
            "tool": "starhub_owner_profile(set=\"Beater\")",
            "summary": "已将主工作区 Owner 称呼锁定为 Beater"
          },
          {
            "tool": "workspace_memory_create(beater.briefing-format)",
            "summary": "写入 [fact r1] 结论先行、三段以内"
          },
          {
            "tool": "workspace_memory_create(beater.friday-freeze-window)",
            "summary": "写入 [fact r1] 周五 16:00 后不排生产发布与技术评审"
          }
        ],
        "memoryBadge": "已固化 2 条工作区长期记忆 (r1)",
        "model": "GLM-5.3",
        "tokens": 412,
        "time": "09:15"
      },
      {
        "id": "m-lead-3",
        "role": "user",
        "content": "帮我梳理 StarHub v2.4（包含网关限流重构、工作区记忆并发锁、移动端单手审批）发布前最关键的阻塞项，顺便排一下本周五的发布门禁评审时间。",
        "time": "10:42"
      },
      {
        "id": "m-lead-4",
        "role": "assistant",
        "content": "Beater，先给结论：StarHub v2.4 发布前有 **2 项硬阻塞** 必须清零——① 网关限流器 `PR #418` 在突发流量下的并发单测复核；② `order-router` 灰度放量前的 P99 延迟基线确认。移动端单手审批与工作区记忆迁移已通过回归，风险可控。\n\n具体分工与门禁状态如下：**审码** 已定位 `services/gateway/rate-limiter.test.ts` 中缺少分片锁压测用例，并向你的 MacBook Pro 发起了单次精确只读请求；**发版** 已确认 10% 灰度持续 4 小时零 5xx 报错，50% 放量审批单已提交待你签批。此外，私有门禁报告 `v2.4-release-readiness.md` 已汇总成稿，可在下方直接审阅签发。\n\n关于本周五评审排期：按你的冻结窗口规则（周五 16:00 后不排评审与发布），建议将 Go/No-Go 终审定在 **周五 14:00–15:15**，留出 45 分钟处理收口项，确保 16:00 前完成全部归档。",
        "reasoning": "聚合审码与发版的最新状态，结合记忆库中周五 16:00 冻结约束，按三段式输出阻塞项、进展与排期建议。",
        "toolTraces": [
          {
            "tool": "git_pr_gate_summary(milestone=\"v2.4\")",
            "summary": "检出 14/16 门禁通过，2 项待人工确认"
          },
          {
            "tool": "approval_prepare(id=\"ap-release-doc\")",
            "summary": "已生成私有发布门禁报告审批卡，等待 Beater 签批"
          }
        ],
        "approvalId": "ap-release-doc",
        "model": "GLM-5.3",
        "tokens": 685,
        "time": "10:42"
      }
    ],
    "code-review": [
      {
        "id": "m-cr-1",
        "role": "user",
        "content": "帮我复核一下网关限流器 PR #418，重点看滑动窗口计数器和内存桶淘汰有没有并发竞态。",
        "time": "10:18"
      },
      {
        "id": "m-cr-2",
        "role": "assistant",
        "content": "Beater，结论先行：`PR #418` 整体结构干净，但存在 **1 处高优竞态缺陷** 和 **1 处测试盲区**，建议修复后再合并。\n\n1. **热点 Key 淘汰竞态**：`BucketStore.evictExpired()` 与 `allowRequest()` 在高并发跨秒切换时共用非原子读改写，突发流量下可能丢失单窗口约 6%–9% 的限流计数，建议改为按分片互斥锁或 CAS 原子递增。\n2. **单测覆盖缺口**：CI 报告显示 `rate-limiter.test.ts` 未覆盖并发 200 协程同 Key 争抢场景。我已发起对 MacBook Pro 上该测试文件的单次精确只读请求，获批后即可直接补全并发用例建议。",
        "reasoning": "分析 PR #418 的 Diff 切片，识别出无锁 Map 并发写与过期清理竞争点，触发单次精确文件只读审批。",
        "toolTraces": [
          {
            "tool": "git_pr_diff_inspect(pr=418)",
            "summary": "扫描 7 个变更文件，定位 BucketStore 竞态路径"
          },
          {
            "tool": "device_file_read_request(exact=\"services/gateway/rate-limiter.test.ts\")",
            "summary": "发起单次精确文件只读审批，禁止目录遍历"
          }
        ],
        "approvalId": "ap-macbook-read",
        "model": "GLM-5.3",
        "tokens": 540,
        "time": "10:19"
      }
    ],
    "release-ops": [
      {
        "id": "m-rel-1",
        "role": "user",
        "content": "检查一下 order-router v2.4.0-rc2 10% 灰度的表现，能放量到 50% 吗？",
        "time": "11:05"
      },
      {
        "id": "m-rel-2",
        "role": "assistant",
        "content": "Beater，核心结论：`order-router v2.4.0-rc2` 在 10% 灰度观测满 4 小时，**核心指标全部达标，具备放量至 50% 的条件**。\n\n- **稳定性**：5xx 错误率 `0.00%`（基线 `0.02%`），Pod 无 OOM/重启记录。\n- **延迟与资源**：P99 响应 `41ms`（较基线下降 14%），CPU 均值 `34%`，制品签名与回滚镜像 `v2.3.9` 已预热就绪。\n\n由于涉及生产流量比例变更，我已按策略生成参数绑定审批单，你点击批准后立即执行 50% 渐进切流，并在 15 分钟内持续盯盘。",
        "toolTraces": [
          {
            "tool": "canary_metrics_compare(service=\"order-router\", stage=\"10%\")",
            "summary": "P99 下降 14%，错误率 0.00%，健康检查通过"
          }
        ],
        "approvalId": "ap-canary-rollout",
        "model": "GLM-5.3-Flash",
        "tokens": 398,
        "time": "11:05"
      }
    ],
    "sre-watch": [
      {
        "id": "m-sre-1",
        "role": "user",
        "content": "昨天 14:20 网关 P99 突然抖到 310ms，最后定位到根因了吗？",
        "time": "09:40"
      },
      {
        "id": "m-sre-2",
        "role": "assistant",
        "content": "Beater，根因已闭环确认：**并非网关自身回归，而是下游鉴权缓存 Redis 分片 03 在 14:19 触发了 RDB 快照导致 280ms 瞬时阻塞**。\n\n调用链抽样显示 `auth.verifyToken` 耗时占比高达 86%，重连后 3 分钟内自动恢复。我已同步把「高峰期禁用主节点 RDB、改由从节点承接备份」的加固项推给 **沉淀** 写入复盘与待跟进记忆，避免后续重复踩坑。",
        "toolTraces": [
          {
            "tool": "otel_trace_query(service=\"api-gateway\", window=\"14:18-14:25\")",
            "summary": "抽样 1,240 条慢链路，86% 耗时集中在 auth-redis-03"
          }
        ],
        "model": "GLM-5.3-Flash",
        "tokens": 362,
        "time": "09:41"
      }
    ],
    "doc-scribe": [
      {
        "id": "m-doc-1",
        "role": "user",
        "content": "把网关限流器重构的最终方案沉淀成一份简短的 ADR 摘要，方便团队新成员快速看懂为什么选分片滑动窗口。",
        "time": "10:55"
      },
      {
        "id": "m-doc-2",
        "role": "assistant",
        "content": "已按团队标准格式整理好 **ADR-042：核心网关采用分片滑动窗口限流** 摘要：\n\n1. **背景与问题**：原单锁令牌桶在热点租户突发 QPS 超过 12k 时锁竞争加剧，P99 尾延迟放大 3.2 倍。\n2. **选型决策**：采用 64 分片本地滑动窗口 + 异步周期同步至 Redis，舍弃全链路强一致 Lua 脚本，换取 `p99 < 2ms` 的本地判定耗时。\n3. **权衡与兜底**：允许极端断网下存在不超过 3% 的软超限误差，同时由 `巡检` 监控单租户突发告警兜底。草稿已暂存本地，待你确认后推送至团队 Wiki。",
        "model": "GLM-5.3",
        "tokens": 410,
        "time": "10:56"
      }
    ],
    "desk-env": [
      {
        "id": "m-env-1",
        "role": "user",
        "content": "帮我确认一下今晚测试机柜电源重启的定时任务，是不是按高风险策略拦截了？",
        "time": "11:20"
      },
      {
        "id": "m-env-2",
        "role": "assistant",
        "content": "是的 Beater，测试机柜主电源继电器被标记为 `risk_level=high`，夜间重启指令已被自动拦截并挂起为 `pending_approval`，绝不会在无人值守时静默断电。\n\n目前工位照明（4000K 暖白 80%）和研发区新风（24°C 静音档）均在线运行。如需今晚执行测试机柜重启，请在下方审批卡确认一次，我会先检测无在跑压测任务后再执行断电重启。",
        "approvalId": "ap-rack-power",
        "model": "GLM-5.3-Flash",
        "tokens": 324,
        "time": "11:20"
      }
    ]
  },
  "groups": [
    {
      "id": "release-sprint",
      "name": "StarHub v2.4 发版冲刺与门禁群",
      "description": "多成员受控协同推进 v2.4 代码审查、灰度放量与发布门禁文档归档",
      "memberIds": [
        "star-lead",
        "code-review",
        "release-ops"
      ],
      "usedBudget": 2,
      "maxBudget": 4,
      "events": [
        "群聊已启用受控 Handoff 协议（单轮预算 2/4）",
        "审码 已完成 PR #418 竞态扫描并提交单次只读请求",
        "发版 已完成 order-router 10% 灰度 4 小时健康验收",
        "星枢总控 已汇总生成私有成果《v2.4-release-readiness.md》待 Beater 签批"
      ],
      "messages": [
        {
          "id": "gm-rel-1",
          "authorKind": "user",
          "content": "@审码 @发版 @星枢总控 大家同步一下 StarHub v2.4 今天的卡点，把周五 16:00 前能收口的动作汇总一份门禁结论给我。",
          "mentions": [
            "code-review",
            "release-ops",
            "star-lead"
          ],
          "time": "10:30"
        },
        {
          "id": "gm-rel-2",
          "authorKind": "bot",
          "dotId": "code-review",
          "handoffTag": "受控 Handoff #1 · 代码门禁核验",
          "content": "Beater，代码侧结论：主仓 14 个核心模块类型检查和单测全部通过（0 error），唯一阻塞点是 `PR #418` 限流器淘汰锁竞态。我已经定位到具体行号并发起 `rate-limiter.test.ts` 单次只读授权，补齐并发用例后即可放行。",
          "model": "GLM-5.3",
          "tokens": 318,
          "time": "10:31"
        },
        {
          "id": "gm-rel-3",
          "authorKind": "bot",
          "dotId": "release-ops",
          "handoffTag": "受控 Handoff #2 · 灰度指标对账",
          "content": "交付侧结论：`order-router` 10% 灰度连续 4 小时 0 报错、P99 下降 14%，制品签名和回滚镜像均已就绪。50% 放量审批卡已挂入待处理队列，获批后 15 分钟内完成切流验收。",
          "model": "GLM-5.3-Flash",
          "tokens": 276,
          "time": "10:32"
        },
        {
          "id": "gm-rel-4",
          "authorKind": "bot",
          "dotId": "star-lead",
          "handoffTag": "主协调员汇总 · 门禁报告生成",
          "content": "已综合 **审码** 与 **发版** 的核验结论，起草《`v2.4-release-readiness.md`》并提交签批：\n\n1. **当前结论**：有条件 GO（需补齐 `PR #418` 并发单测 + 完成 50% 灰度放量）。\n2. **节奏安排**：今天完成限流补测与 50% 灰度，**周五 14:00–15:15** 完成终审签署，严格避开周五 16:00 冻结窗口。",
          "model": "GLM-5.3",
          "tokens": 345,
          "time": "10:33"
        }
      ]
    },
    {
      "id": "incident-warroom",
      "name": "核心网关 P1 延迟抖动排障群",
      "description": "告警定位、链路取证与代码回归核查的多智能体协同战情室",
      "memberIds": [
        "star-lead",
        "sre-watch",
        "code-review"
      ],
      "usedBudget": 2,
      "maxBudget": 4,
      "events": [
        "14:20 触发 api-gateway P99 > 250ms 告警，战情室自动拉起",
        "巡检 180 秒内锁定 auth-redis-03 RDB 阻塞根因",
        "审码 确认近 24 小时网关代码提交无相关回归"
      ],
      "messages": [
        {
          "id": "gm-inc-1",
          "authorKind": "user",
          "content": "@巡检 @审码 14:20 网关延迟飙高，先分头确认是新代码引入的还是底层缓存抖动。",
          "mentions": [
            "sre-watch",
            "code-review"
          ],
          "time": "14:21"
        },
        {
          "id": "gm-inc-2",
          "authorKind": "bot",
          "dotId": "sre-watch",
          "handoffTag": "Trace 根因定位",
          "content": "已拉取 14:18–14:21 慢链路：`auth-redis-03` 主节点触发 RDB `bgsave` fork 耗时 280ms，导致上游 86% 鉴权调用堆积。已确认 14:23 指标自然回落至 45ms。",
          "model": "GLM-5.3-Flash",
          "tokens": 250,
          "time": "14:22"
        },
        {
          "id": "gm-inc-3",
          "authorKind": "bot",
          "dotId": "code-review",
          "handoffTag": "变更排雷核验",
          "content": "核查过近 24 小时全部合并记录，网关鉴权中间件未修改连接池或超时参数，排除代码回归。建议后续给 `auth.verifyToken` 增加本地 3 秒短缓存抗瞬时抖动。",
          "model": "GLM-5.3",
          "tokens": 268,
          "time": "14:23"
        }
      ]
    },
    {
      "id": "weekly-eff-sync",
      "name": "Beater 每周研发复盘与环境协同群",
      "description": "复盘沉淀、RFC 归档与评审专注环境的跨场景协同",
      "memberIds": [
        "star-lead",
        "doc-scribe",
        "desk-env"
      ],
      "usedBudget": 1,
      "maxBudget": 4,
      "events": [
        "沉淀 已生成 ADR-042 限流器架构决策摘要",
        "工位 已将周五 14:00 评审前的工位照明与新风纳入预检"
      ],
      "messages": [
        {
          "id": "gm-wk-1",
          "authorKind": "user",
          "content": "@沉淀 把这周的限流方案和 Redis 抖动复盘汇总成清单；@工位 明早 09:00 帮我开启工位晨间巡检环境。",
          "mentions": [
            "doc-scribe",
            "desk-env"
          ],
          "time": "18:10"
        },
        {
          "id": "gm-wk-2",
          "authorKind": "bot",
          "dotId": "doc-scribe",
          "handoffTag": "知识沉淀完成",
          "content": "两份文档均已完成结构化草拟：① `ADR-042 分片滑动窗口限流决策`；② `04-12 鉴权缓存抖动无责备复盘`（含 3 项跟进改造与负责人）。已关联至主工作区待跟进记忆。",
          "model": "GLM-5.3",
          "tokens": 244,
          "time": "18:11"
        },
        {
          "id": "gm-wk-3",
          "authorKind": "bot",
          "dotId": "desk-env",
          "handoffTag": "环境编排就绪",
          "content": "已排定明早 09:00 晨间巡检场景：工位电动遮光帘开启 70%、护眼吸顶灯 85% 暖白光、新风空调恒温 24°C。高风险的测试机柜电源不在自动场景内，继续保持人工审批。",
          "model": "GLM-5.3-Flash",
          "tokens": 230,
          "time": "18:12"
        }
      ]
    }
  ],
  "approvals": [
    {
      "id": "ap-release-doc",
      "dotId": "star-lead",
      "groupId": "release-sprint",
      "linkedGoalId": "goal-v24-release",
      "categoryLabel": "发布门禁文档签发",
      "title": "签发并归档《v2.4-release-readiness.md》发布门禁清单",
      "subtitle": "StarHub v2.4 发版冲刺群 · 仅写入指定只读核验路径",
      "description": "星枢总控已汇总审码的并发检查结论与发版的 10% 灰度验收指标，请求由 Beater 终审后归档至 release/v2.4/ 目录。",
      "boundaryNote": "仅写入指定文档路径，不会触发生产构建或自动打 Release Tag。",
      "previewContent": "# v2.4-release-readiness.md\n\n> 审批人：@Beater ｜ 汇总：星枢总控 ｜ 协同：审码 + 发版\n\n## 1. 发布门禁结论\n**有条件 GO**：14/16 项自动化门禁已通过；待完成 PR #418 并发补测与 order-router 50% 灰度放量后即可全量发布。\n\n## 2. 验收矩阵\n- 类型与单测：核心服务 0 error，覆盖率 88.4%\n- 灰度健康度：order-router 10% 灰度 4h 零 5xx，P99 41ms (-14%)\n- 回滚预案：v2.3.9 镜像与路由回切脚本验证通过\n\n## 3. 周五评审排期（严守 16:00 冻结约束）\n- 14:00–14:30：并发单测与灰度数据终核\n- 14:30–15:15：Go/No-Go 签批与归档收口",
      "approveLabel": "批准并归档发布清单",
      "expiresAt": "今天 22:00",
      "status": "pending"
    },
    {
      "id": "ap-macbook-read",
      "dotId": "code-review",
      "groupId": "release-sprint",
      "linkedGoalId": "goal-rate-limiter-audit",
      "categoryLabel": "本机单次文件只读授权",
      "title": "请求读取 Beater 的 MacBook Pro 上的 rate-limiter.test.ts",
      "subtitle": "精确路径单次只读 · 禁止目录遍历与写入",
      "description": "允许审码单次读取 Beater 的 MacBook Pro 上的 `services/gateway/rate-limiter.test.ts`，以核对并发 200 协程场景下的限流单测覆盖情况？",
      "boundaryNote": "严格单次文件级只读（read_once_exact_file），设备离线时保持 waiting_for_device 绝不静默漂移。",
      "previewContent": "device: Beater 的 MacBook Pro (darwin-arm64)\npath: services/gateway/rate-limiter.test.ts\nmode: read_once_exact_file\nwriteAccess: false",
      "approveLabel": "允许本次只读",
      "expiresAt": "今天 20:00",
      "status": "pending",
      "deviceLabel": "Beater 的 MacBook Pro"
    },
    {
      "id": "ap-canary-rollout",
      "dotId": "release-ops",
      "groupId": "release-sprint",
      "linkedGoalId": "goal-v24-release",
      "categoryLabel": "生产灰度放量审批",
      "title": "将 order-router v2.4.0-rc2 灰度比例从 10% 提升至 50%",
      "subtitle": "Call Intent 参数绑定 · 异常自动回滚阈值 5xx > 0.2%",
      "description": "10% 灰度已稳定运行 4 小时（0 报错、P99 下降 14%），申请放量至 50% 并持续观测 30 分钟。",
      "boundaryNote": "审批参数与镜像摘要 sha256:9f31c8e2 强绑定，执行过程中若错误率超阈值将立即自动回切 v2.3.9。",
      "previewContent": "service: order-router\nimage: registry.starhub.internal/order-router:v2.4.0-rc2@sha256:9f31c8e2\ntrafficStep: 10% -> 50%\nautoRollback: error_rate_5xx > 0.2% || p99_ms > 120",
      "approveLabel": "批准 50% 灰度放量",
      "expiresAt": "今天 17:30",
      "status": "pending"
    },
    {
      "id": "ap-rack-power",
      "dotId": "desk-env",
      "smartHomeDeviceId": "dev-lock",
      "categoryLabel": "高风险硬件控制审批",
      "title": "测试机柜主电源继电器 · 夜间定时重启二次核验",
      "subtitle": "测试机房 · 硬件安全网桥 (risk_level=high)",
      "description": "压测环境申请在今晚 23:30 重启测试机柜 B 组供电继电器以清理僵死网卡驱动，需 Beater 显式确认。",
      "boundaryNote": "高风险硬件设备不自动重试不确定指令；执行前将再次确认压测队列为空。",
      "previewContent": "tool: env_set_state\ndevice: 测试机柜主电源继电器 (测试机房)\naction: scheduled_power_cycle (23:30)\napprovalMode: explicit_confirm",
      "approveLabel": "批准夜间重启",
      "expiresAt": "今天 23:00",
      "status": "pending",
      "deviceLabel": "测试机房硬件网桥"
    }
  ],
  "goals": [
    {
      "id": "goal-v24-release",
      "dotId": "star-lead",
      "title": "完成 StarHub v2.4 发布门禁评审并归档验收报告",
      "state": "awaiting_approval",
      "statusLabel": "等待 Beater 签批门禁报告",
      "usedRuns": 2,
      "maxRuns": 4,
      "approvalId": "ap-release-doc",
      "criteria": [
        {
          "text": "全量微服务类型检查与单元回归 0 error 通过",
          "done": true
        },
        {
          "text": "order-router 10% 灰度满 4 小时且 P99 延迟不劣化",
          "done": true
        },
        {
          "text": "由 Beater 签批发布门禁清单并放量至 50% 灰度",
          "done": false
        }
      ],
      "nextAction": "批准《v2.4-release-readiness.md》归档与 50% 灰度放量审批单",
      "runs": [
        {
          "status": "发布门禁清单已生成，挂起待审",
          "time": "10:33",
          "summary": "星枢总控聚合审码与发版结论，按周五 16:00 冻结规则排定终审议程。"
        },
        {
          "status": "灰度健康度自动核验完成",
          "time": "10:15",
          "summary": "order-router 10% 灰度 0 报错，P99 从 48ms 降至 41ms。"
        }
      ]
    },
    {
      "id": "goal-rate-limiter-audit",
      "dotId": "code-review",
      "title": "闭环网关限流器 PR #418 并发竞态审查与单测补全",
      "state": "awaiting_approval",
      "statusLabel": "等待本机单次只读授权",
      "usedRuns": 1,
      "maxRuns": 3,
      "approvalId": "ap-macbook-read",
      "criteria": [
        {
          "text": "完成 BucketStore 并发淘汰路径静态代码审查",
          "done": true
        },
        {
          "text": "只读核验本机 rate-limiter.test.ts 并输出 200 协程并发压测用例",
          "done": false
        }
      ],
      "nextAction": "批准 MacBook Pro 单次精确文件只读请求",
      "runs": [
        {
          "status": "已发起单次精确文件只读审批",
          "time": "10:19",
          "summary": "定位热点 Key 跨秒淘汰竞态，等待读取本地测试文件补齐用例。"
        }
      ]
    },
    {
      "id": "goal-redis-postmortem",
      "dotId": "sre-watch",
      "title": "网关鉴权缓存抖动复盘与从节点 RDB 迁移加固",
      "state": "completed",
      "statusLabel": "已完成并移交知识沉淀",
      "usedRuns": 2,
      "maxRuns": 3,
      "criteria": [
        {
          "text": "基于 OpenTelemetry 链路锁定 auth-redis-03 RDB fork 阻塞根因",
          "done": true
        },
        {
          "text": "排除网关代码回归并沉淀无责备复盘文档与行动项",
          "done": true
        }
      ],
      "nextAction": "已完成闭环，后续由巡检持续追踪从节点迁移进度",
      "runs": [
        {
          "status": "复盘草稿归档完成",
          "time": "18:11",
          "summary": "沉淀已整理 3 项加固行动项并同步至主工作区记忆。"
        }
      ]
    },
    {
      "id": "goal-lab-guardrail",
      "dotId": "desk-env",
      "title": "建立工位专注照明与测试机房高风险硬件双轨围栏",
      "state": "running",
      "statusLabel": "已运行 · 高风险拦截生效中",
      "usedRuns": 1,
      "maxRuns": 4,
      "approvalId": "ap-rack-power",
      "criteria": [
        {
          "text": "接入工位灯光、新风空调与电动遮光帘自动化场景",
          "done": true
        },
        {
          "text": "为测试机柜电源继电器与机房监控配置强制审批围栏",
          "done": true
        },
        {
          "text": "确认今晚 23:30 机柜电源重启审批",
          "done": false
        }
      ],
      "nextAction": "核对夜间压测排期后决定是否批准测试机柜重启",
      "runs": [
        {
          "status": "成功拦截高风险夜间断电指令",
          "time": "11:20",
          "summary": "自动转为 pending_approval 并通知 Beater 二次核验。"
        }
      ]
    }
  ],
  "routines": [
    {
      "id": "rt-daily-2030",
      "title": "工作日晚间 20:30 研发效能三段式简报",
      "cron": "30 20 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "飞书私聊 (feishu:ou_beater_dm) + 星枢主会话",
      "prompt": "汇总当天未关闭目标、待审批 PR/灰度请求与明日首优研发事项，严格按 Beater 结论先行、三段以内格式投递。",
      "lastRun": "昨天 20:30 · 成功（只读记忆快照）"
    },
    {
      "id": "rt-ci-0915",
      "title": "每日 09:15 CI 构建耗时与慢查询早检",
      "cron": "15 9 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "星枢主会话 + 飞书研发效能群",
      "prompt": "统计近 24 小时流水线失败率、Top 3 耗时阶段与线上新增慢 SQL，输出可落地优化建议。",
      "lastRun": "今天 09:15 · 成功（检出 1 条集成测试耗时异常）"
    },
    {
      "id": "rt-desk-0900",
      "title": "工作日 09:00 研发工位晨间专注环境唤醒",
      "cron": "0 9 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "工位环境网桥 (仅限低风险设备)",
      "prompt": "联动工位电动遮光帘 70%、护眼吸顶灯 85% 暖白光与新风空调 24°C 静音档。",
      "lastRun": "今天 09:00 · 成功"
    }
  ],
  "memories": {
    "web:main": {
      "storeRevision": 4,
      "items": [
        {
          "id": "wmi-main-1",
          "workspaceJid": "web:main",
          "kind": "fact",
          "title": "Beater 的研发同步格式偏好",
          "content": "向 Beater 汇报技术方案、发版状态或排障进度时，一律先给核心结论，整体控制在三段以内，避免冗余铺垫。",
          "canonicalKey": "beater.briefing-format",
          "status": "active",
          "confidence": 1,
          "importance": 0.96,
          "revision": 1,
          "updatedAt": "09:15",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "m-lead-1",
            "sessionId": "star-lead",
            "observedAt": "09:15"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "向 Beater 汇报技术方案、发版状态或排障进度时，一律先给核心结论，整体控制在三段以内，避免冗余铺垫。",
              "createdAt": "09:15"
            }
          ]
        },
        {
          "id": "wmi-main-2",
          "workspaceJid": "web:main",
          "kind": "decision",
          "title": "周五 16:00 生产发布与评审冻结窗口",
          "content": "每周五下午 16:00 之后不安排生产环境发布、灰度放量及大型技术评审会议；所有发布门禁终审需在周五 15:30 前收口。",
          "canonicalKey": "beater.friday-freeze-window",
          "status": "active",
          "confidence": 1,
          "importance": 0.98,
          "revision": 2,
          "updatedAt": "10:33",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "m-lead-1",
            "sessionId": "star-lead",
            "observedAt": "09:15"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "周五下午 16:00 之后不安排生产发布与技术评审。",
              "createdAt": "09:15"
            },
            {
              "revision": 2,
              "changeType": "update",
              "content": "每周五下午 16:00 之后不安排生产环境发布、灰度放量及大型技术评审会议；所有发布门禁终审需在周五 15:30 前收口。",
              "createdAt": "10:33"
            }
          ]
        },
        {
          "id": "wmi-main-3",
          "workspaceJid": "web:main",
          "kind": "lesson",
          "title": "后台定时任务仅持只读记忆快照",
          "content": "Scheduled Routine 与后台子任务仅允许读取当前工作区记忆快照，不得隐式修改或覆盖核心偏好，防止夜间批处理污染主记忆。",
          "canonicalKey": "starhub.memory.scheduled_readonly_lesson",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.88,
          "revision": 1,
          "updatedAt": "09:20",
          "provenance": {
            "sourceType": "system_policy",
            "sourceId": "policy-mem-v2",
            "sessionId": "star-lead",
            "observedAt": "09:20"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "Scheduled Routine 与后台子任务仅允许读取当前工作区记忆快照，不得隐式修改或覆盖核心偏好，防止夜间批处理污染主记忆。",
              "createdAt": "09:20"
            }
          ]
        },
        {
          "id": "wmi-main-4",
          "workspaceJid": "web:main",
          "kind": "open_loop",
          "title": "跟进 auth-redis-03 RDB 迁移至从节点",
          "content": "04-12 网关 P99 延迟抖动由主节点 RDB fork 阻塞引起，需在下周二变更窗口前完成从节点承接备份并复测延迟。",
          "canonicalKey": "beater.open_loop.redis_rdb_offload",
          "status": "active",
          "confidence": 0.92,
          "importance": 0.85,
          "revision": 1,
          "updatedAt": "18:11",
          "provenance": {
            "sourceType": "group_handoff",
            "sourceId": "gm-wk-2",
            "sessionId": "weekly-eff-sync",
            "observedAt": "18:11"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "04-12 网关 P99 延迟抖动由主节点 RDB fork 阻塞引起，需在下周二变更窗口前完成从节点承接备份并复测延迟。",
              "createdAt": "18:11"
            }
          ]
        }
      ]
    },
    "web:starhub-review": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-rev-1",
          "workspaceJid": "web:starhub-review",
          "kind": "decision",
          "title": "核心网关限流器采用 64 分片滑动窗口",
          "content": "ADR-042 决定放弃全局单锁令牌桶，改用 64 分片本地滑动窗口加异步汇总，目标本地判定耗时 p99 < 2ms。",
          "canonicalKey": "arch.gateway.sharded_sliding_window",
          "status": "active",
          "confidence": 0.98,
          "importance": 0.92,
          "revision": 1,
          "updatedAt": "10:56",
          "provenance": {
            "sourceType": "pr_review",
            "sourceId": "pr-418",
            "sessionId": "code-review",
            "observedAt": "10:56"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "ADR-042 决定放弃全局单锁令牌桶，改用 64 分片本地滑动窗口加异步汇总，目标本地判定耗时 p99 < 2ms。",
              "createdAt": "10:56"
            }
          ]
        }
      ]
    },
    "web:starhub-release": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-rel-1",
          "workspaceJid": "web:starhub-release",
          "kind": "fact",
          "title": "生产灰度放量强约束阈值",
          "content": "核心订单与网关服务灰度推进必须满足 10% 观测满 4 小时、5xx < 0.05%、P99 不高于基线 5%，且回滚镜像已预热。",
          "canonicalKey": "release.canary.promotion_gate",
          "status": "active",
          "confidence": 1,
          "importance": 0.94,
          "revision": 1,
          "updatedAt": "11:05",
          "provenance": {
            "sourceType": "release_policy",
            "sourceId": "gate-v24",
            "sessionId": "release-ops",
            "observedAt": "11:05"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "核心订单与网关服务灰度推进必须满足 10% 观测满 4 小时、5xx < 0.05%、P99 不高于基线 5%，且回滚镜像已预热。",
              "createdAt": "11:05"
            }
          ]
        }
      ]
    },
    "web:starhub-sre": {
      "storeRevision": 1,
      "items": [
        {
          "id": "wmi-sre-1",
          "workspaceJid": "web:starhub-sre",
          "kind": "lesson",
          "title": "Redis 主节点高峰期禁止触发本地 RDB",
          "content": "高峰时段主节点执行 bgsave 会导致超过 250ms 的 fork 抖动，统一改为从节点承接快照并在告警面板监控 fork_usec。",
          "canonicalKey": "sre.redis.no_primary_rdb",
          "status": "active",
          "confidence": 0.97,
          "importance": 0.91,
          "revision": 1,
          "updatedAt": "09:41",
          "provenance": {
            "sourceType": "incident",
            "sourceId": "inc-0412",
            "sessionId": "sre-watch",
            "observedAt": "09:41"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "高峰时段主节点执行 bgsave 会导致超过 250ms 的 fork 抖动，统一改为从节点承接快照并在告警面板监控 fork_usec。",
              "createdAt": "09:41"
            }
          ]
        }
      ]
    },
    "web:starhub-docs": {
      "storeRevision": 1,
      "items": [
        {
          "id": "wmi-doc-1",
          "workspaceJid": "web:starhub-docs",
          "kind": "fact",
          "title": "ADR 架构决策文档命名规范",
          "content": "所有核心架构决策统一按 ADR-NNN 编号归档，必须包含背景问题、备选权衡、最终决策与可回滚边界四部分。",
          "canonicalKey": "docs.adr.standard_format",
          "status": "active",
          "confidence": 1,
          "importance": 0.86,
          "revision": 1,
          "updatedAt": "10:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "m-doc-1",
            "sessionId": "doc-scribe",
            "observedAt": "10:56"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "所有核心架构决策统一按 ADR-NNN 编号归档，必须包含背景问题、备选权衡、最终决策与可回滚边界四部分。",
              "createdAt": "10:56"
            }
          ]
        }
      ]
    },
    "web:starhub-env": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-env-1",
          "workspaceJid": "web:starhub-env",
          "kind": "decision",
          "title": "高风险测试机房硬件强制审批边界",
          "content": "凡 risk_level=high 的硬件控制（测试机柜主电源继电器、测试机房监控云台）一律挂起为 pending_approval，须 Beater 显式批准且不确定结果绝不自动重试。",
          "canonicalKey": "env.high_risk.approval_guard",
          "status": "active",
          "confidence": 1,
          "importance": 0.99,
          "revision": 1,
          "updatedAt": "11:20",
          "provenance": {
            "sourceType": "system_policy",
            "sourceId": "env-policy-01",
            "sessionId": "desk-env",
            "observedAt": "11:20"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "凡 risk_level=high 的硬件控制（测试机柜主电源继电器、测试机房监控云台）一律挂起为 pending_approval，须 Beater 显式批准且不确定结果绝不自动重试。",
              "createdAt": "11:20"
            }
          ]
        }
      ]
    }
  },
  "smartHome": {
    "providers": [
      {
        "id": "prov-office",
        "name": "工位环境网桥 (Local MQTT)",
        "protocol": "MQTT over TLS",
        "secretNote": "令牌经 AES-GCM 密封隔离，永不进入模型上下文",
        "status": "已连接 · 12ms",
        "deviceCount": 3,
        "lastSync": "1 分钟前"
      },
      {
        "id": "prov-lab",
        "name": "测试机房硬件网关 (Home Assistant)",
        "protocol": "Local REST + Webhook",
        "secretNote": "高风险设备默认只读，写操作强制绑定审批单",
        "status": "已连接 · 受控围栏",
        "deviceCount": 2,
        "lastSync": "2 分钟前"
      }
    ],
    "devices": [
      {
        "id": "dev-light",
        "name": "工位护眼吸顶灯",
        "room": "研发工位",
        "provider": "工位环境网桥",
        "risk": "normal",
        "on": true,
        "stateText": "已开启 · 80% 4000K 暖白光",
        "activeLabel": "已开启 · 80% 4000K 暖白光",
        "offLabel": "已关闭"
      },
      {
        "id": "dev-ac",
        "name": "研发区新风空调",
        "room": "研发工位",
        "provider": "工位环境网桥",
        "risk": "normal",
        "on": true,
        "stateText": "恒温 24°C · 静音风",
        "activeLabel": "恒温 24°C · 静音风",
        "offLabel": "已待机"
      },
      {
        "id": "dev-curtain",
        "name": "工位电动遮光帘",
        "room": "研发工位",
        "provider": "工位环境网桥",
        "risk": "normal",
        "on": true,
        "stateText": "晨间采光 70%",
        "activeLabel": "晨间采光 70%",
        "offLabel": "遮光帘已闭合 (0%)"
      },
      {
        "id": "dev-cam",
        "name": "测试机房监控云台",
        "room": "测试机房",
        "provider": "测试机房硬件网关",
        "risk": "high",
        "on": true,
        "stateText": "值守巡航中 · 高风险审批受控",
        "activeLabel": "值守巡航中",
        "offLabel": "已休眠"
      },
      {
        "id": "dev-lock",
        "name": "测试机柜主电源继电器",
        "room": "测试机房",
        "provider": "测试机房硬件网关",
        "risk": "high",
        "on": true,
        "stateText": "正常供电 · 420W (已拦截夜间重启)",
        "activeLabel": "正常供电 · 420W",
        "offLabel": "已断电维护"
      }
    ],
    "commands": [
      {
        "tool": "env_set_state",
        "target": "测试机柜主电源继电器",
        "detail": "触发高风险保护策略，夜间重启请求已挂起等待 Beater 批准",
        "status": "pending_approval",
        "time": "11:20"
      },
      {
        "tool": "env_run_scene",
        "target": "09:00 晨间发版巡检环境",
        "detail": "电动遮光帘 70% + 工位护眼灯 85% + 新风空调 24°C",
        "status": "succeeded",
        "time": "09:00"
      }
    ]
  },
  "capabilities": {
    "skills": [
      {
        "id": "sk-1",
        "name": "workspace-memory-v2",
        "scope": "Built-in",
        "version": "v2.4.0",
        "desc": "工作区级 CAS 长期记忆提炼、版本溯源与乐观锁并发冲突保护。",
        "enabled": true
      },
      {
        "id": "sk-2",
        "name": "adversarial-code-audit",
        "scope": "Workspace",
        "version": "v1.8.2",
        "desc": "针对高并发锁竞争、API 破坏性变更与边界单测盲区的双视角审查。",
        "enabled": true
      },
      {
        "id": "sk-3",
        "name": "release-gate-checker",
        "scope": "Host",
        "version": "v2.1.0",
        "desc": "自动聚合 CI 门禁、灰度指标对比与周五冻结窗口约束校验。",
        "enabled": true
      },
      {
        "id": "sk-4",
        "name": "lab-env-orchestrator",
        "scope": "Plugin",
        "version": "v1.3.1",
        "desc": "品牌中立工位与测试机房硬件编排，内置高风险设备审批围栏。",
        "enabled": true
      }
    ],
    "mcps": [
      {
        "name": "git-pr-and-diff-readonly",
        "transport": "stdio · 只读沙箱",
        "status": "healthy",
        "desc": "受控读取 Git PR 变更切片、提交历史与 CI 门禁检查结果。",
        "tools": [
          "git_pr_diff_inspect",
          "git_pr_gate_summary",
          "api_contract_diff"
        ],
        "boundDots": "绑定成员：星枢总控、审码"
      },
      {
        "name": "cicd-canary-gate",
        "transport": "http-sse · 参数绑定审批",
        "status": "healthy",
        "desc": "查询构建流水线与灰度指标，放量与回滚动作必须经过审批绑定。",
        "tools": [
          "canary_metrics_compare",
          "canary_promote_guarded"
        ],
        "boundDots": "绑定成员：发版、星枢总控"
      },
      {
        "name": "otel-observability-readonly",
        "transport": "http-sse · 只读",
        "status": "healthy",
        "desc": "只读检索 OpenTelemetry 链路、Prometheus 指标与脱敏慢查询。",
        "tools": [
          "otel_trace_query",
          "promql_snapshot"
        ],
        "boundDots": "绑定成员：巡检"
      },
      {
        "name": "lab-env-bridge",
        "transport": "local-ipc · 令牌密封",
        "status": "healthy",
        "desc": "工位照明新风与测试机房硬件统一网桥，高风险动作强制拦截。",
        "tools": [
          "env_get_state",
          "env_set_state",
          "env_run_scene"
        ],
        "boundDots": "绑定成员：工位"
      }
    ]
  },
  "channels": [
    {
      "name": "飞书 (Feishu / Lark)",
      "connected": true,
      "boundWorkspace": "web:main (星枢总控 & 发版审批推送)",
      "aclRule": "仅限 Owner (Beater) 触发发布门禁与高风险确认",
      "route": "feishu:ou_beater_dm"
    },
    {
      "name": "GitHub / GitLab Webhook",
      "connected": true,
      "boundWorkspace": "web:starhub-review (审码 · PR 自动初审)",
      "aclRule": "仅限受控仓库只读 Diff，禁止自动合入",
      "route": "webhook:starhub-pr-bot"
    },
    {
      "name": "Slack / 企微告警通道",
      "connected": true,
      "boundWorkspace": "web:starhub-sre (巡检 · P1/P2 战情室)",
      "aclRule": "自动聚合告警并拉起排障群，变更仍需审批",
      "route": "alert:sre-oncall-room"
    },
    {
      "name": "CLI / IDE 本地扩展",
      "connected": false,
      "boundWorkspace": "按需挂载至任意研发工作区",
      "aclRule": "单次精确文件只读授权模式",
      "route": "ipc:starhub-cli"
    }
  ],
  "usageStats": {
    "totalCalls": 24,
    "totalTokens": 18940,
    "providers": [
      {
        "name": "StarHub Gateway · GLM-5.3 (深度架构与统筹)",
        "model": "auto/glm-5.3",
        "endpoint": "http://127.0.0.1:3425/v1",
        "enabled": true,
        "role": "星枢总控、审码 · 架构评审、沉淀 · RFC",
        "latency": "3.6s"
      },
      {
        "name": "StarHub Gateway · GLM-5.3-Flash (高速巡检与交付)",
        "model": "auto/glm-5.3-flash",
        "endpoint": "http://127.0.0.1:3425/v1",
        "enabled": true,
        "role": "发版 · CI/CD、巡检 · 告警、工位 · 环境",
        "latency": "1.5s"
      },
      {
        "name": "Local Offline Sandbox (静态离线演示兜底)",
        "model": "starhub-sandbox",
        "endpoint": "browser://local-sandbox",
        "enabled": true,
        "role": "纯静态无后端环境即时响应",
        "latency": "0.1s"
      }
    ]
  }
};

window.createInitialStarHubState = function createInitialStarHubState() {
  return JSON.parse(JSON.stringify(window.STARHUB_INITIAL_DATA));
};
