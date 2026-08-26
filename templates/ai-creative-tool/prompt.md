---
name: "AI图像生成风格"
category: "AI·创作"
tags: ["渐变mesh", "作品网格", "prompt生成", "创意活力"]
complexity: "高级"
colorPalette: ["#8B5CF6", "#EC4899", "#F97316", "#0F0F1A"]
---

# 风格名称：AI图像生成（PRISMA 风格）

## 一、视觉规范

### 1.1 色彩系统
- 背景深紫黑 Base：`#0F0F1A`（深邃画布，主背景）
- 渐变紫 Violet：`#8B5CF6`（主强调，标题、按钮、品牌色）
- 渐变粉 Pink：`#EC4899`（次强调，渐变中段、社区）
- 渐变橙 Orange：`#F97316`（点缀，渐变尾段、活力感）
- 面板色 Panel：`#1A1A2E`（卡片底，比背景略亮）
- 文字：`#F8FAFC`（主）/ `#94A3B8`（次要 muted）
- **渐变 mesh**：`radial-gradient` 三色光斑（紫 20%/粉 80%/橙 50%）叠加在深紫黑上，制造柔和光晕而非网格地平线
- **主渐变**：`linear-gradient(90deg, #8B5CF6, #EC4899, #F97316)` 贯穿标题、按钮、描边

### 1.2 字体
- 标题：`Space Grotesk`（现代几何无衬线），字重 `600-700`
- 正文：`Inter`，字重 `400-500`
- Hero 字号：`clamp(44px, 6vw, 80px)`，字距 `-0.02em`
- prompt 等宽感：可用 `ui-monospace` 或保留 Inter，体现输入感

### 1.3 圆角与阴影
- 作品卡圆角 `12px`，面板卡 `16px`，按钮 `999px`（胶囊）
- **渐变发光阴影**：`box-shadow: 0 20px 50px rgba(139,92,246,0.35), 0 0 0 1px rgba(236,72,153,0.4)`（hover 时增强）
- 卡片底色 `#1A1A2E` + `1px` 半透明描边

### 1.4 间距
- 画廊容器宽 `1320px`，两侧 `32px` 内边距
- 区块垂直间距 `96-128px`
- 作品网格 `gap 20-24px`

### 1.5 微交互
- 作品卡 hover：放大 `1.02` + 上浮 `-6px` + 渐变光晕阴影 + 浮层显示 prompt 与作者
- 标题：渐变流动动画（`background-size:200%` + `@keyframes` 移动）
- 按钮：渐变 `background-position` 流动 + 阴影增强
- 能力卡：渐变描边 hover 增强

---

## 二、页面结构（7段式）

1. **Nav**（sticky 深色半透明）：`✦ PRISMA` logo + 探索/生成/定价/社区 + 「开始创作」渐变按钮
2. **Hero**（mesh-bg 渐变背景）：左大渐变流动标题「把想象，变成画面」+ 副标题 + 「免费开始/看作品」双 CTA；右侧 prompt→image 生成对比卡（上：深色输入框含 prompt "a cyberpunk fox, neon..." + 下方 2×2 生成结果图网格 picsum）
3. **作品画廊**（masonry 网格）：标题「社区精选」+ 8-12 张作品（不同高度，picsum 不同 seed），每张 hover 显示 prompt 浮层 + 作者头像
4. **能力**（3-4 卡片）：文生图 / 风格迁移 / 局部重绘 / 模型自选，每张 fa 图标 + 标题 + 描述，渐变描边
5. **工作流**（3 步）：输入 prompt → 选风格/模型 → 生成并分享，三列含渐变箭头
6. **社区**（深色 section）：热门 prompt 标签云 + 精选创作者头像横排 + 「加入 50 万创作者」大数字
7. **订阅 + CTA + Footer**：三档定价（Free/Pro/Studio 中间高亮渐变）+ 渐变 Banner「今天，创作第一张」+ 多列页脚

---

## 三、生成指令

请用 Tailwind CSS（CDN）+ Space Grotesk + Inter 字体生成一个 AI 图像生成工具官网，要求：

1. **深紫黑 `#0F0F1A` 背景**，紫 `#8B5CF6` + 粉 `#EC4899` + 橙 `#F97316` 渐变 mesh（radial 光斑叠加），现代 AIGC 创意感
2. **Hero 右侧 prompt→image 生成对比卡**：上方深色输入框含英文 prompt 文字，下方 2×2 picsum 结果网格，突出"生成感"
3. **作品画廊用 picsum 图片**（不同 seed，不同高度制造 masonry 感），hover 显示 prompt 浮层 + 作者头像
4. **标题用渐变流动动画**（`@keyframes` + `background-size:200%`），至少一处
5. **能力卡用渐变描边**（mask-composite 或 border-image），hover 增强
6. **响应式**：画廊移动端 2 列，对比卡堆叠，工作流纵向
7. **图片用 `https://picsum.photos/seed/xxx/600/600` 占位**
8. **语义化 HTML**（header/nav/main/section/footer），单文件自包含，仅 CDN
9. **内容真实**（虚构叙事，prompt 文字用英文短句体现 AIGC 感，如 "a cyberpunk fox, neon rain, tokyo alley"）

虚构为 "PRISMA" —— 面向 C 端创作者的 AI 图像生成工具（文生图、风格迁移、社区分享）。
