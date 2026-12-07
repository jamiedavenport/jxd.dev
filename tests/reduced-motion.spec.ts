import { expect, test } from "./support/fixtures";
import { expectClosed, expectOpen, trigger } from "./support/header";
import { gotoPaused } from "./support/page";

// With reduced motion the header skips its slide and height animations; menus must still open and switch.
test.use({ contextOptions: { reducedMotion: "reduce" } });

test.beforeEach(async ({ page }) => {
  await gotoPaused(page);
  expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(
    true,
  );
});

test("click opens and switches menus", async ({ page }) => {
  const services = trigger(page, "Services");
  const locations = trigger(page, "Locations");
  await services.click();
  await expectOpen(services);
  await locations.click();
  await expectOpen(locations);
  await expectClosed(services);
  await locations.click();
  await expectClosed(locations);
});

test("hover opens and switches menus", async ({ page }) => {
  const services = trigger(page, "Services");
  const resources = trigger(page, "Resources");
  await services.hover();
  await page.clock.runFor(100);
  await expectOpen(services);
  await resources.hover();
  await page.clock.runFor(60);
  await expectOpen(resources);
  await expectClosed(services);
});

test("keyboard opens and switches menus", async ({ page }) => {
  const locations = trigger(page, "Locations");
  const pricing = trigger(page, "Pricing");
  await locations.focus();
  await page.keyboard.press("Enter");
  await expectOpen(locations);
  await pricing.focus();
  await page.keyboard.press("Enter");
  await expectOpen(pricing);
  await expectClosed(locations);
});
