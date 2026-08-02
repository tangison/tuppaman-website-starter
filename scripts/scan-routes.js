// Scan all routes for console errors, failed requests, broken internal links,
// and missing SEO basics. Writes a JSON report.

const { chromium } = require("playwright");
const fs = require("fs");

const BASE = "http://localhost:3000";
const OUT = "/home/z/my-project/tuppaman/public/proof/scan-report.json";

const routes = [
  "/",
  "/about",
  "/solutions",
  "/solutions/farming-agriculture",
  "/solutions/agro-processing-manufacturing",
  "/solutions/agricultural-technology",
  "/solutions/ict",
  "/solutions/research-development",
  "/solutions/consulting-training",
  "/solutions/supply-goods-services",
  "/technology",
  "/insights",
  "/insights/example-systems",
  "/contact",
  "/brand",
  "/privacy",
  "/terms",
  "/sitemap",
];

(async () => {
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const report = {
    routes: [],
    totalConsoleErrors: 0,
    totalFailedRequests: 0,
    totalBrokenLinks: 0,
    missingTitle: [],
    missingDescription: [],
    missingH1: [],
    missingMainLandmark: [],
    missingSkipLink: [],
    missingFooterCredit: [],
  };

  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const failedRequests = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("requestfailed", (req) => {
      const url = req.url();
      // Ignore favicon.ico 404s; they are not relevant to functionality
      if (!url.endsWith("/favicon.ico")) {
        failedRequests.push({ url, failure: req.failure()?.errorText });
      }
    });

    try {
      await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 15000 });
      await page.waitForTimeout(300);

      const title = await page.title();
      const description = await page
        .$eval('meta[name="description"]', (el) => el.getAttribute("content"))
        .catch(() => null);
      const h1 = await page.$$eval("h1", (els) => els.map((e) => e.textContent?.trim() ?? ""));
      const mainLandmarks = await page.$$eval('main, [role="main"]', (els) => els.length);
      const skipLink = await page.$(".skip-link");
      const footerCredit = await page.$('a[href="https://studio.tangison.com"]');

      // Crawl internal links on this page
      const links = await page.$$eval('a[href^="/"]', (els) =>
        els.map((e) => e.getAttribute("href")).filter(Boolean)
      );
      const uniqueLinks = [...new Set(links)];
      const brokenLinks = [];
      for (const link of uniqueLinks) {
        const url = `${BASE}${link}`;
        const res = await page.context().request.get(url);
        if (res.status() >= 400) {
          brokenLinks.push({ link, status: res.status() });
        }
      }

      if (!title) report.missingTitle.push(route);
      if (!description) report.missingDescription.push(route);
      if (h1.length === 0) report.missingH1.push(route);
      if (mainLandmarks === 0) report.missingMainLandmark.push(route);
      if (!skipLink) report.missingSkipLink.push(route);
      if (!footerCredit) report.missingFooterCredit.push(route);

      report.routes.push({
        route,
        status: 200,
        title,
        description,
        h1,
        mainLandmarks,
        skipLink: Boolean(skipLink),
        footerCredit: Boolean(footerCredit),
        internalLinks: uniqueLinks.length,
        brokenLinks,
        consoleErrors,
        failedRequests,
      });

      report.totalConsoleErrors += consoleErrors.length;
      report.totalFailedRequests += failedRequests.length;
      report.totalBrokenLinks += brokenLinks.length;

      process.stdout.write(`✓ ${route}\n`);
    } catch (err) {
      report.routes.push({ route, error: err.message });
      console.error(`✗ ${route}: ${err.message}`);
    }
    await context.close();
  }

  await browser.close();

  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));

  console.log(`\n=== Scan summary ===`);
  console.log(`Routes scanned: ${report.routes.length}`);
  console.log(`Console errors: ${report.totalConsoleErrors}`);
  console.log(`Failed requests: ${report.totalFailedRequests}`);
  console.log(`Broken links: ${report.totalBrokenLinks}`);
  console.log(`Missing title: ${report.missingTitle.length}`);
  console.log(`Missing description: ${report.missingDescription.length}`);
  console.log(`Missing H1: ${report.missingH1.length}`);
  console.log(`Missing main landmark: ${report.missingMainLandmark.length}`);
  console.log(`Missing skip link: ${report.missingSkipLink.length}`);
  console.log(`Missing footer credit: ${report.missingFooterCredit.length}`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
