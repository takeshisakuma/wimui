import { test, expect, type Page } from "@playwright/test";

// 送信に失敗したときの一覧。jsdom では見えない「画面の中へ入るか」と、部品ごとの本物のフォーカス先を見る
const open = async (page: Page) => {
  await page.goto("/iframe.html?id=components-form-layout-errorsummary--default&viewMode=story&globals=locale:en");
  await expect(page.getByRole("link", { name: "Choose the beans" })).toBeVisible();
};
const summary = (page: Page) => page.locator(".wim-error-summary");

// [一覧の文, 移る先]
const items: [string, (page: Page) => ReturnType<Page["locator"]>][] = [
  ["Enter an email address like name@example.com", (page) => page.getByRole("textbox", { name: "Email" })],
  ["Choose the beans", (page) => page.locator("#bean")],
  ["Choose a grind", (page) => page.getByRole("radio", { name: "Whole beans" })],
  ["Choose a delivery date", (page) => page.locator("#date")],
  ["Agree to the trading terms to continue", (page) => page.locator("#terms")],
];

test.describe("ErrorSummary", () => {
  for (const width of [1280, 390]) {
    test(`each item moves focus to its field and brings it into view (${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 480 });
      await open(page);
      for (const [message, field] of items) {
        const link = page.getByRole("link", { name: message });
        await link.focus();
        await page.keyboard.press("Enter");
        await expect(field(page)).toBeFocused();
        // 欄のエラー文まで画面に入っている（同意のチェックボックスは文を持たない）
        await expect(field(page)).toBeInViewport();
      }
      expect(new URL(page.url()).hash).toBe("");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("submitting moves focus to the summary, again and again, until nothing is left", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 480 });
    await open(page);
    const submit = page.getByRole("button", { name: "Apply" });
    await submit.click();
    await expect(summary(page)).toBeFocused();
    await expect(summary(page)).toBeInViewport();

    // 直した項目だけが消え、入力中にフォーカスは奪われない
    const email = page.getByRole("textbox", { name: "Email" });
    await email.fill("mimosa@example.com");
    await expect(email).toBeFocused();
    await expect(summary(page).getByRole("link")).toHaveCount(4);

    await submit.click();
    await expect(summary(page)).toBeFocused();
  });
});
