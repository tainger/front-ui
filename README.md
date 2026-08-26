# 设计提示词仓库 · 完整技术方案

> 🌐 **在线访问**：<https://front-ui-tau.vercel.app/>

## 一、项目概述

### 1.1 项目目标
构建一个**可视化的设计提示词仓库系统**，以Markdown文件存储风格模板，通过卡片网格展示所有风格，点击卡片可查看完整的Demo网站，后端工程师可一键复制Prompt并生成同类网站。解决后端工程师在全栈开发过程中，在ui设计阶段，需要根据需求选择合适的风格模板，而这些模板通常存储在Markdown文件中，需要手动复制粘贴到代码中。

### 1.2 技术选型原则
- **零依赖**：纯静态HTML/CSS/JS，无需构建工具
- **低成本**：完全免费部署在Vercel
- **可扩展**：新增风格只需添加文件夹
- **AI友好**：Markdown格式便于大模型读取

---

## 二、技术架构

### 2.1 整体架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                         用户浏览器                              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Vercel CDN 边缘网络                        │
│                    (全球加速 + 自动SSL)                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    GitHub 仓库 (源码托管)                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  /templates/                                           │   │
│  │    ├── minimal-saas/                                   │   │
│  │    │   ├── prompt.md    ← 风格描述（核心资产）          │   │
│  │    │   ├── demo.html    ← 完整Demo网站                 │   │
│  │    │   └── meta.json    ← 元数据                       │   │
│  │    └── ...                                             │   │
│  │  /index.html             ← 首页卡片网格                 │   │
│  │  /_shared/               ← 公共资源                     │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 数据流向

```
1. 构建时（本地）
   meta.json + prompt.md → 静态HTML渲染 → 首页卡片
   
2. 运行时（浏览器）
   用户访问 → 加载index.html → JS读取内嵌数据 → 渲染卡片
   
3. 点击卡片
   跳转到 /templates/xxx/demo.html → 展示完整网站
   
4. 复制Prompt
   JS读取对应prompt.md内容 → 复制到剪贴板
```

---

## 三、核心技术实现

### 3.1 数据层设计

#### meta.json 元数据规范
```json
{
  "id": "minimal-saas",
  "name": "极简SaaS风格",
  "category": "企业应用",
  "tags": ["毛玻璃", "大圆角", "蓝紫渐变"],
  "complexity": "中级",
  "colorPalette": ["#2563EB", "#7C3AED", "#F8FAFC"],
  "description": "适合产品官网、工具类应用",
  "demoUrl": "/templates/minimal-saas/demo.html",
  "screenshot": "https://picsum.photos/seed/saas/600/360",
  "version": "1.2.0",
  "updated": "2026-08-24"
}
```

#### prompt.md 结构规范
```markdown
---
name: "极简SaaS风格"
category: "企业应用"
tags: ["毛玻璃", "大圆角"]
---

# 风格名称：极简SaaS

## 视觉规范
...

## 生成指令
...
```

### 3.2 前端渲染引擎

#### 核心功能模块
```javascript
// 1. 数据加载
const templates = []; // 所有meta.json合并

// 2. 卡片渲染
function renderCards(filter) {
  // 根据分类/搜索过滤 → 生成HTML卡片
}

// 3. 搜索/筛选
function filterTemplates(query, category) {
  // 实时过滤卡片
}

// 4. Prompt复制
function copyPrompt(templateId) {
  // 读取对应prompt.md → 复制到剪贴板
}

// 5. 弹窗详情
function showDetail(templateId) {
  // 展示完整prompt内容 + 预览链接
}
```

### 3.3 构建优化策略

由于是纯静态方案，需要在**本地构建时**生成数据：

#### 方案A：构建脚本（推荐）
```bash
# scripts/build.js —— 注入模板数据到 index.html
node scripts/build.js

# scripts/screenshot.js —— 用系统 Chrome 给每个模板生成真实预览图
# 首次需安装：npm install
npm run screenshot
# 生成的 preview.png 会被 build.js 优先注入，替代 picsum 占位图
```

```javascript
// build.js - 遍历templates目录生成数据
const fs = require('fs');
const path = require('path');

const templates = [];
const baseDir = './templates';

fs.readdirSync(baseDir).forEach(dir => {
  const metaPath = path.join(baseDir, dir, 'meta.json');
  if (fs.existsSync(metaPath)) {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    const promptPath = path.join(baseDir, dir, 'prompt.md');
    meta.prompt = fs.readFileSync(promptPath, 'utf8');
    templates.push(meta);
  }
});

// 写入 index.html 的 data 部分
```

#### 方案B：内联数据（简单版）
直接在 `index.html` 的 `<script>` 中维护所有模板数据，适合模板数量 < 50 个。

---

## 四、Demo网站生成方案

### 4.1 每个风格的demo.html规范

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <!-- 1. 基础Meta -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>极简SaaS · 风格Demo</title>
    
    <!-- 2. 外部依赖（CDN） -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
    
    <!-- 3. 风格特定CSS -->
    <style>
        :root {
            --primary: #2563EB;
            --secondary: #7C3AED;
            /* ... 从prompt.md提取的变量 */
        }
        /* 该风格专属样式 */
    </style>
</head>
<body>
    <!-- 4. 完整的5-7段式页面 -->
    <nav>...</nav>
    <section class="hero">...</section>
    <section class="features">...</section>
    <section class="testimonials">...</section>
    <footer>...</footer>
    
    <!-- 5. 交互脚本（可选） -->
    <script>
        // 简单的交互效果
    </script>
</body>
</html>
```

### 4.2 Demo生成工作流（后端工程师）

```bash
# 1. 复制现有模板
cp -r templates/minimal-saas templates/my-new-style

# 2. 修改 meta.json 和 prompt.md
vim templates/my-new-style/meta.json
vim templates/my-new-style/prompt.md

# 3. 用AI生成demo.html（通过复制prompt.md内容）
# 在Cursor中：@prompt.md 生成一个完整页面

# 4. 本地预览
open templates/my-new-style/demo.html

# 5. 提交部署
git add .
git commit -m "新增XX风格模板"
git push
```

---

## 五、Vercel部署方案

### 5.1 部署配置

#### vercel.json
```json
{
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [
    {
      "source": "/templates/(.*)/demo.html",
      "destination": "/templates/$1/demo.html"
    },
    {
      "source": "/templates/(.*)/prompt.md",
      "destination": "/templates/$1/prompt.md"
    }
  ],
  "headers": [
    {
      "source": "/(.*).md",
      "headers": [
        { "key": "Content-Type", "value": "text/markdown; charset=utf-8" }
      ]
    },
    {
      "source": "/templates/(.*)/demo.html",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=3600" }
      ]
    }
  ]
}
```

### 5.2 部署流程

```bash
# 1. 安装Vercel CLI
npm i -g vercel

# 2. 登录
vercel login

# 3. 部署
vercel --prod

# 4. 或者使用GitHub集成（推荐）
# 在Vercel Dashboard中导入GitHub仓库
# 每次push自动部署
```

### 5.3 域名配置（可选）

```bash
# 自定义域名
vercel domains add your-domain.com

# DNS配置（在域名提供商处）
# CNAME: cname.vercel-dns.com
```

---

## 六、开发工作流

### 6.1 目录初始化

```bash
# 项目结构
design-prompt-repo/
├── index.html
├── vercel.json
├── README.md
├── templates/
│   └── minimal-saas/
│       ├── meta.json
│       ├── prompt.md
│       └── demo.html
├── _shared/
│   ├── base.css
│   └── scripts/
│       └── render.js
└── scripts/
    └── build.js
```

### 6.2 新增风格流程

```bash
# 1. 创建模板目录
mkdir -p templates/my-style

# 2. 创建三个核心文件
touch templates/my-style/{meta.json,prompt.md,demo.html}

# 3. 填充meta.json
cat > templates/my-style/meta.json << EOF
{
  "id": "my-style",
  "name": "我的风格",
  "category": "分类",
  "tags": ["标签1", "标签2"],
  "complexity": "入门",
  "colorPalette": ["#000", "#fff"],
  "description": "简短描述",
  "demoUrl": "/templates/my-style/demo.html",
  "screenshot": "https://picsum.photos/seed/my/600/360"
}
EOF

# 4. 编写prompt.md（参考已有模板）

# 5. 用AI生成demo.html

# 6. 本地预览
python3 -m http.server 8000
# 访问 http://localhost:8000

# 7. 提交
git add templates/my-style
git commit -m "feat: 新增我的风格模板"
git push
```

---

## 七、性能优化策略

### 7.1 加载优化
```html
<!-- 1. 懒加载图片 -->
<img loading="lazy" src="..." alt="..." />

<!-- 2. CDN加速（已使用） -->
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://fonts.googleapis.com" rel="preconnect" />

<!-- 3. 预加载关键资源 -->
<link rel="preconnect" href="https://cdn.tailwindcss.com" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
```

### 7.2 SEO优化
```html
<!-- 1. 语义化HTML -->
<header><nav>...</nav></header>
<main><section>...</section></main>
<footer>...</footer>

<!-- 2. Open Graph -->
<meta property="og:title" content="设计提示词仓库" />
<meta property="og:description" content="收集20+设计风格模板" />
<meta property="og:url" content="https://your-domain.com" />

<!-- 3. 结构化数据 -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Collection",
  "name": "设计提示词仓库",
  "description": "设计风格模板集合"
}
</script>
```

---

## 八、维护与扩展

### 8.1 模板质量检查清单
- [ ] meta.json 所有字段完整
- [ ] prompt.md 包含视觉规范和生成指令
- [ ] demo.html 可正常打开且响应式
- [ ] 已运行 `npm run screenshot` 生成 preview.png 真实截图
- [ ] 颜色搭配符合该风格特征
- [ ] 代码通过 W3C 验证

### 8.2 未来扩展方向
1. **版本管理**：记录每个模板的更新历史
2. **收藏功能**：用户收藏喜欢的风格
3. **AI对话**：在详情页直接与AI交互生成
4. **多语言**：prompt.md 支持中英文

---

## 九、成本估算

| 项目 | 费用 | 说明 |
|------|------|------|
| Vercel托管 | $0 | Hobby计划完全免费 |
| GitHub仓库 | $0 | 公有仓库免费 |
| CDN加速 | $0 | Vercel内置 |
| 域名 | $10-15/年 | 可选 |
| **总计** | **$0/年** | 不含域名 |

---

## 十、总结

### 核心优势
✅ **零成本部署**：Vercel免费托管  
✅ **纯静态**：无需服务器，加载飞快  
✅ **Markdown驱动**：AI友好，版本可控  
✅ **即开即用**：每个模板自带Demo网站  
✅ **易于扩展**：新增风格只需添加文件夹  

### 交付物清单
1. ✅ 完整的仓库目录结构
2. ✅ 首页卡片网格（HTML+CSS+JS）
3. ✅ 3-5个风格模板（含prompt.md + demo.html）
4. ✅ Vercel部署配置
5. ✅ 开发文档（README.md）

---

**这个方案可以立即启动，我已经准备好帮你生成第一个完整的风格模板（极简SaaS）的代码，需要我现在生成吗？** 🚀