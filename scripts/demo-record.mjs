import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const URL = 'http://127.0.0.1:8765/webos.html';
const OUT_DIR = '/opt/cursor/artifacts/demo-capture';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runNeofetch(page) {
  await page.evaluate(() => {
    const inp = document.querySelector('#t-out [contenteditable="true"]');
    if (!inp) return;
    inp.textContent = 'neofetch';
    inp.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })
    );
  });
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-first-run', '--disable-session-crashed-bubble'],
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: OUT_DIR, size: { width: 1280, height: 800 } },
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'domcontentloaded' });

  await page.waitForSelector('#login-input', { timeout: 15000 });
  await sleep(500);
  await page.locator('#login-input').press('Enter');

  await page.waitForFunction(
    () => document.getElementById('login')?.style.display === 'none',
    { timeout: 12000 }
  );
  await sleep(500);

  await page.locator('.dock-item[data-app="terminal"]').click();
  await page.waitForSelector('#t-out [contenteditable="true"]', { timeout: 5000 });
  await runNeofetch(page);
  await sleep(2800);

  await page.locator('#tb-activities').click();
  await sleep(2200);
  await page.keyboard.press('Escape');
  await sleep(350);

  await page.locator('.dock-item[data-app="monitor"]').click();
  await sleep(2400);

  await page.locator('.dock-item[data-app="settings"]').click();
  await sleep(700);
  await page.locator('.win[data-app-id="settings"] .ac-opt[data-c="purple"]').click();
  await sleep(1600);

  await page.locator('.dock-item[data-app="files"]').click();
  await sleep(1800);

  const video = page.video();
  const outPath = '/opt/cursor/artifacts/ubuntuweb-os-highlights-demo-final.mp4';
  if (video) await video.saveAs(outPath);
  await context.close();
  await browser.close();
  console.log('Saved video to', outPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
