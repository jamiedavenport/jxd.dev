import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

/**
 * Playwright's `test`, with analytics blocked: the built site loads OpenPanel, and test runs must not
 * send it page views. Every spec imports `test` and `expect` from here.
 */
export const test = base.extend<{ blockAnalytics: undefined }>({
  blockAnalytics: [
    async ({ context }, use) => {
      await context.route(/^https:\/\/([\w-]+\.)*openpanel\.dev\//, (route) => route.abort());
      await use(undefined);
    },
    { auto: true },
  ],
});
