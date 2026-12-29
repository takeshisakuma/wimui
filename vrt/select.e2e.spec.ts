import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

const STORY_URL =
  "/iframe.html?id=components-selection-controls-select--default&viewMode=story&globals=locale:en";

// Tab でフォーカスが外へ出たら、リストは閉じる。以前は開いたまま残った
// （MultiSelect / Combobox / Cascader / ModelSelector / PhoneInput は閉じていた）。
test.describe("Select", () => {
  test("Tab closes the list and focus moves on", async ({ page }) => {
    await page.goto(STORY_URL);
    await waitForStoryReady(page);
    // 行き先を作る（ストーリーには Select しか無い）。body に着いただけでは、フォーカスを失ったのと区別できない。
    await page.evaluate(() => {
      const next = document.createElement("button");
      next.id = "after-select";
      next.textContent = "next";
      document.body.appendChild(next);
    });
    const trigger = page.getByRole("combobox");
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#after-select")).toBeFocused();
  });

  // T473: 開いた時点で、選択済みの項目が、いまの項目になる。一覧の下のほうに在っても見えていること。
  // 一覧は開いた次の描画で現れるので、単体テストではスクロールが届いたかを見られない。
  test("reopens on the selected option, scrolled into view", async ({ page }) => {
    await page.goto(STORY_URL);
    await waitForStoryReady(page);
    // 選択肢が少ないストーリーなので、一覧を 1 項目ぶんの高さに縮めてスクロールさせる
    await page.addStyleTag({ content: '[role="listbox"] { max-height: 40px !important; }' });
    const trigger = page.getByRole("combobox");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    // 開いた直後は最初の項目。末尾を選んで開き直す
    await expect(trigger).toHaveAttribute("aria-activedescendant", /.+/);
    const first = await trigger.getAttribute("aria-activedescendant");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toHaveCount(0);

    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    const state = await page.evaluate(() => {
      const list = document.querySelector('[role="listbox"]')!;
      const item = document.getElementById(document.activeElement!.getAttribute("aria-activedescendant")!)!;
      const l = list.getBoundingClientRect();
      const i = item.getBoundingClientRect();
      return { id: item.id, selected: item.getAttribute("aria-selected"), scrolled: list.scrollTop > 0, inView: i.top < l.bottom && i.bottom <= l.bottom + 1 };
    });
    expect(state.id).not.toBe(first);
    expect(state).toMatchObject({ selected: "true", scrolled: true, inView: true });
  });
});
