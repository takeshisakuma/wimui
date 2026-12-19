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

  // 番号と名前が重ならず、名前とカードの絵のあいだも 4px 以上空く
  const overlap = await suffix.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const text = range.getBoundingClientRect();
    const shell = el.parentElement!;
    const field = shell.querySelector("input")!.getBoundingClientRect();
    const icon = shell.querySelector("svg")!.getBoundingClientRect();
    return { field: field.right > text.left + 0.5, icon: text.right + 4 > icon.left + 0.5 };
  });
  expect(overlap).toEqual({ field: false, icon: false });

  // Label に包まれた欄の名前に、告げた文字が残り続けない（末尾の文字の 1 回だけになる）
  await expect(input).toHaveAccessibleName("Credit Card Number Mastercard", { timeout: 10_000 });

  await input.fill("");
  await expect(suffix).toHaveCount(0);
  await expect(status).toBeEmpty();
});
