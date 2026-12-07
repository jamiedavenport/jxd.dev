import { expect, test } from "./support/fixtures";
import {
  expectAllClosed,
  expectClosed,
  expectOpen,
  panelOf,
  pointBelow,
  trigger,
} from "./support/header";

// A touch screen wide enough to show the desktop menu bar. Taps must work without any hover.
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  const hover = await page.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches);
  expect(hover, "the touch project has no fine hovering pointer").toBe(false);
});

test("tapping a trigger toggles its menu", async ({ page }) => {
  const services = trigger(page, "Services");
  await services.tap();
  await expectOpen(services);
  await services.tap();
  await expectClosed(services);
});

test("tapping another trigger switches menus", async ({ page }) => {
  const services = trigger(page, "Services");
  const pricing = trigger(page, "Pricing");
  await services.tap();
  await pricing.tap();
  await expectOpen(pricing);
  await expectClosed(services);
});

test("tapping outside the header closes the menu", async ({ page }) => {
  const services = trigger(page, "Services");
  await services.tap();
  await expectOpen(services);
  const { x, y } = await pointBelow(await panelOf(services));
  await page.touchscreen.tap(x, y);
  await expectAllClosed(page);
});

test("tapping a link in an open menu follows it", async ({ page }) => {
  const services = trigger(page, "Services");
  await services.tap();
  await page.getByRole("link", { name: "View all services" }).tap();
  await expect(page).toHaveURL("/services/");
});
