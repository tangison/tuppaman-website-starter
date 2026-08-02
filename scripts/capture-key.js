// Capture desktop and mobile screenshots for the Tuppaman site.
// Focus on key routes at key breakpoints for the proof record.

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const OUT_DIR = "/home/z/my-project/tuppaman/public/proof";
const BASE = "http://localhost:3000";

const routes = [
  { path: "/", label: "home" },
  { path: "/about", label: "about" },
  { path: "/solutions", label: "solutions" },
  { path: "/solutions/farming-agriculture", label: "solutions-farming" },
  { path: "/technology", label: "technology" },
  { path: "/insights", label: "insights" },
  { path: "/contact", label: "contact" },
  { path: "/brand", label: "brand" },
  { path: "/sitemap", label: "sitemap" },
  { path: "/some-missing-route", label: "404" },
];

const breakpoints = [
  { width: 375, height: 800, label: "375" },
  { width: 768, height: 1024, label: "768" },
  { width: 1280, height: 800, label: "1280" },
];

(async () => {
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  for (const route of routes) {
    for (const bp of breakpoints) {
      const context = await browser.newContext({
        viewport: { width: bp.width, height: bp.height },
      });
      const page = await context.newPage();
      const url = `${BASE}${route.path}`;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
        await page.waitForTimeout(500);
        const fileName = `${route.label}-${bp.label}.png`;
        await page.screenshot({ path: path.join(OUT_DIR, fileName), fullPage: false });
        process.stdout.write(`✓ ${fileName}\n`);
      } catch (err) {
        console.error(`✗ ${route.label}@${bp.label}: ${err.message}`);
      }
      await context.close();
    }
  }

  await browser.close();
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
