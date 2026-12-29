import { test, expect, type Page } from "@playwright/test";

// 一覧の中をキーボードで動いているとき、輪が付くのは、いまの 1 項目だけ。フォーカスは入力欄に残り、
// 輪は CSS だけで出すので、単体テストでは見えない。Select と Combobox は全項目に、MultiSelect と
// Cascader はどの項目にも付いていなかった（2026-12-29 に、利用者の指摘で分かった）。
const rings = (page: Page) =>
  page.getByRole("option").evaluateAll((options) =>
    options.filter((option) => getComputedStyle(option).boxShadow !== "none").map((option) => option.id),
  );

const FIELDS = [
  "components-selection-controls-select--default",
  "components-selection-controls-combobox--default",
  "components-selection-controls-multiselect--default",
  "components-advanced-inputs-cascader--default",
];

const expectOneRing = async (page: Page) => {
  await expect
    .poll(async () => {
      const current = await page.evaluate(() => document.activeElement?.getAttribute("aria-activedescendant"));
      const found = await rings(page);
      return { count: found.length, onCurrent: !!current && found[0] === current };
    })
    .toEqual({ count: 1, onCurrent: true });
};

test.describe("the keyboard ring in a list", () => {
  for (const id of FIELDS) {
    test(`marks only the current option: ${id}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${id}&viewMode=story`);
      const field = page.getByRole("combobox").first();
      await field.focus();
      await page.keyboard.press("ArrowDown");
      await expect(page.getByRole("option").first()).toBeVisible();
      expect((await rings(page)).length).toBeLessThanOrEqual(1);

      for (let i = 0; i < 2; i += 1) {
        await page.keyboard.press("ArrowDown");
        await expectOneRing(page);
      }

      // 影を描かない強制カラーでも、いまの項目が分かる
      await page.emulateMedia({ forcedColors: "active" });
      const outlined = await page.getByRole("option").evaluateAll(
        (options) => options.filter((option) => getComputedStyle(option).outlineStyle === "solid").length,
      );
      expect(outlined).toBe(1);
    });
  }

  test("marks only the current option in the second column of a Cascader", async ({ page }) => {
    await page.goto(`/iframe.html?id=components-advanced-inputs-cascader--default&viewMode=story`);
    await page.getByRole("combobox").first().focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option").first()).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expectOneRing(page);
  });

  test("marks only the current command in a CommandPalette", async ({ page }) => {
    await page.goto(`/iframe.html?id=components-overlays-commandpalette--default&viewMode=story`);
    await page.getByRole("button").first().click();
    await expect(page.getByRole("option").first()).toBeVisible();
    await page.keyboard.press("ArrowDown");
    await expect.poll(async () => (await rings(page)).length).toBe(1);
    await expect(page.locator(`[id="${(await rings(page))[0]}"]`)).toHaveAttribute("aria-selected", "true");
  });
});
