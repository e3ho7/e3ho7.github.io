// Captures real screenshots of the live TraceLens demo into assets/.
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

await mkdir('assets', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await page.goto('https://e3ho7.github.io/tracelens/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: 'assets/tracelens-landing.jpg', type: 'jpeg', quality: 72 });

await page.getByRole('button', { name: /Load Sample Vulnerable Traffic/i }).click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /Security Audit/i }).click();
await page.waitForTimeout(800);
await page.screenshot({ path: 'assets/tracelens-audit.jpg', type: 'jpeg', quality: 72 });

await browser.close();
console.log('screenshots saved');
