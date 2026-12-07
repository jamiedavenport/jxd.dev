import { expect, test } from "./support/fixtures";

test("the skip link is the first tab stop and shows above the header", async ({ page }) => {
  await page.goto("/pricing/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  const onTop = await skip.evaluate((link) => {
    const box = link.getBoundingClientRect();
    const top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return box.width > 0 && box.height > 0 && (top === link || link.contains(top));
  });
  expect(onTop, "nothing covers the focused skip link").toBe(true);

  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
