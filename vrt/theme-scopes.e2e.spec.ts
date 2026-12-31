import { test, expect, type Page } from "@playwright/test";

/**
 * テーマとプリセットは、どこに・どの経路で付けても同じ値になる。
 *
 * var() を含むカスタムプロパティの値は宣言した要素で決まり、子孫には計算済みの値が受け継がれる。
 * そのため、`:root` だけに置いた派生トークンは、ページの一部だけを暗くしたとき（島）や、一部だけに
 * プリセットを付けたときに、外側の色のまま残る。また、OS に従うダークの詳細度が高いと、プリセットに勝つ。
 * どちらも画面は壊れず色だけがずれ、スナップショットはどれも `<html>` に明示した姿しか撮らないので、
 * 値を全部読んで比べる。
 */

type Scope = { os: "light" | "dark"; html?: Record<string, string>; box?: Record<string, string> };

const read = async (page: Page, { os, html = {}, box }: Scope) => {
  await page.emulateMedia({ colorScheme: os });
  return page.evaluate(
    ({ html, box }) => {
      const root = document.documentElement;
      root.removeAttribute("data-theme");
      root.removeAttribute("data-wim-preset");
      document.getElementById("scope-probe")?.remove();
      for (const [k, v] of Object.entries(html)) root.setAttribute(k, v);
      let target: Element = root;
      if (box) {
        target = document.createElement("div");
        target.id = "scope-probe";
        for (const [k, v] of Object.entries(box)) target.setAttribute(k, v);
        document.body.append(target);
      }
      const names = new Set<string>();
      const walk = (rules: CSSRuleList) => {
        for (const rule of Array.from(rules)) {
          const { style, cssRules } = rule as CSSStyleRule;
          if (style && /^(:root|:where|\[data-)/.test((rule as CSSStyleRule).selectorText ?? ""))
            for (const name of Array.from(style)) if (name.startsWith("--wim-")) names.add(name);
          if (cssRules) walk(cssRules);
        }
      };
      for (const sheet of Array.from(document.styleSheets)) walk(sheet.cssRules);
      const computed = getComputedStyle(target);
      return Object.fromEntries([...names].sort().map((n) => [n, computed.getPropertyValue(n).trim()]));
    },
    { html, box },
  );
};

const PRESETS = [undefined, "minimal", "soft", "bold"];

test.describe("テーマとプリセットの範囲", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/iframe.html?id=components-buttons-splitbutton--default&viewMode=story");
    await page.locator("#storybook-root button").first().waitFor();
  });

  for (const preset of PRESETS) {
    const p: Record<string, string> = preset ? { "data-wim-preset": preset } : {};
    const name = preset ?? "既定";

    test(`${name}: OS に従うダークは、明示したダークと同じ`, async ({ page }) => {
      const explicit = await read(page, { os: "light", html: { "data-theme": "dark", ...p } });
      expect(Object.keys(explicit).length).toBeGreaterThan(300); // 読めていない空同士の一致を通さない
      expect(await read(page, { os: "dark", html: p })).toEqual(explicit);
    });

    test(`${name}: 一部だけのダークは、ページ全体のダークと同じ`, async ({ page }) => {
      const explicit = await read(page, { os: "light", html: { "data-theme": "dark", ...p } });
      expect(await read(page, { os: "light", html: { "data-theme": "light", ...p }, box: { "data-theme": "dark" } })).toEqual(explicit);
    });

    if (!preset) continue;
    test(`${name}: 一部だけのプリセットは、ページ全体のプリセットと同じ`, async ({ page }) => {
      for (const theme of ["light", "dark"]) {
        const whole = await read(page, { os: "light", html: { "data-theme": theme, ...p } });
        expect(await read(page, { os: "light", html: { "data-theme": theme }, box: p })).toEqual(whole);
      }
      const whole = await read(page, { os: "dark", html: p });
      expect(await read(page, { os: "dark", box: p })).toEqual(whole);
    });
  }
});
