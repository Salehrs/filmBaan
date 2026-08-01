import { chromium } from "playwright";

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true });
const ctx = await browser.newContext({ locale: "en-US" });
const page = await ctx.newPage();
await page.goto("https://www.primevideo.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(3000);
const links = await page.$$eval("a[href]", (as) => as.map((a) => a.href).filter(Boolean));
const uniq = [...new Set(links)];
console.log("sample links:");
console.log(uniq.filter((h) => !/css|js|png|jpg|svg|ico/.test(h)).slice(0, 40).join("\n"));
await browser.close();
