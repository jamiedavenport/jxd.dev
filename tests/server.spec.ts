import { expect, test } from "./support/fixtures";

// scripts/serve.ts follows public/_redirects and serves the 404 page as Cloudflare does, so these
// check the rules the build ships with.

test("a missing page answers 404 with the not found page", async ({ page }) => {
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle(/not found/i);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("a renamed page redirects permanently", async ({ request }) => {
  const response = await request.get("/how-we-work/", { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers().location).toBe("/process/");
});

test("a hidden section redirects temporarily", async ({ request }) => {
  const response = await request.get("/work/", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe("/services/");
});

test("a post from the earlier blog redirects to the blog", async ({ request }) => {
  const response = await request.get("/blog/start-on-bun/", { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe("/blog/");
});

test("the old feed address redirects to the blog feed", async ({ request }) => {
  const response = await request.get("/rss.xml", { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers().location).toBe("/blog/rss.xml");
});
