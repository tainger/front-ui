---
name: "极简SaaS风格"
category: "企业应用"
tags: ["毛玻璃", "大圆角", "蓝紫渐变", "微交互"]
complexity: "中级"
colorPalette: ["#2563EB", "#7C3AED", "#F8FAFC", "#0F172A"]
---

# 风格名称：极简SaaS（Minimal SaaS）

## 一、视觉规范

### 1.1 色彩系统
- 主色 Primary：`#2563EB`（亮蓝，CTA、链接、强调）
- 辅助色 Secondary：`#7C3AED`（紫，与主色组成渐变）
- 背景层：`#F8FAFC`（浅）/ `#0F172A`（深，用于 Hero 与 Footer）
- 文本：标题 `#0F172A`，正文 `#475569`，弱化 `#94A3B8`
- **渐变**：`linear-gradient(135deg, #2563EB, #7C3AED)` 用于按钮、Logo、Hero 装饰

### 1.2 字体
- 字体族：`Inter`，回退 `-apple-system, system-ui, sans-serif`
- 字号阶梯：Hero `clamp(40px, 6vw, 64px)` / 标题 `30px` / 副标题 `20px` / 正文 `16px` / 小字 `14px`
- 字重：Hero `800`，标题 `700`，正文 `400-500`，字间距 `-0.02em`（大字号）

### 1.3 圆角与阴影
- 大圆角贯穿全站：卡片 `20px`、按钮 `12px`、输入框 `10px`、头像 `50%`
- 阴影分层：
  - 默认卡片：`0 1px 3px rgba(15,23,42,.06)`
  - 悬浮态：`0 24px 48px -16px rgba(124,58,237,.25)`
- 毛玻璃：`background: rgba(255,255,255,.7); backdrop-filter: blur(20px) saturate(180%)`

### 1.4 间距与栅格
- 容器最大宽度 `1200px`，左右内边距 `32px`
- 区块垂直间距：Hero `120px`，其余 `80px`
- 卡片网格：`repeat(auto-fill, minmax(320px, 1fr))`，gap `24px`

### 1.5 微交互
- 卡片 hover：`translateY(-4px)` + 边框转紫色 + 阴影加深，时长 `.3s cubic-bezier(.2,.8,.2,1)`
- 按钮 hover：渐变 `brightness(1.1)`，按压 `scale(.98)`
- 链接：默认下划线淡出，hover 完全显示

---

## 二、页面结构（5-7 段式）

1. **Sticky Nav**：左 Logo + 中导航 + 右 CTA 按钮（毛玻璃背景）
2. **Hero**：左文案 CTA + 右产品截图 mockup，背景渐变光斑
3. **Features 网格**：3×2 卡片，每张含图标/标题/描述
4. **Showcase 大图**：左图右文，反向交替
5. **Testimonials**：3 列用户评价卡片（头像 + 引文 + 评分）
6. **Pricing 定价**：3 列定价表，中间列高亮（渐变描边）
7. **CTA + Footer**：渐变 Banner + 多列页脚

---

## 三、生成指令

请用 Tailwind CSS（CDN：`https://cdn.tailwindcss.com`）+ Inter 字体生成一个完整的 SaaS 产品官网，要求：

1. **严格遵循上述色彩与圆角规范**，主按钮统一使用蓝紫渐变
2. **导航使用毛玻璃 sticky 效果**
3. **Hero 区使用渐变光斑背景**（`radial-gradient`）
4. **Features 卡片使用大圆角 + hover 上浮**微交互
5. **Pricing 中间方案使用渐变描边**突出
6. **所有图片用 `https://picsum.photos/seed/xxx/600/360` 占位**
7. **响应式**：移动端导航折叠，网格变单列
8. **代码语义化**：使用 `<header><nav><main><section><footer>` 结构
9. **页面自包含**：单个 HTML 文件，无需构建

产品虚构为 "Lumino" —— AI 知识库 SaaS，面向中小团队。
