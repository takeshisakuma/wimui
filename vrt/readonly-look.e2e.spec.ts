import { test, expect, type Page } from "@playwright/test";

import { waitForStoryReady } from "./story-ready";

/**
 * 読み取り専用の欄の枠が点線で、書き換えられる欄の枠は実線のままであること（T476）。
 * `DatePicker` の欄は、打てないだけで選べるので、ふだんから `readonly` 属性が付いている。これを点線に
 * すると、普通の日付の欄が読み取り専用に見える。
 */
const frameStyle = async (page: Page, story: string, args = "") => {
  await page.goto(`/iframe.html?id=${story}&viewMode=story${args}`);
  await waitForStoryReady(page);
  const frame = page.locator(".wim-input-base, .wim-textarea").first();
  await expect(frame).toBeVisible();
  return frame.evaluate((el) => getComputedStyle(el).borderTopStyle);
};

for (const [name, story] of [
  ["Input", "components-basic-inputs-input--read-only"],
  ["Textarea", "components-basic-inputs-textarea--read-only"],
]) {
  test(`${name}: a read-only field has a dashed frame, and a solid one when it can be edited`, async ({ page }) => {
    expect(await frameStyle(page, story)).toBe("dashed");
    expect(await frameStyle(page, story, "&args=readOnly:!false")).toBe("solid");
  });
}

test("DatePicker: the frame is dashed only when the date cannot be changed", async ({ page }) => {
  expect(await frameStyle(page, "components-pickers-sliders-datepicker--default")).toBe("solid");
  expect(await frameStyle(page, "components-pickers-sliders-datepicker--default", "&args=readOnly:!true")).toBe("dashed");
});
