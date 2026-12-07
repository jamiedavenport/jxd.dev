import { expect, test } from "./support/fixtures";
import { builtPages } from "./support/page";

// Each tool page shows the tool's GitHub stars (counted at build time) and its example as highlighted
// code. The copy button beside the command copies it, says so, and resets.
const toolPages = builtPages.filter((path) => /^\/tools\/[^/]+\/$/.test(path));

test("the build has tool pages", () => {
  expect(toolPages.length).toBeGreaterThan(0);
});

for (const path of toolPages) {
  test(`${path} shows stars and code`, async ({ page }) => {
    await page.goto(path);
    const main = page.locator("main");
    // Either the Stars line ("166 stars on GitHub") or the "GitHub stars" fact, with a count.
    const text = (await main.textContent())?.replaceAll(/\s+/g, " ") ?? "";
    expect(text, "a GitHub star count").toMatch(
      /\d+(?:\.\d)?[kM]? stars? on GitHub|GitHub stars ?\d+(?:\.\d)?[kM]?/,
    );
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
