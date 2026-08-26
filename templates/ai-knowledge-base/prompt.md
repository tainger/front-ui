---
name: AI知识库管理风格
category: 后台·知识库
tags:
  - 文档管理
  - 文件夹树
  - 上传拖拽
  - 向量化进度
complexity: 高级
colorPalette:
  - "#FAFAF7"
  - "#FFFFFF"
  - "#10B981"
  - "#E5E7EB"
description: "米白文档管理风 + 文件夹树 + 上传拖拽区 + 文档表格 + 向量化进度条的后台知识库风格，适合 AI 知识库、文档管理、RAG 数据源管理后台。"
demoUrl: "/templates/ai-knowledge-base/demo.html"
screenshot: "https://picsum.photos/seed/nexus-kb/600/360"
version: "1.0.0"
updated: "2026-08-26"
---

# AI 知识库管理后台风格 · 设计提示词

> 本模板面向 AI 智能体的后台知识库管理页（管理员上传 / 管理文档、查看向量化进度与集成源），以「米白文档管理风 + 文件夹树 + 拖拽上传 + 文档表格 + 向量化进度条」构建克制、信息密集、可操作的后台气质，刻意区别于深蓝企业落地页（ai-agent-enterprise）与营销 Hero 风格。这是后台 APP 页，不是营销页：必须以「应用外壳（固定侧栏 + 顶栏 + 滚动主区）」呈现，整体填满 1440×900 视口。

## 一、视觉规范

### 1.1 色彩系统

采用「米白文档管理」四层配色，强调点由单一翠绿驱动：

- **米白底 `#FAFAF7`**：全局应用底色（主区背景、侧栏背景），传递「文档/纸张」的克制与可读。
- **白面板 `#FFFFFF`**：所有卡片、面板、表格、侧栏内卡、顶栏底，作为内容承载面。
- **翠绿 `#10B981`**：唯一强调色（激活导航绿底、上传主按钮、已索引徽章、连接成功绿点、进度条填充、active 树项底），控制视线焦点。
- **边框 `#E5E7EB`**：全站 1px 分割线（卡片边、表格行分割、侧栏右边、拖拽虚线、徽章描边）。
- **文本层次**：
  - 主文本 `#1F2937`（深石板灰），次级文本 `#6B7280`（中灰），弱化文本 `#9CA3AF`（浅灰）。
- **功能色克制使用**：
  - 已索引 / 成功 → 翠绿 `#10B981`（背景 `#ECFDF5`）。
  - 处理中 / 进行中 → 琥珀 `#F59E0B`（背景 `#FFFBEB`）。
  - 失败 / 错误 → 红 `#EF4444`（背景 `#FEF2F2`）。
  - 禁用霓虹紫、深蓝、营销渐变。

### 1.2 字体

- 主字体 **Inter**（400/500/600/700/800），全站 UI、表格、徽章、树项统一。
- 等宽字体 **JetBrains Mono**（400/500）专用于：向量数、文件大小、时间戳、数字徽章计数，强化「数据/工程」感。
- 字号阶梯：页面主标题 `1.25rem` / 卡片标题 `1rem` / 表头 `0.75rem` 全大写 + tracking / 正文 `0.875rem`（后台常规 14px 基线）/ 标签 `0.6875rem`。

### 1.3 圆角与阴影

- 卡片圆角 `10px`（`rounded-[10px]`），徽章/按钮 `6px`，状态徽章 chip `999px` 胶囊。
- 侧栏内卡圆角 `8px`，顶栏无圆角（吸顶条）。
- 卡片阴影：极柔和 `0 1px 2px rgba(17,24,39,.04), 0 1px 3px rgba(17,24,39,.06)`；hover 升至 `0 4px 12px rgba(17,24,39,.08)`，过渡 `200ms ease-out`。

### 1.4 布局

- **应用外壳**：`html,body{height:100%}`，`body` flex-row → 左侧栏 `240px` 固定 + 右 flex-col（顶栏 `64px` 固定 + 主区 `flex-1 overflow-y-auto`），整体填满 1440×900 视口，无外层滚动。
- **侧栏 `240px`**：白底 + 右边 1px `#E5E7EB` 分割；logo 顶部 + 导航主区 + 底部用户卡。
- **顶栏 `64px`**：白底 + 底边 1px 分割；左面包屑、中搜索框、右上传按钮 + 头像。
- **主区 `p-6`**：左右两栏 `grid-template-columns: 260px 1fr`，间距 `24px`。
  - 左 `260px`：文件夹树卡（粘性 `sticky top-6`）。
  - 右 `1fr`：拖拽上传区 → 集成源卡行 → 文档表格卡（含处理中进度行）。
- **响应式**：`<1024px` 时左侧栏收为图标列 / 折叠汉堡；`<768px` 时文件夹树隐藏（按钮唤出抽屉），主区单列堆叠。

### 1.5 微交互

- **文件夹树展开**：点击父项 toggle `fa-chevron-right` 旋转 90° → `fa-chevron-down`，子项 `max-height` 0→auto 过渡 `200ms ease`；active 项绿底 `#ECFDF5` + 左 2px 绿条。
- **行 hover**：表格行 hover 背景 `#F9FAFB`；树项 hover 背景 `#F3F4F6`。
- **拖拽上传区**：默认虚线 `#D1D5DB` `2px dashed`；hover 时虚线变翠绿 `#10B981` + 背景 `#ECFDF5` + 图标轻微 `scale(1.05)`。
- **进度条动画**：填充宽度 `width` 过渡 `800ms ease-out`，叠加 `@keyframes` 流光（`::after` 白色 20% 渐变条横向移动 1.2s infinite）。
- **状态徽章**：胶囊 `inline-flex` + 图标 + 文案，背景为功能色 soft 态，hover 不变色（信息态）。

## 二、页面结构（应用外壳 + 主区）

整体为 **APP SHELL**（非营销页），填满 1440×900 视口：

1. **左侧栏 `240px`**（白底 + 右分割）：
   - 顶部 logo `◆ NEXUS` + 副标 `Knowledge`。
   - 导航（图标 + 文案，hover 灰底，active 绿底 + 绿左边条 + 绿字）：
     - 概览 `fa-house`
     - 智能体 `fa-robot`
     - **知识库** `fa-book-bookmark`（**active**）
     - 会话 `fa-comments`
     - 分析 `fa-chart-line`
     - 设置 `fa-gear`
   - 底部用户卡：头像 + 名 `李明` + 角色 `管理员` + `fa-ellipsis`。

2. **顶栏 `64px`**（白底 + 底分割）：
   - 左：面包屑 `知识库 / 全部文档`（`/` 灰，当前页深字 + `fa-chevron-right` 分隔）。
   - 中：搜索框 `fa-magnifying-glass` + placeholder「搜索文档名、标签…」。
   - 右：`+ 上传文档` 翠绿主按钮 + `fa-bell` 通知（带红点）+ 圆头像。

3. **主区 `p-6`**（米白底 + 滚动），左右两栏 `grid 260px / 1fr`：

   **3.1 左：文件夹树卡**（白底圆角 `10px`）：
   - 标题行「文件夹」+ 右 `fa-folder-plus`。
   - 树项（图标 + 文案 + 右数量徽章）：
     - 全部文档 `fa-folder` `24`
     - 产品文档 `fa-folder` `12`（**展开**，含子项：产品手册 v3、API 参考、用户指南）
     - FAQ `fa-folder` `5`
     - 政策 `fa-folder` `3`
     - 已归档 `fa-folder` `3` + 灰弱化
   - active 项绿底 + 绿左条；子项缩进 `ml-6` + `fa-file` 图标。

   **3.2 右内容区**（自上而下）：

   - **拖拽上传区**：虚线 `2px dashed` 大区域，居中 `fa-cloud-arrow-up` 大图标 + 主标「拖拽文件至此或点击上传」+ 副标「支持 PDF / DOCX / MD / TXT，单文件 ≤ 50MB」+ 隐藏 `<input type="file">` 链接。hover 加深为绿。

   - **集成源卡行**：3 张小卡 `grid 3`：
     - Notion（`fa-solid fa-cube` 或品牌色块）+ 名称 + 「已连接」绿点 + 「128 篇」
     - Confluence + 名称 + 「已连接」绿点 + 「64 篇」
     - Google Drive + 名称 + 「已连接」绿点 + 「312 篇」
     - 每卡右 `fa-ellipsis-vertical`。

   - **文档表格卡**（白底圆角）：
     - 标题行「全部文档 (24)」+ 右工具 `fa-filter` / `fa-arrow-up-wide-short` / `fa-ellipsis`。
     - 表头（`#` 灰小字 + tracking）：文件名 / 类型 / 状态 / 向量数 / 大小 / 更新。
     - 6 行数据（类型图标 `fa-file-pdf` 红 / `fa-file-word` 蓝 / `fa-file-lines` 灰 / `fa-file` 默认）：
       1. 产品手册 v3.pdf · PDF · **已索引**绿 · 1,842 · 2.4MB · 2 小时前
       2. 退款政策.docx · DOCX · **处理中**橙 + 内嵌进度条 68% · — · 1.1MB · 32 分钟前（**展开行**，下方显示向量化进度条 + 动画）
       3. 常见问题.md · MD · **已索引**绿 · 320 · 84KB · 昨天
       4. API 参考手册.pdf · PDF · **已索引**绿 · 2,104 · 5.8MB · 3 天前
       5. 隐私协议.txt · TXT · **失败**红 + `fa-rotate-right` 重试 · — · 12KB · 5 天前
       6. 用户指南.pdf · PDF · **处理中**橙 + 进度条 24% · — · 3.2MB · 刚刚
     - 行 hover 浅灰；处理中行展开显示「向量化中 68% · 预计 2 分钟」+ 动画进度条；失败行展开显示「解析失败：编码异常」+ 重试按钮。

## 三、生成指令

- **CDN 依赖**：Tailwind `https://cdn.tailwindcss.com`；Google Fonts `Inter`（+ `JetBrains Mono`）；Font Awesome `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css`。**仅此三项 CDN，无其他外部依赖。**
- **硬约束（9 条）**：
  1. **APP SHELL**：单页应用外壳，左固定侧栏 `240px` + 右 flex-col（顶栏 `64px` + 主区 `flex-1 overflow-y-auto`），`html,body{height:100%}`，整体填满 1440×900 视口，无外层滚动；**禁止**做成营销落地页。
  2. **文件夹树可展开**：至少一个父项（产品文档）默认展开显示子项；点击 toggle 切换 `fa-chevron-right` → `fa-chevron-down`，子项 `max-height` 过渡；active 项绿底 + 绿左条。
  3. **拖拽上传区虚线边框**：`2px dashed #D1D5DB`，hover 时虚线转翠绿 `#10B981` + 背景转 `#ECFDF5` + 图标 `scale(1.05)`；含支持格式小字（pdf/docx/md/txt）。
  4. **状态徽章三色**：已索引绿（`#10B981` + `#ECFDF5` 底）/ 处理中橙（`#F59E0B` + `#FFFBEB` 底）/ 失败红（`#EF4444` + `#FEF2F2` 底），统一胶囊 `inline-flex` + 图标 + 文案。
  5. **进度条动画**：用 CSS `transition: width 800ms ease-out` + `@keyframes` 流光（`::after` 20% 白渐变条 1.2s infinite 横向移动）；至少一行处理中（68%）展开显示进度。
  6. **picsum 占位**：所有图片（头像、集成 logo、缩略图）一律用 `https://picsum.photos/seed/<seed>/<w>/<h>`，禁止外链真实资产。
  7. **响应式移动端树收起**：`<768px` 文件夹树隐藏（顶部按钮唤出抽屉），侧栏收为图标列，主区单列堆叠；拖拽区与集成卡纵向堆叠。
  8. **语义化 + 单文件自包含**：使用 `<aside>`（侧栏）/ `<header>`（顶栏）/ `<main>`（主区）/ `<nav>`（导航）/ `<section>`（卡片）/ `<table>`；单个 `.html` 文件，内联 `<style>` 与 `<script>`，仅依赖上述三个 CDN。
  9. **内容真实**：文档名、文件夹、集成源、数字、时间均为虚构但合理（如「产品手册 v3.pdf / 退款政策.docx / 常见问题.md / API 参考手册.pdf / 隐私协议.txt / 用户指南.pdf」），**禁止 lorem ipsum**。
- 本模板服务于虚构产品 **NEXUS Knowledge**（AI 智能体知识库管理后台），所有文案、文档名、数据为虚构叙事，仅作设计演示。
