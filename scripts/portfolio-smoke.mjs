import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const base = process.env.PORTFOLIO_TEST_URL || "http://localhost:3000";
const routes = ["/", "/projects", "/projects/extendedforms-io", "/projects/quzo-ai", "/projects/compassrt", "/projects/hey-buddy", "/projects/bachalo", "/projects/ai-accounting-agent", "/projects/ai-code-reviewer", "/contact", "/field-guide", "/field-guide/cracking-dsa-and-interviews"];
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch();
const errors = [];
try {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("pageerror", error => errors.push(`${width}: ${error.message}`));
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: "load" });
      assert.equal(response?.status(), 200, `${route} returns 200`);
      assert.equal(await page.locator("h1").count(), 1, `${route}: one h1`);
      await page.waitForTimeout(250);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${width}px ${route}: no sideways scroll`);
    }
    await page.close();
  }

  // Every image loads.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const route of routes) {
    await page.goto(base + route);
    await page.locator("img").evaluateAll(images => images.forEach(image => { image.loading = "eager"; }));
    await page.waitForFunction(() => [...document.images].every(image => image.complete), undefined, { timeout: 60000 });
    const broken = await page.locator("img").evaluateAll(images => images.filter(image => image.getAttribute("src") && !image.naturalWidth).map(image => image.src));
    assert.deepEqual(broken, [], `${route}: no broken images`);
  }

  // The visitor can sign off the agent, or send it back.
  await page.goto(base + "/");
  await page.locator("#agents .replay").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Approve the edit" }).click();
  await page.getByText("Approved. Both files edited").waitFor();
  await page.getByRole("button", { name: "Try the other answer" }).click();
  await page.getByRole("button", { name: "Send it back" }).click();
  await page.getByText("Nothing was changed").waitFor();

  // Screenshots enlarge and close with the keyboard.
  await page.goto(base + "/projects/quzo-ai");
  await page.locator(".shots button").first().click();
  assert.ok(await page.locator("dialog.viewer").evaluate(dialog => dialog.open));
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("dialog.viewer").evaluate(dialog => dialog.open), false);

  const resume = await page.request.get(base + "/downloads/bhadresh-malankiya-resume.pdf");
  assert.equal(resume.status(), 200);
  await page.close();

  // Reduced motion and no JavaScript both show the full story, unpinned.
  for (const options of [{ reducedMotion: "reduce" }, { javaScriptEnabled: false }]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
    const still = await context.newPage();
    await still.goto(base + "/", { waitUntil: "load" });
    for (const text of ["Full stack, end to end", "I keep every department pulling the same way", "Quzo.ai, built for the rush", "Good food should not end up in a bin", "ExtendedForms", "HQ Infosystem"]) assert.ok(await still.getByText(text).first().isVisible(), `${JSON.stringify(options)}: ${text}`);
    await still.screenshot({ path: `test-results/${options.reducedMotion ? "reduced" : "nojs"}.jpg`, type: "jpeg", quality: 60, fullPage: true });
    await context.close();
  }
  assert.deepEqual(errors, []);
  console.log("Portfolio checks passed");
} finally {
  await browser.close();
}
