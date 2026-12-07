import { expect, test } from "./support/fixtures";

// /studio/icons/ draws every icon at 16px on a canvas and measures it. Custom icons pass when their ink
// is within 15% of the range of Lucide icons at least 12px each way. This test reads the page's own
// results, so the rule lives in one place.
test("custom icons stay within the Lucide weight range", async ({ page }) => {
  await page.goto("/studio/icons/");
  const table = page.locator("tbody[data-checked]");
  await expect(table).toBeAttached({ timeout: 15_000 });
  // The page writes "failed: <error>" here when its check throws.
  expect(await table.getAttribute("data-checked"), "the page's check ran").toBe("");

  const [low, high] = ((await table.getAttribute("data-lucide-range")) ?? "")
    .split(" ")
    .map(Number);
  expect(Number.isFinite(low) && Number.isFinite(high), "the page measured a Lucide range").toBe(
    true,
  );
  expect(low).toBeGreaterThan(0);

  const icons = await page.locator("tr[data-custom]").evaluateAll((rows) =>
    rows.map((row) => ({
      name: row.getAttribute("data-icon") ?? "",
      ink: Number(row.getAttribute("data-ink")),
      pass: row.getAttribute("data-pass"),
    })),
  );
  expect(icons.length, "the page lists custom icons").toBeGreaterThan(0);
  expect(
    icons.filter((icon) => icon.pass === null).map((icon) => icon.name),
    "every custom icon was measured",
  ).toEqual([]);

  const range = `${((low ?? 0) * 0.85).toFixed(1)} to ${((high ?? 0) * 1.15).toFixed(1)}`;
  const failures = icons
    .filter((icon) => icon.pass !== "true")
    .map(
      (icon) =>
        `${icon.name}: ink ${icon.ink.toFixed(1)}, allowed ${range} (Lucide ${low} to ${high})`,
    );
  expect(failures, "custom icons outside the allowed ink range").toEqual([]);
});
