import { expect, test } from "./support/fixtures";
import type { BoroughRecord } from "./support/fixtures";
import { site } from "../src/lib/site";

const eventsNamed = (records: BoroughRecord[], name: string) =>
  records.filter((record) => record.moment?.kind === "KIND_EVENT" && record.name === name);

// A page view is sent when it ends. The library ends it on pagehide, as when the tab closes.
test("a page view reaches Borough's route as jxd/web", async ({ page, borough }) => {
  await page.goto("/pricing/");
  await page.evaluate(() => dispatchEvent(new PageTransitionEvent("pagehide")));
  await expect
    .poll(() => borough.find((record) => record.name === "/pricing/"))
    .toMatchObject({ source: { app: "jxd/web" }, operation: { kind: "KIND_PAGE" } });
});

test("contact links are tracked by channel", async ({ page, borough }) => {
  await page.route(/^https:\/\/cal\.com\//, (route) => route.abort());
  await page.goto("/contact/");
  const main = page.locator("main");
  await main.getByRole("link", { name: site.email }).click();
  await main
    .getByRole("link", { name: "Book a call" })
    .first()
    .click({ modifiers: ["ControlOrMeta"] });
  await expect
    .poll(
      () => eventsNamed(borough, "ContactClicked").map((record) => record.fields?.channel?.text),
      {
        timeout: 10_000,
      },
    )
    .toEqual(["email", "booking"]);
  expect(eventsNamed(borough, "OutboundLinkClicked")).toHaveLength(0);
});

test("a link to another site is tracked by its host", async ({ page, borough }) => {
  await page.route(/^https:\/\/github\.com\//, (route) => route.abort());
  await page.goto("/");
  await page.locator(`a[href^="${site.githubURL}"]`).first().click({ button: "middle" });
  await expect
    .poll(
      () => eventsNamed(borough, "OutboundLinkClicked").map((record) => record.fields?.host?.text),
      {
        timeout: 10_000,
      },
    )
    .toEqual(["github.com"]);
});
