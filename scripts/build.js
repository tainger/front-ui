/**
 * 构建脚本 —— 遍历 templates 目录，将 meta.json + prompt.md 合并为内联数据
 * 用法： node scripts/build.js
 * 输出：将合并后的数据写入 index.html 的 <script id="template-data"> 标签
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TPL_DIR = path.join(ROOT, 'templates');
const INDEX = path.join(ROOT, 'index.html');

function collect() {
  if (!fs.existsSync(TPL_DIR)) return [];
  return fs.readdirSync(TPL_DIR).filter(dir => {
    return fs.statSync(path.join(TPL_DIR, dir)).isDirectory();
  }).map(dir => {
    const base = path.join(TPL_DIR, dir);
    const metaPath = path.join(base, 'meta.json');
    if (!fs.existsSync(metaPath)) return null;
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    meta.promptUrl = `/templates/${dir}/prompt.md`;
    meta.demoUrl = `/templates/${dir}/demo.html`;
    // 优先使用本地真实截图（由 scripts/screenshot.js 生成），fallback 到 meta.json 的 picsum 占位
    const previewPath = path.join(base, 'preview.png');
    if (fs.existsSync(previewPath)) {
      meta.screenshot = `/templates/${dir}/preview.png`;
    }
    return meta;
  }).filter(Boolean);
}

function build() {
  const templates = collect();
  const data = `window.__TEMPLATES__ = ${JSON.stringify(templates, null, 2)};`;
  let html = fs.readFileSync(INDEX, 'utf8');
  const re = /<script id="template-data">[\s\S]*?<\/script>/;
  if (!re.test(html)) {
    console.error('index.html 中未找到 <script id="template-data"> 标签');
    process.exit(1);
  }
  html = html.replace(re, `<script id="template-data">\n${data}\n</script>`);
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log(`✓ 已注入 ${templates.length} 个模板到 index.html`);
  templates.forEach(t => console.log(`  - ${t.id} : ${t.name}`));
}

build();
