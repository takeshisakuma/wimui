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

test("SortableList: the Move button reorders, keeps focus, and is not covered by the next item", async ({ page }) => {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);

  const items = page.locator("#storybook-root li[draggable]");
  const status = page.locator("#storybook-root").getByRole("status");
  const label = (await items.first().innerText()).trim();
  const move = page.getByRole("button", { name: `Move ${label}`, exact: true });
  const shown = () => move.evaluate((el) => Number(getComputedStyle(el.parentElement!.parentElement!).opacity));
  expect(await shown()).toBe(0);

  await page.keyboard.press("Tab");
  await expect.poll(shown).toBe(1);
  await page.keyboard.press("Tab");
  await expect(move).toBeFocused();
  await page.keyboard.press("Enter");
  const up = page.getByRole("button", { name: "Move up", exact: true });
  const down = page.getByRole("button", { name: "Move down", exact: true });
  await expect(up).toBeDisabled();
  // 一覧は後ろの項目に重なる。その場所を押したとき、後ろの項目ではなく一覧が受けること
  for (const option of [up, down]) {
    expect(
      await option.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }),
    ).toBe(true);
  }

  // 下へ動かすと項目の DOM が入れ直される。それでもフォーカスがボタンに残ること
  await down.click();
  await expect(items.nth(1)).toHaveAccessibleName(label);
  await expect(move).toBeFocused();
  await expect(down).toHaveCount(0);
  await expect(status).toHaveText("Moved to position 2");

  await page.keyboard.press("Enter");
  await up.click();
  await expect(items.first()).toHaveAccessibleName(label);
  await expect(move).toBeFocused();
  await expect(status).toHaveText("Moved to position 1");
});
