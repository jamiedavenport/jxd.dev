import { expect, test } from "./support/fixtures";
import { mainNav, openMenuButton, phoneMenu } from "./support/header";
import { builtPages } from "./support/page";

test.describe("phone menu", () => {
  test("opens, lists every section and closes", async ({ page }) => {
    await page.goto("/");
    const open = openMenuButton(page);
    const menu = phoneMenu(page);
    await expect(mainNav(page)).toBeHidden();

    await open.tap();
    await expect(menu).toBeVisible();

    // The desktop bar is hidden at this width but still in the page, built from the same menus.
    const sections = await page
      .getByRole("navigation", { name: "Main", includeHidden: true })
      .getByRole("button", { includeHidden: true })
      .allTextContents();
    expect(sections.length).toBeGreaterThan(0);
    const phoneNav = menu.getByRole("navigation", { name: "Mobile" });
    for (const name of sections.map((text) => text.trim())) {
      // oxlint-disable-next-line no-await-in-loop
      await expect(
        phoneNav.getByRole("link", { name, exact: true }),
        `section "${name}"`,
      ).toBeVisible();
    }
    const desktopLinks = await page
      .locator("[data-menu-panel] ul a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    const phoneLinks = await phoneNav
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(desktopLinks.length).toBeGreaterThan(0);
    expect(phoneLinks).toEqual(expect.arrayContaining(desktopLinks));
    await expect(phoneNav.getByRole("link", { name: "Contact", exact: true })).toBeVisible();

    await menu.getByRole("button", { name: "Close menu" }).tap();
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();
  });

  test("Escape closes the menu", async ({ page }) => {
    await page.goto("/");
    await openMenuButton(page).tap();
    const menu = phoneMenu(page);
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("following a link closes the menu", async ({ page }) => {
    await page.goto("/");
    await openMenuButton(page).tap();
    const menu = phoneMenu(page);
    await menu.getByRole("link", { name: "Contact", exact: true }).tap();
    await expect(page).toHaveURL("/contact/");
    await expect(phoneMenu(page)).toBeHidden();
  });
});

test.describe("no horizontal scroll at 375px", () => {
  for (const path of builtPages) {
    test(path, async ({ page }) => {
      await page.goto(path);
      const result = await page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        // Name the elements that stick out, outermost first, to point at the cause.
        const offenders =
          scrollWidth > width
            ? [...document.body.querySelectorAll("*")]
                .filter((element) => element.getBoundingClientRect().right > width + 1)
                .slice(0, 5)
                .map((element) => {
                  const id = element.id ? `#${element.id}` : "";
                  const classes = [...element.classList].slice(0, 4).map((name) => `.${name}`);
                  const right = Math.round(element.getBoundingClientRect().right);
                  return `<${element.tagName.toLowerCase()}${id}${classes.join("")}> right edge ${right}px`;
                })
            : [];
        return { width, scrollWidth, offenders };
      });
      expect(
        result.scrollWidth,
        `page is ${result.scrollWidth}px wide:\n${result.offenders.join("\n")}`,
      ).toBeLessThanOrEqual(result.width);
    });
  }
});
