import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

/** A record as `@boroughjs/web` posts it to `/borough/records`. */
export type BoroughRecord = {
  source: { app: string; commit?: string };
  name: string;
  fields?: Record<string, { text?: string }>;
  operation?: { kind: string };
  moment?: { kind: string };
};

/**
 * Playwright's `test`, with analytics kept local. The built site loads OpenPanel, and test runs must
 * not send it page views. Borough's route only exists on the Worker, so `borough` answers it and
 * holds every record the page posted. Every spec imports `test` and `expect` from here.
 */
export const test = base.extend<{ blockAnalytics: undefined; borough: BoroughRecord[] }>({
  blockAnalytics: [
    async ({ context }, use) => {
      await context.route(/^https:\/\/([\w-]+\.)*openpanel\.dev\//, (route) => route.abort());
      await use(undefined);
    },
    { auto: true },
  ],
  borough: [
    async ({ context }, use) => {
      const records: BoroughRecord[] = [];
      await context.route("**/borough/records", async (route) => {
        const body = route.request().postData();
        if (body) {
          const posted: { records: BoroughRecord[] } = JSON.parse(body);
          records.push(...posted.records);
        }
        await route.fulfill({ status: 204 });
      });
      await use(records);
    },
    { auto: true },
  ],
});
