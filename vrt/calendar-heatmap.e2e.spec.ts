import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/**
 * CalendarHeatmap は、キーボードで日ごとの件数を読めること（T457）。以前は、マスに Tab が届かず、
 * 現地時刻を UTC に変えていたので、日本ではマスが 1 日ずれた行に入っていた（CI は UTC なので気づけなかった）。
 */
const url = "/iframe.html?id=components-visualization-calendarheatmap--default&viewMode=story&globals=locale:en";

for (const timezoneId of ["Asia/Tokyo", "America/Sao_Paulo"]) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId });

    test("CalendarHeatmap: one Tab stop, arrow keys, tooltip, and the right weekday", async ({ page }) => {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await waitForStoryReady(page);

      const misplaced = await page.locator('#storybook-root [role="row"]').evaluateAll((rows) =>
        rows.flatMap((row) =>
          [...row.querySelectorAll<HTMLElement>("[data-date]")]
            .filter((cell, weekday) => new Date(`${cell.dataset.date}T00:00:00Z`).getUTCDay() !== weekday)
            .map((cell) => cell.dataset.date),
        ),
      );
      expect(misplaced).toEqual([]);

      const year = await page.evaluate(() => new Date().getFullYear());
      const cell = (date: string) => page.locator(`#storybook-root [data-date="${date}"]`);
      const tooltip = page.getByRole("tooltip");

      await page.keyboard.press("Tab");
      await expect(cell(`${year}-01-01`)).toBeFocused();
      await expect(tooltip).toContainText(`${year}-01-01, activities: 1`);

      await page.keyboard.press("ArrowRight");
      await expect(cell(`${year}-01-08`)).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await expect(cell(`${year}-01-09`)).toBeFocused();
      await expect(tooltip).toHaveCount(1);
      await expect(tooltip).toContainText(`${year}-01-09, activities: 9`);

      // もう一度 Tab を押すと、マスを 1 つずつ回らずに表から出る
      await page.keyboard.press("Tab");
      await expect(page.locator("#storybook-root [data-date]:focus")).toHaveCount(0);
    });
  });
}

for (const locale of ["en", "ja", "pt"]) {
  for (const width of [1280, 390]) {
    test(`CalendarHeatmap: the 12 month labels sit over their own week (${locale}, ${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(url.replace("locale:en", `locale:${locale}`), { waitUntil: "domcontentloaded" });
      await waitForStoryReady(page);

      const labels = await page.locator('#storybook-root [data-part="month-label"]').evaluateAll((nodes) =>
        nodes.map((node) => {
          const row = node.closest('[role="row"]')!;
          const cell = row.querySelector("[data-date]")!.getBoundingClientRect();
          const box = node.getBoundingClientRect();
          const scroller = node.closest('[role="grid"]')!.parentElement!.getBoundingClientRect();
          return {
            left: box.left,
            right: box.right,
            offset: Math.abs(box.left - cell.left),
            aboveCells: box.bottom <= cell.top,
            insideTop: box.top >= scroller.top,
          };
        }),
      );
      expect(labels).toHaveLength(12);
      labels.forEach((label, i) => {
        expect(label.offset).toBeLessThan(1);
        expect(label.aboveCells).toBe(true);
        expect(label.insideTop).toBe(true);
        if (i > 0) expect(label.left).toBeGreaterThan(labels[i - 1].right);
      });
    });
  }
}
