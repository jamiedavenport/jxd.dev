import { expect, test } from "./support/fixtures";
import { builtPages, lineCount } from "./support/page";

// Page titles (the homepage Hero and every PageHero) are two short sentences, one per line: two
// `span.block`s, each 24 characters or fewer and ending in a full stop, question mark or exclamation
// mark. Each sentence must fit on its own line, so a title is exactly two lines from a 375px phone up.
// The page's own title is the first one: /studio/components/ also shows the homepage hero as an example.
const title = "#hero-title, #page-title";
const maxLength = 24;

test.describe("page titles are two short sentences", () => {
  for (const path of builtPages) {
    test(path, async ({ page }) => {
      await page.goto(path);
      const heading = page.locator(title).first();
      test.skip((await heading.count()) === 0, "the page has no title");
      const sentences = (await heading.locator(":scope > span.block").allTextContents()).map(
        (text) => text.trim(),
      );
      expect(sentences, "two sentences, one per span.block").toHaveLength(2);
      for (const sentence of sentences) {
        expect(
          sentence.length,
          `"${sentence}" is ${maxLength} characters or fewer`,
        ).toBeLessThanOrEqual(maxLength);
        expect(sentence, "ends in . ? or !").toMatch(/[.?!]$/);
      }
    });
  }
});

for (const width of [375, 768, 1024, 1440]) {
  test.describe(`page titles are two lines at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    for (const path of builtPages) {
      test(path, async ({ page }) => {
        await page.goto(path);
        // Measure in Allo: a fallback font sets different line breaks.
        await page.evaluate(() => document.fonts.ready);
        const heading = page.locator(title).first();
        test.skip((await heading.count()) === 0, "the page has no title");
        const text = (await heading.textContent())?.trim();
        expect(await heading.evaluate(lineCount), text).toBe(2);
      });
    }
  });
}
