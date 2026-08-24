---
name: "科技暗黑风格"
category: "开发者工具"
tags: ["终端美学", "霓虹绿", "等宽字体", "网格背景", "发光效果"]
complexity: "中级"
colorPalette: ["#00FF9D", "#00D9FF", "#0A0E1A", "#1A1F2E"]
---

# 风格名称：科技暗黑（Tech Dark）

## 一、视觉规范

### 1.1 色彩系统
- 背景 Base：`#0A0E1A`（近黑深蓝，主背景）
- 卡片 Surface：`#1A1F2E`（深灰蓝，比背景略亮一档）
- 主色 Accent：`#00FF9D`（霓虹终端绿，CTA、强调、数字）
- 辅助色 Cyan：`#00D9FF`（青色，次级强调、链接）
- 文本：主 `#E6EDF3`，弱 `#8B949E`，超弱 `#4D5666`
- 警示色：`#FF4D6D`（红，错误/告警）

### 1.2 字体
- 标题/代码：`JetBrains Mono`（等宽，字重 `500-700`）—— 终端感
- 正文：`Inter`（无衬线，字重 `400-500`）
- 字号阶梯：Hero `clamp(44px, 7vw, 80px)` / 标题 `32px` / 正文 `15px` / 代码 `14px`
- 标题字间距：`-0.02em`

### 1.3 装饰元素
- **网格背景**：`background-image: linear-gradient(rgba(0,255,157,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,157,.04) 1px, transparent 1px); background-size: 40px 40px;`
- **发光效果**：`text-shadow: 0 0 20px rgba(0,255,157,.5)`（标题）/ `box-shadow: 0 0 0 1px rgba(0,255,157,.3), 0 0 24px rgba(0,255,157,.15)`（卡片边）
- **扫描线**：可选 `repeating-linear-gradient` 轻微 CRT 效果（opacity 0.03）
- **代码块**：终端样式 `╭─` `╰─` 边框，左侧绿色竖条

### 1.4 圆角与边框
- 圆角偏小：卡片 `8px`、按钮 `6px`、输入框 `4px`（开发者审美，偏硬朗）
- 边框：`1px solid rgba(0,255,157,.15)`，悬浮态 `rgba(0,255,157,.4)` + 发光
- 不要大圆角和柔和阴影

### 1.5 微交互
- 卡片 hover：边框变亮 + 发光 + 顶部出现一道绿色细线扫过
- 按钮 hover：`box-shadow` 发光增强
- 链接：等宽字体下划线虚线 `border-bottom: 1px dashed`
- 数字滚动：统计数字使用 monospace + count-up 动画

---

## 二、页面结构

1. **Nav**：左 logo + 中导航 + 右 `$ install` 终端风格 CTA
2. **Hero**：左文案 + 右代码终端窗口 mockup（含命令行输出）
3. **Log 流**：实时日志条（模拟，静态）展示产品价值
4. **Features 网格**：4 个能力卡，每个含 ASCII/代码片段装饰
5. **代码示例**：完整终端窗口展示产品用法
6. **Stats**：4 个大数字（霓虹绿 monospace）
7. **CTA + Footer**：黑底霓虹 CTA + 极简页脚

---

## 三、生成指令

请用 Tailwind CSS（CDN）+ JetBrains Mono + Inter 字体生成一个开发者基础设施监控产品官网，要求：

1. **整体近黑底 `#0A0E1A`**，霓虹绿 `#00FF9D` 为唯一强调色
2. **网格背景**贯穿全站（40px 网格，超低透明度绿线）
3. **标题与代码用 JetBrains Mono 等宽字体**，关键数字加发光
4. **Hero 右侧放置终端窗口 mockup**，含 `$ ` 提示符与命令输出
5. **卡片 hover 边框发光**（绿色 box-shadow）
6. **图片用 `https://picsum.photos/seed/xxx/600/360` 占位**
7. **响应式**：移动端单栏，终端 mockup 可横向滚动
8. **页面自包含**

虚构为 "SENTINEL" —— 开发者基础设施监控平台。
