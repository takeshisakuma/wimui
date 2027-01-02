import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/** PasswordStrength は、入力が止まってから、変わった強さを告げること（T457）。以前は何も伝えていなかった。 */
const url = "/iframe.html?id=components-basic-inputs-passwordstrength--with-password-input&viewMode=story&globals=locale:en";

test("PasswordStrength: the meter follows the input, and the new strength is announced after typing", async ({ page }) => {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);
  const root = page.locator("#storybook-root");
  const meter = root.getByRole("meter", { name: "Password strength" });
  const status = root.locator(".wim-password-strength").getByRole("status");
  await expect(status).toHaveText("");

  await root.locator("#password-input").pressSequentially("Abcdefg123!");
  await expect(meter).toHaveAttribute("aria-valuetext", "Very strong");
  await expect(status).toHaveText("Password strength: Very strong");
  await expect(root.locator("#password-input")).toBeFocused();
});

// 点いた棒と消えた棒は、図形の基準の 3:1 で見分けられること（T497）。dark の緑は 1.36、light の橙は 1.47 だった
for (const theme of ["light", "dark"]) {
  for (const [password, level] of [["A", "Weak"], ["A1", "Fair"], ["A1!", "Strong"]]) {
    test(`PasswordStrength: filled and empty bars differ by 3:1 (${theme}, ${level})`, async ({ page }) => {
      await page.goto(`${url};theme:${theme}`, { waitUntil: "domcontentloaded" });
      await waitForStoryReady(page);
      await page.addStyleTag({ content: "* { transition: none !important; }" });
      await page.locator("#password-input").fill(password);
      const meter = page.getByRole("meter", { name: "Password strength" });
      await expect(meter).toHaveAttribute("aria-valuetext", level);
      const ratio = await meter.evaluate((element) => {
        const canvas = document.createElement("canvas").getContext("2d") as CanvasRenderingContext2D;
        const luminance = (bar: Element) => {
          // 棒の色は半透明のことがある。ページの地の上に重ねて測る
          for (const layer of [document.body, bar]) {
            canvas.fillStyle = getComputedStyle(layer).backgroundColor;
            canvas.fillRect(0, 0, 1, 1);
          }
          const [r, g, b] = [...canvas.getImageData(0, 0, 1, 1).data].map((value) => {
            const c = value / 255;
            return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const pair = [luminance(element.children[0]), luminance(element.children[3])].sort((a, b) => b - a);
        return (pair[0] + 0.05) / (pair[1] + 0.05);
      });
      expect(ratio).toBeGreaterThanOrEqual(3);
    });
  }
}

// 強制カラーでは背景の色が地の色に置き換わり、棒が全部消えていた（T497）
test("PasswordStrength: the bars stay visible in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);
  await page.addStyleTag({ content: "* { transition: none !important; }" });
  await page.locator("#password-input").fill("A1");
  const meter = page.getByRole("meter", { name: "Password strength" });
  await expect(meter).toHaveAttribute("aria-valuetext", "Fair");
  const colors = await meter.evaluate((element) =>
    [document.body, element.children[0], element.children[3]].map((el) => getComputedStyle(el).backgroundColor),
  );
  // 地・点いた棒・消えた棒が、全部違う色
  expect(new Set(colors).size).toBe(3);
});
