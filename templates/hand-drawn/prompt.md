---
name: "手绘插画风"
category: "教育生活"
tags: ["手绘涂鸦", "圆润边框", "暖色系", "插画装饰", "马克笔感"]
complexity: "入门"
colorPalette: ["#FFF8F0", "#E07856", "#E8B84B", "#7BA05B", "#3D2817"]
---

# 风格名称：手绘插画（Hand-Drawn）

## 一、视觉规范

### 1.1 色彩系统
- 背景纸色 Paper：`#FFF8F0`（暖米白，模仿手工纸）
- 主色 Terracotta：`#E07856`（赤陶橙，CTA、标题强调）
- 辅助色 Mustard：`#E8B84B`（芥末黄，高亮、装饰）
- 第三色 Sage：`#7BA05B`（鼠尾草绿，成功/标签）
- 墨色 Ink：`#3D2817`（深棕，正文与边框，**禁用纯黑 #000**）

### 1.2 字体
- 标题：`Patrick Hand` 或 `Caveat`（手写体，字重 `400`，本身就足够"厚"）
- 正文：`Nunito`（圆润无衬线，字重 `400-700`）
- 装饰大字：`Caveat` 字重 `700`，字号 `clamp(40px, 6vw, 64px)`
- 字间距：标题 `0.01em`（略松，手写感）

### 1.3 边框与圆角
- **手绘边框**：使用 SVG `stroke-dasharray` 或 `border-radius` 不规则值（如 `255px 15px 225px 15px/15px 225px 15px 255px`）模拟手绘抖动
- 边框颜色：`#3D2817`，宽度 `2-3px`
- 圆角：偏大且不规则，`20-30px`，可用伪元素让边框"歪一点"
- 卡片可微旋转 `-1deg ~ 1deg`，像贴在纸上的便签

### 1.4 装饰元素
- **涂鸦 SVG**：星星、箭头、波浪线、下划线高亮、对话气泡 —— 全部用 `stroke: #3D2817; stroke-width: 2.5; fill: none; stroke-linecap: round`
- **马克笔高亮**：文字背后加 `background: linear-gradient(180deg, transparent 60%, #E8B84B 60%)` 模拟荧光笔涂抹
- **便利贴**：纯色块卡片 + 轻微旋转 + 手绘边框
- **手绘箭头**：引导视线，指向 CTA

### 1.5 间距与布局
- 容器最大 `1180px`，内边距 `32px`
- 区块间距 `96px`，比 editorial 紧凑但保持呼吸
- 网格不严格对齐，允许 1-2deg 倾斜增加活力

### 1.6 微交互
- 卡片 hover：旋转回正 `rotate(0)` + 轻微上浮
- 按钮：手绘下划线动效，hover 时下划线"重画"一次
- 装饰元素轻微摆动（CSS `@keyframes wiggle` 2s infinite alternate）

---

## 二、页面结构

1. **Nav**：左 logo + 右导航，手绘下划线
2. **Hero**：大手写标题 + 涂鸦装饰 + 右侧插画卡 + 手绘箭头指向 CTA
3. **Features**：3-4 个便利贴卡片，错落倾斜，每张含小涂鸦
4. **How it works**：3 步骤，手绘连接线 + 编号圆圈
5. **Testimonials**：2-3 张对话气泡样式评价
6. **CTA**：大色块 + 手绘 "Join us!" 大字
7. **Footer**：极简，手绘签名感

---

## 三、生成指令

请用 Tailwind CSS（CDN）+ Patrick Hand + Nunito 字体生成一个创意学习社区官网，要求：

1. **暖米底 `#FFF8F0`**，禁用纯黑，用 `#3D2817` 深棕
2. **标题用 Patrick Hand 手写体**，关键句用马克笔高亮效果
3. **卡片使用不规则圆角**（如 `255px 15px 225px 15px/15px 225px 15px 255px`）模拟手绘
4. **卡片轻微旋转**（-1deg ~ 1deg），hover 回正
5. **使用 SVG 涂鸦装饰**：星星、波浪下划线、箭头、对话气泡
6. **图片用 `https://picsum.photos/seed/xxx/600/600` 占位**
7. **响应式**：移动端取消旋转
8. **页面自包含**

虚构为 "DOODLELAB" —— 创意学习社区，让人放下完美主义，动手做东西。
