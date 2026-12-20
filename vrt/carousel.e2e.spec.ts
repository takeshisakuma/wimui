import { test, expect } from "@playwright/test";

/**
 * T460: 枠の外のスライドに、Tab で入らないこと。
 *
 * ループするカルーセルは、スライドを 3 回ずつ描く。以前は複製も枠の外のスライドも操作できるままで、
 * Tab が見えないリンクを順に通り、読み上げでも同じスライドが 3 回ずつ出ていた。
 */
test("Carousel: Tab enters only the visible slide, and focus survives moving on", async ({ page }) => {
  await page.goto("/iframe.html?id=components-media-carousel--basic&viewMode=story&globals=locale:en");
  const root = page.locator(".wim-carousel");
  await expect(root).toBeVisible();
  // 見本のスライドは操作要素を持たないので、1 つずつリンクを足す
  await root.getByText(/^Slide \d$/).evaluateAll((slides) =>
    slides.forEach((el) => {
      const a = document.createElement("a");
      a.href = "#x";
      a.dataset.probe = "1";
      a.textContent = `Link ${el.textContent}`;
      el.append(a);
    }),
  );
  await expect(page.locator("[data-probe]")).toHaveCount(12);

  await page.keyboard.press("Tab");
  await expect(root).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText(/^Link Slide 1$/);
  await expect(page.locator(":focus")).toBeInViewport();
  // 次の停止点は、ほかのスライドのリンクではなく「前へ」のボタン
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveAccessibleName("Previous slide");

  // スライドの中にフォーカスがあるまま送ると、スライドは操作できなくなる。フォーカスは領域に残る
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("ArrowRight");
  await expect(root).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText(/^Link Slide 2$/);
});
