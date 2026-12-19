import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/**
 * SortableList の項目は中身の文字を名前に持ち、動かした結果を告げること。
 * 以前は、どの項目の名前も「Drag to reorder」だった（T457）。
 */
const url = "/iframe.html?id=components-data-structures-sortablelist--default&viewMode=story&globals=locale:en";

test("SortableList: items are named by their content, and a move is announced with focus kept", async ({ page }) => {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);

  const items = page.locator("#storybook-root li");
  const status = page.locator("#storybook-root").getByRole("status");
  const labels = (await items.allInnerTexts()).map((text) => text.trim());
  expect(new Set(labels).size).toBe(labels.length);
  for (const [i, label] of labels.entries()) {
    await expect(items.nth(i)).toHaveAccessibleName(label);
  }
  await expect(status).toHaveText("");

  await page.keyboard.press("Tab");
  await expect(items.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(items.nth(1)).toHaveAccessibleName(labels[0]);
  await expect(items.nth(1)).toBeFocused();
  await expect(status).toHaveText("Moved to position 2");

  await page.keyboard.press("ArrowUp");
  await expect(items.first()).toHaveAccessibleName(labels[0]);
  await expect(items.first()).toBeFocused();
  await expect(status).toHaveText("Moved to position 1");
});
