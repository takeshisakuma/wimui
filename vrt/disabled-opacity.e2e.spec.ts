import { test, expect, type Page } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
  await waitForStoryReady(page);
};

/** 要素から根までの `opacity` を掛けた、実際の薄さ */
const effectiveOpacity = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((inputs) =>
    inputs.map((input) => {
      let value = 1;
      for (let el: Element | null = input; el; el = el.parentElement) value *= Number(getComputedStyle(el).opacity);
      return Number(value.toFixed(3));
    }),
  );

// 無効の薄さが外側と内側に掛かると、軌道が 0.25 まで薄くなる（T488）。掛けるのは 1 回だけ。
const DISABLED = 0.6;

for (const story of ["disabled", "disabled-checked"]) {
  test(`Switch ${story}: dimmed once`, async ({ page }) => {
    await open(page, `components-selection-controls-switch--${story}`);
    expect(await effectiveOpacity(page, "#storybook-root input")).toEqual([DISABLED]);
  });
}

test("a disabled Fieldset dims its controls once", async ({ page }) => {
  await open(page, "components-form-layout-fieldset--disabled-controls");
  expect(await effectiveOpacity(page, "#storybook-root input")).toEqual([DISABLED, DISABLED, DISABLED]);
});

test("a Switch in a plain disabled <fieldset> still looks disabled", async ({ page }) => {
  await open(page, "components-selection-controls-switch--default");
  // 対照: 無効でなければ、薄くならない
  expect(await effectiveOpacity(page, "#storybook-root input")).toEqual([1]);
  await page.locator(".wim-switch").evaluate((root) => {
    const fieldset = document.createElement("fieldset");
    fieldset.disabled = true;
    root.replaceWith(fieldset);
    fieldset.append(root);
  });
  expect(await effectiveOpacity(page, "#storybook-root input")).toEqual([DISABLED]);
});
