import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

// 削除ボタンは行のホバーかフォーカスでだけ見える。タッチ端末にはホバーが無く、見えないまま押せていた
// （JsonViewer の T434 と同じ形）。

test.describe("ThreadList delete buttons on touch devices", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("are visible without hovering, and do not cover the row's text", async ({ page }) => {
    await page.goto("/iframe.html?id=components-ai-threadlist--with-actions&viewMode=story&globals=locale:en");
    await waitForStoryReady(page);

    const result = await page.evaluate(() => ({
      touch: matchMedia("(hover: none) and (pointer: coarse)").matches,
      rows: [...document.querySelectorAll<HTMLElement>('.wim-thread-list button[class*="_deleteButton_"]')].map((button) => {
        const row = button.parentElement!.querySelector<HTMLElement>('[class*="_thread_"]')!;
        const style = getComputedStyle(row);
        const contentRight = row.getBoundingClientRect().right - parseFloat(style.paddingRight);
        return { opacity: getComputedStyle(button).opacity, gap: button.getBoundingClientRect().left - contentRight };
      }),
    }));

    // 対照: タッチ端末として動いていて、削除ボタンがある
    expect(result.touch).toBe(true);
    expect(result.rows.length).toBeGreaterThan(0);
    expect(result.rows.filter((row) => row.opacity !== "1"), "hidden buttons").toEqual([]);
    expect(result.rows.filter((row) => row.gap < 0), "buttons over the text").toEqual([]);
  });
});
