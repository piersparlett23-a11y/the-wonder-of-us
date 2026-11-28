// Screenshot the site at desktop (1440px) and mobile (390px) widths.
// Usage:
//   npm run shot                       -> serves this folder locally and shoots it
//   npm run shot -- https://some-url   -> shoots a live or deploy-preview URL
// Output: screenshots/desktop-1440.png, desktop-1440-full.png, mobile-390.png, mobile-390-full.png
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'screenshots');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(root, p);
      if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
      try {
        const body = await readFile(file);
        res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
        res.end(body);
      } catch { res.writeHead(404); res.end('Not found'); }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const target = process.argv[2];
let server;
let url = target;
if (!url) {
  server = await serve();
  url = `http://127.0.0.1:${server.address().port}/`;
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const sizes = [
  { name: 'desktop-1440', width: 1440, height: 900, mobile: false },
  { name: 'mobile-390', width: 390, height: 844, mobile: true },
];
try {
  for (const s of sizes) {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height },
      deviceScaleFactor: s.mobile ? 3 : 1, isMobile: s.mobile, hasTouch: s.mobile });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.evaluate(() => document.fonts.ready);
    // Reveal anything hidden by scroll-triggered animations so full-page shots aren't blank.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
        window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, `${s.name}.png`) });
    await page.screenshot({ path: path.join(outDir, `${s.name}-full.png`), fullPage: true });
    console.log(`saved screenshots/${s.name}.png and ${s.name}-full.png`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server?.close();
}
console.log(`Shot ${url}`);
