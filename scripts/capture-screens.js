// Capture desktop and mobile screenshots for the Tuppaman site at multiple breakpoints.
// Run after `next start` is serving on http://localhost:3000.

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
  { path: "/solutions/agro-processing-manufacturing", label: "solutions-agro" },
  { path: "/solutions/agricultural-technology", label: "solutions-agritech" },
  { path: "/solutions/ict", label: "solutions-ict" },
  { path: "/solutions/research-development", label: "solutions-rd" },
  { path: "/solutions/consulting-training", label: "solutions-consulting" },
  { path: "/solutions/supply-goods-services", label: "solutions-supply" },
  { path: "/technology", label: "technology" },
  { path: "/insights", label: "insights" },
  { path: "/insights/example-systems", label: "insights-example" },
  { path: "/contact", label: "contact" },
  { path: "/brand", label: "brand" },
  { path: "/privacy", label: "privacy" },
  { path: "/terms", label: "terms" },
  { path: "/sitemap", label: "sitemap" },
  { path: "/some-missing-route", label: "404" },
];

const breakpoints = [
  { width: 320, height: 700, label: "320" },
  { width: 375, height: 800, label: "375" },
  { width: 414, height: 880, label: "414" },
  { width: 768, height: 1024, label: "768" },
  { width: 1024, height: 768, label: "1024" },
  { width: 1280, height: 800, label: "1280" },
  { width: 1440, height: 900, label: "1440" },
];

const consoleErrors = [];
const failedRequests = [];

(async () => {
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const context = await browser.newContext({
    ignoreHTTPSErrors: true,
  });

  for (const route of routes) {
    for (const bp of breakpoints) {
      const page = await context.newPage();
      await page.setViewportSize({ width: bp.width, height: bp.height });

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push({ route: route.path, bp: bp.label, text: msg.text() });
        }
      });
      page.on("requestfailed", (req) => {
        failedRequests.push({ route: route.path, bp: bp.label, url: req.url(), failure: req.failure()?.errorText });
      });

      const url = `${BASE}${route.path}`;
      let response;
      try {
        response = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
      } catch (err) {
        console.error(`[goto-error] ${url} @ ${bp.label}: ${err.message}`);
        await page.close();
        continue;
      }

      const status = response?.status() ?? 0;
      // Allow 404 for the missing-route test
      if (status >= 500 || (status >= 400 && route.label !== "404")) {
        console.error(`[http-${status}] ${url} @ ${bp.label}`);
      }

      // Wait briefly for fonts and reveal animations to settle
      await page.waitForTimeout(800);

      const fileName = `${route.label}-${bp.label}.png`;
      const outPath = path.join(OUT_DIR, fileName);
      await page.screenshot({ path: outPath, fullPage: true });
      await page.close();
    }
    process.stdout.write(`captured ${route.label}\n`);
  }

  await browser.close();

  fs.writeFileSync(
    "/home/z/my-project/tuppaman/public/proof/console-errors.json",
    JSON.stringify(consoleErrors, null, 2)
  );
  fs.writeFileSync(
    "/home/z/my-project/tuppaman/public/proof/failed-requests.json",
    JSON.stringify(failedRequests, null, 2)
  );

  console.log(`\nConsole errors: ${consoleErrors.length}`);
  console.log(`Failed requests: ${failedRequests.length}`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
