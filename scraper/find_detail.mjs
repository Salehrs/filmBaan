import { chromium } from "playwright";

const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true });

async function findLinks(url, regex) {
  const ctx = await browser.newContext({ locale: "fa-IR" });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  const links = await page.$$eval("a[href]", (as) => as.map((a) => a.href).filter(Boolean));
  const matched = [...new Set(links.filter((h) => regex.test(h)))];
  await ctx.close();
  return matched;
}

const filimo = await findLinks("https://www.filimo.com/", /\/m\//);
console.log("FILIMO movie links:", filimo.slice(0, 15));

const prime = await findLinks("https://www.primevideo.com/", /\/detail\//);
console.log("PRIME detail links:", prime.slice(0, 15));

await browser.close();
