import type { Page } from "@playwright/test";
import { expect, test } from "./support/fixtures";
import {
  blankPointIn,
  expectAllClosed,
  expectClosed,
  expectOpen,
  mainNav,
  panelOf,
  pointBelow,
  trigger,
} from "./support/header";
import { gotoPaused } from "./support/page";

// The header script uses timers for hover intent and the close grace period. A paused fake clock lets
// the tests step through those delays exactly instead of sleeping.
test.beforeEach(async ({ page }) => {
  await gotoPaused(page);
});

test.describe("hover", () => {
  test("opens a menu after the hover intent delay", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(99);
    await expectClosed(services);
    await page.clock.runFor(1);
    await expectOpen(services);
  });

  test("passing over the bar does not open a menu", async ({ page }) => {
    await trigger(page, "Services").hover();
    await page.clock.runFor(50);
    await trigger(page, "Locations").hover();
    await page.clock.runFor(50);
    await page.mouse.move(1, 1);
    await page.clock.runFor(500);
    await expectAllClosed(page);
  });

  test("moving to another trigger switches menus", async ({ page }) => {
    const services = trigger(page, "Services");
    const audiences = trigger(page, "Who we help");
    await services.hover();
    await page.clock.runFor(100);
    await expectOpen(services);

    await audiences.hover();
    await page.clock.runFor(59);
    await expectOpen(services);
    await page.clock.runFor(1);
    await expectOpen(audiences);
    await expectClosed(services);
  });

  test("moving into the dropdown keeps it open", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    const panel = await panelOf(services);
    await panel.getByRole("link").first().hover();
    await page.clock.runFor(1000);
    await expectOpen(services);
  });

  test("leaving the header closes the menu after the grace period", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    await expectOpen(services);

    const { x, y } = await pointBelow(await panelOf(services));
    await page.mouse.move(x, y);
    await page.clock.runFor(199);
    await expectOpen(services);
    await page.clock.runFor(1);
    await expectClosed(services);
  });

  test("the closing menu stays on screen while the dropdown fades out", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    await expectOpen(services);
    const panel = await panelOf(services);

    // Hold the fade at its start, so the test can step through it instead of racing a 150ms animation.
    await page.locator("[data-menu-shell]").evaluate((shell) => {
      const animate = shell.animate.bind(shell);
      shell.animate = (...args) => {
        const animation = animate(...args);
        animation.pause();
        return animation;
      };
    });
    const { x, y } = await pointBelow(panel);
    await page.mouse.move(x, y);
    await page.clock.runFor(200);
    await expect(services).toHaveAttribute("aria-expanded", "false");

    const opacity = await page.locator("[data-menu-shell]").evaluate((shell) => {
      const [fade] = shell.getAnimations();
      if (!fade) {
        return undefined;
      }
      const duration = Number(fade.effect?.getComputedTiming().duration ?? 0);
      fade.currentTime = duration / 2;
      return Number(getComputedStyle(shell).opacity);
    });
    expect(opacity, "the dropdown is fading").toBeGreaterThan(0);
    expect(opacity, "the dropdown is fading").toBeLessThan(1);
    await expect(panel).toBeVisible();

    await page.locator("[data-menu-shell]").evaluate((shell) => {
      shell.getAnimations().forEach((animation) => animation.finish());
    });
    await expectClosed(services);
  });

  test("coming back within the grace period keeps the menu open", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    const { x, y } = await pointBelow(await panelOf(services));
    await page.mouse.move(x, y);
    await page.clock.runFor(150);
    await services.hover();
    await page.clock.runFor(1000);
    await expectOpen(services);
  });

  test("hovering a bar item that is not a menu closes the open menu", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    await mainNav(page).getByRole("link", { name: "Book a call" }).hover();
    await page.clock.runFor(149);
    await expectOpen(services);
    await page.clock.runFor(1);
    await expectClosed(services);
  });

  test("a click after hover keeps the menu open, and a second click closes it", async ({
    page,
  }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    await services.click();
    await expectOpen(services);
    await services.click();
    await expectClosed(services);
  });
});

test.describe("click", () => {
  test("toggles a menu", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.click();
    await expectOpen(services);
    await services.click();
    await expectClosed(services);
  });

  test("switches between menus", async ({ page }) => {
    const services = trigger(page, "Services");
    const pricing = trigger(page, "Pricing");
    await services.click();
    await pricing.click();
    await expectOpen(pricing);
    await expectClosed(services);
  });

  test("blank space inside the dropdown keeps the menu open", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.click();
    await expectOpen(services);
    const { x, y } = await blankPointIn(await panelOf(services));
    await page.mouse.click(x, y);
    await expectOpen(services);
  });

  test("outside the header closes the menu", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.click();
    await expectOpen(services);
    const { x, y } = await pointBelow(await panelOf(services));
    await page.mouse.click(x, y);
    await expectClosed(services);
  });
});

test.describe("keyboard", () => {
  test("Enter and Space open a menu", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.focus();
    await page.keyboard.press("Enter");
    await expectOpen(services);
    await page.keyboard.press("Enter");
    await expectClosed(services);

    const locations = trigger(page, "Locations");
    await locations.focus();
    await page.keyboard.press("Space");
    await expectOpen(locations);
  });

  test("Escape closes the menu and returns focus to its trigger", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "View all services" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expectClosed(services);
    await expect(services).toBeFocused();
  });

  test("Escape leaves focus where it was when it was outside the header", async ({ page }) => {
    const link = page.locator("main").getByRole("link").first();
    await link.focus();
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(100);
    await expectOpen(services);

    await page.keyboard.press("Escape");
    await expectClosed(services);
    await expect(link).toBeFocused();
  });

  test("Tab moves into the open panel, and Shift+Tab back to the trigger", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "View all services" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(services).toBeFocused();
    await expectOpen(services);
  });

  test("Tab from a closed trigger moves to the next trigger", async ({ page }) => {
    await trigger(page, "Services").focus();
    await page.keyboard.press("Tab");
    await expect(trigger(page, "Who we help")).toBeFocused();
    await expectAllClosed(page);
  });

  test("Tab past the last link closes the menu and moves to the next bar item", async ({
    page,
  }) => {
    const services = trigger(page, "Services");
    await services.focus();
    await page.keyboard.press("Enter");
    const links = (await panelOf(services)).getByRole("link");
    const count = await links.count();
    expect(count).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      // Each Tab depends on where the previous one left focus, so they run in order.
      // oxlint-disable-next-line no-await-in-loop
      await page.keyboard.press("Tab");
    }
    await expect(links.last()).toBeFocused();
    await page.keyboard.press("Tab");
    await expectClosed(services);
    await expect(trigger(page, "Who we help")).toBeFocused();
  });

  test("Tab past the last link of the last menu moves to the next item in the bar", async ({
    page,
  }) => {
    const triggers = mainNav(page).getByRole("button");
    const last = triggers.last();
    await last.focus();
    await page.keyboard.press("Enter");
    await expectOpen(last);
    const links = (await panelOf(last)).getByRole("link");
    await links.last().focus();
    await page.keyboard.press("Tab");
    await expectClosed(last);
    // The bar continues with the Book a call button.
    await expect(
      page.locator("header").getByRole("link", { name: "Book a call" }).first(),
    ).toBeFocused();
  });

  test("moving focus out of the header closes the menu", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.focus();
    await page.keyboard.press("Enter");
    await expectOpen(services);
    await page.locator("main").getByRole("link").first().focus();
    await expectClosed(services);
  });
});

// Chromium under automation rarely keeps pages in the cache, so dispatch the event a restore fires.
const restore = (page: Page) =>
  page.evaluate(() => {
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
  });

test.describe("back/forward cache", () => {
  test("a restored page shows every menu closed", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.click();
    await expectOpen(services);
    await restore(page);
    await expectClosed(services);
    await expectAllClosed(page);
    await expect(page.locator("[data-menu-shell]")).toBeHidden();
  });

  test("a restored page cancels a pending hover", async ({ page }) => {
    const services = trigger(page, "Services");
    await services.hover();
    await page.clock.runFor(50);
    await restore(page);
    await page.clock.runFor(1000);
    await expectAllClosed(page);
  });
});
