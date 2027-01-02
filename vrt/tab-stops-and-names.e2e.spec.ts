import { test, expect, type Page } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
  await waitForStoryReady(page);
  await page.keyboard.press("Tab");
};

// 名前の無い枠（tablist）に 1 回余計に止まっていた（T498）
for (const id of ["tabs--default", "tabnavigation--default"]) {
  test(`${id}: the first Tab press reaches the selected tab`, async ({ page }) => {
    await open(page, `components-navigation-elements-${id}`);
    await expect(page.getByRole("tab", { selected: true }).first()).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab").nth(1)).toBeFocused();
  });
}

// 止まる所に、名前が無かった（T498）
test("Table: the scrolling frame has a name", async ({ page }) => {
  await open(page, "components-data-structures-table--sticky-header");
  const frame = page.getByRole("group", { name: "Scrollable table" });
  await expect(frame).toBeFocused();
  await page.keyboard.press("PageDown");
  await expect.poll(() => frame.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
});

test("Carousel: the region has a name", async ({ page }) => {
  await open(page, "components-media-carousel--basic");
  await expect(page.getByRole("region", { name: "Slides", exact: true })).toBeFocused();
});
