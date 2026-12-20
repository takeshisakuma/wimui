import { test, expect } from "@playwright/test";

/**
 * T459: `Label` の文字を押しても、中の欄の値が変わらないこと。
 *
 * `<label>` の対象は、中の最初のボタンか入力欄。消去ボタンを持つ `Select` では「消去」、`MultiSelect` と
 * `TagInput` では先頭の項目の削除が選ばれ、ラベルを押すだけで値が消えていた。
 */
test.describe("Label: clicking the text focuses the field and keeps its value", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/iframe.html?id=components-form-layout-label--around-composite-fields&viewMode=story&globals=locale:en");
    await expect(page.getByRole("combobox")).toHaveCount(2);
  });

  test("Select keeps the selected option", async ({ page }) => {
    const field = page.getByRole("combobox", { name: "Notify me about", exact: true });
    await page.getByText("Notify me about", { exact: true }).click();
    await expect(field).toBeFocused();
    await expect(field).toHaveText(/Every event/);
    // 欄そのものを押したときも、消去ボタンへ回らずに一覧が開く
    await field.click();
    await expect(field).toHaveAttribute("aria-expanded", "true");
    await expect(field).toHaveText(/Every event/);
  });

  test("MultiSelect keeps every selected option", async ({ page }) => {
    await page.getByText("Favorites", { exact: true }).click();
    await expect(page.getByRole("combobox", { name: "Favorites", exact: true })).toBeFocused();
    await expect(page.getByRole("button", { name: "Delete Apple" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Delete Orange" })).toBeVisible();
  });

  test("TagInput keeps every tag", async ({ page }) => {
    await page.getByText("Topics", { exact: true }).click();
    await expect(page.getByRole("textbox", { name: "Topics", exact: true })).toBeFocused();
    await expect(page.getByRole("button", { name: "Delete React" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Delete SCSS" })).toBeVisible();
  });
});
