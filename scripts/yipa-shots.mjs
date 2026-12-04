/**
 * 生成 Yipa 上架用的三张移动端截图。
 *
 * Yipa 的作品详情页把截图放在 116×200 的竖条里（约 0.58:1），所以这里按
 * 390×672@2 取景，正好是 780×1344。默认抓线上站点；改稿阶段可以指向
 * `npm run preview` 的地址：
 *
 *   node scripts/yipa-shots.mjs
 *   node scripts/yipa-shots.mjs http://localhost:4321
 *
 * 输出 public/yipa/shot-{1,2,3}.webp；封面直接复用 public/og/home-zh.jpg。
 */
import sharp from 'sharp';
import { chromium } from 'playwright';

const base = (process.argv[2] ?? 'https://willopc.com').replace(/\/$/, '');
const shots = [
  ['/zh/', 'shot-1'],
  ['/zh/notes', 'shot-2'],
  ['/zh/projects', 'shot-3'],
];

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 672 },
  deviceScaleFactor: 2,
  colorScheme: 'light',
  locale: 'zh-CN',
});
const page = await context.newPage();

for (const [path, name] of shots) {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const png = await page.screenshot();
  await sharp(png).webp({ quality: 88 }).toFile(`public/yipa/${name}.webp`);
  console.log(`${name}.webp <- ${base}${path}`);
}

await browser.close();
