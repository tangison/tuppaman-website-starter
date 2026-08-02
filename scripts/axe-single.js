// Inspect violations on a single route.
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;

const BASE = "http://localhost:3000";
const ROUTE = process.argv[2] || "/solutions/farming-agriculture";

(async () => {
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await page.goto(`${BASE}${ROUTE}`, { waitUntil: "domcontentloaded", timeout: 15000 });
  await page.waitForTimeout(400);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  for (const v of results.violations) {
    console.log(`${v.id}: ${v.help} (${v.nodes.length} nodes)`);
    for (const n of v.nodes.slice(0, 8)) {
      console.log(`  html: ${n.html.slice(0, 200)}`);
    }
  }
  await browser.close();
})();
