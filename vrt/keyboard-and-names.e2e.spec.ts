import { test, expect } from "@playwright/test";

// T499: 実機のナレーターで見つけた 3 件と、同じ形だった CodeDiffViewer。単体テストのイベントは座標も button も手で決めるので、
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

test("HoverCard announces its content once focus opens it", async ({ page }) => {
  await page.goto(STORY_URL("components-overlays-hovercard--instant"));
  const region = page.locator(".wim-hover-card").getByRole("status");
  await expect(region).toBeAttached();
  await expect(region).toBeEmpty();

  await page.keyboard.press("Tab");
  await expect(region).toHaveText(/immediately/);

  await page.keyboard.press("Escape");
  await expect(region).toBeEmpty();
});

// 左右のどちらがはみ出すかは、書体の幅で変わる（CI の Linux では左も、手元の Windows では右だけ）。
// 止まった枠に役割と名前があることを見る
for (const { width, name } of [
  { width: 1280, name: /^Code (before|after)$/ },
  { width: 390, name: /^Code changes$/ },
]) {
  test(`CodeDiffViewer names the frame that scrolls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(STORY_URL("components-ai-codediffviewer--large-diff"));
    await expect(page.locator('.wim-code-diff-viewer [tabindex="0"]').first()).toBeVisible();

    await page.getByRole("button", { name: "Apply" }).focus();
    await page.keyboard.press("Tab");
    const stop = page.locator(":focus");
    await expect(stop).toHaveRole("group");
    await expect(stop).toHaveAccessibleName(name);
  });
}

test("CodeDiffViewer adds no group or tab stop when everything fits", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto(STORY_URL("components-ai-codediffviewer--large-diff"));
  await expect(page.getByRole("button", { name: "Apply" })).toBeVisible();
  await expect(page.locator(".wim-code-diff-viewer [tabindex]")).toHaveCount(0);
  await expect(page.getByRole("group", { name: /^Code / })).toHaveCount(0);
});
