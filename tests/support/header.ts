import { expect, type Locator, type Page } from "@playwright/test";

export const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main" });

/** A menu button in the desktop bar, by its visible label. */
export const trigger = (page: Page, name: string) =>
  mainNav(page).getByRole("button", { name, exact: true });

/** The dropdown panel a menu button controls, found through its `aria-controls`. */
export async function panelOf(button: Locator) {
  const id = await button.getAttribute("aria-controls");
  expect(id, "menu button has aria-controls").toBeTruthy();
  return button.page().locator(`[id="${id}"]`);
}

export async function expectOpen(button: Locator) {
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(await panelOf(button)).toBeVisible();
}

export async function expectClosed(button: Locator) {
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(await panelOf(button)).toBeHidden();
}

/** Every menu button in the bar is closed. */
export async function expectAllClosed(page: Page) {
  await expect(mainNav(page).locator('[aria-expanded="true"]')).toHaveCount(0);
}

/**
 * A point outside the header and below the open dropdown, on something that is not a link or control,
 * so clicking it cannot navigate.
 */
export async function pointBelow(panel: Locator) {
  const box = await panel.boundingBox();
  expect(box, "panel has a box").toBeTruthy();
  const y = Math.round((box?.y ?? 0) + (box?.height ?? 0) + 24);
  const viewport = panel.page().viewportSize();
  expect(y, "the viewport is tall enough to leave room below the dropdown").toBeLessThan(
    viewport?.height ?? 0,
  );
  const x = await panel.page().evaluate((top) => {
    for (let left = 4; left < window.innerWidth; left += 16) {
      const element = document.elementFromPoint(left, top);
      if (
        element &&
        !element.closest("a, button, input, select, textarea, summary, label, [tabindex]")
      ) {
        return left;
      }
    }
    return 4;
  }, y);
  return { x, y };
}

/** A point inside an open dropdown panel that is blank: not on a link or a button. */
export async function blankPointIn(panel: Locator) {
  const point = await panel.evaluate((element) => {
    const box = element.getBoundingClientRect();
    for (let top = box.top + 4; top < box.bottom; top += 8) {
      for (let left = box.left + 4; left < box.right; left += 8) {
        const hit = document.elementFromPoint(left, top);
        if (hit && element.contains(hit) && !hit.closest("a, button")) {
          return { x: left, y: top };
        }
      }
    }
    return undefined;
  });
  expect(point, "the panel has blank space").toBeTruthy();
  return point ?? { x: 0, y: 0 };
}

/** The phone menu's open button. */
export const openMenuButton = (page: Page) => page.getByRole("button", { name: "Open menu" });

/** The phone menu dialog. */
export const phoneMenu = (page: Page) => page.getByRole("dialog", { name: "Menu" });
