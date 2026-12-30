import { test, expect, type Page } from "@playwright/test";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { waitForStoryReady } from "./story-ready";

/**
 * `reset.css` なしで、部品の見た目が変わらないこと（T471）。
 *
 * `reset.css` は任意と案内している。ところが部品は `box-sizing` もボタンの初期化も
 * `reset.css` に頼っていて、読まないと 194 部品のうち 87 で寸法が変わっていた。
 * Storybook も VRT も `reset.css` を読んだ状態なので、どの検査にも映らなかった。
 *
 * 測り方: 描いたあとで、ページ全体に当たる規則だけを外し、前後の computed style を比べる。
 * ページの本文の書体と色は、アプリが自分で決めている、という条件にそろえる。
 */
const here = path.dirname(fileURLToPath(import.meta.url));
const index = JSON.parse(fs.readFileSync(path.resolve(here, "../storybook-static/index.json"), "utf-8"));
type Entry = { id: string; title: string; type: string; tags?: string[] };
const firstOf = new Map<string, Entry>();
for (const e of Object.values(index.entries) as Entry[]) {
  if (e.type === "story" && e.id.startsWith("components-") && !firstOf.has(e.title)) firstOf.set(e.title, e);
}

const PROPS = [
  "box-sizing", "padding", "margin", "border-width", "border-style", "background-color", "color",
  "font-family", "font-size", "line-height", "list-style-type", "text-decoration-line", "display", "max-width",
];

const snapshot = (page: Page) =>
  page.evaluate((props) => {
    // 部品が描いた要素だけを見る（`wim-*` の根か、CSS Modules のクラスが付いたもの）。
    // 中に利用者が書いた素の要素は、アプリの見た目のままでよい。
    const els = [...document.querySelectorAll<HTMLElement>('[class*="wim-"], [class*="wim-"] [class]')].filter(
      (e) => (!e.closest("svg") || e.tagName === "svg") && /(^|\s)(wim-|_[\w-]+_[a-z0-9]+_\d+)/.test(e.getAttribute("class") ?? ""),
    );
    // 利用者が書いた素のボタンの中に置いた部品（見本の引き金のアイコンなど）は、書体をそのボタンから
    // 引き継ぐ。ボタンはアプリのものなので、比べない
    const inAppButton = (e: Element) => {
      const button = e.closest("button");
      return !!button && !button.closest('[class*="wim-"]');
    };
    return els.filter((e) => !inAppButton(e)).map((e) => {
      const s = getComputedStyle(e);
      const root = e.closest('[class*="wim-"]');
      const name = [...(root?.classList ?? [])].find((c) => c.startsWith("wim-"));
      return { name: `${name} <${e.tagName.toLowerCase()}>`, values: props.map((p) => s.getPropertyValue(p)) };
    });
  }, PROPS);

/**
 * `play` を持つストーリーは、描いたあとも要素が増える。途中で数えると、前後の数が合わない
 * （QueryBuilder は 23 → 51 → 75 と増え、遅い CI で落ちた）。`play` が終わるまで待つ。
 */
const waitForPlay = (page: Page) =>
  page.waitForFunction(() => {
    const preview = (window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } })
      .__STORYBOOK_PREVIEW__;
    return ["played", "completing", "completed", "afterEach", "finished"].includes(preview?.currentRender?.phase ?? "");
  });

/** ページ全体に当たる規則を外し、外した数を返す。 */
const dropPageRules = (page: Page) =>
  page.evaluate(() => {
    const inherited = [
      "font-family", "font-size", "line-height", "color", "letter-spacing", "word-spacing", "text-rendering",
      "font-feature-settings", "overflow-wrap", "text-wrap", "hyphens", "line-break", "word-break",
    ];
    const body = getComputedStyle(document.body);
    // 行間は倍率で持つ。px のまま書くと、文字の小さい要素にも同じ高さが引き継がれ、在りもしない差が出る
    const ratio = parseFloat(body.lineHeight) / parseFloat(body.fontSize);
    const css = inherited.map((k) => `${k}:${k === "line-height" ? ratio : body.getPropertyValue(k)}`).join(";");
    let dropped = 0;
    type List = { cssRules: CSSRuleList; deleteRule(i: number): void };
    const walk = (list: List, inPageLayer: boolean) => {
      for (let i = list.cssRules.length - 1; i >= 0; i--) {
        const r = list.cssRules[i];
        if (r instanceof CSSLayerBlockRule) walk(r, ["reset", "base", "utilities"].includes(r.name));
        else if (r instanceof CSSMediaRule) walk(r, inPageLayer);
        else if (r instanceof CSSStyleRule) {
          const scoped = r.selectorText.includes('[class*="wim-"]');
          if ((inPageLayer && !scoped) || /^(html|body)\b/.test(r.selectorText)) {
            list.deleteRule(i);
            dropped++;
          }
        }
      }
    };
    for (const sheet of document.styleSheets) walk(sheet, false);
    const style = document.createElement("style");
    style.textContent = `body{margin:0;${css}}`;
    document.head.append(style);
    return dropped;
  });

test.describe("reset.css を読まない画面", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const [title, { id, tags }] of firstOf) {
    test(title, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`/iframe.html?id=${id}&viewMode=story`);
      await waitForStoryReady(page);
      if (tags?.includes("play-fn")) await waitForPlay(page);
      const before = await snapshot(page);
      expect(await dropPageRules(page), "ページ全体の規則を 1 つも外せていない（測れていない）").toBeGreaterThan(20);
      const after = await snapshot(page);
      expect(after.length).toBe(before.length);
      const changed = before.flatMap((b, i) =>
        PROPS.flatMap((p, k) =>
          b.values[k] === after[i].values[k] ? [] : [`${b.name} ${p}: ${b.values[k]} -> ${after[i].values[k]}`],
        ),
      );
      expect([...new Set(changed)]).toEqual([]);
    });
  }
});
