---
name: "复古蒸汽波风格"
category: "潮流文化"
tags: ["霓虹", "网格地平线", "故障艺术", "80s复古", "粉紫渐变"]
complexity: "中级"
colorPalette: ["#FF71CE", "#01CDFE", "#B967FF", "#05FFA1", "#1A0033"]
---

# 风格名称：复古蒸汽波（Vaporwave）

## 一、视觉规范

### 1.1 色彩系统
- 背景深紫 Base：`#1A0033`（深夜紫，主背景）
- 霓虹粉 Pink：`#FF71CE`（主强调，标题、按钮）
- 霓虹青 Cyan：`#01CDFE`（次强调，链接、边框）
- 霓虹紫 Purple：`#B967FF`（渐变中间色）
- 霓虹绿 Green：`#05FFA1`（少量点缀，成功）
- **渐变**：`linear-gradient(90deg, #FF71CE, #B967FF, #01CDFE)` 贯穿标题与按钮

### 1.2 字体
- 标题：`Orbitron`（复古未来无衬线，字重 `700-900`）或 `Press Start 2P`（像素，仅小尺寸）
- 正文：`Inter` 字重 `400-500`
- 装饰日文：可用 `Noto Sans JP` 的片假名作为装饰（アエステティク）
- 标题字号：Hero `clamp(56px,9vw,120px)`，字距 `0.04em`（略松）

### 1.3 标志性元素（必备）
- **网格地平线**：CSS perspective 透视网格地板（粉/青线），向远处消失
- **太阳渐变**：半圆 + 横条切割（粉→橙→黄），常放 Hero 底部
- **故障字效 glitch**：标题用 `text-shadow` 双色错位 + 可选 `@keyframes` 抖动
- **扫描线**：`repeating-linear-gradient` CRT 覆盖层（opacity 0.05）
- **霓虹发光**：`text-shadow: 0 0 10px #FF71CE, 0 0 20px #FF71CE`

### 1.4 圆角与边框
- 圆角偏小：卡片 `4px`、按钮 `2px`（复古硬朗，呼应 80s 像素感）
- 边框：`1px solid` 霓虹色 + `box-shadow` 发光
- 避免大圆角和柔和阴影

### 1.5 微交互
- 卡片 hover：霓虹边框发光增强 + 轻微上浮
- 按钮：渐变流动 `background-size: 200%` + `background-position` 动画
- 标题：可选 glitch 抖动（hover 触发或常驻 2s 间隔）

---

## 二、页面结构

1. **Nav**：透明 + 网格背景，logo 像素感
2. **Hero**：超大 glitch 标题 + 太阳渐变 + 透视网格地平线 + 日文装饰
3. **Releases**：6 张专辑卡，霓虹边框 + 发光
4. **Aesthetic**：关于段落，宣言式文字
5. **Artists**：3-4 位艺人卡
6. **Newsletter CTA**：霓虹输入框 + 渐变按钮
7. **Footer**：极简，日文 + 版权

---

## 三、生成指令

请用 Tailwind CSS（CDN）+ Orbitron + Inter 字体生成一个合成器/蒸汽波音乐厂牌官网，要求：

1. **深紫底 `#1A0033`，霓虹粉/青/紫为强调**
2. **Hero 必须有透视网格地平线**（CSS perspective + 网格线）
3. **Hero 底部放太阳渐变**（半圆 + 横条切割，粉→橙→黄）
4. **标题用 Orbitron + 霓虹发光 text-shadow**
5. **专辑卡 hover 霓虹边框发光**
6. **整体覆盖一层 CRT 扫描线**（超低透明度）
7. **可加少量日文片假名作装饰**（如 アエステティク / 未来）
8. **图片用 `https://picsum.photos/seed/xxx/600/600` 占位**
9. **响应式**：移动端网格简化
10. **页面自包含**

虚构为 "NEON DREAMS" —— 蒸汽波/合成器音乐厂牌。
