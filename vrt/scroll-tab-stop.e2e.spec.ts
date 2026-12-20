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
