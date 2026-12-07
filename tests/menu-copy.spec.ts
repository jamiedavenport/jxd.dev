import { expect, test } from "./support/fixtures";
import { lineCount } from "./support/page";

// Every item in the header menus shows exactly two lines of description, at every desktop width.
// The description box has a fixed width, so a failure here means the copy is too short or too long.
for (const width of [1024, 1280, 1920]) {
  test(`menu descriptions are two lines at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const panels = page.locator("[data-menu-panel]");
    const count = await panels.count();
    expect(count).toBeGreaterThan(0);
    const items: { text: string; lines: number }[] = [];
    for (let i = 0; i < count; i++) {
      // One panel shows at a time, as in the real menu. Each step changes what is visible, so they
      // run in order.
      // oxlint-disable-next-line no-await-in-loop
      await page.evaluate((index) => {
        const shell = document.querySelector<HTMLElement>("[data-menu-shell]");
        if (shell) {
          shell.hidden = false;
        }
        document.querySelectorAll<HTMLElement>("[data-menu-panel]").forEach((panel, j) => {
          panel.hidden = j !== index;
        });
      }, i);
      const descriptions = panels.nth(i).locator("[data-menu-description]");
      // oxlint-disable-next-line no-await-in-loop
      const [texts, lines] = await Promise.all([
        descriptions.allTextContents(),
        descriptions.all().then((all) => Promise.all(all.map((item) => item.evaluate(lineCount)))),
      ]);
      items.push(...texts.map((text, j) => ({ text: text.trim(), lines: lines[j] ?? 0 })));
    }
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.lines, item.text).toBe(2);
    }
  });
}
