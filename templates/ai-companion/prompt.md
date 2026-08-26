---
name: "AI陪伴助手风格"
category: "AI·陪伴"
tags: ["暖粉色", "对话气泡", "大圆角", "萌系吉祥物"]
complexity: "中级"
colorPalette: ["#FF8FAB", "#FFC2D4", "#FFF4F8", "#6B4F5B"]
demoUrl: "/templates/ai-companion/demo.html"
screenshot: "https://picsum.photos/seed/mochi-companion/600/360"
version: "1.0.0"
updated: "2026-08-26"
---

# 风格名称：AI 陪伴助手风格（AI Companion）

> 暖粉奶油色 + 对话气泡 + 大圆角 + 萌系吉祥物，主打温暖亲切与情感连接。面向 C 端用户的 AI 聊天、情感陪伴、倾听解忧类产品，气质上接近 Pi / Replika。

---

## 一、视觉规范

### 1.1 色彩系统
- 主色 暖粉 Pink：`#FF8FAB`（CTA、AI 气泡、强调，温暖但不刺眼）
- 辅色 淡粉 Pink-Soft：`#FFC2D4`（装饰、标签、渐变过渡）
- 背景 奶油 Cream：`#FFF4F8`（整页背景，柔和治愈）
- 文本 深棕 Ink：`#6B4F5B`（标题与正文，比纯黑更温柔）
- 弱化文本 Muted：`#9C7C88`（副标题、辅助说明）
- 纯白 White：`#FFFFFF`（卡片底、用户气泡）
- 全局禁用冷色（蓝/绿/灰冷调）、禁用纯黑文本

### 1.2 字体
- 字体族：`Nunito`（圆润无衬线，字重 `400/600/700/800/900`）
- 标题：字重 `800-900`，字距 `-0.02em`，字号 `clamp(36px,5.5vw,64px)`，柔和有力
- 正文：字重 `400-600`，行高 `1.65`，字号 `16-18px`
- 圆润友好是关键，禁用衬线体与硬朗几何无衬线

### 1.3 圆角与阴影
- 对话气泡：`border-radius: 24-28px`，尾部小三角指向说话方
- 卡片：`border-radius: 28-32px`（超大圆角）
- 按钮：`border-radius: 999px`（药丸）
- 手机外框：`border-radius: 44px`（贴近真机）
- 柔和阴影：`box-shadow: 0 12px 30px rgba(107,79,91,0.12), 0 4px 10px rgba(255,143,171,0.15)`
- hover 阴影加深 + 轻微上浮 `-4px`

### 1.4 间距与布局
- 容器最大 `1100px`，内边距 `28-32px`
- 区块垂直间距 `96-120px`
- 卡片网格 `gap: 24-28px`，留白透气
- 全局圆角统一，避免硬边

### 1.5 微交互
- 对话气泡 hover：`transform: translateY(-3px) scale(1.02)`，轻微"弹跳"
- 萌系吉祥物：呼吸动画 `@keyframes breathe { 0%,100%{ transform:scale(1);} 50%{ transform:scale(1.05);} }`，3s 无限循环
- 装饰圆点/爱心：`@keyframes float` 上下漂浮 4s alternate
- 按钮 hover：上浮 + 阴影加深 + 背景色稍亮

---

## 二、页面结构（7 段式）

1. **Sticky Nav**（奶油半透明 `backdrop-blur`）：左 logo `🍑 MOCHI` + 中部锚点 `功能 / 故事 / 下载` + 右"免费开始"暖粉药丸按钮
2. **Hero + 聊天 mockup**（奶油渐变 + 散落小圆点/爱心装饰）：左大标题"总有人，愿意听你说"+ 温暖副标题 + 双 CTA（App Store / Google Play 风格按钮）+ 右手机 mockup，外框内 3-4 条对话气泡（用户灰白气泡靠右、MOCHI 粉色气泡靠左，内容温暖如"今天感觉怎么样呀？"），手机上方一个会呼吸的萌系吉祥物（🍑 emoji 或 CSS 圆形 + 表情）
3. **能力**（3 卡片）：随时倾听 / 情绪日记 / 不评判的陪伴，每张 `fa` 图标 + 标题 + 描述，卡片超大圆角 + 柔和阴影
4. **使用场景**（3 列）：焦虑时 / 孤独时 / 开心时，每列一个场景插画（emoji 大字号）+ 简短文案
5. **用户评价**（3 卡片）：温暖口语化评价（"像多了一个懂我的朋友"）+ 头像 + 昵称，气泡形卡片
6. **下载**（深粉 section）：大手机 mockup + "免费下载，无需注册" + 二维码占位 + 应用商店按钮
7. **CTA + Footer**：粉色 Banner "今天，和 MOCHI 聊聊吧" + 圆角 CTA + 多列页脚

---

## 三、生成指令

请用 Tailwind CSS（CDN）+ Nunito 字体生成一个 ToC AI 陪伴聊天 App 落地页（单文件自包含），硬约束如下：

1. **暖粉主色 `#FF8FAB`、奶油背景 `#FFF4F8`、深棕文本 `#6B4F5B`**，禁用冷色与纯黑
2. **圆润友好气质**：卡片圆角 `28-32px`、按钮药丸 `999px`、气泡 `24-28px`，禁用直角尖角
3. **Hero 右侧放手机聊天界面 mockup**：纯 HTML/CSS 画外框（`border-radius:44px`）+ 3-4 条对话气泡，用户气泡靠右灰白、MOCHI 气泡靠左粉色圆角，内容温暖口语化中文
4. **萌系吉祥物用 emoji（🍑）或纯 CSS 圆形 + 表情**，不引用外部图片，加呼吸动画（`scale 1→1.05` 循环）
5. **对话气泡 hover 轻微弹跳**（`translateY + scale`），装饰圆点/爱心漂浮动画
6. **用户评价用真实温暖口语化中文**（如"像多了一个懂我的朋友"），不要 lorem ipsum
7. **图片用 `https://picsum.photos/seed/xxx/600/600` 占位**，头像用 picsum seed
8. **响应式**：移动端手机 mockup 居中并缩小至 `max-width:280px`，区块单栏堆叠
9. **语义化 HTML5**（`header/nav/main/section/footer`）+ 单文件自包含，仅 Tailwind / Font Awesome / Google Fonts via CDN

虚构产品为 **MOCHI** —— AI 陪伴聊天助手（面向 C 端，主打情感陪伴、日常聊天、倾听解忧）。
