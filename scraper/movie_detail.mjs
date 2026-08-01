import { ensureDirs, saveJson, launchPage, scrollToBottom, extractDetailPage, extractDesignTokens, extractSections, SHOTS_DIR } from "./lib.mjs";
import path from "node:path";

ensureDirs();
const url = process.argv[2] || "https://www.filimo.com/m/dwu7y";

const { browser, page } = await launchPage({ url, viewport: { width: 1440, height: 900 } });
await scrollToBottom(page);
const desktop = await extractDetailPage(page);
const tokens = await extractDesignTokens(page);
await page.screenshot({ path: path.join(SHOTS_DIR, "filimo-movie-detail-desktop.png"), fullPage: true });
await browser.close();

const { browser: bm, page: pm } = await launchPage({ url, viewport: { width: 390, height: 844 } });
await scrollToBottom(pm);
const mobile = await extractDetailPage(pm);
await pm.screenshot({ path: path.join(SHOTS_DIR, "filimo-movie-detail-mobile.png"), fullPage: true });
await bm.close();

saveJson("filimo_movie_detail.json", { url, tokens, desktop, mobile });
console.log("done", url);
