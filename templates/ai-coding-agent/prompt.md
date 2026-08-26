---
id: ai-coding-agent
name: AI编程智能体风格
category: AI·开发
tags:
  - IDE美学
  - 代码diff高亮
  - 语法配色
  - 等宽字体
complexity: 高级
colorPalette:
  - "#0D1117"
  - "#1F6FEB"
  - "#3FB950"
  - "#F85149"
description: 深色 IDE 美学 + AI diff 高亮（绿增红删）+ 语法配色的 AI 编程智能体风格，适合 AI 代码助手、开发工具、DevOps 自动化产品落地页。
demoUrl: /templates/ai-coding-agent/demo.html
screenshot: https://picsum.photos/seed/codex-dev/600/360
version: 1.0.0
updated: 2026-08-26
---

> 面向 AI 编程智能体产品（ToB / 开发者工具）的落地页模板。以 GitHub Dark 配色 + IDE 编辑器 mockup + AI diff 高亮为核心识别符号，区别于监控/终端流的 tech-dark 风格，强调代码、diff、语法配色的 IDE 美学。

## 一、视觉规范

### 1.1 色彩（GitHub Dark 体系）
- 背景主色 `#0D1117`（GitHub Dark 默认底，非纯黑、非霓虹，带极淡蓝调）。
- 面板/卡片底 `#161B22`，边框 `#30363D`（1px hairline，紧凑工程感）。
- CTA/链接蓝 `#1F6FEB`（GitHub Primer 蓝，主按钮、链接、强调态）。
- diff 增 `#3FB950`（GitHub 绿，新增行底色 + 行首 `+`，低透明度底 `rgba(63,185,80,.15)`）。
- diff 删 `#F85149`（GitHub 红，删除行底色 + 行首 `-`，低透明度底 `rgba(248,81,73,.15)`）。
- 主文本 `#E6EDF3`，次要文本 `#8B949E`（注释/元信息）。
- 语法配色：关键字 `#FF7B72`（红粉）、字符串 `#A5D6FF`（浅蓝）/ `#7EE787`（绿）、注释 `#8B949E`（灰）、函数名 `#D2A8FF`（紫）、数字 `#79C0FF`（蓝）。

### 1.2 字体
- 标题/正文：`Inter`（300/400/500/600/700/800）。
- 代码/终端/价格数字：`JetBrains Mono`（400/500/600/700），用于代码块、diff 行、命令行、价格。
- 字号阶梯：H1 48–56px / H2 32–36px / H3 22–24px / 正文 16px / 代码 13–14px、行高 1.6。

### 1.3 圆角与阴影
- 圆角 8px 紧凑工程风（按钮 6px、卡片 8px、编辑器窗口 10px）。
- 编辑器窗口阴影：`0 8px 24px rgba(1,4,9,.6)` + 1px `#30363D` 边框，模拟编辑器悬浮层。
- 不使用大圆角（16px+）/毛玻璃/霓虹发光，保持 IDE 克制感。

### 1.4 间距与栅格
- 容器最大宽 1280px，左右 24px 内边距；section 上下间距 96–120px。
- 栅格 12 列，gap 24px；卡片内边距 24–32px。

### 1.5 微交互
- 代码行 hover：行底色变 `#1F6F44` 半透明 + 左侧 2px 蓝色高亮条。
- 终端光标：`@keyframes blink` 1s steps(2) 闪烁的方块光标。
- 按钮 hover：蓝 `#1F6FEB` → `#3884FF`，位移 `translateY(-1px)`。
- diff 浮层 AI 建议卡：渐入 + 左侧 3px 绿色竖条。

## 二、页面结构（7 段式）

1. **Sticky Nav**：深色半透明 + 1px 底边框；左 logo `</> CODEX`；中导航 功能 / 定价 / 文档 / Changelog；右「免费使用」蓝按钮 + GitHub 星标按钮（带星数）。
2. **Hero + 编辑器 mockup**：左 H1「AI 写的代码，人审的 PR」+ 副标题 + 双 CTA（开始使用 / 查看演示）+「支持 30+ 语言」标签；右 IDE 编辑器窗口：顶部红黄绿圆点 + 标签页 `auth.ts`，代码区含语法高亮代码块，其中 2–3 行绿色底 `+ 新增`、1–2 行红色底 `- 删除`，右侧浮层「CODEX suggests: 提取为 hook」。
3. **能力卡片（3–4 张）**：自然语言 → 代码 / 自动 PR 审查 / Bug 自动修复 / 上下文理解全仓库；每张 Font Awesome 图标 + 标题 + 描述 + mono 小字技术注。
4. **工作流三步**：描述需求 → CODEX 实现 → 你审查合并；三列步骤卡含箭头连接，每步带序号 + 终端/编辑器小图标。
5. **支持语言**：语言标签云（TypeScript / Python / Go / Rust / Java / React / Vue / Swift / Kotlin…），文字标签 + 彩色圆点 + 等宽字体。
6. **定价（3 列）**：Free / Pro / Team，中间高亮（蓝边框 + 「最受欢迎」徽章）；价格用 mono 字体；功能列表用代码风格 `- [x]` / `- [ ]` 勾选项。
7. **CTA + Footer**：深色 Banner「今天就让 AI 帮你写代码」+ 终端样式命令行 `$ codex init` 含闪烁光标；下方多列页脚（产品 / 资源 / 公司 / 法律）+ 版权 + 社交图标。

## 三、生成指令

- 技术栈：Tailwind CSS via CDN（`https://cdn.tailwindcss.com`）+ Google Fonts `Inter` + `JetBrains Mono` + Font Awesome 6 CDN。单文件自包含，不引用本地资源、不依赖外部高亮库。
- 硬约束：
  1. 配色严格 GitHub Dark（`#0D1117` 背景 / `#1F6FEB` 蓝 CTA / `#3FB950` 绿增 / `#F85149` 红删 / `#E6EDF3` 文本），禁止纯黑 `#000` 与霓虹发光。
  2. Hero 右侧必须为 IDE 编辑器 mockup（纯 HTML/CSS 绘制）：窗口含三圆点 + 标签页 + 行号 + 代码区。
  3. 代码区使用 `<span>` 包裹实现语法高亮（关键字/字符串/注释/函数名/数字不同色），不引入 highlight.js / Prism 等库。
  4. AI diff 标注明显：新增行绿色底 + 行首 `+`，删除行红色底 + 行首 `-`，并附 AI 建议浮层「CODEX suggests: ...」。
  5. 必须包含命令行/终端 mockup：`$ codex init` 风格，光标用 CSS `@keyframes blink` 闪烁。
  6. 图片占位一律 `https://picsum.photos/seed/<seed>/<w>/<h>`，不使用本地图片。
  7. 响应式：移动端编辑器 mockup 缩小但保持可读（字号 ≥12px、横向不溢出），导航折叠。
  8. 语义化 HTML：`<header>/<nav>/<main>/<section>/<article>/<footer>`，含 `aria-label`。
  9. 单文件自包含，`<style>` 内置 CSS 变量与编辑器/diff/光标动画专属样式，不拆分外部 CSS/JS。
  10. 区分于 tech-dark：本模板为代码/IDE/diff 美学（编辑器窗口、行号、语法色、diff），而非监控仪表盘/终端流。
- 末尾声明：本页为虚构产品 **CODEX**（AI 编程智能体）的设计 Demo，所有产品信息、定价、数据均为虚构，仅用于模板演示。
