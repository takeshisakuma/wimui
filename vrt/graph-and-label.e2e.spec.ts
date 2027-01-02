import { test, expect, type Page } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:en`);
  await waitForStoryReady(page);
};

/** ノードと線に付く、読み上げ用の説明 */
const descriptions = (page: Page) =>
  page.locator(".react-flow__node, .react-flow__edge").evaluateAll((els) => [
    ...new Set(
      els.map((el) => document.getElementById(el.getAttribute("aria-describedby") ?? "")?.textContent ?? "(none)"),
    ),
  ]);

// できない操作を、読み上げで案内しない（T492）
test("a read-only NodeGraph only describes selecting", async ({ page }) => {
  await open(page, "components-visualization-nodegraph--read-only");
  expect(await descriptions(page)).toEqual([
    "Press Enter or Space to select a connection, or Escape to cancel.",
    "Press Enter or Space to select a node, or Escape to cancel.",
  ]);
});

test("an editable NodeGraph describes moving and deleting", async ({ page }) => {
  await open(page, "components-visualization-nodegraph--default");
  const all = (await descriptions(page)).join(" ");
  expect(all).toContain("arrow keys");
  expect(all).toContain("Delete");
});

test("InteractiveGraph describes no keys, because none work", async ({ page }) => {
  await open(page, "components-ai-interactivegraph--default");
  const node = page.locator(".react-flow__node").first();
  await node.focus();
  await page.keyboard.press("Enter");
  // 対照: 選べるようになったら、案内も要る
  await expect(page.locator(".react-flow__node.selected")).toHaveCount(0);
  expect(await descriptions(page)).toEqual([""]);
});

// 名前が無く、「node」とだけ読まれていた（T496）
for (const id of ["components-visualization-nodegraph--read-only", "components-ai-interactivegraph--default"]) {
  test(`${id}: nodes and connections have translated names`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:ja`);
    await waitForStoryReady(page);
    const nodes = page.locator(".react-flow__node");
    const texts = await nodes.allInnerTexts();
    expect(texts.length).toBeGreaterThan(2);
    for (const [i, text] of texts.entries()) await expect(nodes.nth(i)).toHaveAccessibleName(text);
    for (const node of await nodes.all()) await expect(node).toHaveAttribute("aria-roledescription", "ノード");
    const edge = page.locator(".react-flow__edge").first();
    await expect(edge).toHaveAttribute("aria-roledescription", "接続線");
    await expect(edge).toHaveAccessibleName(new RegExp(`${texts[0]}から${texts[1]}$`));
  });
}

// React Flow は線の文字の幅を 1 度しか測らない。書体があとから届くと、地が狭いまま残っていた（T490）
test("NodeGraph: the background of an edge label fits the text after a late web font", async ({ page }) => {
  let release = () => {};
  const gate = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\.woff2/, async (route) => {
    await gate;
    await route.continue();
  });
  // 書体を止めているあいだは networkidle が来ないので、waitForStoryReady は使わない
  await page.goto("/iframe.html?id=components-visualization-nodegraph--default&viewMode=story&globals=locale:en", {
    waitUntil: "domcontentloaded",
  });
  const sizes = () =>
    page.locator(".react-flow__edge-textwrapper").evaluateAll((els) =>
      els.map((el) => ({
        text: el.querySelector("text")?.getBBox().width ?? 0,
        // 左右に 2 ずつの余白を含む
        box: Number(el.querySelector("rect")?.getAttribute("width")) - 4,
      })),
    );
  await expect(page.locator(".react-flow__edge-textwrapper").first()).toBeVisible();
  const before = await sizes();
  release();
  await expect.poll(async () => (await sizes())[0].text).not.toBe(before[0].text);
  await expect
    .poll(async () => Math.max(...(await sizes()).map(({ text, box }) => Math.abs(text - box))))
    .toBeLessThanOrEqual(0.5);
});

test("Label: a text-align passed by the user moves the text", async ({ page }) => {
  await open(page, "components-form-layout-label--default");
  const offset = () =>
    page.locator(".wim-label").first().evaluate((label) => {
      const range = document.createRange();
      range.selectNodeContents(label.querySelector("div") as HTMLElement);
      const text = range.getBoundingClientRect();
      const box = label.getBoundingClientRect();
      return Math.round(text.left + text.width / 2 - (box.left + box.width / 2));
    });
  await page.locator(".wim-label").first().evaluate((label) => {
    (label as HTMLElement).style.width = "400px";
  });
  // 対照: 渡さなければ左に寄っている
  expect(await offset()).toBeLessThan(-20);
  await page.locator(".wim-label").first().evaluate((label) => {
    (label as HTMLElement).style.textAlign = "center";
  });
  expect(Math.abs(await offset())).toBeLessThanOrEqual(1);
});
