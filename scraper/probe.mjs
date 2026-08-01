import { chromium } from "playwright";
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true });
const ctx = await browser.newContext({ locale: "fa-IR" });
const page = await ctx.newPage();
await page.goto("https://www.filimo.com/m/dwu7y", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(4000);
console.log("URL now:", page.url());
const info = await page.evaluate(() => {
  const h1 = document.querySelector("h1");
  const desc = document.querySelector('[class*="description"],[class*="overview"],[class*="story"]');
  const btns = [...document.querySelectorAll("button,a")].filter(b=>b.textContent.trim().length<40 && !b.querySelector('*')).map(b=>b.textContent.trim());
  const imgs = [...document.querySelectorAll("img")].filter(i=>i.naturalWidth>80).slice(0,6).map(i=>({src:i.currentSrc||i.src, w:i.getBoundingClientRect().width}));
  const allText = document.body.innerText.slice(0, 2000);
  return { h1: h1?.textContent.trim(), desc: desc?.textContent.trim().slice(0,300), btns: [...new Set(btns)].slice(0,20), imgs, allText };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
