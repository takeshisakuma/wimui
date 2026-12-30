import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

// T483: JsonViewer のコピーは、押しても画面に何も出なかった。ほかの 4 つと同じ形で、結果を見せて告げる。
// 声で伝えるのは領域だけ。ボタンの名前は替えない（2 秒後に戻した名前が、もう一度読まれていた）。
const CASES = [
  { id: "components-buttons-copybutton--default", idle: "Copy to clipboard", done: "Copied" },
  { id: "components-data-structures-jsonviewer--default", idle: "Copy JSON", done: "Copied" },
  { id: "components-ai-codeblock--default", idle: "Copy code", done: "Copied!" },
];

test.describe("Copy buttons report the result", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  for (const { id, idle, done } of CASES) {
    test(id, async ({ page }) => {
      await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
      await waitForStoryReady(page);

      const button = page.getByRole("button", { name: idle, exact: true });
      const iconBefore = await button.locator("svg").innerHTML();
      const box = await button.boundingBox();
      await button.focus();
      await page.keyboard.press("Enter");

      const status = page.getByRole("status").filter({ hasText: done });
      await expect(status).toHaveCount(1);
      await expect(button).toBeFocused();
      await expect(button).toHaveAccessibleDescription("");
      expect(await button.locator("svg").innerHTML()).not.toBe(iconBefore);
      expect(await button.boundingBox()).toEqual(box);
      expect((await page.evaluate(() => navigator.clipboard.readText())).length).toBeGreaterThan(0);

      await expect(status).toHaveCount(0);
      expect(await button.locator("svg").innerHTML()).toBe(iconBefore);
      await expect(button).toBeFocused();
    });
  }
});
