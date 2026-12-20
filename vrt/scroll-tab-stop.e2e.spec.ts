import { test, expect, type Page } from "@playwright/test";

/**
 * T461: 押すものもスクロールする先も無い箱で、Tab が止まらないこと。
 * はみ出したときは、キーボードでスクロールできるように止まる（jsdom は寸法を持たないので、ここで確かめる）。
 */
const open = async (page: Page, id: string, selector: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
  await expect(page.locator(selector).first()).toBeVisible();
};

test("GaugeChart has no Tab stop", async ({ page }) => {
  await open(page, "components-visualization-gaugechart--default", ".wim-gauge-chart svg");
  await expect(page.locator(".wim-gauge-chart path").first()).toBeVisible();
  await expect(page.locator(".wim-gauge-chart [tabindex='0']")).toHaveCount(0);
});

test("CodeBlock is a Tab stop only while it overflows", async ({ page }) => {
  await open(page, "components-ai-codeblock--default", ".wim-code-block");
  const body = page.locator(".wim-code-block pre").first().locator("xpath=..");
  await expect(body).not.toHaveAttribute("tabindex");
  // 部品を再描画せずにはみ出させる。480px 以下では折り返すので、それより広い幅で長い行を入れる
  await page.locator(".wim-code-block").first().evaluate((el) => {
    el.querySelector("code")!.textContent = "const value = 1; ".repeat(40);
    el.style.width = "600px";
  });
  await expect(body).toHaveAttribute("tabindex", "0");
  await body.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => body.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  // 広げ直しても、フォーカスは body へ落ちない
  await page.locator(".wim-code-block").first().evaluate((el) => {
    el.querySelector("code")!.textContent = "const value = 1;";
    el.style.width = "";
  });
  await expect.poll(() => body.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(body).toBeFocused();
});

test("Splitter: a panel becomes a Tab stop when its own content grows", async ({ page }) => {
  await open(page, "components-layout-splitter--horizontal", "[data-testid='splitter-panel']");
  const panel = page.getByTestId("splitter-panel").first();
  await expect(panel).not.toHaveAttribute("tabindex");
  await panel.evaluate((el) => {
    (el.firstElementChild as HTMLElement).style.height = "3000px";
  });
  await expect(panel).toHaveAttribute("tabindex", "0");
});

test("a box that starts to overflow when the web font arrives becomes a Tab stop", async ({ page }) => {
  // 書体が届くと文字の幅だけが変わり、器の寸法は変わらない。ResizeObserver だけでは拾えず、
  // スクロールできるのにキーボードで辿れない箱が残った（CI の a11y で検出）
  await page.goto("/iframe.html?id=components-ai-codediffviewer--large-diff&viewMode=story&globals=locale:en");
  const body = page.locator(".wim-code-diff-viewer [class*='_body_']").first();
  const pane = body.locator("[class*='_splitPane_']").first();
  await expect(pane).toBeVisible();
  // 収まっている状態にしてから、再描画なしで文字の幅だけを変え、書体の完了を知らせる
  await page.setViewportSize({ width: 2400, height: 800 });
  await expect(pane).not.toHaveAttribute("tabindex");
  await pane.evaluate((el) => {
    for (const row of el.children) (row as HTMLElement).style.letterSpacing = "40px";
    document.fonts.dispatchEvent(new Event("loadingdone"));
  });
  await expect(pane).toHaveAttribute("tabindex", "0");
});
