// Run axe-core accessibility checks on all key routes.

const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");

const BASE = "http://localhost:3000";
const OUT = "/home/z/my-project/tuppaman/public/proof/axe-report.json";

const routes = [
  "/",
  "/about",
  "/solutions",
  "/solutions/farming-agriculture",
  "/technology",
  "/insights",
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

  const report = { routes: [] };

  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    try {
      await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 15000 });
      await page.waitForTimeout(400);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      report.routes.push({
        route,
        violations: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          helpUrl: v.helpUrl,
          nodeCount: v.nodes.length,
          tags: v.tags,
        })),
        passes: results.passes.length,
        incomplete: results.incomplete.length,
      });
      process.stdout.write(`✓ ${route} (${results.violations.length} violations)\n`);
    } catch (err) {
      report.routes.push({ route, error: err.message });
      console.error(`✗ ${route}: ${err.message}`);
    }
    await context.close();
  }

  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));

  const totalViolations = report.routes.reduce(
    (sum, r) => sum + (r.violations?.length ?? 0),
    0
  );
  console.log(`\n=== Axe summary ===`);
  console.log(`Routes checked: ${report.routes.length}`);
  console.log(`Total violation rules: ${totalViolations}`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
