import { test, expect, type Page } from "@playwright/test";

/**
 * T452: 押している最中（`loading`）や、押して送った直後に、押した要素からフォーカスが落ちないこと。
 *
 * 以前は、読み込み中に `disabled` 属性を付けていた。フォーカスのある要素が `disabled` になると、
 * ブラウザはフォーカスを body へ落とす（次の Tab はページの先頭から始まる）。jsdom はフォーカスを
 * 落とさないので、単体テストでは確かめられない ── ここで実際のブラウザで測る。
 * 押せないことは `aria-disabled` で伝え、押下は部品の中で止める。
 */
const story = (id: string) => `/iframe.html?id=${id}&viewMode=story&globals=locale:en`;

const open = async (page: Page, id: string) => {
  await page.goto(story(id));
  await page.waitForLoadState("networkidle");
  await expect(page.locator("#storybook-root > *").first()).toBeVisible();
};

/** ストーリーの引数を、描き直さずに差し替える（Controls パネルと同じ経路） */
const setArgs = (page: Page, id: string, updatedArgs: Record<string, unknown>) =>
  page.evaluate(
    ([storyId, args]) => {
      const preview = (window as unknown as { __STORYBOOK_PREVIEW__: { channel: { emit: (e: string, p: unknown) => void } } })
        .__STORYBOOK_PREVIEW__;
      preview.channel.emit("updateStoryArgs", { storyId, updatedArgs: args });
    },
    [id, updatedArgs] as const,
  );

/**
 * フォーカスの付け直しは、次の描画で起きる（Chrome は disabled になった要素から、描画の手前でフォーカスを外す）。
 * すぐに toBeFocused を見ると、外れる前に通ってしまう（古い実装で SplitButton の確かめが通った）。
 */
const settle = (page: Page) =>
  page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));

test.describe("T452: focus stays on the pressed control while loading", () => {
  test("Button: pressing with the keyboard keeps focus while it loads", async ({ page }) => {
    await open(page, "components-buttons-button--medium-primary-interactive-loading-button");
    const button = page.locator("#storybook-root button").first();
    await button.focus();
    await page.keyboard.press("Enter");

    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await settle(page);
    await expect(button).toBeFocused();
  });

  test("SplitButton: the main button keeps focus when loading turns on", async ({ page }) => {
    const id = "components-buttons-splitbutton--default";
    await open(page, id);
    const main = page.locator("#storybook-root button").first();
    await main.focus();
    await setArgs(page, id, { loading: true });

    await expect(main).toHaveAttribute("aria-busy", "true");
    await settle(page);
    await expect(main).toBeFocused();
  });

  test("PromptInput: the text box keeps focus when loading turns on", async ({ page }) => {
    const id = "components-ai-promptinput--default";
    await open(page, id);
    const box = page.getByRole("textbox", { name: "Prompt input" });
    await box.fill("hello");
    await box.focus();
    await setArgs(page, id, { loading: true });

    await expect(box).toHaveAttribute("readonly", "");
    await settle(page);
    await expect(box).toBeFocused();
  });

  test("PromptInput: the send button keeps focus after sending empties the box", async ({ page }) => {
    await open(page, "components-ai-promptinput--default");
    const box = page.getByRole("textbox", { name: "Prompt input" });
    const send = page.getByRole("button", { name: "Send" });
    await box.fill("hello");
    await send.focus();
    await page.keyboard.press("Enter");

    await expect(box).toHaveValue("");
    await expect(send).toHaveAttribute("aria-disabled", "true");
    await settle(page);
    await expect(send).toBeFocused();
  });
});
