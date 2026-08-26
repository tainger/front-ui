---
name: 企业级AI平台风格
category: AI·企业
tags:
  - 深蓝信任感
  - 数据可视化
  - 安全合规
  - 集成生态
complexity: 高级
colorPalette:
  - "#0A1A3F"
  - "#1E3A8A"
  - "#38BDF8"
  - "#F8FAFC"
---

# 企业级 AI Agent 平台风格 · 设计提示词

> 本模板面向中大型企业的 ToB AI 产品（智能体编排、知识库、安全合规），以「深海蓝 + 电光蓝」构建信任感、数据可视化与合规气质，刻意区别于霓虹绿监控风（tech-dark）与萌系 C 端风格。

## 一、视觉规范

### 1.1 色彩系统

采用四层蓝构建信任层次，所有强调点由电光蓝统一驱动：

- **深海蓝 `#0A1A3F`**：主背景（Hero、安全合规段、CTA Banner、深色导航底），传递稳重与可信。
- **中蓝 `#1E3A8A`**：辅助色（次级按钮、卡片边框激活态、数据卡片底色过渡、页脚分组），作为深浅之间的桥梁。
- **电光蓝 `#38BDF8`**：唯一强调色（主 CTA、KPI 数字、图表高亮柱、链接 hover、图标高光），控制视线焦点。
- **文本层次**：
  - 深色底上主文本 `#F8FAFC`（近白），次级文本 `#94A3B8`（冷灰），弱化文本 `#64748B`。
  - 浅色底上主文本 `#0F172A`，次级文本 `#475569`，弱化 `#94A3B8`。
- **功能色克制使用**：成功 `#10B981` 仅用于 ROI 正向数字徽章；危险 `#F43F5E` 仅用于安全合规中的「威胁拦截」一类点缀；禁用霓虹绿、紫粉、萌系配色。

### 1.2 字体

- 主字体 **Inter**（300/400/500/600/700/800/900），全站 UI、正文、标题统一。
- 等宽字体 **JetBrains Mono**（400/500/600）专用于：KPI 数字、Dashboard 指标、代码片段、Agent ID、时间戳，强化「数据感」与工程气质。
- 字号阶梯：Hero 大标题 `clamp(2.5rem,5vw,4rem)` / 段落标题 `2.25rem` / 卡片标题 `1.25rem` / 正文 `1rem` / 数据标签 `0.75rem` 全大写 + tracking。

### 1.3 圆角与阴影

- 卡片圆角 `16px`（`rounded-2xl`），徽章/按钮 `8px`，徽章 chip `999px` 胶囊。
- 深色毛玻璃导航：`backdrop-filter: blur(16px)` + 半透明深蓝底 `rgba(10,26,63,.72)` + 1px 底部分割线 `rgba(56,189,248,.18)`。
- 卡片阴影：浅底卡片 `0 8px 30px rgba(10,26,63,.08)`；hover 升至 `0 18px 50px rgba(30,58,138,.18)`。

### 1.4 间距与栅格

- 容器最大宽度 `1200px`，左右内边距 `24px`（移动端 `16px`）。
- 段落垂直内距 `96px`（移动端 `64px`），段间用 `#E2E8F0` 1px 分割。
- 4 卡能力矩阵：`grid-template-columns: repeat(4,1fr)`，间距 `24px`；移动端单列堆叠。
- Logo wall：`repeat(4,1fr)` 或 `repeat(6,1fr)`，间距 `16px`。

### 1.5 微交互

- 卡片 hover：`translateY(-6px)` 上浮 + 边框由 `#E2E8F0` 过渡到电光蓝 `#38BDF8` + 阴影加深，过渡 `300ms cubic-bezier(.4,0,.2,1)`。
- 主 CTA hover：背景由中蓝 `#1E3A8A` 过渡到电光蓝 `#38BDF8`，轻微 `translateY(-1px)`。
- Dashboard 柱状图：默认展开动画 `height` 由 0 到目标值，`800ms` ease-out，错峰 `100ms`。
- 导航：滚动后增加阴影与模糊度；移动端折叠为汉堡菜单。

## 二、页面结构（7 段式）

1. **Sticky Nav（深色毛玻璃）**：左 logo `◆ NEXUS`；中段导航 `产品 / 方案 / 定价 / 文档`；右 `申请演示` 电光蓝按钮 + `登录` 文本链接。
2. **Hero + Dashboard mockup**：深蓝径向渐变背景 + 网格光斑；左大标题「让企业知识，自动工作」+ 副标题 + 双 CTA（申请演示 / 查看文档）+ 信任条 Logo 缩略墙；右侧 dashboard mockup 卡片（纯 CSS 柱状图 + KPI 数字 + Agent 列表）。
3. **能力矩阵**：4 卡网格 — 智能体编排 / 知识库中枢 / 多源集成 / 审计与权限，每张 Font Awesome 图标 + 标题 + 描述。
4. **集成生态**：8–12 个 Font Awesome 品牌图标 logo wall（Slack/Notion/Drive/Jira/Salesforce/GitHub/Confluence/Teams 等）+ 标题「接入你已有的工具栈」。
5. **安全合规**：深色段 — SOC2 / ISO 27001 / GDPR 徽章卡片（`fa-shield-halved` 等）+ 数据加密 / 私有部署 / SSO 文案。
6. **客户案例 + ROI**：3 个大数字指标（73% 工单自动化 / 4.2x 知识检索速度 / 12 周 ROI 回本）+ 1 条客户评价卡。
7. **CTA + Footer**：深蓝 Banner「开始你的企业 AI 之旅」+ 白色 CTA + 多列页脚（产品 / 方案 / 资源 / 公司）。

## 三、生成指令

- **CDN 依赖**：Tailwind `https://cdn.tailwindcss.com`；Google Fonts `Inter` + `JetBrains Mono`；Font Awesome `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css`。
- **硬约束（8 条）**：
  1. 深蓝主色 `#0A1A3F` 贯穿 Hero / 安全合规 / CTA / 导航底，电光蓝 `#38BDF8` 为唯一强调色，禁用霓虹绿与萌系配色。
  2. 导航为深色毛玻璃（`backdrop-blur` + 半透明深蓝），sticky 吸顶，移动端折叠为汉堡。
  3. Hero 右侧必须包含一个用纯 HTML/CSS 绘制的数据 dashboard mockup：柱状图用 `div` 高度、折线用 SVG，含 KPI 数字与 Agent 列表，禁止外部图表库。
  4. 集成生态段为 logo wall，用 Font Awesome 品牌图标（`fa-slack`/`fa-google-drive`/`fa-jira`/`fa-salesforce`/`fa-github`/`fa-microsoft` 等）占位 8–12 个。
  5. 安全合规段必须展示 SOC2 / ISO 27001 / GDPR 三枚合规徽章卡，配 `fa-shield-halved`、`fa-lock`、`fa-key` 等图标。
  6. ROI 数字使用 `JetBrains Mono` 大字号（`text-5xl`+），三个大数字横向排列，移动端单列。
  7. 所有图片一律用 `https://picsum.photos/seed/<seed>/600/360` 占位，禁止外链真实资产。
  8. 响应式 + 语义化：移动端网格单列；使用 `<header><nav><main><section><footer>`；单文件自包含，仅依赖上述三个 CDN。
- 本模板服务于虚构产品 **NEXUS AI**（企业级 AI Agent 平台），所有文案为虚构叙事，不得出现 lorem ipsum。
