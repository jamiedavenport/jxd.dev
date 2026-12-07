import { expect, test } from "./support/fixtures";
import { site } from "../src/lib/site";

// The contact page has no form: a visitor books a call or emails.
test("the contact page offers a call and an email", async ({ page }) => {
  await page.goto("/contact/");
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Book a call" }).first()).toHaveAttribute(
    "href",
    site.bookingURL,
  );
  await expect(main.getByRole("link", { name: site.email })).toHaveAttribute(
    "href",
    `mailto:${site.email}`,
  );
  await expect(main.locator("form")).toHaveCount(0);
});
