import { test, expect, type Locator, type Page } from "@playwright/test";

/**
 * T454: 押した結果、押した要素自身が押せなくなるボタンで、フォーカスが落ちないこと。
 *
 * 以前は `disabled` 属性を付けていた（最後のページへ進んだ「次へ」・送って空に戻った「送信」・
 * 選んだ項目を移した「移す」など）。フォーカスのある要素が `disabled` になると、ブラウザは
 * フォーカスを body へ落とす（次の Tab はページの先頭から始まる）。jsdom はフォーカスを落とさないので、
 * 単体テストでは確かめられない ── ここで実際のブラウザで測る。押せないことは `aria-disabled` で伝え、
 * 押下は部品の中で止める（T452 の Button / PromptInput と同じ形）。
 */
const story = (id: string) => `/iframe.html?id=${id}&viewMode=story&globals=locale:en`;

const open = async (page: Page, id: string) => {
  await page.goto(story(id));
  await page.waitForLoadState("networkidle");
  await expect(page.locator("#storybook-root > *").first()).toBeVisible();
};

/** Chrome は disabled になった要素から、描画の手前でフォーカスを外す。2 回の描画を待ってから見る */
const settle = (page: Page) =>
  page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));

/** 押せなくなるまで Enter を押し続け、押せなくなったあともフォーカスが残っていることを見る */
const pressUntilUnavailable = async (page: Page, button: Locator, max = 20) => {
  await button.focus();
  for (let i = 0; i < max && (await button.getAttribute("aria-disabled")) !== "true"; i++) {
    await page.keyboard.press("Enter");
    await settle(page);
  }
  await expect(button).toHaveAttribute("aria-disabled", "true");
  // toBeEnabled は aria-disabled も「押せない」と数えるので、disabled 属性が無いことを直接見る
  expect(await button.evaluate((el) => (el as HTMLButtonElement).disabled)).toBe(false);
  await settle(page);
  await expect(button).toBeFocused();
};

test.describe("T454: focus stays on a button that its own press makes unavailable", () => {
  test("Pagination: next, pressed onto the last page", async ({ page }) => {
    await open(page, "components-navigation-elements-pagination--interactive");
    await pressUntilUnavailable(page, page.getByRole("button", { name: "Go to next page" }).first());
  });

  test("Pagination: the quick-jump Go button, which empties its field", async ({ page }) => {
    await open(page, "components-navigation-elements-pagination--full-features");
    await page.locator("#storybook-root input").first().fill("3");
    const go = page.getByRole("button", { name: "Go", exact: true });
    await go.focus();
    await page.keyboard.press("Enter");
    await expect(go).toHaveAttribute("aria-disabled", "true");
    await settle(page);
    await expect(go).toBeFocused();
  });

  test("DataGrid: next page of its Pagination", async ({ page }) => {
    await open(page, "components-data-structures-datagrid--with-pagination");
    await pressUntilUnavailable(page, page.getByRole("button", { name: "Go to next page" }).first());
  });

  test("Video: next track, pressed onto the last track", async ({ page }) => {
    await open(page, "components-media-video--full-featured");
    await pressUntilUnavailable(page, page.getByRole("button", { name: "Next track" }).first());
  });

  test("NodeGraph: delete, which clears the selection", async ({ page }) => {
    await open(page, "components-visualization-nodegraph--selected");
    await pressUntilUnavailable(page, page.getByRole("button", { name: "Delete" }), 1);
  });

  test("ChatUI: send, which empties the field", async ({ page }) => {
    await open(page, "components-ai-chatui--interactive");
    await page.getByRole("textbox").first().fill("Hello");
    await pressUntilUnavailable(page, page.locator("#storybook-root button[aria-label='Send']").first(), 1);
  });

  test("Transfer: move, which leaves nothing selected", async ({ page }) => {
    await open(page, "components-advanced-inputs-transfer--default");
    // 左の一覧の「すべて選ぶ」で選んでから、右へ移す
    await page.locator("#storybook-root input[type=checkbox]:not(:disabled)").first().check();
    const move = page.locator("#storybook-root .wim-transfer__operation button:not([aria-disabled='true'])").first();
    const handle = await move.elementHandle();
    await move.focus();
    await page.keyboard.press("Enter");
    await settle(page);
    expect(await handle!.evaluate((el) => el.getAttribute("aria-disabled"))).toBe("true");
    expect(await handle!.evaluate((el) => document.activeElement === el)).toBe(true);
  });

  test("Patterns/Form: wizard Back, pressed onto the first step", async ({ page }) => {
    await open(page, "patterns-form-wholesale-account--contact");
    await pressUntilUnavailable(page, page.getByRole("button", { name: "Back" }));
  });
});
