# 设计提示词仓库 · 后端 + AI 生成闭环 架构设计

> 状态：Draft v1 · 2026-08-24
> 范围：把现有"纯静态画廊"升级为"Prompt 管理 + AI 生成 + 自动评估"全栈系统
> 目标周期：6 周兼职可交付，每阶段独立可上线

---

## 目录

1. [背景与目标](#1-背景与目标)
2. [架构总览](#2-架构总览)
3. [技术选型](#3-技术选型)
4. [核心数据模型](#4-核心数据模型)
5. [AI 生成闭环](#5-ai-生成闭环)
6. [评估引擎（项目护城河）](#6-评估引擎项目护城河)
7. [API 设计](#7-api-设计)
8. [任务拆解](#8-任务拆解)
9. [风险与降本](#9-风险与降本)
10. [简历叙事映射](#10-简历叙事映射)

---

## 1. 背景与目标

### 1.1 现状
- 已有：纯静态前端仓库，9 个风格模板（`meta.json` + `prompt.md` + `demo.html`），首页卡片网格，Vercel 免费部署。
- 短板：技术深度薄（资深面试官会看成"AI 做了 9 个落地页"），无后端、无 LLM 闭环、无质量度量。

### 1.2 目标
把它从"静态画廊"升级为"Prompt 管理 + AI 生成 + 自动评估"全栈系统：
- **Prompt 管理**：版本化、可分类、可对比
- **AI 生成闭环**：选模板 → 装配 prompt → 调 LLM → 流式产出 → 落盘
- **自动评估**：对生成结果打分，让 Prompt 好坏可量化
- **控制台**：可视化生成、预览、对比

### 1.3 关键工程判断
**静态浏览层保留不动**（已跑通、零成本），只新增 `/console` 作为后端客户端。不重写已有代码——工程成熟度的体现。

---

## 2. 架构总览

```
┌─────────────────────────────────────────────────────────────┐
│  浏览层 (Vercel 静态, 已有)        生成控制台 (Vue 3 SPA)     │
│  index.html + 9 个 demo           /console (新建)           │
└────────┬────────────────────────────────────────────────────────┘
         │ REST (公开只读)               │ REST + SSE (鉴权)
         ▼                                ▼
┌─────────────────────────────────────────────────────────────┐
│            Spring Boot 3 (Java 21) — API 层                  │
│  ┌──────────┬─────────────┬──────────────┬──────────────┐  │
│  │ Template │ Generation  │ Evaluation   │ Auth / Rate   │  │
│  │ Service  │ Service     │ Engine       │ Limit / SSE   │  │
│  └────┬─────┴──────┬──────┴──────┬───────┴──────────────┘  │
│       │            │             │                          │
│       ▼            ▼             ▼                          │
│  PostgreSQL    LLM Provider    Playwright (headless)         │
│  (Neon)        抽象层            运行时评估                  │
│                                                              │
│  Job Queue: DB 表 + @Async (MVP) → Redis Stream (后期)      │
│  存储: 本地 FS (dev) → MinIO/S3 (prod)                       │
└─────────────────────────────────────────────────────────────┘
```

### 2.1 数据流向
1. **浏览（公开）**：前端静态页 → `GET /api/templates` → 渲染卡片
2. **生成（鉴权）**：控制台 → `POST /api/generate` → 返回 jobId → SSE 流式推送进度与终帧
3. **评估（自动）**：生成完成后异步触发评估 → scorecard 入库 → SSE 终帧携带
4. **对比**：`GET /api/templates/{id}/versions` → 版本 diff

---

## 3. 技术选型

| 层 | 选型 | 理由 |
|---|---|---|
| 后端框架 | Spring Boot 3 + Java 21 | 主力栈；虚拟线程天然适配 IO 密集的 LLM 调用 |
| ORM | Spring Data JPA + MapStruct | 标准、简历友好；DTO 与实体解耦 |
| DB | PostgreSQL（Neon serverless 免费层） | `jsonb` 直接存 meta.json，省一张关联表 |
| 迁移 | Flyway | 版本化 schema，可追溯 |
| 异步 | `@Async` + DB job 表（MVP）→ Redis Stream（扩展） | 先简单后演进，体现渐进式设计 |
| LLM | `GenerationProvider` 抽象 + OpenAI/Claude 双实现 | 解耦模型，可换可降本 |
| 评估 | JSoup（静态）+ Playwright Java（运行时）+ 可选 vision LLM 评分 | 三层评估，项目护城河 |
| 前端控制台 | Vue 3 + Vite（轻量 SPA，挂 Spring Boot 静态资源） | 比重写整站轻，交互够用 |
| 部署 | Docker Compose 本地；Railway/Render 后端 + Vercel 静态 + Neon DB | 全免费档够用 |
| CI | GitHub Actions | build / test / docker push |

---

## 4. 核心数据模型

```sql
-- 风格模板
template
  id, slug, name, category, complexity,
  color_palette(jsonb), description, screenshot,
  current_version_id, created_at, updated_at

-- prompt 的版本（每次改 prompt 新增一行）
template_version
  id, template_id, version, prompt_md, demo_html,
  author_id, created_at

-- 一次 AI 生成
generation_job
  id, template_id, user_intent,
  provider, model, status,        -- pending/running/done/failed
  demo_html_path, token_cost, error,
  user_id, created_at, completed_at

-- 评估结果
eval_score
  job_id, section_count, palette_match_pct,
  responsive_375, responsive_768, responsive_1440,
  js_errors, cls, lcp,
  judge_score,                    -- 可选，vision LLM 1-5
  overall, detail(jsonb)

-- 控制台账户
app_user
  id, email, password_hash, role, created_at
```

**设计要点**
- `template_version` 让每次改 prompt 都有历史，可 diff、可回滚
- `generation_job` 与 `eval_score` 一对一，生成即评估
- `color_palette` 用 `jsonb`，避免拆关联表
- `status` 用枚举字段，便于查询与监控

---

## 5. AI 生成闭环

### 5.1 时序

```
Console ─POST /generate {templateId, intent, model}─▶ API
         ◀────── jobId ──────
Console ─GET /generate/{jobId}/stream (SSE)─────────────▶ API
                                          │
                          API 装配 prompt：│
                          ┌─────────────────────────────────┐
                          │ SYSTEM: 你是前端工程师，生成单文件 HTML…│
                          │ <style_prompt>{prompt.md}</style_prompt>│
                          │ <intent>{用户定制}</intent>           │
                          │ <constraints>响应式/Tailwind/占位图… │
                          │ 只输出 HTML，不要 markdown 围栏        │
                          └─────────────────────────────────┘
                                          │
                              LLM 流式产出 ─SSE 推进度─▶ Console
                                          │
                              生成完 → 落盘 FS/S3
                                          │
                              触发评估引擎（自动）：
                              ├─ 静态：JSoup 解析 → 段数/配色/CDN/体积
                              ├─ 运行时：Playwright → JS 报错/响应式/CLS
                              └─ Judge：vision LLM（可选）→ 1-5 评分
                                          │
                              scorecard 入库 ─SSE 终帧─▶ Console
                                          │
Console 渲染 iframe 预览 + scorecard 展示 ◀─┘
```

### 5.2 Prompt 装配模板

```
SYSTEM: 你是一名资深前端工程师，根据风格规范生成单个自包含 HTML 文件。

USER:
<style_prompt>
{prompt.md 完整内容}
</style_prompt>

<intent>
{用户定制，例如"公司叫 X，做 Y，加一个价格表"}
</intent>

<constraints>
- 单文件 HTML，禁用外部 .css/.js 文件
- Tailwind via CDN
- 图片用 https://picsum.photos/seed/xxx/600/360 占位
- 响应式（移动端单栏）
- 严格遵循上述风格规范
- 只输出 HTML 源码，不要 markdown 围栏、不要解释
</constraints>
```

### 5.3 Provider 抽象

```java
public interface GenerationProvider {
    String name();
    Flux<String> stream(GenerationRequest req);   // 流式 token
    GenerationResult complete(GenerationRequest req);
}

// 实现：OpenAiProvider, ClaudeProvider, OllamaProvider(本地降本)
```

---

## 6. 评估引擎（项目护城河）

把"Prompt 好不好"从主观变成可量化。三层评估：

| 层 | 检查项 | 工具 |
|---|---|---|
| 静态 | 段数 ≥5、调色板命中率、Tailwind CDN 在场、viewport meta、无 console.log、体积 <200KB | JSoup |
| 运行时 | JS 报错=0、375/768/1440 三断点无横滚、CLS<0.1、LCP<2.5s | Playwright headless |
| LLM judge | 截图 vs prompt 意图，1-5 评分 + 一句评语 | vision 模型（可选） |
| 聚合 | 加权 → overall 分数 + scorecard JSON | 规则加权 |

### 6.1 衍生场景：A/B Prompt 优化
同一模板写两版 prompt，各生成 N 次，比平均 overall 分。**简历能讲 30 秒的亮点**。

### 6.2 评分聚合规则（示例）
```
overall = w1*section + w2*palette + w3*responsive + w4*perf + w5*judge
权重：0.25 / 0.20 / 0.25 / 0.20 / 0.10（judge 缺省时其权重均摊到 perf）
```

---

## 7. API 设计

### 7.1 公开（只读）
| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/templates` | 模板列表（支持 category/搜索） |
| GET | `/api/templates/{slug}` | 模板详情（含当前 prompt） |
| GET | `/api/templates/{slug}/versions` | 版本列表 |

### 7.2 鉴权（控制台）
| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/api/auth/register` / `/login` | JWT 注册/登录 |
| POST | `/api/generate` | 触发生成，返回 jobId |
| GET | `/api/generate/{jobId}/stream` | SSE 流式进度 + 终帧 |
| GET | `/api/jobs` | 我的历史生成 |
| GET | `/api/jobs/{jobId}/score` | 评估 scorecard |
| POST | `/api/admin/templates` | 新增/更新模板（管理员） |

### 7.3 速率限制
- 生成接口：每用户每日 N 次（默认 10），超限 429
- 评估接口：并发信号量限流（Playwright 重），失败不阻塞主流程

---

## 8. 任务拆解

| 阶段 | 周期 | 任务 | 交付物 |
|---|---|---|---|
| **0 · 准备** | 0.5w | monorepo 拆分（`front-ui/` 静态 + `backend/` + `console/`）；申请 Neon + LLM key | 仓库结构就绪 |
| **1 · 后端骨架** | 1w | Spring Boot 3 初始化；Flyway+JPA+数据模型；脚本把现有 9 模板导入 DB；Template REST API；全局异常+健康检查；单元测试样板 | 可查询 9 个模板的 API |
| **2 · AI 生成闭环** | 1.5w | `GenerationProvider` 抽象 + OpenAI/Claude 实现；prompt 装配模板；异步 job 表 + `@Async` worker；SSE 流式；结果落盘；JWT + 速率限制；集成测试 | 可生成 demo 的后端（**v1 简历里程碑**） |
| **3 · 评估引擎** | 1.5w | JSoup 静态规则集；Playwright 运行时检查；评分聚合 → scorecard；评估 API + 历史对比 | 生成即出分（**亮点版**） |
| **4 · 控制台前端** | 1w | Vue 3+Vite；生成表单→SSE 进度→iframe 预览+scorecard；历史 + 版本 diff | 可视化控制台 |
| **5 · 部署打磨** | 0.5w | Docker Compose；GitHub Actions CI；Railway/Render 部署；README 重写 + 架构图 + Demo GIF | 公开可访问 Demo |

**里程碑**：阶段 2 完成 = v1（全栈 + LLM 闭环）；阶段 3 完成 = 亮点版（评估护城河）。

---

## 9. 风险与降本

| 风险 | 缓解 |
|---|---|
| LLM 调用成本 | 速率限制（每日 N 次/用户）+ provider 可选便宜的本地 Ollama + 相似 intent 缓存 |
| Playwright 重 | 评估异步、并发限流（信号量），失败不阻塞主流程 |
| scope 漂移 | 每阶段独立可交付，不往下走也能停下来上简历 |
| 模型 API 不稳定 | provider 抽象 + 自动 fallback + 重试 + 超时熔断 |
| 生成结果不规范 | constraints 强约束 + 评估引擎兜底（不合规直接低分） |

---

## 10. 简历叙事映射

| 阶段 | 简历可讲 |
|---|---|
| 1 | 设计基于 Spring Boot 的 Prompt 管理 API，支持版本化与分类检索 |
| 2 | 实现 LLM 生成闭环：SSE 流式推送 + 异步 job 队列 + 多 provider 抽象（OpenAI/Claude/本地） |
| 3 | 构建自动化评估引擎：静态规则（JSoup）+ 运行时（Playwright）+ LLM-as-judge 三层评分，支持 A/B Prompt 优化 |
| 4 | Vue 3 流式生成控制台，实时预览 + scorecard 可视化 |
| 5 | Docker 化 + GitHub Actions CI/CD + 多服务部署（Railway/Neon/Vercel） |

**一句话定位（简历用）**：
> 设计并实现基于 Markdown 的设计风格 Prompt 仓库：9 种风格 × 完整 Demo × Prompt 版本管理 × AI 生成闭环 × 自动评估打分；Spring Boot + Vue 3 + LLM 集成，Docker 化部署。

---

## 附：仓库目录规划（阶段 0 后）

```
front-ui/                      # 现有静态浏览层（保留）
  index.html, _shared/, templates/, vercel.json
backend/                       # Spring Boot 后端
  src/main/java/.../            # TemplateService, GenerationService, EvaluationEngine...
  src/main/resources/db/migration/  # Flyway
  src/test/...
console/                       # Vue 3 控制台
  src/, vite.config.ts
docs/
  architecture.md              # 本文档
docker-compose.yml             # 本地 backend + postgres + minio
.github/workflows/ci.yml
```
