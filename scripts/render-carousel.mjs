// Render a carousel HTML (sections.slide, 1080x1350) to slide-N.png and carousel.pdf next to it.
// Usage: node scripts/render-carousel.mjs <path/to/carousel.html>
import { loadPlaywright } from './lib-playwright.mjs';
import { resolve, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const file = resolve(process.argv[2]);
const out = dirname(file);
const browser = await loadPlaywright().chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const slides = await page.$$('section.slide');
for (let i = 0; i < slides.length; i++) {
  await slides[i].screenshot({ path: join(out, `slide-${i + 1}.png`) });
}
await page.pdf({ path: join(out, 'carousel.pdf'), width: '1080px', height: '1350px', printBackground: true });
await browser.close();
console.log(`${slides.length} slides + carousel.pdf in ${out}`);
