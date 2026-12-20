import { test, expect } from "@playwright/test";

// T457: 判別したカードブランドを、文字で示し、変わったときに告げる（以前は onBrandChange にしか届かなかった）
test("CreditCardInput shows and announces the detected brand", async ({ page }) => {
  await page.goto("/iframe.html?id=components-basic-inputs-creditcardinput--default&viewMode=story&globals=locale:en");
  const input = page.getByRole("textbox");
  await expect(input).toBeVisible();
  const status = page.locator("#storybook-root [role=status]");
  const suffix = page.getByTestId("input-suffix");
  await expect(status).toBeEmpty();
  await expect(suffix).toHaveCount(0);

  await input.click();
  await page.keyboard.type("2221000000000009");
  await expect(input).toHaveValue("2221 0000 0000 0009");
  await expect(suffix).toHaveText("Mastercard");
  await expect(status).toHaveText("Mastercard");
  await expect(input).toBeFocused();

  // ブランド名を出すあいだはカードの絵を出さず、いちばん長い Mastercard でも番号の端が隠れない
  await expect(page.locator("#storybook-root .wim-credit-card-input svg")).toHaveCount(0);
  const hidden = await input.evaluate((el) => el.scrollWidth - el.clientWidth);
  expect(hidden).toBe(0);

  // Label に包まれた欄の名前は、見出しの文字だけ（T463）。ブランドは説明に入る
  await expect(input).toHaveAccessibleName("Credit Card Number");
  await expect(input).toHaveAccessibleDescription("Mastercard");

  await input.fill("");
  await expect(page.locator("#storybook-root .wim-credit-card-input svg")).toHaveCount(1);
  await expect(suffix).toHaveCount(0);
  await expect(status).toBeEmpty();
});
