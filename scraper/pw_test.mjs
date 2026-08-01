import { chromium } from 'playwright';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', headless: true });
const page = await browser.newPage();
await page.goto('https://www.filimo.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
console.log('TITLE:', await page.title());
console.log('URL:', page.url());
await browser.close();
