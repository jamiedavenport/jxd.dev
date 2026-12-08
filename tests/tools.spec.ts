import { expect, test } from "./support/fixtures";
import { builtPages } from "./support/page";

// Each tool page shows its example as highlighted code, and its GitHub stars (counted at build time)
// only from 5 up. The copy button beside the command copies it, says so, and resets.
const toolPages = builtPages.filter((path) => /^\/tools\/[^/]+\/$/.test(path));

test("the build has tool pages", () => {
  expect(toolPages.length).toBeGreaterThan(0);
});

for (const path of toolPages) {
  test(`${path} shows stars and code`, async ({ page }) => {
    await page.goto(path);
    const main = page.locator("main");
    // Any Stars line ("166 stars on GitHub") or "GitHub stars" fact shows a count of 5 or more.
    const text = (await main.textContent())?.replaceAll(/\s+/g, " ") ?? "";
    const counts = [
      ...text.matchAll(/(\d+(?:\.\d)?[kM]?) stars? on GitHub|GitHub stars ?(\d+(?:\.\d)?[kM]?)/g),
    ].map((match) => match[1] ?? match[2] ?? "");
    for (const count of counts) {
      const value =
        Number.parseFloat(count) * (count.endsWith("M") ? 1e6 : count.endsWith("k") ? 1e3 : 1);
      expect(value, `the star count "${count}"`).toBeGreaterThanOrEqual(5);
    }
    const code = main.getByRole("group", { name: /example$/ }).locator("pre code");
    await expect(code).toBeVisible();
    await expect(code).not.toBeEmpty();
    await expect(code.locator("span[style]").first(), "the code is highlighted").toBeAttached();
  });
}

test("the copy button copies the command and resets", async ({ page, context }) => {
  test.skip(toolPages.length === 0, "no tool pages");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.clock.install();
  await page.goto(toolPages[0] ?? "/");

  const button = page.getByRole("button", { name: /^Copy: / });
  const command = await button.getAttribute("data-copy");
  expect(command, "the button carries its command").toBeTruthy();
  const status = page.locator("[data-copy-status]").first();
  await expect(status).toHaveAttribute("aria-live", "polite");

  await button.click();
  await expect(button).toHaveText("Copied");
  await expect(status).toHaveText("Command copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(command);

  await page.clock.runFor(1600);
  await expect(button).toHaveText("Copy");
  await expect(status).toHaveText("");
});
