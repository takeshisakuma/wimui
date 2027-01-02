import { test, expect } from "@playwright/test";

// T499: 実機のナレーターで見つけた 3 件。単体テストのイベントは座標も button も手で決めるので、
// Chrome が実際に届けるものは、ここでしか見えない。
const STORY_URL = (id: string) => `/iframe.html?id=${id}&viewMode=story&globals=locale:en`;

test.describe("ContextMenu opened from the keyboard", () => {
  for (const key of ["Shift+F10", "ContextMenu", "Enter"]) {
    test(`${key} moves focus into the menu`, async ({ page }) => {
      await page.goto(STORY_URL("components-overlays-contextmenu--basic"));
      const trigger = page.getByTestId("context-menu-trigger").first();
      await trigger.focus();
      await page.keyboard.press(key);

      const items = page.getByRole("menuitem");
      await expect(items.nth(0)).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await expect(items.nth(1)).toBeFocused();

      await page.keyboard.press("Escape");
      await expect(page.getByRole("menu")).toHaveCount(0);
      await expect(trigger).toBeFocused();
    });
  }

  test("right-click leaves focus on the region", async ({ page }) => {
    await page.goto(STORY_URL("components-overlays-contextmenu--basic"));
    const trigger = page.getByTestId("context-menu-trigger").first();
    await trigger.click({ button: "right" });
    await expect(page.getByRole("menu")).toBeVisible();
    await expect(page.getByRole("menuitem").first()).not.toBeFocused();
  });
});

test("ScrollArea is a named group", async ({ page }) => {
  await page.goto(STORY_URL("components-utilities-scrollarea--default"));
  const area = page.getByRole("group", { name: "Scrollable area" });
  await expect(area).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(area).toBeFocused();
});

test("HoverCard content describes its trigger once focus opens it", async ({ page }) => {
  await page.goto(STORY_URL("components-overlays-hovercard--instant"));
  const trigger = page.locator('.wim-hover-card > [tabindex="0"]');
  await expect(trigger).not.toHaveAttribute("aria-describedby", /.*/);

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAccessibleDescription(/instantly|immediately/i);

  await page.keyboard.press("Escape");
  await expect(trigger).not.toHaveAttribute("aria-describedby", /.*/);
});
