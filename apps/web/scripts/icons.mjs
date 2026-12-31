// Renders the app icons (run by hand: `pnpm --filter @arabic/web icons`; the PNGs are committed).
// The master is the "C · Souk" icon: a saffron rounded square, a turquoise and a pomegranate tile,
// and a plum ع in Reem Kufi. A headless Chromium draws it, because the glyph comes from a web font.
// The font is fetched from Google Fonts here at generation time only; the app never loads it.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons');

const SAFFRON = '#f3a712';
const TURQUOISE = '#0f7c7a';
const POMEGRANATE = '#c2362f';
const INK = '#2b1630';
const glyph = (y, size) =>
  `<text x="49" y="${y}" text-anchor="middle" font-family="Reem Kufi" font-weight="600" font-size="${size}" fill="${INK}">ع</text>`;

// "any" icons keep the rounded corners (transparent outside them).
const any = `<rect width="100" height="100" rx="24" fill="${SAFFRON}"/>
  <rect x="62" y="10" width="28" height="28" rx="6" fill="${TURQUOISE}"/>
  <rect x="10" y="66" width="22" height="22" rx="6" fill="${POMEGRANATE}"/>${glyph(56.6, 84)}`;

// Maskable icons are cropped by the launcher into a circle, a squircle or a square. Everything
// that matters stays inside the central 80% (a circle of radius 40), on a full-bleed background.
const maskable = `<rect width="100" height="100" fill="${SAFFRON}"/>${glyph(57, 90)}`;

const jobs = [
  ['icon-192.png', 192, any, true],
  ['icon-512.png', 512, any, true],
  ['icon-maskable-512.png', 512, maskable, false],
  ['apple-touch-icon.png', 180, `<rect width="100" height="100" fill="${SAFFRON}"/>${any.replace(/^<rect[^>]*>/, '')}`, false],
];

const page = await (await chromium.launch()).newPage();
await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@600&display=block"><body></body>`);
await page.evaluate(() => document.fonts.load('600 54px "Reem Kufi"', 'ع'));
await page.waitForFunction(() => document.fonts.check('600 54px "Reem Kufi"', 'ع'));

await mkdir(out, { recursive: true });
for (const [name, size, body, transparent] of jobs) {
  await page.setViewportSize({ width: size, height: size });
  await page.evaluate(
    ([s, b]) => {
      document.body.style.cssText = 'margin:0;background:transparent';
      document.body.innerHTML = `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block">${b}</svg>`;
    },
    [size, body],
  );
  await page.screenshot({ path: join(out, name), omitBackground: transparent });
  console.log('wrote', name);
}

// favicon.svg: no outlining tool is approved, so the glyph is a text element with a font fallback
// chain (Reem Kufi where installed, then common Arabic UI fonts). Browsers that need pixels use the PNGs.
await writeFile(
  join(out, '..', 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="${SAFFRON}"/><text x="50" y="62" text-anchor="middle" font-family="Reem Kufi, Noto Kufi Arabic, Noto Naskh Arabic, Segoe UI, Tahoma, sans-serif" font-weight="600" font-size="84" fill="${INK}">ع</text></svg>\n`,
);
await page.context().browser()?.close();
