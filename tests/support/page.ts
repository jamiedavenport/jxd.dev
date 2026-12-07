import type { Page } from "@playwright/test";
import { buildDir } from "../../scripts/lib/assets";
import { sitemapPaths } from "../../scripts/lib/sitemap";

/** The path of every page in the build's sitemap. */
export const builtPages = sitemapPaths(buildDir());

/**
 * Opens a page under a paused fake clock, so tests step through the header's hover intent and close
 * delays exactly instead of sleeping.
 */
export async function gotoPaused(page: Page, path = "/") {
  await page.clock.install();
  await page.goto(path);
  await page.clock.pauseAt(Date.now() + 10_000);
}

/**
 * How many lines of text an element shows: its height over its line height. Runs in the browser, so
 * pass it to `locator.evaluate` or `evaluateAll` as is.
 */
export function lineCount(element: Element) {
  return Math.round(
    element.getBoundingClientRect().height /
      Number.parseFloat(getComputedStyle(element).lineHeight),
  );
}
