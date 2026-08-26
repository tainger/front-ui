---
id: "ai-conversation-analytics"
name: "AI会话监控分析风格"
category: "后台·监控"
tags: ["深色observability", "会话详情", "质量评分", "数据可视化"]
complexity: "高级"
colorPalette: ["#0B1120", "#1E293B", "#3B82F6", "#10B981"]
description: "深蓝黑 observability 风 + 会话列表 + 会话详情面板（对话气泡+质量评分+token消耗）+ 评分趋势图的会话监控后台，适合 AI 会话分析、智能体监控、可观测性 dashboard。"
demoUrl: "/templates/ai-conversation-analytics/demo.html"
screenshot: "https://picsum.photos/seed/nexus-obs/600/360"
version: "1.0.0"
updated: "2026-08-26"
---

# 风格名称：AI会话监控分析（NEXUS Observability）

> 面向 AI 智能体运营/管理员的**会话级监控分析后台**：深色 observability 主题、左侧会话列表 + 右侧会话详情（对话气泡 / 质量评分 / token 消耗）+ 评分趋势图与热门 topic 标签云。区别于 tech-dark（终端流）与 ai-coding-agent（IDE）——这是**对话/会话维度的可观测性 dashboard**。

## 一、视觉规范

### 1.1 色彩系统
- 背景 Base：`#0B1120`（深蓝黑，主背景，observability 标准底色）
- 面板 Panel：`#1E293B`（深灰蓝，sidebar/卡片/主区背景）；次面板 `#172033`
- 边框 Border：`#334155`（分隔线、卡片描边、列表分隔）
- 主色 Blue：`#3B82F6`（选中态、agent 气泡边、链接、强调、token bar 起点）
- 成功 Green：`#10B981`（已完成徽章、高评分、token bar 终点、live 状态点）
- 警示 Amber：`#F59E0B`（中等评分、星级、警告标签）
- 错误 Red：`#EF4444`（低评分、错误会话、失败状态）
- 文本：主 `#E2E8F0`，次 `#94A3B8`，弱 `#64748B`

### 1.2 字体
- UI/正文：`Inter`（无衬线，400/500/600/700/800）
- 数据/数字/时间/token：`JetBrains Mono`（等宽，400/500/600）—— observability 数据感
- 字号阶梯：大数字 36px、标题 14-16px、正文 13-14px、数据 10-12px

### 1.3 圆角
- 面板/卡片：`10px`
- 气泡：`14px`（用户右下小圆 `14px 14px 4px 14px`，agent 左下小圆 `14px 14px 14px 4px`）
- 按钮/输入：`8px`，标签/徽章：`6px`，星级圆点：`50%`

### 1.4 布局
- 应用外壳：`240px sidebar + flex-col(56px topbar + 主区)`，全屏填满 1440×900
- 主区两栏：`340px 会话列表 + 1fr 详情面板`，gap 14px
- 详情面板内：固定详情头 + 滚动对话区 + 底部双卡（趋势 / topic）

### 1.5 微交互
- 会话行 hover：底色微亮（`rgba(148,163,184,.05)`）+ 左边框浮现
- 选中会话：`3px` 蓝左边框 + `rgba(59,130,246,.10)` 蓝半透明底
- 刷新按钮 hover：图标 1s 线性旋转
- 实时数据点：`box-shadow` 脉冲（`--green`，2s 无限）
- token bar：蓝→绿线性渐变，宽度按 token 占比

## 二、页面结构（应用外壳 + 主区）

### Sidebar (240px)
- 顶部 logo 行：`◆ NEXUS`（蓝菱形 + 白粗字）+ `obs` 版本小标
- 导航项：概览 / 智能体 / 知识库 / 会话 / **分析(active)** / 设置（active = 蓝底 + 蓝左边框 + 蓝字）
- 底部用户卡：头像 + 用户名 + 角色（管理员）

### Topbar (56px)
- 左：面包屑 `分析 / 会话监控`
- 中（右推）：时间范围选择器（近1小时 / 近24小时 active / 近7天）
- 右：`live` 脉冲点 + 刷新按钮（hover 旋转）+ 头像

### 主区左：会话列表卡（340px）
- 标题行 `会话 (1,284)` + 筛选 icon
- 搜索框（放大镜 icon + placeholder）
- 滚动列表 7 条，每条结构：
  - 头像 picsum + 用户名 + 相对时间
  - agent 名小标签（mono，蓝底蓝字）
  - 摘要一行（"如何申请会员退款？" 等）
  - 底部：评分 `★4.8/5` + token 数 mono
- 第一条选中（蓝左边框 + 蓝底）

### 主区右：会话详情卡（1fr）
- 详情头：返回按钮(移动端) + 用户头像 + 名 + agent 标签 + conv_id/开始时间/持续 + 状态徽章"已完成"(绿)
- 对话区 5 条消息（用户灰气泡靠右 / agent 蓝气泡靠左），每条下方一行（78% 宽）：
  - 质量评分 `★4.8/5` + `tokens: N`(mono) + token 消耗 mini bar（蓝→绿渐变）
- 底部双卡：
  - **评分趋势卡**：mini SVG 折线（近 50 会话平均分，含面积填充 + 末端高亮点）+ 当前分大字 `4.7/5`
  - **热门 topic 卡**：标签云（退款/账户/密码/积分/物流/订单/会员/发票/充值/登录异常/注销账户/邀请奖励，字号 10-16px 不一，色相不一）

## 三、生成指令

请用 Tailwind CSS（CDN）+ Inter + JetBrains Mono 字体生成一个 **AI 智能体会话监控后台**（应用外壳，非营销落地页），硬约束如下：

1. **应用外壳**：fixed 左 sidebar 240px + 顶 topbar 56px + 滚动主区，填满 1440×900 视口，整页不溢出
2. **深色 observability 主题**：`#0B1120` 底 + `#1E293B` 面板 + `#334155` 边框 + `#3B82F6` 蓝强调 + `#10B981` 绿
3. **会话列表可选中**：第一条高亮（蓝左边框 + 蓝底），其余行 hover 有反馈
4. **详情面板对话气泡**：用户消息靠右灰气泡 + agent 消息靠左蓝气泡，圆角方向区分
5. **每条消息带质量评分 + token bar**：评分 `x.x/5`(星级) + `tokens: N`(mono) + 蓝→绿渐变 mini bar
6. **评分趋势用纯 SVG**：近 50 会话平均分折线 + 面积填充 + 当前分大字
7. **热门 topic 标签云**：字号不一(10-16px)、色相不一(蓝/绿/琥珀/灰)
8. **picsum 头像**：会话列表与详情头像均用 `picsum.photos/seed/xxx`
9. **响应式**：移动端(<900px) 隐藏 sidebar、列表全屏、点击切详情、详情含返回按钮
10. 语义化 HTML（`aside/header/main/section/nav`），数据全部用 `.mono` 字体体现 observability 感
11. 单文件自包含，仅 Tailwind / Font Awesome / Google Fonts via CDN

> 虚构产品：**NEXUS Observability** — AI 智能体会话监控与分析平台。
