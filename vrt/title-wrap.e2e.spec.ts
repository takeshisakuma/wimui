import { test, expect } from "@playwright/test";

import { waitForStoryReady } from "./story-ready";

/**
 * 日本語の見出しが、言葉の途中で折り返さないこと（T476）。
 * 画像の比較は英語でしか撮らないので、日本語の折り返しはここで見る。
 */
test("Title breaks Japanese headings between phrases and leaves no short last line", async ({ page }) => {
  await page.goto("/iframe.html?id=components-typography-icons-title--wrapping&viewMode=story&globals=locale:ja");
  await waitForStoryReady(page);
  const title = page.locator(".wim-title:lang(ja)");
  await expect(title).toBeVisible();

  // 1 行に収まらない幅を順に試し、どの幅でも同じ約束が成り立つことを見る
  for (const width of [200, 240, 280, 320]) {
    const { lines, midWord } = await title.evaluate((el, w) => {
      el.parentElement!.style.width = `${w}px`;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const node = walker.nextNode() as Text;
      const found: { top: number; text: string }[] = [];
      const breaks: number[] = [];
      for (let i = 0; i < node.length; i++) {
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const { top, height } = range.getBoundingClientRect();
        const last = found.at(-1);
        if (!last || top - last.top > height * 0.6) {
          if (last) breaks.push(i);
          found.push({ top, text: node.data[i] });
        } else {
          last.text += node.data[i];
        }
      }
      const words = new Set([...new Intl.Segmenter("ja", { granularity: "word" }).segment(node.data)].map((s) => s.index));
      return { lines: found.map((l) => l.text), midWord: breaks.filter((b) => !words.has(b)).length };
    }, width);
    expect(lines.length, `${width}px で折り返していない`).toBeGreaterThan(1);
    expect(midWord, `${width}px: ${lines.join(" / ")}`).toBe(0);
    expect(lines.at(-1)!.length, `${width}px: ${lines.join(" / ")}`).toBeGreaterThan(2);
  }
});
