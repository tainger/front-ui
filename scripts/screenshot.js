/**
 * 截图脚本 —— 用系统 Chrome (puppeteer-core) 给每个模板的 demo.html 生成真实预览图
 * 用法： node scripts/screenshot.js
 * 输出：templates/<name>/preview.png  (1440x900 hero viewport)
 *
 * 说明：复用本机已安装的 Google Chrome，无需下载 Chromium；
 *      生成的 preview.png 会被 build.js 优先注入到首页卡片，替代 picsum 占位图。
 */
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const TPL_DIR = path.join(ROOT, 'templates');

// macOS 系统 Chrome 路径
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

async function shootAll() {
  if (!fs.existsSync(CHROME_PATH)) {
    console.error(`✗ 未找到系统 Chrome: ${CHROME_PATH}`);
    console.error('  请安装 Google Chrome，或修改本脚本的 CHROME_PATH');
    process.exit(1);
  }

  const dirs = fs.readdirSync(TPL_DIR).filter(d =>
    fs.statSync(path.join(TPL_DIR, d)).isDirectory()
  ).sort();

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  let ok = 0, fail = 0;
  for (const dir of dirs) {
    const demoPath = path.join(TPL_DIR, dir, 'demo.html');
    if (!fs.existsSync(demoPath)) {
      console.log(`✗ ${dir}: 缺少 demo.html, 跳过`);
      fail++;
      continue;
    }
    const outPath = path.join(TPL_DIR, dir, 'preview.png');
    const page = await browser.newPage();
    try {
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
      await page.goto('file://' + demoPath, { waitUntil: 'networkidle0', timeout: 30000 });
      // 等字体加载完 + Tailwind CDN JIT 生效
      await page.evaluate(() => document.fonts && document.fonts.ready);
      await new Promise(r => setTimeout(r, 1000));
      await page.screenshot({ path: outPath, type: 'png' });
      const size = fs.statSync(outPath).size;
      console.log(`✓ ${dir} → preview.png (${Math.round(size / 1024)} KB)`);
      ok++;
    } catch (err) {
      console.log(`✗ ${dir}: ${err.message}`);
      fail++;
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log(`\n完成: ${ok} 成功, ${fail} 失败`);
  if (fail > 0) process.exit(1);
}

shootAll().catch(err => {
  console.error('截图脚本异常:', err);
  process.exit(1);
});
