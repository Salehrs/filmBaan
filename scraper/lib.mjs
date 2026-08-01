import fs from "node:fs";
import path from "node:path";

export const DATA_DIR = path.resolve(process.cwd(), "..", "data");
export const SHOTS_DIR = path.resolve(DATA_DIR, "screenshots");

export function ensureDirs() {
  for (const d of [DATA_DIR, SHOTS_DIR]) {
    if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
  }
}

export function saveJson(name, obj) {
  const file = path.join(DATA_DIR, name);
  fs.writeFileSync(file, JSON.stringify(obj, null, 2));
  console.log("saved:", file);
}

export async function launchPage({ url, deviceScaleFactor = 1, viewport }) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true });
  const context = await browser.newContext({
    locale: "fa-IR",
    viewport,
    deviceScaleFactor,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(3000);
  return { browser, page };
}

export async function scrollToBottom(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await delay(220);
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}

export async function extractDesignTokens(page) {
  return page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const bodyCs = getComputedStyle(document.body);
    const collect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const c = getComputedStyle(el);
      return {
        bg: c.backgroundColor,
        color: c.color,
        fontFamily: c.fontFamily.split(",").slice(0, 3).join(","),
        fontSize: c.fontSize,
        fontWeight: c.fontWeight,
        radius: c.borderRadius,
        padding: c.padding,
      };
    };
    return {
      url: location.href,
      document: {
        bg: cs.backgroundColor,
        color: cs.color,
        fontFamily: cs.fontFamily,
      },
      body: {
        bg: bodyCs.backgroundColor,
        color: bodyCs.color,
        fontFamily: bodyCs.fontFamily,
        fontSize: bodyCs.fontSize,
      },
      cssVars: Object.fromEntries(
        Array.from(document.querySelectorAll("style")).slice(0, 20).length ? [] : []
      ),
      rootVars: (() => {
        const out = {};
        for (let i = 0; i < cs.length; i++) {
          const p = cs[i];
          if (p.startsWith("--") && !p.includes("--swiper")) {
            const v = cs.getPropertyValue(p);
            if (v) out[p] = v.trim();
          }
        }
        return out;
      })(),
      selectors: {
        header: collect("header"),
        main: collect("main"),
        footer: collect("footer"),
        firstSection: collect("main section"),
        hero: collect("[class*='hero'], main section:first-of-type, [class*='banner'], [class*='carousel']"),
        card: collect("[class*='card'], [class*='poster'], [class*='item']"),
        button: collect("a[class*='btn'], button[class*='btn'], a[class*='button'], button[class*='button']"),
        input: collect("input"),
      },
    };
  });
}

export async function extractTypography(page) {
  return page.evaluate(() => {
    const seen = new Map();
    const walk = document.querySelectorAll("h1,h2,h3,h4,h5,h6,a,p,span,li,button");
    walk.forEach((el) => {
      if (el.children.length) return;
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 60) return;
      const c = getComputedStyle(el);
      const key = `${c.fontSize}|${c.fontWeight}|${c.fontFamily.split(",")[0].trim()}`;
      if (!seen.has(key)) seen.set(key, []);
      if (seen.get(key).length < 2) seen.get(key).push({ tag: el.tagName, text: txt.slice(0, 40) });
    });
    const rows = [...seen.entries()].map(([k, v]) => ({
      css: k,
      lineHeight: (() => {
        const probe = document.querySelector("p");
        return probe ? getComputedStyle(probe).lineHeight : null;
      })(),
      samples: v,
    }));
    rows.sort((a, b) => parseFloat(a.css.split("|")[0]) - parseFloat(b.css.split("|")[0]));
    const fontFamilies = [...new Set(rows.map((r) => r.css.split("|")[2]))];
    return { fontFamilies, scale: rows };
  });
}

export async function extractSections(page) {
  return page.evaluate(() => {
    function extractCard(el) {
      const cs = getComputedStyle(el);
      const img = el.querySelector("img");
      return {
        className: el.className ? String(el.className).slice(0, 100) : "",
        bg: cs.backgroundColor,
        radius: cs.borderRadius,
        ratio: (() => {
          const w = el.getBoundingClientRect().width;
          const h = el.getBoundingClientRect().height;
          return w && h ? +(w / h).toFixed(2) : null;
        })(),
        hasImage: !!img,
        imageClass: img ? (img.className || "").slice(0, 60) : null,
        imgRatio: img ? +(img.naturalWidth / Math.max(img.naturalHeight, 1)).toFixed(2) : null,
        texts: [...el.querySelectorAll("h1,h2,h3,h4,h5,h6,p,span,div,a")]
          .filter((x) => !x.querySelector("*"))
          .map((x) => (x.textContent || "").trim())
          .filter((t) => t && t.length < 40)
          .slice(0, 8),
        badges: [...el.querySelectorAll("[class*='badge'],[class*='chip'],[class*='rate'],[class*='quality'],[class*='year']")]
          .filter((x) => !x.querySelector("*"))
          .map((x) => ({ class: (x.className || "").slice(0, 60), text: (x.textContent || "").trim() }))
          .slice(0, 6),
      };
    }
    const out = [];
    document.querySelectorAll("main section, main > div").forEach((sec, idx) => {
      const head = sec.querySelector("h1,h2,h3,h4,h5,h6,[class*='title'],[class*='header']");
      const heading = head ? (head.textContent || "").trim().slice(0, 80) : null;
      const cards = sec.querySelectorAll("[class*='card'],[class*='poster'],[class*='item'],[class*='box']");
      const links = sec.querySelectorAll("a[href]");
      const images = sec.querySelectorAll("img");
      let gridCols = null;
      if (cards.length > 1) {
        const cs = getComputedStyle(cards[0].parentElement);
        gridCols = cs.gridTemplateColumns || null;
      }
      out.push({
        index: idx,
        tag: sec.tagName.toLowerCase(),
        className: sec.className ? String(sec.className).slice(0, 120) : "",
        heading,
        cardCount: cards.length,
        linkCount: links.length,
        imgCount: images.length,
        gridColumns: gridCols,
        firstCardMeta: cards[0] ? extractCard(cards[0]) : null,
      });
    });
    return out.filter((s) => s.cardCount > 0 || s.heading || s.imgCount);
  });
}

export async function extractHeaderFooter(page) {
  return page.evaluate(() => {
    const header = document.querySelector("header");
    const footer = document.querySelector("footer");
    const clean = (el) => {
      if (!el) return null;
      const children = [...el.children].map((c) => ({
        tag: c.tagName.toLowerCase(),
        text: (c.textContent || "").trim().slice(0, 40),
        href: c.tagName === "A" ? c.getAttribute("href") : (c.querySelector("a")?.getAttribute("href") || null),
        iconClass: c.querySelector("svg")?.getAttribute("class") || c.querySelector("svg")?.getAttribute("data-icon") || null,
      }));
      return {
        className: String(el.className || "").slice(0, 100),
        bg: getComputedStyle(el).backgroundColor,
        color: getComputedStyle(el).color,
        height: el.getBoundingClientRect().height,
        children: children.slice(0, 40),
      };
    };
    return { header: clean(header), footer: clean(footer) };
  });
}

export async function extractDetailPage(page) {
  return page.evaluate(() => {
    const out = {};
    out.title = document.title;
    const h1 = document.querySelector("h1");
    out.h1 = h1 ? h1.textContent.trim() : null;
    const getMeta = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.textContent.trim() : null;
    };
    out.ogImage = document.querySelector('meta[property="og:image"]')?.content || null;
    out.desc = getMeta('meta[name="description"]');
    const hero = document.querySelector("[class*='hero'],[class*='banner'],[class*='header'] section, [class*='hero']");
    out.hero = hero
      ? {
          className: String(hero.className).slice(0, 120),
          bg: getComputedStyle(hero).backgroundImage.slice(0, 80),
          bgColor: getComputedStyle(hero).backgroundColor,
        }
      : null;

    const btnTexts = [...document.querySelectorAll("a[class*='btn'],button[class*='btn'],a[class*='button'],button[class*='button']")]
      .filter((x) => !x.querySelector("*") || x.querySelector("span"))
      .map((x) => (x.textContent || "").trim())
      .filter(Boolean)
      .slice(0, 12);

    out.actionButtons = [...new Set(btnTexts)];

    const facts = [];
    document.querySelectorAll("[class*='fact'],[class*='meta'],[class*='info'] span,[class*='info'] div, li").forEach((el) => {
      if (el.querySelector("*")) return;
      const t = (el.textContent || "").trim();
      if (t && t.length < 60) facts.push(t);
    });
    out.facts = [...new Set(facts)].slice(0, 40);

    const imageBlocks = [...document.querySelectorAll("img[src]")]
      .filter((im) => im.naturalWidth > 100)
      .slice(0, 5)
      .map((im) => ({
        src: im.currentSrc || im.src,
        ratio: +(im.naturalWidth / Math.max(im.naturalHeight, 1)).toFixed(2),
        className: (im.className || "").slice(0, 60),
        width: im.getBoundingClientRect().width,
      }));
    out.images = imageBlocks;

    const sections = [];
    document.querySelectorAll("main section, main > div").forEach((sec) => {
      const head = sec.querySelector("h2,h3,[class*='title']");
      const kids = sec.children.length;
      if (head) {
        sections.push({
          heading: (head.textContent || "").trim().slice(0, 60),
          childCount: kids,
          className: String(sec.className).slice(0, 80),
        });
      }
    });
    out.sections = sections.slice(0, 25);

    out.cast = [...document.querySelectorAll("[class*='cast'],[class*='actor'] img, [class*='people'] img")]
      .map((im) => ({
        src: im.currentSrc || im.src,
        className: (im.className || "").slice(0, 50),
        ratio: im.naturalWidth && im.naturalHeight ? +(im.naturalWidth / im.naturalHeight).toFixed(2) : null,
      }))
      .slice(0, 12);
    return out;
  });
}
