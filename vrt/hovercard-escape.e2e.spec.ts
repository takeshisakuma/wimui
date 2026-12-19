import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/**
 * HoverCard は Escape で閉じられること（WCAG 1.4.13: ポインタもフォーカスも動かさずに消せる）。
 *
 * 閉じたあと、ポインタが引き金の上で数 px 動いただけで開き直さないことも見る。Floating UI の `useHover` は
 * 既定（`move: true`）だと動きでも開くので、閉じても手の震えで戻ってくる。
 */
const url = "/iframe.html?id=components-overlays-hovercard--default&viewMode=story&globals=locale:en";
const surface = '#storybook-root [class*="_content_"]';
const trigger = "#storybook-root .wim-hover-card > *";

test.beforeEach(async ({ page }) => {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);
});

test("HoverCard: Escape closes it under the pointer, and it stays closed until the pointer comes back", async ({ page }) => {
  const target = page.locator(trigger).first();
  const card = page.locator(surface);
  await target.hover();
  await expect(card).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(card).toHaveCount(0);

  const box = (await target.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2 + 3, box.y + box.height / 2 + 3);
  await page.mouse.move(box.x + box.width / 2 + 5, box.y + box.height / 2 + 5);
  // 開くまでの待ちは 700ms。それを過ぎても開かないことを見る
  await page.waitForTimeout(1200);
  await expect(card).toHaveCount(0);

  // 対照: いったん外れて戻れば、また開く
  await page.mouse.move(0, 0);
  await target.hover();
  await expect(card).toBeVisible();
});

test("HoverCard: Escape closes it when opened by focus, and focus stays on the trigger", async ({ page }) => {
  const target = page.locator(trigger).first();
  await page.keyboard.press("Tab");
  await expect(target).toBeFocused();
  await expect(page.locator(surface)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.locator(surface)).toHaveCount(0);
  await expect(target).toBeFocused();
});
