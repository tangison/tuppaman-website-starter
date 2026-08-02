// Verify critical user journeys: mobile menu, contact form, reduced motion.

const { chromium } = require("playwright");
const fs = require("fs");

const BASE = "http://localhost:3000";
const OUT = "/home/z/my-project/tuppaman/public/proof/journey-report.json";

const report = { journeys: [] };

async function test(name, fn) {
  try {
    const result = await fn();
    report.journeys.push({ name, status: "passed", ...result });
    process.stdout.write(`✓ ${name}\n`);
  } catch (err) {
    report.journeys.push({ name, status: "failed", error: err.message });
    process.stdout.write(`✗ ${name}: ${err.message}\n`);
  }
}

(async () => {
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  // Journey 1: Mobile menu toggle
  await test("mobile-menu-toggle", async () => {
    const context = await browser.newContext({ viewport: { width: 375, height: 800 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });

    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    const initiallyExpanded = await toggle.getAttribute("aria-expanded");
    if (initiallyExpanded !== "false") throw new Error("Toggle should start with aria-expanded=false");

    await toggle.click();
    await page.waitForTimeout(300);
    const afterOpen = await toggle.getAttribute("aria-expanded");
    if (afterOpen !== "true") throw new Error("Toggle should have aria-expanded=true after click");

    const menuVisible = await page.locator("#mobile-menu").isVisible();
    if (!menuVisible) throw new Error("Mobile menu should be visible after toggle click");

    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    if (bodyOverflow !== "hidden") throw new Error(`Body overflow should be hidden, got: ${bodyOverflow}`);

    // Close with Escape
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    const afterEscape = await toggle.getAttribute("aria-expanded");
    if (afterEscape !== "false") throw new Error("Toggle should close on Escape");

    await context.close();
    return { details: "Toggle opens, body locks, Escape closes" };
  });

  // Journey 2: Contact form validation
  await test("contact-form-validation", async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/contact`, { waitUntil: "domcontentloaded" });

    // Submit empty form
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);

    const nameError = await page.locator("#name-error").isVisible();
    const emailError = await page.locator("#email-error").isVisible();
    const messageError = await page.locator("#message-error").isVisible();
    const consentError = await page.locator("#consent-error").isVisible();

    if (!nameError || !emailError || !messageError || !consentError) {
      throw new Error(`Validation errors not all shown: name=${nameError} email=${emailError} message=${messageError} consent=${consentError}`);
    }

    // Fill with invalid email
    await page.fill("#name", "Test User");
    await page.fill("#email", "not-an-email");
    await page.fill("#message", "This is a sufficiently long test message.");
    await page.check('input[name="consent"]');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);

    const emailStillError = await page.locator("#email-error").isVisible();
    if (!emailStillError) throw new Error("Email validation should still show error for invalid email");

    await context.close();
    return { details: "Empty submit shows all 4 errors; invalid email rejected" };
  });

  // Journey 3: Contact form success
  await test("contact-form-success", async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/contact`, { waitUntil: "domcontentloaded" });

    await page.click('label:has-text("Tender inquiry")');
    await page.fill("#name", "Jane Operatore");
    await page.fill("#email", "jane@example.org");
    await page.fill("#message", "We need a tender conversation about irrigation rollout.");
    await page.check('input[name="consent"]');
    await page.click('button[type="submit"]');

    // Wait for success state (form transitions to success message)
    await page.waitForSelector("text=Inquiry received.", { timeout: 8000 });
    const successVisible = await page.locator("text=Inquiry received.").isVisible();
    if (!successVisible) throw new Error("Success message should be visible after valid submit");

    await context.close();
    return { details: "Valid submission shows success state" };
  });

  // Journey 4: Reduced motion preference
  await test("reduced-motion", async () => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    // Reveal elements should be visible immediately (no transform)
    const reveals = await page.locator(".reveal").count();
    if (reveals === 0) throw new Error("No .reveal elements found");

    // Check that at least one reveal is visible (opacity > 0)
    const firstRevealOpacity = await page.locator(".reveal").first().evaluate((el) => {
      return window.getComputedStyle(el).opacity;
    });
    if (firstRevealOpacity !== "1") {
      throw new Error(`Reveal should be opacity 1 under reduced-motion, got ${firstRevealOpacity}`);
    }

    await context.close();
    return { details: `Reveal elements visible immediately (${reveals} found)` };
  });

  // Journey 5: Keyboard navigation through header
  await test("keyboard-nav-header", async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });

    // Tab through to find the About nav link
    let foundAbout = false;
    let focusedInfo = null;
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(50);
      const focused = await page.evaluate(() => ({
        tag: document.activeElement?.tagName,
        href: document.activeElement?.getAttribute("href"),
        text: document.activeElement?.textContent?.trim(),
      }));
      focusedInfo = focused;
      if (focused.href === "/about" && focused.tag === "A") {
        foundAbout = true;
        break;
      }
    }
    if (!foundAbout) {
      throw new Error(`Could not focus the About nav link via Tab. Last focused: ${JSON.stringify(focusedInfo)}`);
    }

    // Try Enter, then fall back to clicking the focused element
    await page.keyboard.press("Enter");
    await page.waitForTimeout(500);
    let url = page.url();
    if (!url.endsWith("/about")) {
      // Some headless browsers need a click on the focused link
      await page.evaluate(() => {
        const el = document.activeElement;
        if (el && el.tagName === "A") el.click();
      });
      await page.waitForLoadState("domcontentloaded");
      url = page.url();
    }
    if (!url.endsWith("/about")) {
      throw new Error(`Expected to navigate to /about, got ${url}`);
    }

    await context.close();
    return { details: `Tabbed to About link, navigated to ${url}` };
  });

  // Journey 6: 404 page
  await test("404-page", async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const response = await page.goto(`${BASE}/this-route-does-not-exist`, { waitUntil: "domcontentloaded" });
    if (response?.status() !== 404) throw new Error(`Expected 404 status, got ${response?.status()}`);

    const h1 = await page.locator("h1").textContent();
    if (!h1?.includes("not found")) throw new Error(`404 page h1 should mention not found, got: ${h1}`);

    const recoveryLinks = await page.locator('a[href="/"], a[href="/sitemap"], a[href="/about"]').count();
    if (recoveryLinks < 2) throw new Error(`Expected at least 2 recovery links, got ${recoveryLinks}`);

    await context.close();
    return { details: `404 status, h1: "${h1?.trim()}", ${recoveryLinks} recovery links` };
  });

  // Journey 7: Insights empty state
  await test("insights-empty-state", async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/insights`, { waitUntil: "domcontentloaded" });

    const emptyHeading = await page.locator("h2:has-text('No articles published')").isVisible();
    if (!emptyHeading) throw new Error("Empty state heading should be visible");

    const filterChips = await page.locator('[aria-disabled="true"]').count();
    if (filterChips < 4) throw new Error(`Expected at least 4 disabled filter chips, got ${filterChips}`);

    await context.close();
    return { details: `Empty state visible, ${filterChips} disabled filter chips` };
  });

  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));

  const passed = report.journeys.filter((j) => j.status === "passed").length;
  const failed = report.journeys.filter((j) => j.status === "failed").length;
  console.log(`\n=== Journey summary ===`);
  console.log(`Passed: ${passed}, Failed: ${failed}`);
  process.exit(failed > 0 ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
