import { test, expect, type Locator, type Page } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
  await waitForStoryReady(page);
};

// `min-width` を自分で持つ要素は、flex の「中身より縮まない」が外れ、狭い横並びで文字が面の外へ出る（T487）。
// 幅 160px の横並びに長い文と並べて置き、文字の幅が箱を越えないことを見る。
const PARTS: [string, string, string][] = [
  ["Badge", "components-data-indicators-badge--primary", ".wim-badge"],
  ["Checkbox", "components-selection-controls-checkbox--default", ".wim-checkbox"],
  ["Radio", "components-selection-controls-radio--default", ".wim-radio"],
  ["CommandPalette trigger", "components-overlays-commandpalette--default", "#storybook-root button"],
];

/** 中の文字が、箱の左右から出ている量（px） */
const overflowInNarrowRow = (target: Locator) =>
  target.evaluate((el) => {
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;width:160px";
    const copy = el.cloneNode(true) as HTMLElement;
    const sibling = document.createElement("span");
    sibling.style.minWidth = "0";
    sibling.textContent = "wide sibling text that wraps ".repeat(8);
    row.append(copy, sibling);
    el.parentElement?.append(row);
    const range = document.createRange();
    range.selectNodeContents(copy);
    const box = copy.getBoundingClientRect();
    const content = range.getBoundingClientRect();
    return { text: copy.textContent?.trim().length ?? 0, over: Math.max(content.right - box.right, box.left - content.left) };
  });

test.describe("text stays inside the part in a narrow row", () => {
  for (const [name, id, selector] of PARTS) {
    test(name, async ({ page }) => {
      await open(page, id);
      const result = await overflowInNarrowRow(page.locator(selector).first());
      // 対照: 文字が無ければ、何も確かめていない
      expect(result.text).toBeGreaterThan(2);
      expect(result.over).toBeLessThanOrEqual(1);
    });
  }

  for (const story of ["single-selection", "full-width"]) {
    test(`ToggleGroup ${story}: options keep their text and the group scrolls`, async ({ page }) => {
      await open(page, `components-selection-controls-togglegroup--${story}`);
      const result = await page.locator("#storybook-root button").first().evaluate((first) => {
        const group = first.parentElement as HTMLElement;
        const parent = group.parentElement as HTMLElement;
        parent.style.width = "160px";
        const items = [...group.querySelectorAll<HTMLElement>("button")];
        group.scrollLeft = group.scrollWidth;
        const last = items[items.length - 1].getBoundingClientRect();
        return {
          items: items.length,
          cut: items.filter((item) => item.scrollWidth > item.clientWidth + 1).map((item) => item.textContent),
          groupWidth: group.getBoundingClientRect().width,
          lastHidden: last.right - group.getBoundingClientRect().right,
          scrolled: group.scrollLeft,
        };
      });
      expect(result.items).toBeGreaterThan(2);
      expect(result.cut, "options whose text is cut").toEqual([]);
      expect(result.groupWidth).toBeLessThanOrEqual(160);
      // 対照: 入りきっているなら、この状態を確かめていない
      expect(result.scrolled).toBeGreaterThan(0);
      expect(result.lastHidden).toBeLessThanOrEqual(0);
    });
  }
});

test("Gallery: the selected count stays on one line next to many actions", async ({ page }) => {
  await open(page, "components-media-gallery--selected-narrow");
  const toolbar = page.getByRole("toolbar");
  const lines = await toolbar.locator("> span").evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
  });
  expect(lines).toBe(1);
  expect(await toolbar.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});

test("Table: the caption uses the full width when rows become cards", async ({ page }) => {
  await open(page, "components-data-structures-table--mobile-card-with-caption");
  const widths = await page.locator("caption").evaluate((el) => ({
    caption: el.getBoundingClientRect().width,
    table: el.closest("table")?.getBoundingClientRect().width ?? 0,
  }));
  expect(widths.table).toBeGreaterThan(200);
  expect(widths.caption).toBeGreaterThan(widths.table - 4);
});

test("Banner: the title and the description are on separate lines when narrow", async ({ page }) => {
  await open(page, "components-alerts-notifications-banner--narrow");
  const gap = await page.locator(".wim-banner").evaluate((el) => {
    const texts = [...el.querySelectorAll<HTMLElement>("span")].filter((s) => /title|description/.test(s.className));
    return { count: texts.length, gap: texts[1].getBoundingClientRect().top - texts[0].getBoundingClientRect().bottom };
  });
  expect(gap.count).toBe(2);
  expect(gap.gap).toBeGreaterThanOrEqual(-1);
});
