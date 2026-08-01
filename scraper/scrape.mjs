import {
  ensureDirs,
  saveJson,
  launchPage,
  scrollToBottom,
  extractDesignTokens,
  extractTypography,
  extractSections,
  extractHeaderFooter,
  extractDetailPage,
  SHOTS_DIR,
} from "./lib.mjs";
import fs from "node:fs";
import path from "node:path";

ensureDirs();

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 },
};

async function shot(page, site, vp) {
  await page.screenshot({ path: path.join(SHOTS_DIR, `${site}-${vp}.png`), fullPage: true });
}

async function capture(site, baseUrl, detailPath) {
  console.log(`\n========== ${site} ==========`);

  let detailUrl = detailPath ? new URL(detailPath, baseUrl).href : null;
  let detail = null;

  // 1) HOME at 3 viewports
  const homeData = {};
  for (const [name, vp] of Object.entries(VIEWPORTS)) {
    const { browser, page } = await launchPage({ url: baseUrl, viewport: vp });
    await scrollToBottom(page);
    homeData[`home_${name}`] = {
      tokens: await extractDesignTokens(page),
      sections: await extractSections(page),
      headerFooter: await extractHeaderFooter(page),
    };
    await shot(page, `${site}-home`, name);
    if (name === "desktop" && !detailUrl) {
      const links = await page.$$eval("a[href]", (as) =>
        as
          .map((a) => a.href)
          .filter((h) => /\/\d{4,}|movie|film|video|series|title|detail|show/i.test(h))
          .slice(0, 30)
      );
      if (links.length) {
        const candidates = links.filter((h) => !/login|register|search|proximity/i.test(h));
        detailUrl = candidates[Math.floor(Math.random() * Math.min(candidates.length, 8))] || links[0];
        console.log("picked detail url:", detailUrl);
      }
    }
    await browser.close();
  }

  saveJson(`${site}_home.json`, homeData);

  // 2) TYPOGRAPHY (desktop)
  const { browser: b2, page: p2 } = await launchPage({ url: baseUrl, viewport: VIEWPORTS.desktop });
  saveJson(`${site}_typography.json`, await extractTypography(p2));
  await b2.close();

  // 3) DETAIL page
  if (detailUrl) {
    try {
      const { browser, page } = await launchPage({ url: detailUrl, viewport: VIEWPORTS.desktop });
      await scrollToBottom(page);
      detail = {
        url: detailUrl,
        desktop: await extractDetailPage(page),
      };
      await shot(page, `${site}-detail`, "desktop");
      await browser.close();

      const { browser: bm, page: pm } = await launchPage({ url: detailUrl, viewport: VIEWPORTS.mobile });
      await scrollToBottom(pm);
      detail.mobile = await extractDetailPage(pm);
      await shot(pm, `${site}-detail`, "mobile");
      await bm.close();
      saveJson(`${site}_detail.json`, detail);
    } catch (e) {
      console.log("detail capture failed:", e.message);
    }
  }

  // 4) a category/discovery page if possible
  const { browser: b3, page: p3 } = await launchPage({ url: baseUrl, viewport: VIEWPORTS.desktop });
  try {
    const catLinks = await p3.$$eval("a[href]", (as) =>
      as
        .map((a) => a.href)
        .filter((h) => /categor|genre|movie|series|film|discover|browse|genre|collection|آرشیو|دسته/i.test(h))
        .slice(0, 15)
    );
    const catUrl = catLinks[0];
    if (catUrl) {
      await p3.goto(catUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
      await scrollToBottom(p3);
      saveJson(`${site}_category.json`, {
        url: catUrl,
        tokens: await extractDesignTokens(p3),
        sections: await extractSections(p3),
        headerFooter: await extractHeaderFooter(p3),
      });
      await shot(p3, `${site}-category`, "desktop");
      console.log("category url:", catUrl);
    }
  } catch (e) {
    console.log("category capture failed:", e.message);
  }
  await b3.close();

  console.log(`========== done ${site} ==========`);
}

// ---- RUN ----
const site = process.argv[2];
if (site === "filimo") {
  await capture("filimo", "https://www.filimo.com/", null);
} else if (site === "prime") {
  await capture("prime", "https://www.primevideo.com/", null);
} else {
  await capture("filimo", "https://www.filimo.com/", null);
  await capture("prime", "https://www.primevideo.com/", null);
}
