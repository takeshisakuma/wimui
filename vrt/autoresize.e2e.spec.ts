import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test, expect, type Locator } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

// useAutoResize は、値と窓の大きさが変わったときしか高さを測り直さなかった（T466）。入れ物だけが狭く
// なったとき・書体があとから届いたときは、折り返して増えた行が `overflow-y: hidden` の下に隠れ、
// スクロールでも読めなかった（ChatUI を 330px に狭めて 88px 分）。
//
// jsdom は折り返しも scrollHeight も持たないので、この検査は実ブラウザで行う。

const STORIES = [
  { name: "ChatUI", id: "components-ai-chatui--basic" },
  { name: "PromptInput", id: "components-ai-promptinput--default" },
  { name: "SmartSearchInput", id: "components-basic-inputs-smartsearchinput--default" },
];
const TEXT = "The quick brown fox jumps over the lazy dog and runs. ".repeat(2).trim();

/** 見えない行の高さ（px）。上限に達してスクロールできるときは、隠れていないので 0 */
const hiddenText = (textarea: Locator) =>
  textarea.evaluate((el) =>
    getComputedStyle(el).overflowY === "hidden" ? Math.max(el.scrollHeight - el.clientHeight, 0) : 0,
  );
const height = (textarea: Locator) => textarea.evaluate((el) => el.clientHeight);

for (const { name, id } of STORIES) {
  test.describe(`${name} の入力欄は、値が同じでも折り返しが変われば高さを測り直す`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(() => {
        window.addEventListener("error", (event) => {
          if (/ResizeObserver loop/.test(event.message)) document.documentElement.dataset.resizeLoop = "1";
        });
      });
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`, { waitUntil: "domcontentloaded" });
      await waitForStoryReady(page);
    });

    test("入れ物の幅だけが変わったとき", async ({ page }) => {
      const textarea = page.locator("textarea").first();
      await textarea.fill(TEXT);
      const before = await height(textarea);
      const setWidth = (width: string) =>
        page.evaluate((value) => {
          document.getElementById("storybook-root")!.style.width = value;
        }, width);

      await setWidth("240px");
      await expect.poll(() => height(textarea)).toBeGreaterThan(before);
      await expect.poll(() => hiddenText(textarea)).toBe(0);

      // 広げ直したら、余った高さも残らない
      await setWidth("");
      await expect.poll(() => height(textarea)).toBe(before);
      // 測り直しが ResizeObserver の中で高さを書くと、window の error に出る
      expect(await page.locator("html").getAttribute("data-resize-loop")).toBeNull();
    });

    test("書体があとから届いたとき", async ({ page }) => {
      const font = readFileSync(
        createRequire(import.meta.url).resolve("@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2"),
      );
      let deliver = () => {};
      const held = new Promise<void>((resolve) => (deliver = resolve));
      await page.route("**/late-font.woff2", async (route) => {
        await held;
        await route.fulfill({ body: font, contentType: "font/woff2" });
      });
      // 差が出るように、届く書体は幅だけを 2 倍近くにする（行の高さは line-height が決める）
      await page.addStyleTag({
        content: `@font-face { font-family: LateFont; src: url(/late-font.woff2); font-display: swap; size-adjust: 180%; }
          textarea { font-family: LateFont, sans-serif !important; }`,
      });
      const textarea = page.locator("textarea").first();
      await textarea.fill(TEXT);
      const before = await height(textarea);

      deliver();
      await expect.poll(() => height(textarea)).toBeGreaterThan(before);
      await expect.poll(() => hiddenText(textarea)).toBe(0);
    });
  });
}
