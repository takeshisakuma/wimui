/**
 * 公開する CSS を、利用者がしうる 3 通りの読み方で実際のブラウザに読ませ、部品の見た目が
 * どれでも同じかを見る。
 *
 *   ・styles.css だけ（reset.css は任意）
 *   ・styles.css → reset.css（README の順）
 *   ・reset.css → styles.css
 *
 * 0.94.11 までは、README の順で読むと部品の余白が 0 になった。`@layer` の順番は最初に出た宣言で
 * 決まるのに、styles.css がその宣言を持たず、reset.css の規則が部品の規則に勝っていた。Storybook も
 * VRT も src の CSS を決まった順で読むので、どの検査にも映らなかった。
 *
 * 測り方: 部品のクラスを 1 つずつ、`wim-*` の付いた入れ物の中の素の要素に付け、computed style を比べる。
 * ページの本文の書体と色はアプリが決めるものなので、3 通りとも同じ値を入れ物に当てておく。
 * 部品を実際に描いた画面は `vrt/without-reset.e2e.spec.ts` が見る。
 *
 * 単体: node scripts/smoke/css-order.mjs [dist のパス]
 */
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ORDERS = {
  "styles.css だけ": ["styles.css"],
  "styles.css → reset.css": ["styles.css", "reset.css"],
  "reset.css → styles.css": ["reset.css", "styles.css"],
};
const TAGS = ["button", "a", "ul", "input", "h2", "p", "table", "svg", "code"];
const PROPS = [
  "box-sizing", "padding", "margin", "border", "background-color", "color", "font-family", "font-size",
  "line-height", "list-style-type", "text-decoration-line", "display", "width", "max-width", "cursor",
];
// これより少なければ、クラスを拾えていない（CSS の書き出し方が変わった）
const MIN_CLASSES = 500;
// 本文の書体と色。reset.css の `body[lang]` にも負けないよう、入れ物の style 属性に書く
const APP_STYLE = "font:16px/1.5 Arial;color:rgb(10,20,30);width:1000px";
// 対照。層の外の規則は必ず部品に勝つので、これを足した画面では差が出なければおかしい
const CONTROL_CSS = "button{padding:0}";

/** ページの中で走る。部品のクラスを全部拾い、要素に付けて computed style を読む。 */
function measure({ tags, props, appStyle }) {
  const classes = new Set();
  const walk = (rules) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        for (const [, name] of rule.selectorText.matchAll(/\.(_[\w-]+_[a-z0-9]+_\d+)/g)) classes.add(name);
      }
      if (rule.cssRules) walk(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) walk(sheet.cssRules);
  const host = document.createElement("div");
  host.className = "wim-probe";
  host.setAttribute("style", appStyle);
  document.body.append(host);
  const styles = {};
  for (const name of [...classes].sort()) {
    for (const tag of tags) {
      const el =
        tag === "svg" ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
      if (tag === "a") el.href = "#";
      el.setAttribute("class", name);
      host.append(el);
      const computed = getComputedStyle(el);
      styles[`<${tag} class="${name}">`] = props.map((p) => computed.getPropertyValue(p));
      el.remove();
    }
  }
  return { classes: classes.size, styles };
}

export async function checkCssOrder(distDir) {
  const { chromium } = await import("@playwright/test");
  console.log("\n[smoke] === CSS load order ===");
  const browser = await chromium.launch();
  try {
    const load = async (files, extra = "") => {
      const page = await browser.newPage();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.route("**/*", (route) => {
        const file = new URL(route.request().url()).pathname.slice(1);
        if (files.includes(file)) {
          return route.fulfill({ contentType: "text/css", body: readFileSync(join(distDir, file), "utf8") });
        }
        if (file) return route.fulfill({ status: 404, body: "" });
        const links = files.map((f) => `<link rel="stylesheet" href="/${f}">`).join("");
        return route.fulfill({
          contentType: "text/html",
          body: `<!doctype html><html lang="en"><head><style>${extra}</style>${links}</head><body></body></html>`,
        });
      });
      await page.goto("http://wimui.test/");
      const result = await page.evaluate(measure, { tags: TAGS, props: PROPS, appStyle: APP_STYLE });
      await page.close();
      return result;
    };

    const [base, ...others] = Object.keys(ORDERS);
    const [control, ...measured] = await Promise.all([
      load(ORDERS[base], CONTROL_CSS),
      ...Object.values(ORDERS).map((files) => load(files)),
    ]);
    const [reference, ...rest] = measured;
    const diff = (other) =>
      Object.entries(reference.styles).flatMap(([el, values]) =>
        PROPS.flatMap((prop, i) => {
          const actual = other.styles[el]?.[i];
          return actual === values[i] ? [] : [`${el} ${prop}: ${values[i]} -> ${actual}`];
        }),
      );

    if (reference.classes < MIN_CLASSES) {
      console.log(`  FAIL 部品のクラスを ${reference.classes} 個しか拾えない（検査が壊れている）`);
      return false;
    }
    if (diff(control).length === 0) {
      console.log("  FAIL わざと崩した画面との差を見つけられない（検査が壊れている）");
      return false;
    }
    let ok = true;
    rest.forEach((result, i) => {
      const changes = diff(result);
      if (changes.length === 0) {
        console.log(`  PASS ${others[i]}: 「${base}」と同じ`);
        return;
      }
      ok = false;
      console.log(`  FAIL ${others[i]}: 「${base}」と ${changes.length} か所で違う`);
      const byProp = new Map();
      for (const change of changes) {
        const prop = /> ([\w-]+): /.exec(change)[1];
        byProp.set(prop, [...(byProp.get(prop) ?? []), change]);
      }
      for (const [prop, list] of byProp) console.log(`    ${prop} ${list.length} か所。例: ${list[0]}`);
    });
    if (!ok) {
      console.log("  部品の見た目に要る規則は src/styles/_element-rules.scss に置き、styles.css の先頭には層の順番の宣言を置く。");
    }
    console.log(`  （クラス ${reference.classes} 個 × 要素 ${TAGS.length} 種）`);
    return ok;
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  process.exit((await checkCssOrder(resolve(process.argv[2] ?? join(root, "dist")))) ? 0 : 1);
}
