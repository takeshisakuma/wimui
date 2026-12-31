import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/**
 * 単体テスト（jsdom）では見えない、CSS だけで決まる約束。どれも、絵が静止しているときは
 * 正しく見えるか、カタログに無い組み合わせなので、スナップショットでは落ちなかった。
 */
const story = (id: string) => `/iframe.html?id=${id}&viewMode=story&globals=locale:en`;

test("入れ子の Grid と Stack は、外側のブレークポイント別の値を受け継がない", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(story("components-layout-grid--responsive"));
  await waitForStoryReady(page);
  const columns = await page.evaluate(() => {
    const outer = document.querySelector<HTMLElement>(".wim-grid")!;
    const inner = outer.cloneNode(true) as HTMLElement;
    for (const name of Array.from(inner.style)) if (/^--wim-grid-cols-/.test(name)) inner.style.removeProperty(name);
    inner.style.setProperty("--wim-grid-cols", "repeat(2, minmax(0, 1fr))");
    outer.firstElementChild!.append(inner);
    const count = (el: Element) => getComputedStyle(el).gridTemplateColumns.split(" ").length;
    return { outer: count(outer), inner: count(inner) };
  });
  expect(columns.outer).not.toBe(2); // 外側が 2 列だと、受け継いでも区別が付かない
  expect(columns.inner).toBe(2);

  await page.goto(story("components-layout-stack--default"));
  await waitForStoryReady(page);
  const direction = await page.evaluate(() => {
    const outer = document.querySelector<HTMLElement>(".wim-stack")!;
    const inner = outer.cloneNode(true) as HTMLElement;
    outer.style.setProperty("--wim-stack-dir-md", "row");
    outer.append(inner);
    return [outer, inner].map((el) => getComputedStyle(el).flexDirection);
  });
  expect(direction).toEqual(["row", "column"]);
});

test("Video の操作は、キーボードで入ると見え、再生位置の輪郭が出る", async ({ page }) => {
  await page.goto(story("components-media-video--custom-controls"));
  await waitForStoryReady(page);
  const seek = page.getByRole("slider", { name: /seek/i }).first();
  const opacity = () => seek.evaluate((el) => getComputedStyle(el.closest("[class*=customControls]")!).opacity);
  await page.mouse.move(0, 0);
  expect(await opacity()).toBe("0");
  for (let i = 0; i < 12 && !(await seek.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press("Tab");
  await expect(seek).toBeFocused();
  await expect.poll(opacity).toBe("1");
  expect(await seek.evaluate((el) => getComputedStyle(el.parentElement!).outlineStyle)).toBe("solid");
  expect((await seek.boundingBox())!.height).toBeGreaterThanOrEqual(24);
});

test("BackTop は、見えないあいだ Tab で止まらない", async ({ page }) => {
  await page.goto(story("components-navigation-utilities-backtop--basic"));
  await waitForStoryReady(page);
  const button = page.locator(".wim-back-top");
  await expect(button).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(button).toBeVisible();
  // 押した直後はフォーカスを失わず、離れてから消える
  await button.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(button).toBeFocused();
  await button.evaluate((el) => (el as HTMLElement).blur());
  await expect(button).toBeHidden();
});

for (const [name, id, root] of [
  ["Alert", "components-alerts-notifications-alert--with-close-button", ".wim-alert"],
  ["Toast", "components-alerts-notifications-toast--interactive", ".wim-toast"],
  ["Notification", "components-alerts-notifications-notification--long-content", ".wim-notification"],
]) {
  test(`${name} の文字は、閉じるボタンの下に潜らない`, async ({ page }) => {
    await page.goto(story(id));
    await waitForStoryReady(page);
    const el = page.locator(root).first();
    // 押して出す見本は、押してから測る
    if ((await el.count()) === 0) await page.getByRole("button").first().click();
    await expect(el.locator("button").last()).toBeVisible();
    const gap = await el.evaluate((node) => {
      const text = node.querySelector<HTMLElement>("[class*=title]")!;
      const button = [...node.querySelectorAll("button")].at(-1)!;
      return button.getBoundingClientRect().left - text.getBoundingClientRect().right;
    });
    expect(gap).toBeGreaterThanOrEqual(0);
  });
}
