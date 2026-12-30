/**
 * Comprehensive Audit Script for WIM UI.
 *
 * Checks are tagged `lib` or `docs`:
 *   - lib  : structural guards on the shipped library surface (public API,
 *            tokens, intent vocabulary, SCSS integrity, asChild, root hooks).
 *            These gate library work and must stay green to add components.
 *   - docs : the Storybook/MDX site and its 3-language documentation copy
 *            (MDX structure, doc-key i18n consistency, hardcoded-text linting).
 *            These police the documentation, not the library's behaviour.
 *
 * Usage:
 *   node scripts/audit-all.js            # everything (audit:all)
 *   node scripts/audit-all.js --lib      # library structural guards only (audit:lib)
 *   node scripts/audit-all.js --docs     # documentation/i18n checks only (audit:docs)
 */

import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const checks = [
  // --- docs: Storybook/MDX site + 3-language documentation copy ---
  {
    category: "docs",
    name: "MDX Structure and Placeholders",
    command: "node scripts/audit-mdx.js",
  },
  {
    category: "docs",
    name: "Choice matrix (guidance that does not guide)",
    command: "node scripts/check-choice-matrix.js",
  },
  {
    category: "docs",
    name: "Docs vs implementation drift",
    command: "node scripts/check-doc-drift.js",
  },
  {
    category: "docs",
    // CI-10（2026-08-23）。**`package.json` に足すだけでは CI で一度も走らない**
    // ── T154 で `check:links` が実際にその状態だった（lint-staged 経由でしか
    // 走っておらず、MDX を触らない変更は誰にも見られていなかった）ので、
    // 新しいガードは必ずここへ登録し、`audit:docs` で走ることを確かめる。
    name: "Prop values and defaults claimed by docs",
    command: "node scripts/check-prop-values.js",
  },
  {
    category: "docs",
    // T222（2026-08-23）。a11y 節の 60% が中身の無い定型文だった。
    // `audit-mdx` は節が**在るか**しか見ないので、ここが唯一の歯止めになる。
    name: "A11y sections that say nothing (ratchet)",
    command: "node scripts/check-a11y-boilerplate.js",
  },
  {
    category: "docs",
    // T224（2026-08-28）。サイドバーには出るが docs ページには出ないストーリーが
    // 188 件。`audit-mdx` は節の有無しか見ず、`check:vrt-orphans` は撮影対象しか
    // 見ないので、掲載漏れはどのガードにも映らなかった。載せる/載せないの方針が
    // 決まるまで、意図せず増えないことだけを見る。
    name: "Stories that never appear on their docs page (ratchet)",
    command: "node scripts/check-story-docs.js",
  },
  {
    category: "docs",
    // T380（2026-11-14）。公開している hooks 13 個のうち、文書があるのは 3 個・llms に出るのは
    // 1 個だった。check:story-docs は部品しか見ない。JSDoc・docs/Hooks.mdx・llms-full.txt を見る。
    name: "Public hooks documented (JSDoc, docs/Hooks.mdx, llms)",
    command: "node scripts/check-hooks-docs.js",
  },
  {
    category: "docs",
    // T400（2026-11-16）。実機の読み上げの記録は人が書く唯一のデータで、部品ページの「確かめたこと」の
    // 表の材料になる。打ち間違いの部品名は表から黙って消え、たどれない出典は記録を検証できなくする。
    name: "Screen reader records point at real components and traceable sources",
    command: "node scripts/check-a11y-screen-reader.js",
  },
  {
    category: "docs",
    // T229（2026-08-23）。同じキーが複数のロケールファイルに在ると、i18next は
    // 先の名前空間だけを返すので**負けている複製は一度も表示されない**。
    // `check-i18n-quality` の重複検出は 1 ファイルの中しか見ないため構造的に見えない。
    name: "Locale keys duplicated across files with drifted values (ratchet)",
    command: "node scripts/check-locale-duplicates.js",
  },
  {
    category: "docs",
    // T229 の 5 回目（2026-08-26）。名前空間を名指しした参照は並び順で負けていても
    // 表示されるので、複製を消すときの判断材料になる。fallbackNS があるため
    // 名指し先にキーが無くてもエラーにならず、黙って別の値が出る。
    name: "Explicit ns:key references point at a namespace that holds the key (ratchet)",
    command: "node scripts/check-i18n-explicit-ns.js",
  },
  {
    category: "docs",
    name: "I18n Consistency and File Size",
    command: "node scripts/check-i18n.js",
  },
  {
    category: "docs",
    name: "MDX Hardcoded Text Detection",
    command: "node scripts/check-mdx-hardcoded.js",
  },
  {
    category: "docs",
    // T154（2026-08-12）: このガードは **CI で一度も走っていなかった**。
    // `package.json` の `check:links` はあるが `audit:docs` が呼ばず、
    // 実際に走るのは lint-staged の `**/*.mdx` 経由だけだった。
    // その結果、MDX を触らずに `<Meta title>` だけ変えた変更や、
    // 翻訳 JSON の中のリンク（lint-staged の locales ブロックは
    // このガードを呼ばない）は誰にも見られず、12 か所が死んでいた。
    name: "MDX link format and reachability",
    command: "node scripts/check-mdx-links.js",
  },
  {
    category: "docs",
    // 本文に素で書かれたトークン名は `check-scss-token-refs.js` の対象外
    // （あれは `var(--wim-…)` という書き方を見る）。読み手がそのままコピーする
    // 場所なので、実在しない名前は「効かない CSS」を配っているのと同じ。
    name: "Doc token references resolve",
    command: "node scripts/check-doc-token-refs.js",
  },
  {
    category: "docs",
    // T260（2026-09-20）。上は**名前が実在するか**しか見ない。値は誰も見ておらず、
    // 初めて突き合わせたら **27 行がずれていた**（シャドウ・イージング・色）。
    // どれも読み手がそのままコピーする値。実証は `npm run prove:doc-token-values`。
    name: "Design doc token values match the generated tokens",
    command: "node scripts/check-doc-token-values.js",
  },
  {
    category: "docs",
    // 2026-10-31。上 2 つは名前と値を見るが、**どの部品が使うか**（用途）は誰も見ていなかった。
    // Title の行高の表が #1047 のあと古いまま残り、全文書を突き合わせたら 10 件ずれていた（#1061）。
    // 行単位で拾うので、読んで正しいと分かった組を一覧に凍結するラチェット。実証は `npm run prove:doc-token-usage`。
    name: "Doc token usage matches the components (ratchet)",
    command: "node scripts/check-doc-token-usage.js",
  },
  {
    category: "docs",
    // 後から入ったコンポーネントは、誰かが思い出して足さない限り Audit の
    // 家族ページに永久に載らない。増やさないためのラチェット。
    name: "Audit family coverage (ratchet)",
    command: "node scripts/check-audit-coverage.js",
  },
  {
    category: "docs",
    name: "Storybook Hierarchy Depth",
    command: "node scripts/check_hierarchy.js",
  },
  {
    category: "docs",
    name: "Hardcoded UI Text in Stories (i18n)",
    command: "node scripts/check-stories-hardcoded.js --all",
  },
  {
    category: "docs",
    name: "i18n-ignore ratchet (stories escape hatch)",
    command: "node scripts/check-i18n-ignore.js",
  },
  {
    category: "docs",
    name: "Story/docs translation key references",
    command: "node scripts/check_stories_keys.js",
  },
  {
    category: "docs",
    name: "Peer import paths (root barrel must not pull optional peers)",
    command: "node scripts/check-imports.js",
  },
  {
    category: "docs",
    name: "IMPROVEMENTS.md status column matches the body",
    command: "node scripts/check-improvements-status.js",
  },
  {
    category: "docs",
    name: "Story/sandbox/docs token references resolve",
    command: "node scripts/check-story-tokens.js",
  },
  {
    category: "docs",
    // T259（2026-09-19）。AGENTS.md / CLAUDE.md / GEMINI.md を見張るガードは
    // 1 つも無く、AGENTS.md と GEMINI.md が同一なのは偶然だった。片方だけ直すと
    // **そのツールだけが古い指示を読む**という、赤の出ない壊れ方をする。
    // 実証は `npm run prove:instructions`（10 通り）。
    // 2026-09-20 に GEMINI.md（写し）を廃止し、Gemini CLI は .gemini/settings.json の
    // context.fileName で AGENTS.md を直接読むようにした。写しが無ければ腐らない。
    name: "Agent instruction entrypoints (AGENTS.md is the source; CLAUDE.md imports it, .gemini/settings.json points at it)",
    command: "node scripts/instruction-files.mjs --check",
  },
  {
    category: "docs",
    // Agent Skills は 1 ベンダーの設定ではなく開いた標準（https://agentskills.io/specification）。
    // 仕様が決めるのは **形式**（SKILL.md + frontmatter）だけで、**置き場は決めていない**ので、
    // .agents/skills を実体にして .claude/skills へ繋ぐ二重化は仕様の側では解けない
    // （そちらは check:skills-mirror が見る）。ここは形式の側 ── name が親ディレクトリ名と
    // 食い違う、description が無い、といった **他のエージェントでだけ読めなくなる**ずれを止める。
    // 実証は `npm run prove:skills-spec`（10 通り）。
    name: "Agent Skills spec (SKILL.md frontmatter / name matches directory)",
    command: "node scripts/check-skills.mjs",
  },
  {
    category: "docs",
    // README は npm のパッケージページにそのまま出る。peer 範囲や import 経路が
    // package.json とずれていると、利用者は install 前に間違った情報を読む（T37）。
    name: "README claims match package.json (peers / export paths)",
    command: "node scripts/check-readme-claims.js",
  },
  {
    category: "docs",
    // README.md と README.ja.md は対訳の写し。見出し・コードブロック・表・リンクの
    // 形がずれたら鳴る（地の文の訳は比べない）。入れた日に日本語版だけ `## ワークフロー`
    // のコードブロックの囲みが抜けていた（2026-09-21）。
    name: "README.md / README.ja.md structure parity",
    command: "node scripts/check-readme-parity.mjs",
  },
  {
    category: "docs",
    // 品質ゲートの一覧は 3 か所（AGENTS.md の表・PR テンプレート・scaffold の出力）で
    // 中身が違っていた（2026-09-21）。正本は docs/rules/quality-gates.md。
    name: "Quality gates: docs/rules/quality-gates.md matches the PR template",
    command: "node scripts/check-quality-gates.mjs",
  },
  {
    category: "docs",
    // 上が README の「表」の主張を見るのに対し、こちらは**コード例そのもの**を
    // コンパイルする（T37 の残り）。llms.txt のレシピは generate-llms.js の中に
    // 手書きで存在し、「実 API に対して検証済み」とコメントされているだけだった。
    // 2026-10-10 から、部品の docs ページ（MDX）のコードフェンスも同じ検査に通す。
    name: "README / llms.txt / MDX code examples compile",
    command: "node scripts/check-code-examples.js",
  },
  {
    category: "docs",
    // 「Open in StackBlitz」が install するバージョン。手書きだった頃は `^0.3.0` の
    // まま 7 リリース放置され、プレビューと sandbox が別のライブラリになっていた。
    name: "StackBlitz scaffold pins the published version",
    command: "node scripts/check-sandbox-pin.js",
  },
  {
    category: "docs",
    // 合成ルールは docs/design/composition.md / llms.txt / judge-slop の 3 箇所で使われる。
    // 手で同期していた頃は既にドリフトしていた（T39）。
    name: "Composition rules single source (docs/design/composition.md / llms.txt / judge-slop)",
    command: "node scripts/check-composition-rules.js",
  },
  {
    category: "docs",
    name: "AI-slop composition guard (Patterns anti-pattern gates)",
    command: "node scripts/check-slop.js",
  },
  {
    category: "docs",
    // public/ のコミット済みコピーが GitHub Pages で配信され、docs が AI エージェントに
    // 案内している URL の中身になる。ビルド結果をコミットし忘れると版落ちしたまま残る。
    name: "llms.txt freshness (committed copy matches source)",
    command: "node scripts/generate-llms.js --check",
  },
  {
    category: "docs",
    // 別名は「他所の語彙で探した人を実装名へ導く」ためのものなので、
    // 間違えると**別のコンポーネントへ誘導する**（T46）。既存名との衝突・
    // 全体での重複を禁じる。全量を見る必要があるため引数は取らない。
    name: "External vocabulary aliases (no collisions or duplicates)",
    command: "node scripts/check-aliases.js",
  },
  {
    category: "docs",
    // 下の lib 側と同じスクリプト。台帳に載っているのにストーリー / MDX が
    // 無いものを見る（Storybook 側の欠落なので docs）。
    name: "Catalogue entries have stories and MDX",
    command: "node scripts/check_consistency.js --docs",
  },
  {
    category: "docs",
    // Registry の「幅の基準」列は、SCSS のクエリと ResizeObserver から生成した
    // src/data/component-responsive.json を読む。部品の SCSS を直して作り直さないと、
    // 列が実装と食い違う。ResizeObserver を持つ部品の分類漏れもここで落ちる。
    name: "Registry width basis matches the implementation",
    command: "node scripts/generate-responsive.js --check",
  },
  {
    category: "lib",
    // T455（2026-12-19）。直接 import しているのに package.json に書いていないパッケージは、
    // 別のパッケージの依存として入っているだけで、黙って消えるか版が動く。Dependabot は
    // lockfile だけの PR として出すので、package.json の paths で起動する検査が走らない
    // （#1389 の vite が全部緑のまま main のビルドを壊した）。実証は scripts/check-undeclared-deps.test.js。
    name: "Directly imported packages are declared in package.json",
    command: "node scripts/check-undeclared-deps.mjs",
  },
  {
    category: "lib",
    // **2026-08-16 まで、このガードはどこからも呼ばれず、`process.exit` も
    // 持っていなかった**（何を見つけても exit 0）。`MAINTENANCE.md`「4. ガードの
    // 到達性」が 2026-08-08 に名指ししていた 1 件。台帳（components.json）は
    // docs サイトの目次であると同時に公開カタログの数え上げにも使われるので、
    // 実装と片方だけ存在する状態は「無い部品の頁」か「頁の無い部品」になる。
    name: "Catalogue ledger matches src/components",
    command: "node scripts/check_consistency.js --lib",
  },
  {
    category: "lib",
    // 読み上げの告知は、先に在る見えない status 領域の文字を書き換える形でしか読まれない
    // （2026-10-12 の実機の確認で 28 部品中 11 が外れた）。その形を _internal/useAnnounce に
    // まとめたので、部品が自前の領域を書いたら落とす（T367）。
    name: "Screen reader announcements go through useAnnounce",
    command: "node scripts/check-announce-regions.js",
  },
  {
    category: "lib",
    // `type` の無い <button> は submit になり、フォームの中で押すとフォームが送信される。
    // Pagination の「次へ」と Carousel のボタンで起きていた（2026-12-30）。
    name: "Buttons declare their type (no implicit submit)",
    command: "node scripts/check-button-type.js",
  },
  {
    category: "lib",
    // 単体では正しいトークンが、組み合わせたときだけ不可視になる事故を防ぐ。
    // axe も VRT も捕まえられない種類（T34）。
    name: "Contrast / fill visibility (intent × variant × surface)",
    command: "node scripts/check-contrast.js",
  },
  {
    category: "lib",
    // 上は**塗りとサーフェス**までしか見ない。solid の面にはさらにシーン
    // （`--wim-glass-gradient` の白 0.08）が乗るので、**素では通るのに上側で落ちる**
    // という形が素通りしていた（T214 で 2 件。素の値だけを根拠に色を選んだ帰結）。
    // T268 で solid の光沢を外したので、今は Button が敷いていればシーン込み、
    // 敷いていなければ素の地で測る（トークンは公開面として残っているため、有無ではなく使用で判断）。
    name: "Contrast including the scene laid over solid fills",
    command: "node scripts/check-contrast-scene.js",
  },
  {
    category: "lib",
    // ある軸の語彙が別の軸の prop に漏れていないか（T114）。
    // **9 件あった検出が 0 になったので配線した**（T118 / T119 まで片付いた 2026-08-10）。
    // 「同じ prop 名で値の集合が違う」ではなく「軸の混線」を見る ── 前者は
    // 73 種類中 16 種類が割れており、その大半は割れているのが正しい。
    name: "Prop values stay on their own axis (intent vs variant vs CSS)",
    command: "node scripts/check-prop-vocabulary.js",
  },
  {
    category: "lib",
    // 色を当てる経路は 2 つ（mappedColors のクラス / getColorValue）あり、
    // **どちらでも解決されない値はそのまま CSS へ渡って宣言ごと破棄される**。
    // 型は WimColor（補完付きの任意文字列）なので通り、VRT はその絵を正として
    // 撮るため、色が付いていないことに誰も気づかない（T118）。
    name: "Color literals actually resolve to a colour",
    command: "node scripts/check-color-values.js",
  },
  {
    category: "lib",
    // .module.scss が書き出していない名前を参照すると undefined になり、
    // classNames が黙って落とす。型も lint も鳴らず、VRT は装いが当たっていない
    // 絵を正として撮る（T121）。クラス名は自分で SCSS を読まず Vite に聞く。
    name: "CSS Modules class references actually resolve",
    command: "node scripts/check-class-references.js",
  },
  {
    category: "lib",
    // 上の逆向き。CSS に在るのに、どの部品も付けていないクラスを落とす（T472）。
    // 消し残りだけでなく、付け忘れ（見た目が一度も出ていない）もこの形で残る。
    name: "Every CSS Modules class is used by a component",
    command: "node scripts/check-unused-classes.js",
  },
  {
    category: "lib",
    // 上の check-contrast.js が見るのは intents SSOT の 4 ロールだけで、
    // **`semantic.json` の `*-subtle` 群は誰も測っていなかった**（T102）。
    // しかも下限だけでは足りない: 一律アルファは hue ごとに効きが違うため、
    // 片方が消えかけ・片方が濃すぎという**両側の**ずれを生む。
    name: "Subtle fill tokens stay visible, consistent, and off the border",
    command: "node scripts/check-subtle-tokens.js",
  },
  {
    category: "lib",
    // 上が「宣言された組み合わせ」を見るのに対し、こちらは **SCSS に実際に
    // 書かれた color / background の対**を解いて比を出す（T41 案②）。
    // 宣言が正しくても実装が SSOT を迂回していれば、上は緑のまま通る。
    name: "Contrast resolved from the SCSS that actually ships",
    command: "node scripts/check-contrast-scss.js",
  },
  {
    category: "lib",
    // 型が受け付けるのに CSS が無い prop 値＝「書いても効かない prop」。
    // 呼び出し側が style へ逃げる原因になる（T33）。
    name: "Prop values without a CSS class",
    command: "node scripts/check-prop-classes.js",
  },
  // --- lib: structural guards on the shipped library surface ---
  {
    category: "lib",
    // T205: a11y の `incomplete` ラチェットは、スペック側だけでは
    // 「消えたストーリーの許可」と「理由の無い許可」を永久に見逃す
    // （どのシャードにも当たらないため。VRT の置き去りベースライン＝T204 と同型）。
    // ここでは形と理由を見る。孤児は storybook-static があるときだけ（a11y ワークフロー）。
    name: "a11y incomplete ratchet (shape / reasons / orphans)",
    command: "node scripts/check-a11y-incomplete.js",
  },
  {
    category: "lib",
    name: "Polymorphic asChild Compliance",
    command: "node scripts/check-aschild.js",
  },
  {
    // 部品のイベントと style を、props のスプレッドより前に書くと、利用者が同じ名前を渡した時点で
    // 部品の処理や値が消える（T347・#981）。型もテストも通るので、赤が出ない。
    category: "lib",
    name: "Event handlers / style placed after the props spread",
    command: "node scripts/check-spread-order.js",
  },
  {
    category: "lib",
    name: "Hardcoded Values (colors / px ratchet)",
    command: "node scripts/check-hardcoded-values.js",
  },
  {
    category: "lib",
    // 上は px という**綴り**を探すので、`gap = 16` のように**単位が後から付く**
    // 既定値には届かない（T266。`Group` / `Masonry` / `SimpleGrid` の 3 件が
    // 「0 件」の陰にいた）。値の流れ先を見る側をここで足す。
    name: "Numeric prop defaults that become CSS lengths",
    command: "node scripts/check-numeric-length-defaults.js",
  },
  {
    category: "lib",
    // `check:slop` が部品 SCSS で見ているのは斜めグラデだけで、質感と動き（ホバーの
    // 浮き上がり・弾む easing・既定のすりガラス・blur へのトークン流用）はどの基準にも
    // 映っていなかった（T267）。
    name: "Component SCSS texture & motion slop (hover lift / bounce / default glass / blur tokens)",
    command: "node scripts/check-component-slop.js",
  },
  {
    category: "lib",
    // 部品が自前で書くフォーカス表示（T270-③）。既定を outline にしても、部品が :focus で
    // primary を直書きすると dark では面に対して 1.61:1 しかなく見えない（42 ブロックあった）。
    name: "Component focus indicators (no primary, not hidden, not faint-only)",
    command: "node scripts/check-focus-indicator.js",
  },
  {
    category: "lib",
    // 面の角丸に値トークン（--wim-radius-md / lg / xl / 2xl）を直に使うと、テーマのプリセットで動かない
    // （2026-10-03。Soft で Button 12px に対し Tour / QRCode は 4px のまま、Card は lg 16px > xl 12px）。
    name: "Corner radii use role tokens (component / container / overlay), not value tokens",
    command: "node scripts/check-radius-tokens.js",
  },
  {
    category: "lib",
    // 既定の primary とプリセットのアクセントが同じ色になると、プリセットの片方の軸が黙って消える
    // （2026-11-21・#1266。既定を Soft と同じ sf20 にした）。色の読みやすさのガードはどの色相でも通る。
    name: "Preset accents stay distinct from the default primary and from each other",
    command: "node scripts/check-preset-accents.js",
  },
  {
    category: "lib",
    // 既定が opacity: 0 で、forwards のアニメーションの終わりで見えるようにすると、アニメーションが止められた
    // ときに消えたままになる（2026-10-04・T297。Tooltip / HoverCard の吹き出しが VRT に写っていなかった）。
    // 実証は `npm run prove:opacity-forwards`。
    name: "No element is hidden until a forwards animation ends (opacity: 0 + animation … forwards)",
    command: "node scripts/check-opacity-forwards.js",
  },
  {
    category: "lib",
    name: "Public API Surface (npm freeze guard)",
    command: "node scripts/check-public-api.js",
  },
  {
    category: "lib",
    // 上は**変化**しか見ないので、**最初から載っていない部品は永久に緑**になる。
    // `ArtifactsOverlay` は components.json / MDX / Hierarchy.mdx / ストーリーに
    // ありながら、どのバレルからも export されていなかった（0.22.0 の
    // dist/ai.d.ts に名前が無い＝利用者は import できない）。
    name: "Documented components reach a public barrel (docs claim vs npm surface)",
    command: "node scripts/check-documented-exports.js",
  },
  {
    category: "lib",
    // 上は「exports マップ + シンボル名」しか見ないので、**prop の型が狭まっても
    // 任意が必須になっても無風で通る**（T38 で実測）。こちらは prop シグネチャを
    // 凍結し、差分を破壊/加算に分類して**破壊だけで落とす**（T54）。
    name: "Prop signatures (breaking changes the symbol guard cannot see)",
    command: "node scripts/check-prop-api.js",
  },
  {
    category: "lib",
    // 部品の内側の部位名（data-part）は利用者が CSS で狙う公開の約束。消す・変えると
    // 利用者の CSS が黙って当たらなくなり、型にも prop の検査にも出ない（T384）。
    name: "Part names (data-part) stay stable",
    command: "node scripts/check-part-api.js",
  },
  {
    category: "lib",
    name: "Root override hooks (wim-<name> stability)",
    command: "node scripts/check-root-hooks.js",
  },
  {
    category: "lib",
    name: "Chart palette (series colours must be tellable apart)",
    command: "node scripts/check-chart-palette.js",
  },
  {
    category: "lib",
    // 上のパレットは**非テキスト前提**（contrastMin: 3）。その色や `text-disabled` が
    // チャートの**文字**に回ると 4.5 に届かない（T212 の実測 473 ノード）。
    name: "Chart text colour (axis ticks / legend labels must use text tokens)",
    command: "node scripts/check-chart-text-color.js",
  },
  {
    category: "lib",
    name: "Design token surface (theming freeze guard)",
    command: "node scripts/check-tokens.js",
  },
  {
    category: "lib",
    name: "Token TS types vs SCSS :root",
    command: "node scripts/check-token-types.js",
  },
  {
    category: "lib",
    name: "Intent vocabulary (generated intent .ts/.scss up to date)",
    command: "node scripts/generate-intents.js --check",
  },
  {
    category: "lib",
    name: "SCSS color-token reference integrity",
    command: "node scripts/check-scss-token-refs.js",
  },
  {
    category: "lib",
    // 線幅が揃っていても塗りが混ざれば重さは揃わない。契約は docs/rules/icons.md
    // 「SVG の描き方」に数値で書いてあり、既知の逸脱はファイル名で列挙している（T77）。
    name: "Icon family contract (line-art, 24×24, stroke 2)",
    command: "node scripts/check-icons.js",
  },
  {
    category: "lib",
    // 「自分で描いたつもり」は出所の証拠にならない。中身を上流と突き合わせる
    // 以外に検出手段が無いので、NOTICE の正しさを機械に見張らせる（T80）。
    name: "Icon provenance (shipped icons vs Feather / Lucide, keeps NOTICE honest)",
    command: "node scripts/check-icon-provenance.js",
  },
  {
    category: "lib",
    // props の表には ReactNode と出るのに、HTML の属性（title / content）の型と交わって文字列しか
    // 渡せない prop が 6 部品に在った。部品の側では型検査が通るので、使う人だけが当たる（T474）。
    name: "ReactNode props really accept elements",
    command: "node scripts/check-react-node-props.mjs",
  },
  {
    category: "lib",
    // レイヤーの外の宣言はレイヤーの中のどんな詳細度にも勝つ。1 file 外にあるだけで
    // 他の部品から上書きできなくなる（T240 が実際にそれで出た）。2026-08-30 に
    // 212/212 へ揃えたので、この検査はその状態を保つためだけにある（T243）。
    name: "Cascade layer on every module.scss (keeps overrides reachable)",
    command: "node scripts/check-scss-layer.js",
  },
  {
    category: "lib",
    name: "Intent → SCSS class coverage (no silently-unstyled intents)",
    command: "node scripts/check-intents-scss.js",
  },
  {
    category: "lib",
    // JS の BREAKPOINTS は手で書いたトークンの写し。ずれると CSS と JS で切り替わる幅が黙って食い違う（T375）。
    name: "BREAKPOINTS (JS) matches tokens/breakpoints.json",
    command: "node scripts/check-breakpoints.js",
  },
  {
    category: "lib",
    // 型は「キーの間違い」を守るが、**t() を呼ばない生文字列**は誰の網にも
    // かからない。stories 用のガードは stories しか見ず、check-i18n-components は
    // 意図的に src を走査しない（T40）。
    name: "Raw UI strings in src (i18n ratchet)",
    command: "node scripts/check-src-hardcoded.js",
  },
  {
    // category が無いと `--lib` / `--docs` のどちらにも入らない。lint.yml は
    // `audit:lib` と `audit:docs` しか呼ばないので、**このガードは CI で一度も
    // 走っていなかった**（T92 の「対象なのに起動しない」と同じ形が、ワークフローの
    // paths ではなく検査の一覧側に出たもの）。
    category: "lib",
    name: "External story assets (VRT must not depend on the network)",
    command: "node scripts/check-external-assets.js",
  },
  {
    category: "lib",
    // VRT / a11y は `paths` フィルタを持つため、フィルタが漏れると「対象なのに
    // 1 本も起動しない」形で壊れる。**2 ファイル × 2 トリガー = 4 箇所が独立に
    // 腐る**うえ、壊れた瞬間は何も起きず、次の無関係な PR が落ちて初めて分かる。
    // 同じ形で 3 度再発している（#185 / #219 / #250・#272）ので機械に見張らせる（T92）。
    name: "VRT / a11y trigger paths (the run that never starts)",
    command: "node scripts/check-ci-paths.js",
  },
  {
    category: "lib",
    // T170（2026-08-13）: Version PR のマージと version ジョブがぶつかると
    // `cannot lock ref` で落ち、最後の run がそれだと Version PR が無音で
    // 作られない。YAML の契約（recover ジョブが latest main を取り直す /
    // environment は publish だけ）は目視されないので機械に置く。
    name: "Release workflow contracts (Version PR recover / no env gate on version)",
    command: "node scripts/check-release-workflow.js",
  },
  {
    category: "lib",
    name: "Shrinkable roots (width:100% + min-width:0 collapse in a flex row)",
    command: "node scripts/check-shrinkable-roots.js",
  },
  {
    category: "lib",
    // T125（2026-08-12）: `check:shrinkable` は**逆向き**の事故（`width: 100%` ＋
    // `min-width: 0` で 1 文字幅まで潰れる）を見るもので、**伸びる側は誰も
    // 見ていなかった**。`FieldTemplate` の flex アイテムでは `display: inline-*`
    // が blockify されて捨てられ、書いた意図と逆に親いっぱいへ伸びる。
    name: "Field roots declare their width (no silent stretch)",
    command: "node scripts/check-field-roots.js",
  },
  {
    category: "lib",
    name: "Monospace contract (token + descendant inheritance, always paired)",
    command: "node scripts/check-mono-family.js",
  },
  {
    category: "lib",
    // T208（2026-08-18）: 素の見出しは `lang.scss` が body に配る本文比率
    // （1.4 / ja 1.6）をそのまま継承していた。base 層に規則を置いて解いたが、
    // ①クラスが自前で `line-height` を宣言すると base は届かず、
    // ②`role="heading"` の div/button には構造的に届かない。両方をここで見る。
    name: "Heading line-height uses heading tokens (not the body ratio)",
    command: "node scripts/check-heading-line-height.js",
  },
  /*
   * T164（2026-08-13）: 以下の 3 本は **husky の hook（lint-staged）でしか走っていなかった**。
   * `audit-all.js` にも CI のワークフローにも登録が無く、**クリーンチェックアウトの CI では
   * 一度も実行されていない**。hook を飛ばした push、hook の入っていない環境、
   * lint-staged の glob に当たらない変更のいずれでも素通りする。
   *
   * 見つけ方: lint-staged に登録された 34 本を `audit-all.js` と `.github/workflows/**` の
   * 両方と突き合わせた（`check:i18n-quality` がコミット時に初めて落ちたのがきっかけ）。
   * 「ローカルの検査一式 = audit:lib + audit:docs」という前提が事実と違っていた。
   */
  {
    category: "lib",
    // T159: axe は SVG の stroke を評価せず、check:contrast はテキスト色が対象。
    // NodeGraph は SCSS に色の記述が無かった（React Flow 既定がそのまま出ていた）ので、
    // SCSS を走査する種類のガードでは原理的に見つからなかった。
    name: "Graph edges meet 3:1 against every surface they can sit on",
    command: "node scripts/check-graph-edge-contrast.js",
  },
  {
    category: "lib",
    name: "Intent fill colours used as text colour (ratchet)",
    command: "node scripts/check-intent-text-color.js",
  },
  {
    category: "lib",
    // 大文字小文字だけが違うパスは、Windows / macOS では同一視され Linux では別物になる。
    // CI（ubuntu）で見ていなかったのは、いちばん壊れる側を見ていなかったということ。
    name: "Git casing consistency (case-only renames break on Linux)",
    command: "node scripts/check-git-casing.cjs",
  },
  {
    category: "docs",
    // T157: 同じ列見出しに正本と別名がある。削除は出荷物を壊すので残し、
    // 値が割れたときと、新しい資料が別名を増やしたときだけ落とす。
    name: "Column-header i18n aliases stay identical (no new uses of the alias)",
    command: "node scripts/check-i18n-aliases.js",
  },
  {
    category: "docs",
    // `i18n-check.yml` では走るが `audit:docs` には無かった。そのため
    // `npm run audit:docs` を緑にしても、生の `**`・重複キー・PT-PT 語彙・
    // 指示形 placeholder は一切見られていなかった。
    name: "Translation quality (raw markup, duplicate keys, placeholder voice)",
    command: "node scripts/check-i18n-quality.js",
  },
];

const wantLib = process.argv.includes("--lib");
const wantDocs = process.argv.includes("--docs");
// No filter flag → run everything.
const filter = wantLib === wantDocs ? null : wantLib ? "lib" : "docs";
const selected = filter ? checks.filter((c) => c.category === filter) : checks;

const scope = filter ? filter.toUpperCase() : "FULL";
let failed = false;

console.log(`=== WIM UI Audit (${scope}) ===\n`);

for (const check of selected) {
  console.log(`Running: ${check.name}...`);
  try {
    execSync(check.command, { stdio: "inherit", cwd: path.join(__dirname, "..") });
    console.log(`✓ ${check.name} passed.\n`);
  } catch (error) {
    console.error(`✗ ${check.name} failed.\n`);
    failed = true;
  }
}

if (failed) {
  console.error(`=== Audit FAILED (${scope}) ===`);
  console.error("Please resolve the issues above before proceeding.");
  process.exit(1);
} else {
  console.log(`=== Audit PASSED (${scope}) ===`);
  if (filter === "lib") console.log("Library structural guards are green.");
  else if (filter === "docs") console.log("Documentation and i18n checks are green.");
  else console.log("All systems go! You are ready to add new components.");
}
