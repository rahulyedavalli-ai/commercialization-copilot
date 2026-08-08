import path from 'node:path';
import process from 'node:process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? 'http://127.0.0.1:5173';
const chromePath = process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outputDir = path.resolve(process.cwd(), '..', 'docs', 'screenshots');

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });

try {
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outputDir, 'customer-research.png') });

  await page.getByRole('button', { name: 'Analyze customer research' }).click();
  await page.waitForURL('**/insights');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => globalThis.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(outputDir, 'voc-insights.png') });

  await page.getByRole('button', { name: /Trace .* evidence/ }).first().click();
  await page.getByRole('heading', { name: 'Supporting evidence' }).waitFor();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(outputDir, 'evidence-drawer.png') });

  await page.getByRole('button', { name: 'Close evidence' }).click();
  await page.getByRole('button', { name: 'View executive recommendation' }).click();
  await page.waitForURL('**/recommendation');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => globalThis.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(outputDir, 'executive-recommendation.png') });
} finally {
  await browser.close();
}
