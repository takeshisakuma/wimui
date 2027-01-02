# 定期点検

CI が毎回見ているものは、ここには書かない。**ここにあるのは「壊れても赤が出ない」もの**だけである。

**毎週月曜 09:00 JST に、その週にやる項目のチェックリストが issue で立つ**（ラベル `maintenance`・`.github/workflows/maintenance-reminder.yml`）。隔週は 2026-09-28 の週から 2 週おき、四半期は 1 / 4 / 7 / 10 月の 1 日を含む週に加わり、リリース前は出ない。本文は下の `## 毎週` / `## 隔週` / `## 四半期` の `### 項目` から組み立てるので、**項目を足すならここに `###` で足すだけでよい**（区分の見出しを変えるとスクリプトが落ちて知らせる）。手元での確認は `npm run maintenance:preview -- --date 2026-09-28`。

赤が出ない欠陥は、優先度で後回しにされるのではなく、**そもそも数えられていない**から放置される。
2026-08-07 の 1 日で、次のものがすべて「緑のまま存在していた」:

- `check:external-assets` は `category` が無く、`audit:lib` にも `audit:docs` にも入らず **CI で一度も走っていなかった**
- `check:prop-api` は `DataGridColumn` の中身を見ておらず、**`width` を丸ごと消しても exit 0**
- `vrt:report` は**実変更 30 枚を 30 枚とも `noise`** と報告していた
- `Chip` の `subtle` は**どのストーリーにも出ておらず**、変えても VRT が何も言わない
- `LoadingOverlay` の JSDoc は `Card` を名指しして「position を持たない」と書いていたが、**その記述のほうが実装より古かった**
- 実装が着地しているのに `IMPROVEMENTS.md` の行が古いものが **4 件**（T87 / T11 / T88 / T94）

どれも「見に行けば 10 分で分かる」ものだった。**見に行く日を決めていなかっただけ**である。

---

## 毎週

### 1. Dependabot の PR を処理する

minor / patch はグループ PR をマージしてよい（`AGENTS.md` の委任ポリシー）。major は互換性の根拠を添えて提案まで。

### 2. ブロック中の依存を、版番号ではなく**ブロッカーの実体**で再確認する

**最後に実体で確認した日: 2026-12-29**（解けたものは無い。12-25 から動いたのは、宣言の変わらない版だけ: `typescript-eslint` 8.79.0 も `<6.1.0`・`marked` の `latest` は 18.4.5 で `@tiptap/markdown` 3.35.3 は `^17.0.1` のまま・`@storybook/addon-mcp` 11.1.2 も `instructions` に `buildServerInstructions` の結果だけを渡す（tgz を展開して読んだ）。eslint の 2 プラグインと `svgo` 4.1.0 は版も宣言も同じ。**この週は、週次の Dependency Audit が赤だった** ── 2026-12-23 に `diff` 10 が出て、`>=9.0.0` と宣言した peer が確かめていない major を受け付けていた。`diffLines` の出力は 9.0.0 と 10.0.1 で一致した（履歴の実ファイル 296 組と乱数の 40,004 組）ので、`^9.0.0 || ^10.0.0` にする PR を出した。以下は 2026-12-25 の記録: 解けたものは無い。12-19 から動いたのは、宣言の変わらない版だけ: `typescript-eslint` 8.77.0 も `<6.1.0`・`marked` の `latest` は 18.4.4 で `@tiptap/markdown` 3.35.3 は `^17.0.1` のまま・`@storybook/addon-mcp` 11.1.0 の `initializeMCPServer` も `instructions` に `buildServerInstructions` の結果だけを渡す（tgz を展開して読んだ）。eslint の 2 プラグインと `svgo` 4.1.0 は版も宣言も同じ。以下は 2026-12-19 の記録: 解けたものは無い: `eslint-plugin-react` 7.37.5 は `^9.7` まで・`eslint-plugin-jsx-a11y` 6.10.2 は `^9` まで（eslint の `latest` は 10.17.0）・`typescript-eslint` 8.76.0 は `<6.1.0`（TS の `latest` は 7.1.2。CI では別名 `typescript7` で型チェックだけ 7 も流している・#1398）・`@tiptap/markdown` 3.35.3 は `marked: ^17.0.1`（marked の `latest` は 18.4.2）・`@storybook/addon-mcp` 11.0.7 の `initializeMCPServer` も `instructions` に `buildServerInstructions` の結果だけを渡す。**記録の取り残し**: `@fullcalendar/*` 7 は 2026-12-16 に済んでいたのに表に残っていたので、「解除したもの」へ移した。以下は 2026-12-14 の記録: **`i18next` 27 / `react-i18next` 18 は解けていた** ── 2026-12-13 の Storybook 11（#1366）で `storybook-react-i18next` 11.0.1 の peer が i18next `^27.0.1`・react-i18next `^18.0.0` になり、両方とも上げてあった。表と Dependabot の ignore だけが残っていた ── 下の「解除したもの」。**FullCalendar の判定材料は誤りだった**: v7 はプラグイン 3 つを `@fullcalendar/react` のサブパスに畳んだので、別パッケージのプラグインに 7 は出ない（`latest` は 6.1.22 のまま、core / react は 7.1.5）。行は T451 へ向けた。ほかは解けていない: `eslint-plugin-react` 7.37.5 は `^9.7` まで・`eslint-plugin-jsx-a11y` 6.10.2 は `^9` まで（eslint の `latest` は 10.17.0、`maintenance` は 9.39.5）・`typescript-eslint` 8.75.0 は `<6.1.0`（TS の `latest` は 7.0.2）・`@tiptap/markdown` 3.35.2 は `marked: ^17.0.1`（marked の `latest` は 18.4.1）・`@storybook/addon-mcp` 11.0.5 の `initializeMCPServer` も `instructions` に `buildServerInstructions` の結果だけを渡す（`dist/_node-chunks/dev-server-*.js`。11 で getter ではなく引数になった）。以下は 2026-11-19 の記録: **`stylelint` 18 が解けた** ── `stylelint-config-recess-order` 7.10.1・`stylelint-order` 8.1.3・`stylelint-scss` 7.5.0・`stylelint-config-standard-scss` 18.0.0 の peer がどれも stylelint `^18` を含む。stylelint 18 自身は node `^22.22.2 || ^24.15.0 || >=26` を要る。2026-11-20 に上げた ── 下の「解除したもの」。ほかは解けていない: `eslint-plugin-react` 7.37.5 は `^9.7` まで・`typescript-eslint` 8.73.0 は `<6.1.0`・`@tiptap/markdown` 3.34.0 は `marked: ^17.0.1`・FullCalendar のプラグイン 3 つは 6.1.22・`storybook-react-i18next` は i18next `^26` / react-i18next `^17` まで・`@storybook/addon-mcp` 10.6.7 の `get instructions()` も `buildServerInstructions` だけ・`@xyflow/react` 13 は 2026-11-20 に上げた（T403）。以下は 2026-11-09 の記録: どれも解けていない。動いた版は、宣言の変わらないものだけ: `@tiptap/markdown` 3.33.0 も `marked: ^17.0.1`・FullCalendar の core と react が 7.1.4（プラグイン 3 つは 6.1.22 のまま）・`@storybook/addon-mcp` 10.6.6 の `get instructions()` も `buildServerInstructions` だけを返す（tgz を展開して `dist/preset.js` を読んだ）。eslint の 2 プラグイン・`typescript-eslint` 8.72.1 は版も宣言も 10-31 と同じ。2026-11-02 は、10-31 から 1 つも動いていなかった。以下は 2026-10-31 の記録: どれも解けていない: `eslint-plugin-jsx-a11y` 6.10.2 は `^9` まで・`eslint-plugin-react` 7.37.5 は `^9.7` まで（eslint の `latest` は 10.14.0、9 は `maintenance` タグの 9.39.5）・`typescript-eslint` 8.72.1 は `<6.1.0`（TS の `latest` は 7.0.2）・`@tiptap/markdown` 3.32.2 は `marked: ^17.0.1`・FullCalendar のプラグイン 3 つは 6.1.22（core と react は 7.1.3）・`@storybook/addon-mcp` 10.6.5 の `get instructions()` は今も `buildServerInstructions` だけを返す。以下は前回の記録。2026-10-09: 2026-10-09 は宣言を読み直しただけで、どれも解けていない。`eslint` 10 は、peer を外して実際に流した ── 下の注記。以下は 2026-10-07 の記録: `vitest` 5 が解けていたので上げた ── 下の「解除したもの」。`eslint` 10・`typescript` 7・FullCalendar 7・`marked` 18 は解けていない。addon-mcp の行は 2026-10-02 の実測のまま）。**確認は `npm view <ブロッカー> peerDependencies` で、
宣言の実物を読む** ── 「まだ無理だろう」で飛ばすと、解けたことに気づかないまま何か月も止まる。
実際この日、`i18next-http-backend` は**解けていた**（`storybook-react-i18next` の peer が `^2 || ^3` から
`^2 || ^3 || ^4` へ動いていた。メモには「2026-07-06 再確認、変化なし」と書いたまま放置されていた）。

> **`node_modules` ではなく lockfile を読むこと。** 手元の `node_modules` は `npm install` を挟まないと
> lockfile より古いままで、2026-09-20 の実測では `storybook-react-i18next` が lock 10.1.4 / 手元 10.1.2 と
> ずれており、**手元だけを見ると「まだ `^3` まで」と読めてしまった**。CI は lock から入れるので、
> 判定材料は lock（か `npm view`）。

いま止めているもの:

| 依存 | 止めている理由 | 再開の判定材料 |
|---|---|---|
| `@storybook/addon-mcp` | ライブ MCP サーバの instructions がハードコードで第三者拡張が不可（T23） | `dist/preset.js` の `instructions` getter が外部のメタデータを受けるようになったか。**2026-09-28（10.6.0）: 一部だけ動いた。** ライブのサーバ（`initializeMCPServer` の `get instructions()`）は今も `buildServerInstructions` の結果だけを返す＝閉じたまま。一方、新しく **`experimental_storybookAi` プリセット**ができ、addon-mcp の実装（`buildStorybookAiMetadata`）は前のプリセットの `existingMetadata.instructions` を `joinInstructions` で**つなぐ**。読むのは Storybook の CLI 側の MCP（`storybook/dist/bin/core.js` の `src/cli/ai/mcp/local-metadata.ts`）。**CLI 経由のエージェントには WIM の合成ルールを届けられる道ができた**が、名前が `experimental_` で、開発サーバの MCP には効かない。T23 を進めるなら、まずこの道で `.storybook/main.ts` から instructions を足して CLI の MCP に出るかを実測する。**2026-10-02 に実測した（10.6.0。10.6.1 と 11.0.0-alpha.1 は getter だけ確認）: 採らない。** この道で足した instructions が出るのは `storybook ai --help` だけ（`STORYBOOK_FEATURE_AI_CLI=1` が要り、非推奨と表示される）。`storybook skills` / `storybook tools` / 開発サーバの MCP には出ない。**次に見るのは、`storybook skills` か `get instructions()` が、外から足した instructions を読むようになったか** |
| `eslint` 10 | `eslint-plugin-jsx-a11y` / `eslint-plugin-react` の peer が `^9` まで。**宣言だけの壁ではない**（2026-10-09 に実測。`eslint-plugin-react@7.37.5` は、今の設定のまま ESLint 10 で例外を投げる。下の注記） | 両プラグインの peer 宣言。`eslint-plugin-react` は、宣言に加えて `lib/util/version.js` が `getFilename` を呼ばなくなったか |
| `typescript` 7 | **`typescript-eslint` の peer が `>=4.8.4 <6.1.0`**（8.67.0 時点。TS 7 どころか 6.1 も範囲外） | `npm view typescript-eslint peerDependencies.typescript` の上限が動いたか |
| `marked` 18 | `@tiptap/markdown@3.31.4` が dependencies に `marked: ^17.0.1` を持つ。こちらだけ上げると marked が 2 つ入り、RichTextEditor が作った `Marked` のインスタンス（18）を 17 向けの実装へ渡す形になる（2026-10-07・#883 は型チェックが TS2322 で落ちた。major の ignore は #884） | `npm view @tiptap/markdown dependencies.marked` が 18 を含んだか（含んだら、marked の devDependencies と peer のレンジ、`@tiptap/markdown` を 1 PR で） |
| `svgo` の下の `css-select` / `css-what`（`package.json` の `overrides` で 7 / 8.1 に差し替え中） | `svgo` 4.1.0（2026-12-23 の `latest`）は `css-select ^6`・`css-what ^7` を要求し、その下の `domutils` 3 と `css-what` 7 に脆弱性の修正版が無い（alert #37・#41・#44・#45。どれも開発用で、配布物には入らない）。差し替えの前後で、SVG 177 個とセレクターの見本 21 個を 3 つの設定で最適化し、出力は全部一致した（Node 22 / 26・ESM / CJS） | `npm view svgo dependencies` の `css-select` が 7 以上・`css-what` が 8.1 以上になったら、`overrides` の `svgo` を消す。`svgo` の major を上げるときも、差し替えが残っていないかを見る |

**解除したもの**:

| 依存 | 解除した日 | 何を確かめたか |
|---|---|---|
| `@changesets/cli` 3 | **2026-09-20**（T247 で cli 3.0.2 + `changesets/action@v2` を 1 PR で入れ、0.30.0 を新経路で公開した） | **本番でしか検証できない経路なので、実物まで見た** ── ①Version PR が `version-script` を経由している（`public/llms.txt` が 0.29.10 → 0.30.0 に再生成された。v1 の入力名なら黙って無視されてこのファイルは差分に出ない）②npm の `latest` = 0.30.0（provenance の attestations つき）③タグ `v0.30.0` ④GitHub Release。**「publish 成功のままタグと Release だけ静かに消える」という非対称な壊れ方は起きなかった。** 判定は引き続き `check:release-workflow` が持つ（CLI と action の組を見張る）。 |
| `i18next-http-backend` 4 | **2026-09-20**（3.0.6 → 4.0.2） | **ブロッカーの peer が動いていた** ── `storybook-react-i18next` の `i18next-http-backend` peer が `^2 || ^3` から `^2 || ^3 || ^4` へ（lock の 10.1.4）。v4 の破壊的変更は **Node 18+ と native `fetch` の要求**（`cross-fetch` を落とした）だけで、この repo は `engines.node >=22`・使用先は Storybook（ブラウザ）なので当たらない。**確かめたこと**: `npm ls` で `storybook-react-i18next@10.1.4` が 4.0.2 を deduped で受けること、`npm run build-storybook` が通ること（`.storybook/i18n.ts` が `Backend` を import している実体）、CI の VRT / a11y。使い方は `.use(Backend)` + `backend.loadPath` だけで、v4 で変わった面に触れていない。 |
| `vitest` + `@vitest/*` 5 | **2026-10-07**（4.1.11 → 5.0.3。`@storybook/addon-vitest` は 10.6.1 のまま） | **ブロッカーの peer が動いていた** ── `@storybook/addon-vitest@10.6.1` の `vitest` / `@vitest/browser` が `^3.0.0 \|\| ^4.0.0 \|\| ^5.0.0` に、`@vitest/browser-playwright` が `^4.0.0 \|\| ^5.0.0` になった。**確かめたこと**: ①CI と同じコマンド（`npx vitest run --coverage --config vite.config.ts --reporter=verbose`）で 269 ファイル・3598 件が通る（main の vitest 4 のランと同じ件数。カバレッジは 91.67 / 86.04 / 91.22 / 93.74 で、main は 91.66 / 86.03 / 91.22 / 93.74）②`check:aschild`（vitest を直接呼ぶ検査）③`tsc` / `lint` / `build` / `size` / `check:api` ④Storybook のビルドと、それを使う VRT / a11y / E2E は、PR の CI で見た（手元の Windows では、`oxc-resolver` のネイティブのファイルが OS のアプリ制御に止められて、Storybook をビルドできなかった。main と同じ版で、vitest とは関係が無い）。**直したこと**: vitest 5 は `Assertion` が `jest.Matchers` を継がなくなり、jest-dom のマッチャーの型が 2805 か所で落ちた（実行は通る。落ちるのは型チェックだけ）。`vitest-jest-dom.d.ts` で、vitest 5 が広げる場所にした `Matchers<R, T>` に乗せた。`@testing-library/jest-dom`（7.0.1）が vitest 5 に追随したら、このファイルは消せる。 |
| `stylelint` + `stylelint-config-standard-scss` 18 | **2026-11-20**（stylelint 17.16.0 → 18.0.0・standard-scss 17.0.0 → 18.0.0。recess-order 7.10.1・order 8.1.3・scss 7.5.0 も同じ PR で。18.1.0 は当日に出たばかりで `.npmrc` の `min-release-age` に掛かるので 18.0.0） | **ブロッカーの peer が動いていた**（2026-11-19 の点検）── `stylelint-config-recess-order` 7.10.1 が stylelint `^18` を含んだ。**確かめたこと**: ①`{src,stories}` の 258 ファイルで違反 0 件（standard 41 / recommended 19 の新しい規則 `value-no-invalid` などを含む 125 規則が読み込まれている）②0 件を信じないための対照 ── わざと作った違反で、旧来の規則（`color-no-invalid-hex`・`unit-no-unknown`・`selector-class-pattern`）・`order/properties-order`・`src/components/**` の `overrides`（`declaration-property-value-disallowed-list`）がどれも鳴る ③lint-staged と同じ形（`--fix --max-warnings=0 --cache` に 1 ファイル）でも、違反ありで exit 2・なしで 0 ④stylelint 18 は node `^22.22.2` を要るが、CI の Node 22 は 22.23.4（`engine-strict=true` で `npm ci` が止まらない）⑤lockfile は npm 10 で作り、npm 10 / 11 とも `npm ci --dry-run` が通る |
| `i18next` 27 + `react-i18next` 18 | **2026-12-13**（i18next 26.7.2 → 27.2.12・react-i18next 17.1.13 → 18.0.3。Storybook 11 の #1366 で一緒に） | **ブロッカーの peer が動いていた** ── `storybook-react-i18next` 11.0.1 の peer が i18next `^27.0.1`・react-i18next `^18.0.0`（10.1.x は `^26` / `^17` まで）。どちらも devDependencies だけで、ライブラリの `src` は i18next を import しないので、利用者には影響しない。直したのは ChatUI のストーリーの `TFunction` の型（27 は型の印を持つ）だけ。**記録の取り残し**: 上げた PR は表の行と Dependabot の ignore 2 つを残しており、2026-12-14 の点検で外した ── ignore が残ると、28 / 19 の major が黙って来なくなる |
| `@xyflow/react` 13 | **2026-11-20**（12.12.1 → 13.0.2。T403。**peer は `^13.0.0` だけ**にした＝ユーザー判断） | 上流の壁ではなく、こちらが確かめていなかった行。**12 と 13 の両方は受けられなかった**: NodeGraph の追加・削除は `onNodesChange` / `onEdgesChange` に変更の配列を渡していたが、13 は `NodeChangeset` / `EdgeChangeset` のクラスを受ける（追加の変更は最上位の `id` も要る）。InteractiveGraph の `colorMode` は 13 で無くなった。どちらの直し方も 12 には無い API。**色のモードは渡さないことにした**: 13 は祖先の `data-theme`（WIM の契約）を自分で読む ── WIM の light / dark × OS の light / dark の 12 通りで、辺・操作のボタン・ミニマップの色が 12 と一致。**途中で、2026-05 からの欠陥が見えた**: `base.scss` の `.react-flow svg { height: unset !important }` が背景の SVG を既定の 150px に潰し、点の模様と地の色が上の 150px にしか出ていなかった。13 は外側にも地の色を塗るので、NodeGraph のダークで下だけ色が違って見えた。背景だけ 100% に戻した。**確かめたこと**: 型・単体テスト全量（2 部品はモックに本物の Changeset を入れ、渡す変更の中身を見る）・ビルド・サイズ・tarball の smoke（`--full`）・npm 10 / 11 の `npm ci --dry-run`・`check:readme`。NodeGraph は VRT の対象外なので、絵はユーザーが見る（PR に前後の画像を添えた） |
| `@fullcalendar/*` 7 | **2026-12-16**（T451・#1385。`@fullcalendar/react` 7.1.5。peer は `temporal-polyfill` と `@fullcalendar/react`。**`@fullcalendar/react` は 2026-12-23 に `^7.1.0` から同梱の CSS と同じ版（`7.2.0`）ちょうどに直した**＝#1440。0.93.0 で公開） | 上流の壁ではなく、こちらの作業待ちだった行。v7 はプラグイン 3 つ（daygrid / timegrid / interaction）を `@fullcalendar/react` のサブパスに畳んだので、以前の判定材料「3 つの `latest` が 7 になったか」は永久に満たされなかった。Dependabot の major の ignore は #1385 で外した。中身は `docs/history/improvements-ledger.md` の T451 |

> **`vitest` 系は「手で上げようとして時間を溶かす」型。** 2026-08-22 に 3 通り試して全部だめだった:
>
> | やり方 | 結果 |
> |---|---|
> | 4 つまとめて `npm install` | **ERESOLVE**（`vitest@4.1.10` の peerOptional が `@vitest/browser-playwright@"4.1.10"` を厳密ピン） |
> | `vitest` だけ 1 本で（storybook で効いた順番） | **5 分応答なし**（再現性あり） |
> | `npm install --package-lock-only` | **ERESOLVE** |
>
> 残る道はロック全体の作り直し（`rm -rf node_modules package-lock.json`）だが、**patch 1 つのために全依存の解決をやり直す**ことになり、レビューできない差分が出る。
> **Dependabot は自前の解決器でロックを作り直すので、グループ PR に任せる。**
> **2026-10-07 に効いた 4 つ目のやり方（major を手で上げるとき）**: `package.json` の 4 つを書き換えたあと、**lock の `packages` から `node_modules/vitest` と `node_modules/@vitest/*` の項目だけを消し**、`node_modules` の同じフォルダも消してから `npx npm@10 install`。輪になっているのは lock に残った厳密ピンなので、輪の中だけを外せば解決し直せる。版が動いたのは 28 項目（vitest 系と、その依存の入れ替わり）で、Storybook が持つ `@vitest/expect@3.2.4` は同じ版のまま入り直した。`npm ci --dry-run` は npm 10 と 11 の両方で通した。
> なお **storybook で効いた「ピンの根元から 1 本ずつ」は、ここでは効かない** ── あちらは一方向の peer（addon → storybook）だったが、こちらは**相互に厳密ピンした輪**である。
>
> **（2026-09-20 に解除済み。以下は「なぜ組でしか上げられないか」の記録で、`check:release-workflow` が見張っている内容そのもの。）** **`@changesets/cli` 3 は「上げると赤が出ずにリリースが壊れる」型だった。** `changesets/action@v1` は publish の標準出力を正規表現で読んで publish 済みを判定している（`src/run.ts`: `let newTagRegex = /New tag:/`）。cli 3.0.0 の dist にはこの文字列が無く、代わりに `Creating git tags...` を出す。したがって **npm publish は成功したまま `published: false` と判定され、`git.pushTag` と GitHub Release の作成が丸ごとスキップされる**。ワークフローは緑で終わる。実際この 2 つは動いており（`v0.23.16` の Release と タグが存在する）、止まっても誰も気付かない。
>
> action v2 は NDJSON の構造化イベント（`type: "git-tag"`）で判定するため **cli 3 とセットでしか動かない**（v2 は cli 2 を検出して v1 へ誘導する）。片方だけ上げる道は無い。
>
> **2026-08-16: 据え置きで確定（→ 2026-09-20 に解除）。判定は `check:release-workflow` が持つ。** 「いつ上げるか」を期日で決めるのはやめた ── 外から強制する時計が無いため（action v1 / v2 とも runtime は `node24`）。代わりに **CLI と action の組**（v1 ⇔ cli 2 / v2 ⇔ cli 3）をガードの契約にした。片方だけ動かした変更は CI で止まるので、**この行を毎週見る必要は無い**。
>
> **上げる日を選ぶときの条件**: この変更の本丸（publish 経路のタグと GitHub Release）は**本番でしか検証できない**。だから「リリース予定が無い日」に上げない。手順は ①CLI + action + `release.yml` の入力名を 1 PR で ②直後に捨て changeset で patch を 1 本切る ③タグと Release が実際に作られたか確認 ④作られなければ即 revert。
>
> **鏡側も塞いだ（2026-08-16）。** npm 側の ignore を入れた直後、Dependabot が **github-actions 側から `changesets/action` v1 → v2 を出してきた**（#433。設定変更の push が即時チェックを走らせるため）。**エコシステムが 2 つある依存は、片方を塞いでも反対側から同じ結合が来る。** こちら向きは cli 2 を検出して落ちる＝赤が出るぶん silent ではないが、いずれにせよ単独では動かないので `github-actions` セクションにも major の ignore を足した。

> **`typescript` 7 の判定材料を差し替えた（2026-08-16）。** それまでの根拠は「#14 が CI 全滅」という**再現に CI 1 周が要り、何が直れば解けるのかを示さない**観測だった。いまは `typescript-eslint` の peer 上限 1 つで判定できる。**古い根拠を残すと、次に見る人が同じ 1 周を回す。**
>
> **`eslint` 10 は「宣言だけの壁」ではなかった（2026-10-09 に実測）。** 別の作業ツリーで `eslint@10.12.0` と `@eslint/js@10.0.1` を入れ、`overrides` で 2 つのプラグインの peer を外して（`npm ls eslint` で 10.12.0 が 1 つだけ入ったことを確認）、`eslint src stories --max-warnings=0` を流した。対照は main の 9.39.5（1091 ファイル・エラー 0・警告 0）。
>
> | やったこと | 結果 |
> |---|---|
> | 今の設定のまま | **1 ファイル目で例外**（`react/display-name` の読み込みで `contextOrFilename.getFilename is not a function`）。`settings.react.version: "detect"` が通る `eslint-plugin-react/lib/util/version.js` が、ESLint 10 で消えた `context.getFilename()` を呼ぶ |
> | React の版を設定に直に書く（`"19.3.0"`） | 最後まで走る。1091 ファイルで、エラーは `no-useless-assignment` の 2 件だけ（`Terminal.tsx` 90 行目・`Toolbar.tsx` 168 行目。ESLint 10 の `recommended` に入った規則で、プラグインとは関係が無い） |
> | 3 つのプラグイン（react / jsx-a11y / react-hooks）の、非推奨でない規則を全部 `warn` にして、9 と 10 の報告を比べる | `eslint-plugin-react` の **6 規則が ESLint 10 で例外**（`forward-ref-uses-ref` / `jsx-filename-extension` / `jsx-equals-spacing` / `jsx-tag-spacing` / `jsx-curly-spacing` / `jsx-one-expression-per-line`。消えた `getSourceCode` / `getFilename` / `isSpaceBetweenTokens` を呼ぶ）。**6 つとも `recommended` には入っていない**（この repo は使っていない）。6 つを外すと、報告は 9 が 51,234 件・10 が 51,236 件で、差は上の `no-useless-assignment` の 2 件。プラグイン別の件数は同じ（react 43 規則・50,760 件 / jsx-a11y 5 規則・179 件 / react-hooks 3 規則・330 件）。`react-hooks` の 34 件は文言に作業ツリーの絶対パスが入るので突き合わせからは外れたが、規則ごとの件数は両方で同じ |
>
> **確かめていないこと**: どちらの版でも 1 件も報告しなかった規則（jsx-a11y で報告を出したのは 5 規則だけ）は、例外を投げなかったことしか見ていない ── 違反を見つけられるかは測っていない。lint-staged の経路（`--fix --cache`）と、CI の Lint ジョブも通していない。
>
> **判断: 上げない（保留のまま）。** 上げるには、`overrides` 2 つ・React の版の直書き（`detect` をやめる）・2 件の修正が要り、プラグインの作者が動作を保証していない組み合わせに乗る。得るものは、今のところ無い（ESLint 9 は npm の `maintenance` タグに残っている。2026-10-09 時点で 9.39.5。**2026-12-25 の追記: `maintenance` タグは 9.39.5 のままだが、npm は 9 系に非推奨の印を付けた**。`npm ci` が `eslint@9.39.5: This version is no longer supported` と警告する。0.94.7 の公開ジョブで気づいた。保留の結論は同じ ── 2 つのプラグインの peer は `^9` までのままで、9 で直したい欠陥も今は無い。ただし 9 系に修正が出ることは、もう当てにできない。条件②の前半は満たしたものとして扱い、9 で困る欠陥が 1 つ出たら上げる作業に入る）。**見直す条件**: ①`eslint-plugin-react` の peer が `^10` を含んだ ②ESLint 9 に修正が出なくなり、直したい欠陥が 10 にしか無い ── ②のときは、上の 3 点で上げられる。試した作業ツリーは残していない。

**版番号だけを見ると判定を誤る。** 2026-08-07 に `@storybook/addon-mcp` を再確認したとき、`latest` は 0.7.0 のままだったが `10.6.0-alpha.4` が出ていた ── これは Storybook 10.x に揃える**改番**であって、Dependabot には **major の PR として来る**。中身を見ると getter は閉じたままだった。**見るべきは版番号ではなく、止めている理由がまだ成立するか。**

```bash
npm view @storybook/addon-mcp version
npm pack @storybook/addon-mcp@<新しい版> && tar -xzf *.tgz
grep -n "buildServerInstructions" package/dist/preset.js
```

---

## 隔週

### 3. `IMPROVEMENTS.md` の行と、実装の実物を突き合わせる

`check:improvements` が見ているのは**状態列と本文の整合**だけで、**行と実装がずれていても緑**になる。

やること: 未完了の行を上から順に、**その行が主張している欠陥がいま実在するか**をコードで確かめる。

```bash
node -e '
const fs=require("fs"); const L=fs.readFileSync("IMPROVEMENTS.md","utf8").split("\n");
let hdr=null;
for (const l of L) {
  if (/^\|\s*#\s*\|/.test(l)) { hdr=l.split("|").slice(1,-1).map(s=>s.trim()); continue; }
  const m=l.match(/^\| (T\d+) \| /); if (!m || !hdr) continue;
  const i=hdr.findIndex(c=>/優先|状態/.test(c));
  const st=(l.split("|")[i+1]||"").trim();
  if (!/\*\*済/.test(st)) console.log(m[1].padEnd(6)+st.slice(0,30));
}'
```

**squash マージのため `git merge-base --is-ancestor` は使えない**（ブランチのコミットは main の祖先にならないので、常に「入っていない」と出る）。**ファイルの中身を読むこと。**

### 4. ガードの到達性を数える

「あるガード」と「走っているガード」は別に数える。3 つの型がある:

1. **どこからも呼ばれない** ── `audit-all.js` の `category` 漏れなど
2. **lint-staged だけ** ── 見るのは**ステージされたファイルだけ**なので、全量では違反が残っていても通る（`check:slop` のラチェットが実際にこれで素通りしていた）
3. **失敗できない** ── `process.exit` を持たず、何を見つけても exit 0

```bash
node -e '
const fs=require("fs");
const pkg=JSON.parse(fs.readFileSync("package.json","utf8"));
const auditAll=fs.readFileSync("scripts/audit-all.js","utf8");
const wf=fs.readdirSync(".github/workflows").map(f=>fs.readFileSync(".github/workflows/"+f,"utf8")).join("\n");
const ls=JSON.stringify(pkg["lint-staged"]||{});
for (const n of Object.keys(pkg.scripts).filter(k=>/^(check|audit)/.test(k))) {
  const file=(pkg.scripts[n].match(/scripts\/[\w.-]+/)||[])[0]; if(!file) continue;
  const ci=auditAll.includes(file)||wf.includes("npm run "+n)||wf.includes(file);
  const src=fs.existsSync(file)?fs.readFileSync(file,"utf8"):"";
  // 「1 で落ちる」を文字列で探すと取りこぼす（`process.exit(n > 0 ? 1 : 0)` は
  // その形をしていない）。**落ちる仕組みを 1 つも持たないか**だけを見る。
  const canFail=/process\.exit\(|exitCode/.test(src);
  if (!ci) console.log((ls.includes(file)?"lint-staged だけ":"どこからも呼ばれない").padEnd(20)+n);
  else if (!canFail) console.log("失敗できない".padEnd(20)+n);
}'
```

**2026-12-25 時点の実測**: CI で走る **96 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**（同じ `check:skills-mirror`）。架空の `check:zzz-fake` を足した版で「どこからも呼ばれない」に出ることを先に確かめた。

**旧: 2026-12-14 時点の実測**: CI で走る **95 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**（同じ `check:skills-mirror`）。架空の `check:zzz-fake` を足した版で「どこからも呼ばれない」に出ることを先に確かめた。

**旧: 2026-11-09 時点の実測**: CI で走る **87 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**（同じ `check:skills-mirror`）。架空の `check:zzz-fake` を足した版で「どこからも呼ばれない」に出ることを先に確かめた。

**旧: 2026-10-31 時点の実測**: CI で走る **86 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**（`check:skills-mirror`）。架空の `check:zzz-fake` を足した版で「どこからも呼ばれない」に出ることを先に確かめた。

**旧: 2026-09-29 時点の実測**: CI で走る **81 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**（同じ `check:skills-mirror`。架空の `check:zzz-fake` を足すと「どこからも呼ばれない」に出ることを確かめてから数えた）。

**旧: 2026-09-20 時点の実測**: CI で走る **74 件** ／ lint-staged だけ **0 件** ／ 失敗できない **0 件** ／ どこからも呼ばれない **1 件**。

> **その 1 件（`check:skills-mirror`）は意図的な例外。** `.claude/` は `.gitignore` に入っており、
> ミラーはクリーンチェックアウトには存在しない（`npm install` の `prepare` が張る）。
> CI で `--check` を走らせても、比べる相手が毎回その場で作られるだけなので意味が無い。
> **このガードはローカル環境の整合を見るもの**なので、次に数えたときもここは 1 件のままでよい。
> 実証は `npm run prove:skills`。

> 数え方の自己検証もした: `scripts/check-zzz-fake.js` を置くと**ちゃんと「どこからも呼ばれない」に出る**
> （置かずに「0 件」を見ても、走査が壊れているのか本当に 0 なのか区別できない）。

**2026-08-16 時点の実測**: CI で走る **59 件** ／ lint-staged だけ **0 件** ／ どこからも呼ばれない **0 件**。

`check:consistency` を塞いだ（**8 日間放置していた最後の 1 件**）。`--lib`（台帳 ↔ 実装）と `--docs`（実装 ↔ ストーリー / MDX）に分けて `audit-all.js` の両カテゴリへ登録し、欠落 1 件でも `process.exit(1)` するようにした。**lint-staged には入れていない** ── 台帳と全実装を突き合わせる種類のガードは、ステージされたファイルだけを見ると常に素通りする（`check:slop` のラチェットで実際に起きた型 2）。

> 完成の判定は「4 セクションすべてに故意の違反を入れて落ちること」で行った: 台帳にあるのに実装が無い（`ZzzGhost`）／実装があるのに台帳に無い・ストーリーが無い・MDX が無い（`ZzzProbe`）。**同時に「鳴ってはいけない経路で鳴らないこと」も確認した** ── `ZzzGhost` は `--docs` を落とさず（docs 側は実装のある部品しか見ない）、ストーリー欠落は `--lib` を落とさない。

**旧: 2026-08-08 時点**: CI で走る 43 件 ／ lint-staged だけ 3 件（`check:casing` / `check:links` / `check:intent-text` ── いずれも全量で走らせても緑）／ どこからも呼ばれない 1 件（`check:consistency`。しかも `process.exit` を 1 つも持たず、**何を見つけても exit 0** で終わる）。

> このスニペット自体を一度間違えた。「1 で落ちる」を文字列で探していたため、`process.exit(results.length > 0 ? 1 : 0)` で落ちる `audit:stories-i18n` を「失敗できない」と誤報した。**検出器を書いたら、既知の正解で 1 度は突き合わせること。**

### 5. docs・JSDoc と実装の乖離

`check:doc-drift` は CI で走るが、見ているのは**prop 名の対応**であって**説明文の主張**ではない。

やること: 直近に変更したコンポーネントの JSDoc を読み、**他のコンポーネントを名指ししている記述**を疑う。名指しは相手が変わった瞬間に嘘になる。

> 実例: `LoadingOverlay` の `fixed` は「`Card` does not set one」と書いていたが、`Card` に `position` を足した時点で**説明のほうが誤りになった**（T88）。ガードは 1 つも鳴らない。

```bash
npm run check:doc-drift
grep -rn "does not\|has no\|は持たない\|を持っていない" src/components/**/*.tsx | grep -i "card\|button\|input\|dialog"
```

**a11y の記述は、道具で候補を出してから読む。** docs の a11y 節が名指しする ARIA 属性と role を、その部品の実装と突き合わせる:

```bash
npm run measure:doc-aria-claims
npm run measure:doc-keyboard-claims   # キー操作の説明（2026-12-19 に追加）
```

出るのは「実装のソースに同じ文字列が無い主張」の一覧で、**ガードではない**（落とさない）。docs の文には、実装についての主張（「`aria-current` で現在地を示す」）と、利用者への助言（「`aria-label` を付けること」）が混ざっていて、機械では分けられない。読んで、実装についての主張だけを拾う。外れたら、**docs と実装のどちらが正しいかを先に決める** ── docs が正しければ実装を足し、実装が正しければ docs を直す。

> **2026-10-10 の実測**: 127 部品・357 件のうち、文字列で見つからないものが 41 件。読むと本物は 5 件だった（残りは助言・複数形の `aria-labels`・どの MDX からも参照されていないキー）。`Anchor`（`aria-current`）と `Kanban`（`list` / `listitem`）は docs が正しく、実装を足した（#913）。`VirtualList`（実装は `aria-setsize` / `aria-posinset`）・`ThoughtProcess`（`role="region"` は無い）・`PromptInput`（`aria-multiline` は無い）と、`Kanban` の `aria-disabled` は docs を直した。直したあとの候補は 34 件で、どれも読み終えたもの ── **次に数えて 34 から増えていたら、増えた分を読む**。
>
> **2026-10-31 の実測**: 127 部品・366 件のうち、文字列で見つからないもの 30 件（前回の 34 から増えていない＝読む分は無い）。`check:doc-drift` もズレ 0。直近に変えた部品（Title / FloatButton と、#1050 の 4 部品）の JSDoc に、ほかの部品を名指しする記述は無かった。**この回で別の形の乖離が出た**: JSDoc で説明している prop を、分割代入で `_name` に受けて捨てている（`DatePicker` の `minDate` ほか。T349 / T350）。数え方は 7-4 の表の 2026-10-31 の行
>
> **2026-11-09 の実測**: 127 部品・366 件のうち 30 件（増えていない）。`check:doc-drift` もズレ 0。10-31 以降に変えた 4 部品（Video・Pagination・HoverCard・Popover）がほかの部品を名指しする記述は 4 か所で、どれも実装と合っていた（Video の「`Audio` / `Image` もロールを付けていない」・HoverCard の「`Tooltip` と `useFloatingElement` は `safePolygon()` を使う」「`side` / `align` は公開 prop」・Pagination の「DataGrid のページ送り」は経緯の記述）
>
> **2026-12-14 の実測**: 128 部品・371 件のうち 23 件。`check:doc-drift` もズレ 0。**件数が減ったことは「読む分が無い」の証拠にならない**（入れ替わりがありうる）ので、23 件の文言が 11-09 から変わっていないこと（en のキーを 11-09 の main と突き合わせて 0 件）と、実装が変わった Dropdown / AvatarGroup が 11-09 の時点でも同じ属性を持っていなかったことを確かめた ── 23 件とも前回読み終えたもの。ほかの部品を名指しする JSDoc は LoadingOverlay の `Card` だけで、Card は今も `position: relative` を持つ
>
> **2026-12-19 の実測（キー操作の説明を、はじめて全部品で測った）**: 229 部品の説明から候補を出し、公開中の Storybook（Chromium）で実際にキーを押して確かめた。**38 部品の説明が、実際の動作と違っていた**（Escape で閉じる・消すが 11、矢印での移動が 8、Delete / Backspace での削除が 3、Home / End、フォーカスの閉じ込め、一覧へのフォーカス、グラフ 13 種の共通の文）。HoverCard だけは docs が正しいとして実装を足し（WCAG 1.4.13）、残りは実装に合わせて docs を直した。直す前は 42 件、直したあとは 8 件で、どれも読み終えたもの（ラジオの矢印・スクロール領域・VirtualList はブラウザが受ける。HoverCard は別の PR で実装を足した） ── **次に数えて 7 件から増えていたら、増えた分を読む**。同じ日の `measure:doc-aria-claims` は 128 部品・371 件のうち 23 件で、前回と同じ
>
> **2026-12-25 の実測**: `measure:doc-aria-claims` は 128 部品・372 件のうち 23 件、`measure:doc-keyboard-claims` は 229 部品のうち 7 件で、どちらも増えていない。候補に出た 29 のキーは、en の文面が 2026-12-19 の main と全部同じ（入れ替わりが無い＝読む分は無い）。`check:doc-drift` もズレ 0。12-19 以降に足したコメントのうち、ほかの部品を名指しするものは 13 か所で、CodeBlock・GaugeChart と、前からある LoadingOverlay の `Card` はソースで合っていることを見た（Escape の件は JsonViewer・Mentions・HamburgerMenu をソースで見た。ContextMenu・ScheduleView と `Label` の件は E2E が見ている）
>
> **キー操作の一覧が拾えないもの**: 部品が import している別の部品が同じキーを受けていると、候補に出ない（JsonViewer の矢印・Pagination の矢印は、一覧ではなく読んで見つけた）。「一覧にフォーカスできる」のような、キーの名前が出ない文も出ない（ChatUI）。
>
> **2026-12-19 の実測（動作を言い切っている文を、全部品で読んだ。T456）**: 229 部品・約 2,400 文（英語。助言の文は除く）を 10 カテゴリすべてで読み、**34 件の説明が実際の動作と違っていた**（form・overlay・navigation で 14 件 #1405、残りの 7 カテゴリで 20 件 #1406。media は 0 件）。`FileUpload` はドロップできない、`Result` は見出しへフォーカスを移さない、`Title` に `level` は無い、など。どれも実装に合わせて en / ja / pt を直した。全文に目を通したが、ソースや公開中の Storybook で確かめたのは疑わしいものだけ。実装の側を直すか決める 7 件は T457、pt に残る仮の文字は T458。
>
> **届かないもの**: 動作の文のうち語で拾えなかったもの（T456 の抜き出しは「自動で」「既定は」などの語で拾っている）、ja / pt にしか無い主張（en だけを読む）、外部ライブラリが付ける属性（一覧の `ext=[…]` を見て、ライブラリ側を読む）。

**トークンの用途の記述は、2026-10-31 から CI のガードが見る**（`check:doc-token-usage`。`audit:docs` の中。読み終えた候補を `scripts/doc-token-usage-baseline.json` に凍結したラチェットで、ここで手で数える必要は無い。新しい候補が出たら PR が落ちるので、その場で読む。実証は `npm run prove:doc-token-usage`）。以下は始めたときの記録。文書の 1 行に `--wim-*` と部品名が一緒に出る箇所を拾い、その部品の SCSS・TSX がそのトークンを参照しているかを突き合わせる（`docs/**`・`DESIGN.md`・`README.md`・`public/locales/en/docs_*.json`）。行単位なので、「この部品は使わない」と書いた否定の行・1 行に複数のトークンが並ぶ行・別名のトークン（`--wim-radius-component` → `--wim-radius-md`）を経由する行も候補に出る ── 読んで外す。**2026-10-31 の実測**: 236 組のうち候補 51、読むと本物は 10 件（Table の角丸・Terminal の影・Drawer の z-index・Rating の星の大きさ・Toolbar の存在しない CSS 変数など。行高の表を含めて #1061 で直した）。直したあとの候補 54 は、どれも読み終えた外れ。定義の無いトークン名（14）は、どれも `--wim-spacing-*` のような略記だった

**コード例は、2026-10-10 からガードが見る**（`check:examples` が MDX のコードフェンスもコンパイルする）。ここで手で見る必要は無い。ガードが見ないのは、部品もフックも出てこない断片（型だけの例など）と、`code-example: skip` を付けた例 ── 件数は実行のたびに出る。

### 6. VRT / a11y に写っていない variant・状態を洗う

写っていないものは、**変えても壊しても赤が出ない**。

```bash
# variant / intent の値ごとに、ストーリーで使われている回数を数える
for v in solid outline subtle; do printf "%-10s %s\n" "$v" "$(grep -rho "variant=\"$v\"" stories/ sandbox/ | wc -l)"; done
```

> **2026-10-31 の実測**: 文字列の合併型の prop（variant / intent / size / appearance / shape / orientation / placement / position / side / align）を、自分のストーリーを持つ 37 部品・135 値で数えた。どのストーリーにも出ない値は 28、うち既定値（既定のストーリーに写る）13・Patterns で使われているもの 2・ほかの部品へ素通しで写っているもの 3（Navbar.Menu → Drawer）を除いて **11 値**（T354）。数え方: 部品の `.tsx` から合併型を読み、`stories/` の中で部品名のディレクトリにあるファイルに、その値の文字列が 1 回も出ないものを拾う → 既定値（分割代入の `prop = "値"`）と、`stories/` 全体で `<部品 prop="値"` と書いた箇所を除く

> **2026-11-09**: 全量は数え直していない（10-31 の T354 で写した直後）。10-31 以降に公開面が変わったのは Video の `width` と HoverCard の `sideOffset`（どちらも T350 で「受け取るだけ」から効くようにした）で、`width` はストーリーに写っているが、**`sideOffset` はどのストーリーにも出ない**（単体テストは CSS 変数が付くことまでで、向きごとの SCSS は見ていない）。合併型ではない数の prop なので、上の数え方には出ない。HoverCard を直す PR で、Placements に足す。**その SCSS を読んでいて、別の欠陥に気づいた**: `align="left"` のときだけ、出てくるアニメーションの途中の transform が無効な値になり、間隔 0 で描かれてから終わりに 8px 跳ぶ（下の 7-4 の候補に形を足した）

> **2026-12-14 の実測**: 全量を数え直した。数え方は docgen の型から読む形にした（合併型の prop のリテラルを `src/data/docgen_*.json` から取り、部品名のディレクトリのストーリー → 既定値 → `stories/` 全体の `<部品 prop="値"` の順に除く）。対象は 59 部品・212 値（10-31 の 37 部品・135 値より広い ── `.tsx` の手読みより拾える型が多い）。写っていないのは 17 値で、うち 16 値は内部の部品（`StatusContent` / `IndicatorBase`。`_internal`）。**公開部品では `Stack` の `align="end"` の 1 値だけ**。対照: `Button.variant="solid"` を写っていない側に強制すると出ることを先に確かめた。11-09 の HoverCard の `sideOffset` は Placements に写っていた

> **2026-12-25 の実測**: 12-14 と同じ形で数え直した。**これまでの数え方には穴があった** ── `argTypes` の `options: [...]` に値が書いてあるだけで「写っている」と数えていた（操作パネルの選択肢で、絵には写らない）。`options` を除いて数えると、105 部品・406 値のうち、公開部品で写っていないのは 31 値。うち 2 値（`Navbar.Menu` の `position`）は Drawer へ素通しで、Drawer のストーリーに写っている。**残りは 29 値**（T467。Snackbar 5・ToastProvider 4・FloatButton 4・NotificationProvider 3・Presence 3・TabNavigation 3・Indicator 2・Flex 2・Grid / Group / Title が 1 ずつ）。対照: `Button.variant="solid"` を写っていない側に強制すると出る。次に数えるときも `options` を除く

> 実例: `Chip` の `subtle` は 3 つの variant のうちここだけ**どのストーリーにも出ていなかった**（2026-08-07 に追加）。`LoadingOverlay` は 8 ストーリーすべてが `position: relative` の親で包んでおり、**素直に書いたときの姿を一度も撮っていなかった**。

### 7. まだ合成画面で使っていないコンポーネントを数える

**2026-08-15 以降**: この走査はカタログのカバー率には使わない（T179）。残件の台帳（T180）は 0 件で尽きたので `docs/history/improvements-archive.md` へ退避した（2026-09-21）。**数え直して Pattern ページを書かないこと。** 下のスニペットと時点記録は履歴。

合成による探索（T32）は**いちばん打率の高い欠陥の見つけ方**で、5 枚目は 7 件出して 7 件とも実在した。次にどこを作るかは、**印象ではなく残りの数**で決める。

```bash
node - <<'EOF'
import fs from "node:fs"; import path from "node:path";
const walk=(d,a=[])=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);
  if(f.isDirectory())walk(p,a); else if(/\.(tsx|mdx)$/.test(f.name))a.push(p);} return a;};
const src=[...walk("stories/Patterns"),...walk("sandbox")].map(f=>fs.readFileSync(f,"utf8")).join("\n");
// `<` を許すのはジェネリクス付き JSX（`<DataGrid<Row> …>`）のため
const count=(n)=>(src.match(new RegExp("<"+n.replace(/\./g,"\\.")+"[\\s/><]","g"))||[]).length;
// **自己検証を先に通す。** 走査が壊れていれば全部「未合成」に見えてしまう
if (count("Button")===0 || count("DataGrid")===0) { console.error("走査が成立していない"); process.exit(1); }
const idx=JSON.parse(fs.readFileSync("src/data/docgen_index.json","utf8"));
const INTERNAL=/(Inner|Internal|Wrapper|^Default|^parse)/;
const un=Object.entries(idx).filter(([n,c])=>c!=="_internal"&&!n.includes(".")&&!INTERNAL.test(n)&&count(n)===0);
const by={}; un.forEach(([n,c])=>(by[c] ??= []).push(n));
for (const c of Object.keys(by).sort()) console.log(`[${c}] ${by[c].length}\n  ${by[c].sort().join(", ")}`);
console.log("\n未合成 " + un.length + " 件");
EOF
```

**自己検証を先に置くこと。** この走査は 2 回間違えた ── 1 回目は `Button` まで未合成と出し（使用済み 44 件という数字がおかしくて気付いた）、2 回目は `DataGrid` を 0 件と誤報した（**ジェネリクス付き JSX** は名前の直後が `<`）。**走査が壊れると「全部未合成」に見えるので、緑ではなく数字の大きさで気付くしかない。**

**この自己検証は 3 回目も鳴った（2026-08-09）。** 上のスニペットを**ヒアドキュメントでファイルに書き出して**実行したところ、`\\s` が `s` に潰れて正規表現が `<Button[s/><]` になり、`Button` も `DataGrid` も 0 件になった。自己検証がなければ「371 件すべて未合成」という結果を信じるところだった。**スニペットはヒアドキュメント経由で書き出さず、そのまま `node - <<'EOF'` で流すか、エディタで直接ファイルに書くこと。**

**2026-08-08 時点**: 362 件中 使用済み 136 / 未合成 226（合成に使える単位では 158）。`AppShell` / `Navbar` / `Footer` が未合成＝**既存 5 枚はどれも「画面の中身」だけを作っていた**。

**2026-08-09 時点**: **371 件中 未合成 144**（6 枚目 `Patterns/Captions/CaptionReview` が `AppShell` / `Navbar` / `Footer` とオーバーレイ層を埋めた）。カテゴリ別の残りは form 28 / data-display 28 / overlay 15 / ai 14 / layout 13 / charts 12 / navigation 10 / media 8 / feedback 11 / typography 5。次の 3 枚は `docs/history/improvements-ledger.md` の T95（7 枚目）/ T109（8 枚目）/ T110（9 枚目）。

**2026-08-11（9 枚目のあと）**: **372 件中 未合成 107**（`Patterns/Roastery` が charts を 13 → 2 に）。カテゴリ別は data-display 24 / overlay 15 / ai 14 / layout 12 / feedback 11 / navigation 10 / media 8 / form 6 / typography 5 / charts 2。**charts の残り 2 件は `PieChart`（`Treemap` と仕事が重なるので置かない）と `CustomizedContent`（`Treemap` の内側の描画部品）** ── どちらも「使えない」ではなく「JSX タグとして書かない」もの。次に未踏なのは overlay 15 / ai 14 / feedback 11。

**旧: 2026-08-11（8 枚目のあと）**: **372 件中 未合成 117**（`Patterns/Hiring` が form の重い入力を埋めた）。カテゴリ別は data-display 24 / overlay 15 / ai 14 / layout 13 / charts 12 / feedback 11 / navigation 10 / media 8 / form 5 / typography 5。**form の 5 件は「使えない」ではなく「JSX タグとして書かない」もの** ── `Radio` / `ToolbarButton` / `TransferList` は `RadioGroup` / `RichTextEditor` / `Transfer` の内側で描かれ、`InputBase` は入力の殻、`FloatButton` は置く画面が無かった。**この走査はタグ名を数えるので、内側で描かれる部品は永久に「未合成」に出る。** 次は T110（9 枚目・charts）。

**旧: 2026-08-09 夜（7 枚目のあと）**: **371 件中 未合成 139**（ が Kanban / TreeView / SortableList / Transfer / VirtualList を埋めた）。カテゴリ別は form 27 / data-display 24 / overlay 15 / ai 14 / layout 13 / charts 12 / navigation 10 / feedback 11 / media 8 / typography 5。次は T109（8 枚目・form 重量級）/ T110（9 枚目・charts）。

### 7-2. 合成画面を**狭い幅で**開く（390px / 768px）

CI は 1280px でしか撮っていない。**狭幅の崩れは赤が出ない。**

```bash
npm run build-storybook
npx http-server@14 storybook-static -p 6007 -c-1 --silent &
node - <<'EOF'
import { chromium } from "playwright";
const ids = process.argv.slice(2).length ? process.argv.slice(2)
  : ["patterns-newsroom--default"]; // 対象のストーリー ID を渡す
const browser = await chromium.launch();
for (const id of ids) for (const width of [390, 768]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(`http://localhost:6007/iframe.html?id=${id}&viewMode=story`, { waitUntil: "load" });
  await page.waitForSelector("#storybook-root > *"); await page.waitForTimeout(800);
  console.log(id, width, JSON.stringify(await page.evaluate(() => {
    const de = document.documentElement;
    // ①ページ自体が横スクロールしない ②ビューポートより右に出ている要素が無い
    const over = [...document.querySelectorAll("*")].filter(e => {
      const b = e.getBoundingClientRect(); return b.width > 0 && b.right > de.clientWidth + 1;
    }).slice(0, 4).map(e => e.tagName + "." + (e.className || "").toString().split(" ")[0]);
    // ③クロームが自分の高さに収まっている（ヘッダから縦にはみ出していないか）
    const hdr = document.querySelector("header"); const hr = hdr?.getBoundingClientRect();
    const tall = hr ? [...hdr.querySelectorAll("*")].some(e => {
      const b = e.getBoundingClientRect(); return b.height > 0 && (b.top < hr.top - 0.5 || b.bottom > hr.bottom + 0.5);
    }) : null;
    return { pageScrolls: de.scrollWidth > de.clientWidth, overflowing: over, chromeOverflowsHeader: tall };
  })));
  await page.close();
}
await browser.close();
EOF
```

**3 つとも false / 空でなければ不合格。ただし ② は「祖先が `overflow: hidden` で切っているか」を見ないと嘘をつく。**

> **② の直し方を間違えると、判定が丸ごと死ぬ（2026-08-16 に実測）。** 「祖先を遡って `overflow` が `visible` 以外なら切られている」と実装したところ、**`body` が `overflow` を持つだけで全部が握りつぶされ、常に空**になった。走査は 116 通りを回して「0 件」と報告したが、**実際には ② が一度も動いていなかった**。
>
> **正しい形は「① が鳴ったときだけ ② を犯人の名前として使う」**: ページが横に伸びていない（`scrollWidth <= clientWidth`）なら、右にはみ出した要素は誰かが切っている＝見えないので報告する意味が無い。逆にページが伸びているなら、右に出ている要素をそのまま並べれば犯人が分かる。
>
> ```js
> pageScrolls: de.scrollWidth > de.clientWidth,
> culprits: de.scrollWidth > de.clientWidth ? wide : [],   // ← ① に従属させる
> ```
>
> **③ は `header` が無い画面では `null` を返す**（判定不能）。`hasHeader` も一緒に返して、「鳴らなかった」と「見ていない」を分けること。実際 `patterns-alpinedesk--` は 4 ストーリー中 1 つしか `header` を持たない。
>
> **走査を書いたら、故意に壊して 3 判定とも鳴らしてから回すこと。** ①は 3000px の要素を足す、②は①と同時、③は `header` の中に `position: absolute; top: -40px` を置く。無傷で鳴らないことも同時に見る。
>
> **2026-08-16 の実測**: `patterns-*` 58 ストーリー × 390 / 768 = **116 通りで 0 件**（3 判定の実証つき）。「はみ出しは無い」までしか言えない ── 下の「潰れ」は別。
>
> **2026-09-29 の実測**: 同じ 116 通りで **0 件**。今回は「潰れ」も数えた（直下に 4 文字以上のテキストを持ち、幅が 2em 未満で高さが 3em を超える要素）。**4 判定とも、注入した 1 通りで鳴ることを先に確かめた**。ただし **102 通りは `header` を持たず、③は判定不能**（「鳴らなかった」ではなく「見ていない」）。

> **2026-10-31 の実測**: `patterns-*` 58 ストーリー × 390 / 768 = 116 通りで **0 件**（はみ出し・犯人・ヘッダ・潰れの 4 判定。先に 1 ストーリーへ 3000px の要素・ヘッダの外へ出る要素・幅 10px の文字を入れ、4 判定とも鳴ることを確かめた）。1 通り（`patterns-marketing--feature-comparison` の 390px）は 1 回目に開けず、開き直して測った。**102 通りは `header` を持たず、③は判定不能**のまま

> **2026-11-09 の実測**: 同じ 116 通りで **0 件**（4 判定。対照は先頭の `patterns-ai--artifacts-canvas` の 390px に同じ 3 つの違反を入れ、4 判定とも鳴ることを確かめた）。開けなかったもの 0。102 通りは `header` を持たず③は判定不能。間に依存のグループ更新（#1081・28 件）が入ったが、合成画面の狭い幅には出ていない

> **2026-12-14 の実測**: 同じ 116 通りで **0 件**（4 判定。対照は同じく `patterns-ai--artifacts-canvas` の 390px に 3 つの違反を入れ、4 判定とも鳴ることを確かめた）。開けなかったもの 0。102 通りは `header` を持たず③は判定不能。間に Storybook 11（#1366）と Chromium 160（#1370）が入ったが、合成画面の狭い幅には出ていない

> **2026-12-25 の実測**: 同じ 116 通りで **0 件**（4 判定。対照は同じく `patterns-ai--artifacts-canvas` の 390px に 3 つの違反を入れ、4 判定とも鳴ることを確かめた）。開けなかったもの 0。102 通りは `header` を持たず③は判定不能。main `923d4701f6` でビルドし直した Storybook で測った（間に、依存 32 件の更新の #1440 が入っている）

> **この 3 つは「はみ出し」しか見ていない。「潰れ」は緑で通る。**（2026-08-11・9 枚目）
> `Dashboard` が狭い幅で列を減らすのに span を畳まず、grid が
> `0px 186.188px 151.812px` に壊れて**幅 30px のカードに 1 文字ずつ縦に折れて**いたが、
> ページは横スクロールせず、要素も画面外に出ていないので**走査は 3 つとも false**だった。
> ユーザーが画面を見て気付いた。**幅が極端に狭い要素（例: 文字が 1 文字ずつ折れる）**も
> 数えること ── 目安は「テキストを持つ要素の幅が 2em 未満」。

> 実例（2026-08-11、8 枚目）: `ImageCropper` は**自然サイズのままの画像をドラッグで動かす**部品なので、
> 画像は常に viewer（`overflow: hidden`）より大きい。素の走査は 390px で `IMG(+317px)` を挙げるが、
> **切られている＝ページは横に伸びず、残りはドラッグで到達できる**ので不合格ではない。
> 判定に「祖先に `overflow-x !== visible` があり、その祖先自身は画面内に収まっている」なら除く、を足すこと。
> これを入れないと、パン・ズーム・仮想化のように**わざと大きい中身を持つ部品が毎回 false positive になる**。 表を含む画面では `Table` / `DataGrid` に **`mobileCard` が付いているか**も見る（`Table` にもある。付けないと 390px で列が潰れ、最終列が画面外へ出る）。カードのラベルは `Table.Cell` の `label` から出るので、**`mobileCard` だけ付けて `label` を書かないと値だけが並ぶ**。

> 実例（2026-08-08、6 枚目）: 390px で①は false（ページは横に伸びない）なのに、②で表が 456px まで出ていた（`mobileCard` 未指定）。③では `Menubar` が 2 行に折れて **64px のヘッダから 6px はみ出していた**。**どれも 1280px の VRT と a11y は全緑**だった。

### 7-3. 不要になったブランチを消す

マージ済み・放棄済みのブランチが残ると、`git branch -a` が長くなるだけでなく、**古い head に対して CI が回り続ける**。

**このリポジトリは squash merge なので、`git branch --merged` も `git log origin/main..<branch>` も使えない。**
squash 後のブランチ先端は main のどのコミットとも一致せず、**マージ済みのブランチが全部「未マージ・コミット 1 件あり」に見える**（2026-08-08 に実測: `--merged` は 0 件、差分ありは 39 件＝全部）。判定は **PR の状態**で行う。

```bash
git fetch --prune origin
gh pr list --state merged --limit 200 --json headRefName -q '.[].headRefName' | sort -u > /tmp/merged.txt
gh pr list --state open   --limit 100 --json headRefName -q '.[].headRefName' | sort -u > /tmp/open.txt
for b in $(git branch -r | grep -v HEAD | grep -vE "origin/(main|gh-pages)$" | sed 's|  origin/||'); do
  if grep -qx "$b" /tmp/open.txt; then continue; fi                      # 開いている PR は残す
  if grep -qx "$b" /tmp/merged.txt; then echo "DELETABLE $b"; else echo "REVIEW    $b"; fi
done
git branch -vv | grep ": gone]"   # 追跡先が消えたローカルブランチ
```

- `DELETABLE` … PR がマージ済み。`git push origin --delete <branch>` の候補
- `REVIEW` … PR が無い／閉じただけ。**途中で止めた作業の可能性がある**ので中身を見る
- `changeset-release/main` と `gh-pages` は**自動生成なので消さない**

**削除はユーザー判断**（一覧を出して提案するところまで）。

> **2026-10-31**: リモートは `main` と `gh-pages` だけ（PR 作成時の `--delete-branch` が効いている）。手元に、PR がマージ済みで追跡先が消えたブランチが 5 本あった（#1038 / #1039 / #1043 / #1044 / #1047）。PR 作成時に `--delete-branch` を付けておけば、そもそも溜まらない。
>
> **2026-11-09**: リモートは同じく `main` と `gh-pages` だけ。手元の、追跡先が消えたブランチは 26 本で、PR の状態と照らすと 26 本ともマージ済みだった。**リモートの枝が消えても、手元の枝は残る** ── `git fetch --prune` が消すのは追跡先（`origin/…`）だけ。手元の掃除は `git branch -D` で、これもユーザー判断。
>
> **2026-12-14**: リモートは `main` / `gh-pages` / `changeset-release/main` のほかに `feat/portal-cascader`（#1291 はマージ済み）が 1 本残っていた。手元の、追跡先が消えたブランチは 96 本で、96 本ともマージ済みの PR のもの（REVIEW 0）
>
> **2026-12-25**: リモートは `main` と `gh-pages` だけ。手元の、追跡先が消えたブランチは 31 本で、31 本ともマージ済みの PR のもの（REVIEW 0）

### 7-4. 観点を 1 つ決めて、全部品を同じ手順で測る（デザインと操作の一貫性）

**「改善できそうなところがないか」とは問わない。** 開いた問いには毎回なにかしら答えが出て、直すべきものと好みの差が混ざる。2026-10-04 の 1 日で見つかった欠陥は、どれも**観点を 1 つに絞って、同じ役割の部品を同じ手順で測った**ときに出た:

| 観点 | 測り方 | 出たもの |
|---|---|---|
| 開いた姿が自動検査に写っているか | 開く引き金を持つ部品に `Open` ストーリーを足し、a11y スペックで測る | 名前の無い `dialog`・壊れた参照・背後の `aria-hidden`（20 部品のうち 7 部品。#816 / #826） |
| 開いたリストで Tab を押したあと | 番兵のボタンを足して Tab を押し、フォーカスの行き先と、リストが残るかを数える | ModelSelector がフォーカスを失う（#825）／ Select と TreeSelect だけ開いたまま（T299 / T300） |
| モーダルの面からフォーカスが出ないか | Tab / Shift+Tab を 40 回ずつ押す | TreeSelect だけ外へ出る（`FocusTrap` の端の数え方。#831） |
| 既定の文言が表示言語に従うか | 直書きのラチェットと、検査が拾わない 1 語のラベルを数える | 演算子 27 行・国名 10・Carousel 4 が英語で固定（#832） |

**手順**

1. 下の候補を**全部**測る（2026-10-10 から。それまでは 1 回に 1 つだった ── 候補が 8 件溜まると 16 週かかり、その間に件数も該当する部品も古くなる。絞るのは直すほうで、測るほうではない）。候補が無い回は、測らずに次へ進む。外部の AI のデザイン診断の指摘を、観点の候補として使ってよい ── ただし指摘をそのまま直さず、ここで測って確かめてから起票する
2. **同じ役割の部品を全部**、同じ手順で測る。結果は数字で残す（測った数・外れた数・測れなかった数）。「0 件」のときは、外れると分かっている対照を 1 つ流して、測り方が鳴ることを確かめる
3. 外れを、下の「外れの扱い」で仕分ける。`DESIGN.md` の「揃えていない差（意図したもの）」に載っている差は、指摘から外す
4. **見た目の良し悪しは判定しない。** 測れるのは「在る・無い」「同じ・違う」「届く・届かない」まで。並べて見て決めるのは四半期の 14
5. 下の表に 1 行足す

**外れの扱い**（2026-10-04・ユーザー判断。記録と管理のコストまで入れて決めた）

測るのは安く（スクリプト 1 本・数分）、直すのが高い（PR ごとに CI 10〜15 分・マージ・公開の承認）。外れが出るたびに PR を出すと、同じ部品を何度も開くことになる ── 2026-10-04 は PhoneInput を 6 本、ModelSelector を 4 本の PR で触った。

| 扱い | 当てはまるもの | やること |
|---|---|---|
| **すぐ直す** | 操作が壊れている（フォーカスや入力を失う・操作を完了できない）。公開済みの版で起きている | その部品の PR を 1 本出す |
| **同乗させる** | すぐ直す PR で触る部品の、ほかの外れ。判断が要らず、小さいもの | 同じ PR で直す（T301 の PR に T303 を足した）。別に残すと、その部品だけのために PR をもう 1 本出すことになる |
| **起票して後でまとめる** | 判断が要るもの・大きいもの・同乗先が無いもの | 起票だけして、観点を一巡してから、部品（または共通の原因）ごとに束ねて直す |

- **起票の単位は「直す単位」にする。** 外れ 1 件ごとではなく、部品（または共通の原因）の束で 1 行。行が減り、済にする回数も減る
- **原因が共有の部品にあるものは、部品ごとではなく原因で束ねる**（TreeSelect の閉じ込めの件は、原因が `FocusTrap` と `TreeView` にあった。#831）
- **一巡の範囲は、測り始める時点で候補の一覧にあるものまで。** あとから思いついた観点は次の回へ回す（「全部の観点が終わったら直す」の終わりを動かさない）
- **番兵のボタンは 2 つ置く**（引き金の直後と、文書の末尾）。末尾だけだと、ポータルの中から Tab で文書の末尾へ飛んだのを「次へ進んだ」と読み違える（T301 の Tab がそうだった）

**観点の候補**（測り終えたら消し、思いついたら足す。2026-10-04 に 13 観点、2026-10-05 に 4 観点を測ったので、下は次の回の分）

**2026-10-11 の回で測り残した 5 つの候補**（省略記号の残り・開いた面の 5 部品・フォーカスの行き先の 3 部品・選択中の要素のホバー・ScrollProgress）は、2026-10-12 に測り終えた（下の表）。欠陥は ScrollProgress の 1 件。 残っていた候補 5 行も、同じ日に測った（表の下の 4 行。欠陥は Gallery の 1 件と、Affix / Tour の 2 件）。

- 利用者が渡す長い文字（ファイル名・題・名前）で、同じ行のボタンが枠の外へ出て押せなくなる部品（2027-01-03 に試作の画面で気づいた・`CodeBlock` と `CodeDiffViewer`・T504）。文字を受ける prop に長い値を渡し、ボタンの右端が部品の外へ出るかを測る
- 印（＋ / −・点・色）を `aria-hidden` にしていて、代わりの文字が無い部品（同上・`CodeDiffViewer` の行・T502）。`aria-hidden` の付いた要素を並べ、消すと意味が失われるものを読んで数える
- 渡した `className` / `style` が、いちばん外側の箱に届かない部品（同上・`Tabs`・T505）。渡したクラスが、描かれた根の要素に付くかを数える
- 実機のスクリーンリーダーで、まだ聞いていない部品（**人の手が要る**）。**聞いた記録の正本は `src/data/a11y-screen-reader.json`**（T400。ここには列挙を持たない ── 写しは片方だけ直して食い違う）。記録の無い部品が「まだ聞いていない部品」。聞いたら 1 件ずつ足す（部品・日付・読み上げソフト・ブラウザ・結果 `ok` / `fixed` / `fixed-unheard`・出典 `T123` か `MAINTENANCE 7-4 YYYY-MM-DD` か `#123`）。`check:a11y-screen-reader`（audit:docs）が、部品名の実在と出典をたどれることを見る。次に聞く部品は、記録の無い部品のうち、開く・選ぶで中身が変わるものから選ぶ。聞けるストーリーが無いもの: Alert が「あとから現れる」とき・Autosave が切り替わるとき（切り替わるストーリーを足せば聞ける）。**外れが出やすいのは、押してもフォーカスが動かず、中身だけが変わる操作**（2026-10-12 の 28 部品中の外れ 11 のうち 8）



**2026-12-31 の通読で見つけた 11 の形**は、同じ日に全部品で測った（下の表。欠陥は 4 部品）。

**測り終えた観点の分け先**（2026-10-10・ユーザーとの相談で決めた）。観点は、基本的に 1 回きりの掃除である。直したあとに同じ手順を隔週で流し直しても、ほぼ毎回 0 件になる。**毎回流す価値があるものは、人ではなく CI に流させる。** 測り終えたら、次の 3 つのどれかに分ける。

| 分け先 | 当てはまるもの | 例 |
|---|---|---|
| CI の検査に昇格 | 退行しやすく、機械で合否が決まる | 押下の検査（`vrt/pressed-states.e2e.spec.ts`）、MDX のコード例（`check:examples`） |
| 四半期に再測定 | 退行しうるが、全量が重いか、人の仕分けが要る | 強制カラーのフォーカス表示（12-4） |
| 消す | 一度直せば戻らない | 個別の文言の修正 |

**頻度を下げる条件**: いまは測るたびに外れが出ているので隔週に置く。**2 回続けて起票が 0 件になったら、この項目を四半期へ移す**（見出しごと `## 四半期` の下へ）。下げたあとに外れが続けて出たら戻す。

| 日付 | 観点 | 測った範囲 | 外れ | 起票 |
|---|---|---|---|---|
| 2026-10-04 | 開いたリストで Tab を押したあと（フォーカスの行き先・リストが残るか） | 選択系 7 部品（Select / MultiSelect / Combobox / Cascader / TreeSelect / ModelSelector / PhoneInput）の `Open` ストーリー | 2（Select・TreeSelect が開いたまま）。フォーカスを失う部品は 0 | T299（#829）・T300（#831）。どちらも済 |
| 2026-10-04 | 同じ役割の部品で、キー操作が揃っているか（メニュー系・日付系） | メニュー系 6（Dropdown / SplitButton / Menubar / ContextMenu / HamburgerMenu / Menu）と日付系 5（DatePicker / DateRangePicker / Calendar / RangeCalendar / TimePicker）。開くキー 4 種・面の中の移動・Escape・Tab | 5 件。**測れなかったもの 1**（TimePicker はブラウザ標準の `<input type="time">` で、開く面を持たない）。外れなし: 置いてある Menu（矢印・Home / End が動き、Tab で外へ出る）。メニューの中の矢印・Home / End は 4 部品とも揃っていた | T301（Dropdown / SplitButton が Escape でフォーカスを失う）・T302（Tab の挙動が 3 通り。Menubar は開いたまま残る）・T303（↓ で開かない）・T304（カレンダーは矢印で日を動かせず、全部の日が Tab の停止点）・T305（HamburgerMenu が Escape で閉じない） |
| 2026-10-04 | **一巡（13 観点をまとめて）** ── ①選択系の開くキーと面の中の移動 ②タブ・ツリー・一覧のキー操作 ③閉じたあとのフォーカスの戻り先 ④エラーの伝わり方 ⑤無効のふるまい ⑥読み上げで文字がつながる箇所 ⑦日本語表示で英語が残る既定の文言 ⑧状態の網羅 ⑨サイズの段 ⑩dark の浮く面 ⑪密度への追従 ⑫動きを減らす設定 ⑬`onChange` の形 | 全 223 部品を 1 回ずつ開いて対象を洗い出し（開く引き金あり 26・無効のストーリー 51・エラーのストーリー 21・サイズのストーリー 26）、①〜③は開く部品 22・ボタンで開く面 8・置いてある部品 20、⑥⑦は全ストーリー 1,086 を英語と日本語で、⑧⑪は既定のストーリー、⑬は Props の抽出結果（型を持つ 38 部品） | **外れなし**: ⑥（ブラウザが計算した名前では、区切りなしで出たものは 0。flex の子は別の箱として空白が入る。#837 の ModelSelector は名前ではなく combobox の値だった）・⑩（開いた面の地は全部、ページの地と違う色）・⑫（動きの時間が残る部品 0）・⑬（38 部品とも「値を渡す」形。イベントを渡すものは 0）。**測り方が粗くて起票に使えなかった**: ⑧のホバーと押下（最初の操作要素が「選択中」のことが多く、変化しないのが正しい場合と区別できない。フォーカスは全部品で変化あり）。**計測の誤りだったもの**: Combobox が ↓ で開かない（別の要素にフォーカスしていた）・TreeView で ↓ がフォーカスを失う（項目へ直接 `focus()` していた。Tab で入れば動く）・無効の Transfer が Enter で動く（常設の listbox を「開いた」と数えていた）・Fieldset の無効（`<fieldset disabled>` の子は `.disabled` が false を返す） | T306（SpeedDial）・T307（Menubar）・T308（CommandPalette）・T309（TreeSelect）・T310（Tour）・T311（InputBase のボタン）・T312（英語の既定の文言 12 部品）・T313（高さ）・T314（密度）・T315（小さなキー操作）・T316（エラーのストーリー）。**すぐ直す**に当たるのは T306〜T308（フォーカスを失う・見えない要素に着く） |
| 2026-10-05 | 開いた面の枠・角丸・影 | `Open` のストーリー 21 本 × light / dark。測れた 16 部品・測れない 5（Dialog / Lightbox / Tour / HoverCard / HamburgerMenu） | 枠の色 3 部品（dark でだけ明るい）・角丸が 4px と 8px に割れる・影のトークン 1 部品 | T320 |
| 2026-10-05 | 項目を選んで閉じたあとのフォーカスの行き先 | 開く引き金を持つ 22 部品（項目を選ぶのは 15）。キーボードで開き、Enter で選ぶ | フォーカスを失う部品 0。閉じないもの 3（MultiSelect・Cascader は意図どおり。SpeedDial は外れ） | T322 |
| 2026-10-05 | 状態の網羅（ホバー・押下。選択中でない要素） | 223 部品の既定のストーリー。操作要素を持つ 100 部品・143 要素（測れない 5） | 押下で変わらない 62。ホバーで変わらない 13（部品の外れは 0）。**1 回目は祖先を見ておらず 69 と出た** | T321 |
| 2026-10-05 | 表示言語を pt にしたとき、文言が枠からはみ出すか | `Components/` の 1086 ストーリーを en と pt で開いて比べた（1 本は開けず） | 0（横スクロール・箱からのはみ出し・省略記号なしの切れは、en より増えない）。省略（…）が増えるのは 5 ストーリーで、どれも省略する作りの箇所。**対照**: en だけでも、はみ出し 2・切れ 15・省略 10 を拾っている | なし |
| 2026-10-06 | 並んだ面の境目に、隣の要素の影が落ちていないか（ユーザーの報告: SplitButton の境目に線が 2 本） | 部品・パターン・Audit の 1,166 ストーリーを dark で開き、影を持つ要素の各辺の 2px 外側に、祖先でも子孫でもない地を持つ要素が並んでいるかを見た（`SHADOW_SWEEP=1` で `vrt/joined-shadow.e2e.spec.ts`。約 16 分） | 3 部品（SplitButton の solid・ButtonGroup の joined の solid・InputGroup の中のボタン）。**1 回目は兄弟だけを見て 1 組しか出なかった**（ラッパーを 1 段挟む SplitButton を拾えず、対照が鳴らなかったので気づいた） | なし（3 部品とも、その日のうちに直した） |
| 2026-10-06 | 押下の測り残し（dark・compact・既定のストーリーに出ない操作要素・覆われていた要素） | `vrt/pressed-states.e2e.spec.ts` を環境変数で広げて流した（`PRESSED_GLOBALS` で dark と compact、`PRESSED_ALL=1` で `Components/` の全ストーリー。同じ部品の同じ要素は 1 回だけ測る）。覆われていてマウスで押せない要素は、`:hover` と `:hover:active` を強制して比べた | dark と compact は light と同じ（外れ 1）。全ストーリーでは、測った 328 要素のうち 32 が押しても変わらない: 部品の要素が 12 か所、ストーリーが直に置いた素のボタンなどが 6、**計測の誤りが 1**（NodeGraph の中の Button。xyflow が表示のあとでノードの位置を合わせ直すので、古い位置を押していた。押せていないときは状態を強制して測るように直した） | なし（12 か所とも、その日のうちに直した） |
| 2026-10-08 | 省略記号なしで文字が切れている箇所 | `Components/` の 1,088 ストーリーを、en の 1280px・ja の 1280px・en の 390px で開いた（各回とも開けなかったもの 0・文字の無いもの 123〜124）。文字の矩形を祖先の箱と比べ、丸ごと外にあるものは「隠れている」、スクロールできる箱から出ているものは「届く」として外し、hidden / clip の箱から一部だけ出ているもの（横は 1.5px 超・縦は行の 4 分の 1 超）を切れに数えた。切る箱に `text-overflow: ellipsis` か行数の省略があるものと、2px 以下の箱（読み上げ専用）は別に数えた。対照は 5 つ足して確かめた（横の切れ・縦の切れ・省略記号・丸ごと隠れ・スクロール） | 1280px は en・ja とも 1（CodeBlock の `maxLines`）。390px は 8 ストーリー・3 部品（CodeBlock 1・ScheduleView 3・Marquee 4。Marquee は流れる文字を箱で切る部品なので外れに数えない）。省略記号つきは en 12 ストーリー・読み上げ専用は 15 ストーリー。**1 回目はスクロールできる箱を見ておらず 6 と出た**（PhoneInput・Combobox のリスト、Tabs、CodeDiffViewer は内側がスクロールする。Carousel は隣のスライドが丸ごと隠れていた）。**前回の候補に書いた「15 ストーリー・7 部品」は、全部が読み上げ専用の文字だった** | T324・T325（計測とは別に CI-15） |
| 2026-10-10 | 渡した属性が、出力のどこに出るか（`aria-describedby` / `aria-labelledby` / `aria-label`） | ①スプレッドのあとに固定の属性を書く開きタグ 19 か所（`src/components` の `.tsx` 231 ファイル・スプレッドを持つ開きタグ 266）を読んだ ②入力系 36 部品を、ラベルもエラーも渡さずに描いて、3 つの属性がどの要素に出るかを見た（測れず 1: Mentions） | **消える**（型は受ける）: CheckboxGroup / SwitchGroup / RadioGroup / CounterTextarea の `aria-labelledby` と `aria-describedby`、ToggleGroup の `aria-describedby`、TagInput は 3 つとも。Kanban は `aria-label` を内蔵の名前で上書き、Drawer は `aria-labelledby` と `role` を上書き。**包みに落ちる**: Cascader・PhoneInput・OtpInput・InlineEdit、Slider / RangeSlider の `aria-describedby`。**型が受けない**: DateRangePicker / SegmentedControl / Transfer。操作要素に届くのは 21 部品。**最初の粗い数え方（17 か所）は、消える部品の半分を拾えていなかった** ── 分割代入で取り出してから渡さないものは、スプレッドの形をしていない | T328・T329 |
| 2026-10-10 | DOM を測って位置を決めるが、測り直さない | 測る 17 部品のうち、測り直しの口が同じファイルに無い 10 部品のコードを読み、Anchor をブラウザで測った（リンクの大きさを変えたあと、印がリンクに重なっているか） | 1（Anchor。印の幅が 87px のまま、リンクは 152px。印の位置は現在地が変わったときにしか測り直さない）。**外れなし 8**: Rating / Image / ImageCompare / Splitter / SwipeAction / SignaturePad は操作のたびに測る。Terminal と Button は中身が変わるたびに測る。**ブラウザでは測っていない 1**: ScrollProgress。**対照**: 測った変化は、注入したスタイルで文字を大きくしたもの ── 実際の引き金（フォントの読み込み・表示言語の切り替え・入れ物の幅）では測っていない | T331 |
| 2026-10-10 | ホバーでしか起きない動作 | `onMouseEnter` を持ち、フォーカス側の口が同じファイルに無い 9 部品のコードを読んだ | 0。7 部品（Select / MultiSelect / Cascader / PhoneInput / Mentions / ModelSelector / CommandPalette）は、リストの項目のハイライト（矢印キーで同じ項目に届く。2026-10-04 の一巡の①）。Menubar は開いているメニューの切り替え、SpeedDial は開く動作で、どちらもキー操作がある。**対照なし** ── 元の Marquee（T265）は直してあるので、鳴る例が手元に無い | なし |
| 2026-10-10 | ポインタでしかできない操作 | ドラッグかポインタの移動を扱い、`onKeyDown` が同じファイルに無い 4 部品のコードを読んだ | 1（ImageCropper。画像の位置はドラッグでしか動かせない。拡大はスライダー、回転はボタンで届く）。外れなし: Kanban（移動ボタン）・SwipeAction（T275）。SignaturePad は、手書きそのものが目的なので外れに数えない | T330 |
| 2026-10-10 | 見出しのレベルが固定で、利用者が変えられない | `<h1>`〜`<h6>` か `aria-level` を直に書く 8 部品 | モーダルの中の 3（Dialog / Drawer / BottomSheet の `h2`）は、面が独立した文脈なので外れに数えない。ページの流れの中に置かれる 5（Toast の `h5`・ThoughtProcess のレベル 3・Tour と Lightbox の `h3`・Dashboard の `h2`）は、置いただけで見出しの順が飛びうる。レベルを変える口を持つものは 0 | T333（判断待ち） |
| 2026-10-10 | 読み上げ用のロール（`status` / `alert` / `log` / `aria-live`）を持つが、読む中身が無い | `Components/` の 1,091 ストーリー（開けず 0）。読み上げ用の要素 138 個。**対照**: 空の `role="status"` を注入した 4 ストーリーで、4 つとも拾った | 空で、隠れていないもの 24 個。うち外れは 1 部品（LoadingOverlay。`role="status"` と `aria-live` を持つが、文言を渡さない 5 ストーリーでは中身が空 ── T228 の Loader と同じ形）。残りは `aria-live` の入れ物で、**知らせる文が入るまで空なのが正しい**（NodeGraph / Transfer / QueryBuilder / SwipeAction） | T332 |
| 2026-10-10 | 「無いこと」だけを見るテスト | `src/components` のテストの `it` 2,882 件（最初の粗い数え方は、字下げの深い `it` を数えておらず 2,594 件と出た） | 期待が全部「無い」側のもの 273。うち、操作を含むのに、操作の前に「在る」を見ていないもの 100（43 ファイル。多い順に Cascader 13・`useVideoPlayer` 10・ContextMenu 8・Select 7）。大半は「無効のときは起きない」の確認で、対になる「有効なら起きる」が同じファイルにあれば正当。**1 件ずつは読んでいない** | CI-17 |
| 2026-10-10 | 許可リストの `color-contrast` の incomplete を、axe が挙げる理由で分ける | 許可 225 通り（story × theme）を手元で開き直した（開けず 0。225 通りとも、いまも incomplete が出る＝許可リストと一致） | ノードの内訳: 画像の上 776・背景の重なり 374・短い文字 144・絵文字など 112・覆われている 58・グラデーション 38・疑似要素 34・ほかの要素が一部を覆う 6・背景画像 2。**要素の重なりだけが理由の通りは 10（5 ストーリー）**: `modelselector--open` / `virtuallist--with-overscan` / `tour--open` / `patterns-captions--discard-take` / `audit-patternfamily--overview`。配置で消せるかは、1 つずつは確かめていない（#917 の `AlertDialogOpen` は、同じ理由で、引き金を真裏から外して消せた） | CI-18 |
| 2026-10-10 | 未実装のまま残したことを書いたコメント（変更のときに気づいた・T330。ImageCropper の「実際にはここで Canvas 等を使用してクロップ処理を行いますが、今回は…」） | `src/components` の `.tsx`（テストとストーリーを除く）で、`実際には` / `今回は` / `TODO` / `FIXME` / `would be used` / `not implemented` / `未実装` / `仮実装` / `ダミー` を含む行: 5 行・3 ファイル。1 行ずつ読んだ | 1（ImageCropper。切り抜きを行わず、元の画像の URL を返している）。外れなし: InputMask（処理の説明で、実装はある）・WaterfallChart（文中の「実際には」）。**語の一覧に無い書き方は拾えない** | T334 |
| 2026-10-10 | マウスのイベントだけでドラッグを実装している部品（変更のときに気づいた・T330） | `mousemove` を扱う部品のうち、`touchstart` / `touchmove` / `pointerdown` / `pointermove` を同じファイルで扱っていないもの | 1（ImageCropper。タッチ端末では画像の位置を動かせない。`components.json` は `mobile: true`）。ほかに `mousemove` でドラッグを組む部品は、タッチかポインタの口を持っていた | T335 |
| 2026-10-11 | 「無いこと」だけを見るテストの仕分け（CI-17 の続き） | 数え方を直した: `.not.toBeNull()` のような二重否定は「在る」側なので外した（2026-10-10 の数え方は、これを「無い」側に数えていた）。`it` 2,926 件のうち、操作を含み、期待が全部「無い」側のもの **83**（2026-10-10 は 100）。多い 6 ファイル・35 件を 1 件ずつ読んだ（`useVideoPlayer` 10・ContextMenu 8・`useAudioPlayer` 5・TreeView 4・Cascader 4・SmartSearchInput 4） | **何も起きなくても通るもの 6**: `useVideoPlayer` 3（`isPlaying` や `loop` が初期値の false のまま「false である」を見ていた）・`useAudioPlayer` 2（同じ形と、タイマーが動き出したことを見ていない）・Cascader 1（「消すボタンが在れば押す」と書いていて、無効のときはボタンが無いので何も押していなかった）。**正当 29**: 対になる「起きる」側の検査が同じファイルにある（SmartSearchInput の 4 件は、直前に「Enter で送る」がある）か、操作の途中で要素を引いていて、無ければ落ちる。**対照**: 強くした検査のうち 3 件は、実装の該当の行を外すと落ちることを確かめた（強くする前は通っていた）。**読んでいない**: 残りの 48 件（37 ファイル。1 ファイルあたり 1〜3 件） | CI-17（済にするのは別の PR） |
| 2026-10-11 | 同じ名前で読まれる、対の操作要素（変更のときに気づいた・T329） | 9 つのバレルから取れる 314 部品を、当て推量の props に `label` / `aria-label` / `aria-labelledby` のどれかを足して描き、同じロールの操作要素（入力欄・`slider`・`combobox`・`switch` など）の計算した名前を比べた。操作要素を 2 つ以上描いたのは 9 部品 | 0。`aria-label` と `aria-labelledby` を同じ要素に持つのは 3（RangeSlider は、2026-10-11 に入れた「参照のあとに自分自身を並べる」形で意図どおり。SmartSearchInput と TreeSelect は、内蔵の `aria-label` が残ったまま利用者の参照が勝つ形で、名前は利用者のものになる）。**対照**: 直す前の RangeSlider は、同じ計算で 2 つとも `Price` だった（T329 の計測） | なし |
| 2026-10-11 | 同じ props を 2 つの要素に広げている部品（`id` の重複。変更のときに気づいた・T329） | 同じ 314 部品に `id="dup-probe"` を渡して描いた。測れたのは 257（残りの 57 は、当て推量の props が合わずに描けなかった） | 0（`id` が 1 つの要素に出る 182 / どこにも出ない 75）。**対照**: 直す前の Mentions は、同じ数え方で 2 つ出ていた（#943）。**測り残し**: 描けなかった 57 部品。`id` が出ない 75 は、子の部品や入れ物を含むので、「渡した `id` が捨てられる」外れがいくつあるかは分けていない（次の回の候補に足した） | なし |
| 2026-10-11 | 見えるラベルが、操作要素と結ばれていない部品（変更のときに気づいた・T329） | 同じ 314 部品に `label` だけを渡して描き、ラベルの文字と操作要素の両方が出た 31 部品で、操作要素の名前が空かを見た。InlineEdit は、表示中と編集中を個別に描いた | **1（InlineEdit）**: `label` を渡すと、ラベルは見えるが、表示中のボタンの名前は中身の文字（例: "Draft"）で、編集中の入力欄は名前が空。`FieldTemplate` に `htmlFor` も `labelId` も渡していない。機械の計測では Dropzone と FileUpload も出たが、名前の無い `input` は `aria-hidden="true"` で読み上げから外してあり、見えているボタンにラベルの名前が付くので、外れではない | T339 |
| 2026-10-11 | 渡した属性の行き先（2026-10-10 の測り残し ①②。入力系以外の部品） | 同じ 314 部品に `aria-label` / `aria-labelledby` / `aria-describedby` を渡して描いた。測れたのは 257。根に出た 102 部品は、中に操作要素を持つかで分けた（持たない 96 は、入れ物や文字の部品で、根に出るのが正しい）。どこにも出ない 63 部品は、描かれた要素とロールを見た | **包みに落ちる 5**: PromptInput（入力欄）・ThemeToggle（ボタン）・ImageCompare（slider）は、操作要素が 1 つで、内蔵の名前を持つ。ImageCropper と Terminal は、操作要素が複数。**一部が消える 3**: CopyButton と BackTop は `aria-labelledby` と `aria-describedby`、VirtualList は `aria-describedby`。**口が無い 3**（操作要素を持つのに、3 つとも出ない）: Dropzone / FileUpload / QueryBuilder。**別の形で見つかったこと**: ロールを持つ根に `aria-label` を渡しても出ない部品が多く、名前を付ける口の形が部品ごとに違う ── TreeView は `labels.treeAriaLabel`、DataGrid / SourceCitation / CommandPalette は `ariaLabel`、Menu（`role="menu"`）・Toast・Notification は口が見当たらない（各ファイルを語で探しただけで、1 つずつ読んではいない）。Mentions（測り残し ②）は T329 で測って直した | T340 / T341 |
| 2026-10-11 | 題が言う結果を見ていないテスト（変更のときに気づいた・CI-17） | `src` のテスト 262 ファイル・`it` 3,066 件。題が動きを言う語（`navigates` / `moves` / `Home key` / `ArrowUp` など）を持つ 192 件のうち、動いた先を見る語（`toHaveFocus` / `aria-activedescendant` / `toHaveValue` / `toHaveAttribute` など）が本文に 1 つも無いものを機械で出し、期待の種類を読んで仕分けた | 機械の候補 62 → **9**: GanttChart 3（期待が 0 個か `not.toThrow` だけ）・Carousel 1（`handles infinite loop jump`。期待が 0 個）・Cascader 4（Home / End / ArrowUp / ArrowLeft。どれも `not.toBeNull` だけ）・Select 1（End キー。`not.toBeNull` と `not.toHaveBeenCalled`）。残りの 53 は、値を `toBe` で見ている・題が「開く」「出る」で、開いたことを見ている、など（本文を全部読んではいない。期待の種類からの仕分け） | CI-19 |
| 2026-10-11 | 中身入りで挿入される読み上げの領域（変更のときに気づいた・T336） | `src/components` の `.tsx`（テストとストーリーを除く）で、`role` が `status` / `alert` / `log` / `timer` か、`aria-live` を持つ箇所を数えた | 22 ファイル・31 か所。**条件付きで現れる見込みが 9 ファイル**（`&&` の内側＝DataGrid / LoadingOverlay / RichTextEditor / Transfer、非表示のときに `return null` するファイル＝Alert / Autosave / Notification / Snackbar / FieldCharacterCount）。同じ要素に `aria-busy` を固定で付けている箇所は 0（LoadingOverlay は #937 で外した）。**判定はしていない** ── 読まれるかは実機でしか分からない（下の候補の、実機のスクリーンリーダーの行へ寄せた） | なし |
| 2026-10-11 | 自前の背景を持つ要素で、文字の矩形が箱からはみ出すもの（変更のときに気づいた・CI-18） | `Components/` の 1,092 ストーリーを light・en・1280px で開き（開けず 1）、自分に背景色を持ち、文字を直に持つ 1,055 要素で、テキストノードの矩形が箱を 0.5px より大きくはみ出すものを数えた（手元の Windows のフォント） | **2 部品・5 ストーリー・7 要素**: SourceCitation の番号（箱 18px・文字 18px で、0.8px はみ出す。4 ストーリー）・TabBar のバッジ（箱 12px・文字の矩形 15px で、2px はみ出す。1 ストーリー）。**5 ストーリーとも、許可リストに `color-contrast` で載っている** ── 許可リストの `color-contrast` は 112 ストーリーなので、この形で説明がつくのは 5。**対照**: ModelSelector の札は、直す前は同じ形だった（箱 17.7px・文字 18px。#945 で直したあとは出ない）。CI（Linux）のフォントでは、数が変わりうる。**訂正（同日）**: 「5 ストーリーとも許可リストに載っている」から「この形が理由」と読んだのは誤りだった。SourceCitation の番号を直して axe を流すと、incomplete は残り、理由は `shortTextContent`（1 文字で、axe が判定しない）だった。TabBar のバッジも 1 文字。**はみ出しと、許可リストに載っていることは、どちらも事実だが、片方がもう片方の理由ではなかった** ── 理由は、axe が挙げるもの（`messageKey`）を読む。矩形の計測で数えるのは「はみ出している要素」までで、許可リストの理由の内訳ではない | T343（直さないまま済） |
| 2026-10-11 | 端に近い対象で、浮く面が画面の外へ出るもの（変更のときに気づいた・CI-18） | 開く面を持つ 15 部品のストーリーで、根を画面の 4 隅へ寄せてから開き（開いた姿のストーリーは、寄せてから位置を取り直させた）、面の矩形が 1280×720 の画面に収まるかを見た。測れず 3（Dropdown はストーリーの id が違い、HamburgerMenu は面を見つけられず、HoverCard は寄せてからホバーできなかった） | **下に余地が無くても、上へ開かない 9 部品**: Select（199px 出る）・MultiSelect（200）・Combobox（279）・Cascader（98）・TreeSelect（102）・DatePicker（289）・ModelSelector（257）・PhoneInput（318）・Menubar（186）。**右端で、面が右へ出る 3 部品**: PhoneInput（140px）・Menubar（26）・DatePicker（11）。HoverCard は、開いた姿のまま寄せた 1 回目の計測で左右に 129px 出た（寄せてから開く形では測れていない）。**収まった 5 部品**: Tooltip / Popover / SplitButton / ContextMenu / Tour。**測り方の限界**: 根を `position: fixed` で寄せたので、はみ出した分がページのスクロールで届くかは分からない（ふつうの流れの中なら、文書が伸びて届く。スクロールしない入れ物や、画面の下に固定した帯の中では切れる） | T342 |
| 2026-10-12 | `ScrollProgress` の、スクロールせずに進み具合が変わる場面（2026-10-10 の測り残し） | 既定のストーリーを 1280x720 で開き、半分まで送ってから、スクロールせずに中身を 2 倍に伸ばした。続けて窓の高さを 400px にした | **1 件**。値が古いまま残る: 表示 50%・実際 18%（中身を伸ばしたあと）。scroll のイベントでしか計算していなかった | #970 で直した（番号は振っていない）。E2E に昇格（`vrt/scrollprogress.e2e.spec.ts`） |
| 2026-10-12 | 開いた面の枠・角丸・影（2026-10-05 に測れなかった 5 部品） | 面を、役割ではなく「影か枠を持つ要素」で文書の全体から拾った。light / dark | **0 件**。HoverCard は、枠・角丸・影とも浮く面のトークンと一致。Dialog は、画面を止める面のトークン（枠なし・角丸 12px・`--wim-shadow-modal`）で、規則どおり。Tour の吹き出しは、枠あり・角丸 8px（浮く面）に、影だけ `--wim-shadow-modal`（画面を暗くする面なので、規則の「画面を止める」に当たる）。Lightbox は画面いっぱいの面で、枠も影も持たない。HamburgerMenu は開閉のボタンだけで、面を持たない | なし。Tour の「角丸は浮く面・影は止める面」の組み合わせを揃えるかは、判断の材料として残す |
| 2026-10-12 | 閉じたあとのフォーカスの行き先（2026-10-05 に測れなかった 3 部品） | TimePicker / ColorInput / Tour の既定のストーリーで、開いて Escape で閉じた | **0 件**。Tour は、開始のボタンへ戻る。TimePicker（`input[type="time"]`）と ColorInput（`input[type="color"]`）は、ブラウザ標準のピッカーで、自前の面を持たない（対象外） | なし |
| 2026-10-12 | 選択中の要素のホバー | 全 1,175 ストーリー（light・en）。選択中の印（`aria-selected` / `aria-checked` / `aria-current` / `aria-pressed` / `data-state`）が立つ要素があったのは 117 ストーリー・130 要素・58 の形。選択中と、選択中でない兄弟のそれぞれで、ホバーの前後の computed style（背景・文字色・枠・影・不透明度・下線。自身と `::before` / `::after` と最初の子）を比べた。読めなかったストーリーは 2 | **欠陥は 0 件**。15 の形は、選択中もホバーで変わり、区別も残る。22 の形は、選択中だけ無反応（1 つしか選べないもの ── SegmentedControl・ToggleGroup の single・Pagination の現在のページなど。選び直せないので妥当）。9 の形は、どちらも無反応（Breadcrumb の現在地・Rating・Stepper）。**判断の材料が 1 つ**: CodeDiffViewer / JsonDiffViewer の表示切替のボタンは、選択中でないボタンをホバーした姿が、選択中と同じ値になる（背景も文字色も。12 ストーリー）。測った性質の外（太さ・別の要素の印）で見分けがつくかは、絵で確かめていない。Tabs も同じ値だが、こちらは下線の印が別の要素にある | なし（判断待ちにもしていない。表示切替のボタンを見分けられるようにするかは、人が絵で見て決める） |
| 2026-10-12 | 省略記号なしで切れる文字の残り（2026-10-08 に測っていないもの） | 全 1,175 ストーリーを 4 通り: en（基準）/ pt / compact / 引き金（`aria-haspopup`・`role="combobox"`）を押して面を開いたあと。文字の矩形が、`overflow: hidden` の祖先の箱から 2px を超えて出ていて、途中に `text-overflow: ellipsis` も行数の制限も無いものを数えた。スクロールできる祖先は対象外。引き金があったのは 98 ストーリーで、うち 82 で面が開いた（押せなかったのは 2）。読めなかったストーリーは各 1。**対照**: 開いた Select の項目を 60px に狭めて省略記号を外すと 4 件鳴り、省略記号を付けると 0 件 | **0 件**。en の基準で拾えたのは 9 の形・83 件で、どれも意図した切り取り（Carousel の画面外のスライド・Marquee・折りたためる CodeBlock）。pt / compact / 開いたあとで、新しく出たものは無い。dark は測っていない（色だけが変わり、箱の大きさは変わらないため） | なし |
| 2026-10-12 | scroll のイベントだけで、位置や進み具合を計算している部品（変更のときに気づいた・#970） | `src/components` と `src/hooks` で、scroll を聞いているのは 9 ファイル。大きさの変化も見ているのは 4 つ（PivotTable・Anchor・ScrollProgress・`useInlineFloating`）。残りの 5 つを読み、位置を測って決める 2 つ（Affix・Tour）を、ブラウザで「スクロールの位置を保ったまま、上に中身を足す」手順で測った | **2 件**。Affix は、固定されたまま解けない（置き場の上端が画面の中の 566px へ戻っても、固定は上端 20px のまま）。Tour は、対象が 120px 下がっても、ハイライトと吹き出しが元の場所（47px）に残る。VirtualList・FloatButton・BackTop は、スクロールの位置そのものだけで決まるので、当たらない（位置が変われば、ブラウザが scroll を出す） | T344（判断待ち）。大きさの変化を見る直し方を試したが、直らなかった ── 動くのは位置で、置き場や対象の大きさは変わらないため |
| 2026-10-12 | 渡した `id` と、名前・説明の属性の行き先（2026-10-11 の測り残し 2 行をまとめて） | `Components/` の 223 部品を、部品ごとに先頭の 2 ストーリー（431 ストーリー）で描き、args に `id` / `aria-label` / `aria-describedby` / `data-*` を足して、出力のどの要素に出るかを見た。props の型がそれぞれを受けるかは、TypeScript の型検査器に聞いた（336 部品）。**判定できたのは 173 部品**。33 部品は、ストーリーが args を部品へ渡していない（どれも出ない）ので判定できず、17 部品は、ストーリーの名前から型を引けなかった。読めなかったストーリーは 1 | **欠陥は 0 件**。型が `id` を受けるのに出力に出ないのは 10 部品で、どれも `id` を別の用途に使う設計（Select・MultiSelect・TreeSelect・Cascader・Slider・RangeSlider は、ラベルやリストの id の土台。Accordion も同じ。Comment・Notification・Toast は、項目の識別子）。`aria-label` が出ないのは 11 部品で、見えるラベルがあるときは渡した名前を使わない規則（T340）どおりか、ストーリーが自分の名前で上書きしているか、名前を組み立てて出している（ThemeToggle）。`aria-describedby` は 0 部品 | なし。判定できなかった 50 部品は、候補に残す |
| 2026-10-12 | 当て推量の props で、描画が止まらなくなる部品（2026-10-11 の測り残し） | Gallery の原因を読んだ: 行に分けるループが `i += columns` で、`columns` が 0 以下だと進まない。同じ形を数えた: props から来る値で進む `for` のループは、この 1 か所。`while` のループ 13 か所は全部読んだ | **1 件**（Gallery）。`while` の 13 か所は、入力によらず進む（TreeDiagram の 1 つだけ、木のデータが輪になっていると終わらない ── 木として不正な入力なので対象外） | #974 で直した（番号は振っていない）。全部品に空の配列・0・負の数を渡して描く掃引は、していない |
| 2026-10-12 | アイコンだけのボタンに、アイコン名が名前として付く（変更のときに気づいた・T340） | アイコンを受けるボタン系の 6 部品を、アイコンだけ・名前なしで描いて、付いた名前を読んだ。全 1,175 ストーリーで、`aria-label` がアイコン名の形（`〜Icon`）の要素を数えた（読めなかったストーリーは 1）。**対照**: 名前を `CopyIcon` にしたボタンを足すと 1 件鳴り、`Copy` では鳴らない | **ストーリーとパターンの中には 0 件**。部品の側は 1 つ: `Button` だけが、アイコン名（`CopyIcon`）を名前にする。`aria-labelledby` を渡しても、同じ `aria-label` が付く。IconButton（型では必須）・LinkButton・SplitButton の主ボタン・FloatButton は、名前なしのまま出る（FloatButton は開発時に警告する） | T345（判断待ち。Button の代わりの名前をやめるか） |
| 2026-10-12 | ストーリーが args を渡していない部品の、`id` と名前・説明の属性（同じ日の測り残し） | 未判定だった部品を、型で分けた: どの属性も型で受けないのが 66 部品（Dialog・Drawer のように、属性を子の部品で受ける根など。対象外）、どれかを受けるのが 97 部品（子の部品 ── `DialogContent`・`TabsTrigger`・`TableCell` など ── を含む）。97 部品を、テストの中で描いた: 素で描けなければ、名前の頭が同じ根の部品で包み、2 段要るものは段を重ねた。`id` / `aria-label` / `aria-labelledby` / `aria-describedby` / `data-*` を渡して、出力のどの要素に出るかを見た。**93 部品を判定**。描けなかった 4 部品（DashboardWidgetCard・TokenCounter・DrawerTrigger・DrawerClose）は、コードを読んで、属性を根か子へ渡していることを確かめた | **1 件**: `NavbarMenu` が、`className` / `children` / `position` 以外を全部捨てていた（型は `div` の属性を受ける）。**軽い外れが 1 件**: Dropdown の引き金とメニューは、渡した `id` / `aria-labelledby` を、内部の値で上書きする（スプレッドのあとに固定の属性）。ほかの 10 部品は、規則どおりか、測り方の都合（`aria-labelledby` があるときは `aria-label` を出さない・閉じていて描かれない・`id` を項目の識別子に使う） | NavbarMenu は #977 で直した（番号は振っていない）。Dropdown は T346 |
| 2026-10-12 | `style` を渡すと、部品が自分で入れた値が消える部品（変更のときに気づいた・同じ日） | `src/components` の 231 ファイル・JSX のタグ 2,028 個を、TypeScript の構文木で読んだ（正規表現では、入れ子の波かっこを追えない）。`style` のあとに props のスプレッドが来るタグは 46。うち、その `style` が CSS 変数か位置・大きさを持つのは 15。15 のうち 8 つは、`style` を渡して描いて確かめ、残りは読んだ | **4 件**: Button（`justify` / `backgroundColor` / `animateWidth`）・Textarea（`width`）・ImageCompare（`width` / `height`）・DashboardWidgetCard（`span` / `rowSpan`）。Button と Textarea は、利用者の `style` を内部の `style` に混ぜていたが、そのあとのスプレッドで、混ぜる前の値に戻っていた。10 は、`style` を分割代入で受けて混ぜているので消えない。1 は、内部の値を広げているだけ（DataGrid） | #981 で直した（番号は振っていない）。CSS 変数も位置も持たない残りの 31 タグは、1 つずつ読んでいない |
| 2026-10-12 | props のスプレッドで、部品のイベントの口が置き換わる部品（変更のときに気づいた・#981） | `src/components` の 231 ファイル・JSX のタグ 2,028 個を、構文木で読んだ。`on〜` の属性のあとに props のスプレッドが来るタグは 44。うち、同じ名前が props に残っている（囲む関数の分割代入で取り出されていない）のは 31。5 つを、同じイベントを渡して描いて確かめた（どれも、部品の処理が消えた） | **25 タグ・23 部品**（型がそのイベントを受ける分）。残りの 6 タグは、props の型がその名前を受けない（TypeScript からは渡せない） | T347（#985 で直した）。**CI の検査に昇格**（`check:spread-order`・#987。イベントと `style` の両方を見る）。検査を流して、`style` の側でさらに 2 件（AppShell・Sidebar）が出た ── 値が変数だったので、属性の中身を読む数え方では拾えていなかった |
| 2026-10-12 | 位置を測って決める部品が、スクロールせずに動いた相手に付いていくか（T344 の残り） | `src/components` と `src/hooks` で、要素の位置を読む（`getBoundingClientRect`）のは 15 ファイル。読んで 4 つに分けた: 位置を覚えて、別の要素を置く・状態を決める（Affix・Tour・Anchor）/ floating-ui か、大きさの見張りを持つ（ContextMenu・PivotTable・VoiceVisualizer・`useInlineFloating`）/ イベントが来たその場で読むだけ（Rating・SignaturePad・Splitter・ImageCompare・Image・Video・Button）/ 道具そのもの（`observeMove`）。Anchor を、ブラウザで「3 つ目の節まで送り、その節の前に 500px の中身を足す」手順で測った | **1 件**: Anchor の現在地が、3 つ目のまま残る（2 つ目に戻るはず）。Affix と Tour は、T344 で対応済み | #989 で直した（番号は振っていない）。E2E に昇格（`vrt/move-following.e2e.spec.ts` の 3 本目）。**直していないもの**: どの節も通り過ぎていないときは、現在地を変えない作り（これまでどおり） |
| 2026-10-12 | 押してもフォーカスが動かず、面の文だけが変わる操作（変更のときに気づいた・Tour の #994） | 公開版の全 1,175 ストーリーで、名前に next / previous / forward を含むボタンを押し、①フォーカスの要素が同じ ②面の文が変わった ③読み上げの領域（`role="status"` / `alert` / `aria-live`）が変わっていない、の 3 つで数えた（Playwright）。該当するボタンがあったのは 37 ストーリー。対照: 直す前の Tour で鳴り、直したあとの Tour で鳴らない | **5 ストーリー・4 部品**: DataGrid のページ送り 2 / Lightbox 1 / Video の「10 秒進む」1 / Patterns の複数ステップのフォーム 1。月送り（Calendar・RangeCalendar・DatePicker・DateRangePicker の 8 ストーリー）は、読み上げの領域が変わっていて外れなし。**測り方の穴 2 つ**: Carousel は、スライドの文が最初から全部描いてあるので、文が変わらず鳴らなかった（コードを読んで、告げる仕組みが無いと分かった）。英語の名前に next / previous / forward を含まないボタン（Stepper など）は押していない | 起票なし。DataGrid のページ送り（原因は Pagination）は #1001、Lightbox と Carousel は #1003 で直した。どれも、実機で「読まれない」を確かめてから直し、直したあとも聞き直した。Video は外した（変わるのは再生時刻の表示で、押すたびに読まれるとうるさい）。Patterns のフォームは見本なので、直していない |
| 2026-10-12 | 実機のスクリーンリーダーで、操作の結果が読まれるか（人の確認待ちの分と、その場で足した分） | **ユーザーが、ナレーター + Chrome で 28 部品を聞いた**（公開版の Storybook。直しは、手元の Storybook で聞き直した）。機械で測ったものではない ── エージェントは、聞く対象と手順を出し、聞こえた文言から原因を読んだ | **OK 17**: LoadingOverlay / OtpInput / RangeSlider / Link の `asChild` / Calendar / HamburgerMenu / Select / Combobox / Stepper / Tabs / Dialog / Drawer / Accordion / Notification / 文字数カウント（FieldCharacterCount）/ Transfer / compact の見え方（目で見た）。**外れ 11**: Tour / Icon / Pagination / Lightbox / Carousel / Toast / Snackbar / RichTextEditor / FileUpload / DataGrid の並べ替え / DataGrid の行の選択。**外れは全部、a11y・VRT・E2E の CI が緑のまま通していた** | 起票なし。11 個とも同じ日に直して、聞き直しまで済ませた（#994・#996・#1001・#1003・#1006・#1008・#1012）。**読まれた形は 1 つだけ**: 先に画面に在る `role="status"` の、文字が書き換わる。読まれなかった形: 領域を中身ごと差し込む（Toast・Snackbar）/ 領域を入れ子にする（Toast の 1 回目の直し）/ ほかの読み上げが走っている瞬間に書き換える（FileUpload の 1 回目の直し）。ナレーターで踏んだこと: スキャン モードがオンだと、左右の矢印キーは 1 文字ずつ移る操作になり、部品に届かない（「削除」が「けずり」と読まれる）。日本語キーボードのナレーター キーは Insert / 無変換 |
| 2026-10-31 | 公開 prop を分割代入で `_name` に受けて捨てている（定期点検 5 の途中で気づいた） | `src/components` の `.tsx` で `prop: _prop` の形を数えた（14 か所）。1 か所ずつ読み、下で使う・親が子の props を読む・Slot に流さないための形を除いた | **6 個・5 部品**: DatePicker の `minDate` / `maxDate` / `disabledDates`（JSDoc どおりに効かない）・PopoverContent の `side` / `align`・HoverCardContent の `sideOffset`・Video の `width`・PaginationPage の `page` | T349（DatePicker・P2）/ T350（残り・判断待ち） |
| 2026-10-31 | `Icon` を通さない `<svg>` が、飾りなのに読み上げの木に残るか | `<svg>` を直接書く 6 ファイル。属性を読み、持たない 2 つを Chrome の `Accessibility.getFullAXTree` で測った（対照: 注入した素の svg が `image` で出ること） | Spinner の図形・Image の `duotone` のフィルタ定義（どちらも role `image`・名前空）。VoiceVisualizer / Barcode / TreeDiagram / ProgressRing は `aria-hidden` か名前を持つ | T351 |
| 2026-10-31 | 数を取る prop を `{n && …}` で描き、`0` で素の「0」が出るか | 型に `number` を含む prop 316 個の `{prop &&` を数えた → 0 件（FloatButton は直り済み。**自己検証にした FloatButton は、直したあとのコメントの文字に当たっていた**ので、検出器の証拠にならなかった）。型が `ReactNode` のものは数えていない ── 名前で拾った `badge` で TabBar が出た | TabBar の `badge` | T352 |
| 2026-10-31 | 読み上げの領域が、告げたい文と同時に差し込まれるか・入れ子か | `role="status"` / `role="alert"` / `aria-live` の 35 か所（24 ファイル）を読んだ。2026-10-12 に直した形（先に在る領域の文字を書き換える）は外れに数えない | 差し込み 8 か所（FieldError・DataGrid の空・InfiniteScroll・Combobox の該当なし・Transfer の空・RichTextEditor のアップロード失敗・ラベル付きの Spinner・StreamingText）。入れ子は 0 | T353（実機で聞いてから） |
| 2026-10-31 | 大文字 + 広い字間のラベル（unslop の兆候から） | `text-transform: uppercase` を持つ部品 SCSS 7 つを読んだ | 頭文字の Avatar を除く 6 つが見出しの役。字間は 3 つがトークン（0.02em）、3 つが生の `0.05em` で、同じ役の ContextMenu と Menu で値が違う | T355（字間）/ T356（大文字を残すか・判断待ち） |
| 2026-10-31 | 比較の相手が無い変化量（同上） | `docs_stories_*.json`（en）と `stories/**/*.stories.tsx` の符号つきの数を拾った（25 件。時刻のタイムゾーン `+09:00`・コード・Avatar の `+5` を除いて 6 件）。Patterns の測り（下の行）で、`sandbox` のレシピからも 1 件出た | 比較の相手が無いもの 6（Stats 2・Marketing 1・Page 2・BillingOverview 1）。相手があるのは 1 | T357 |
| 2026-10-31 | 感嘆符と挨拶の見出し（同上） | `docs_stories_*.json` の en 27 件（ja 24・pt 26）を、見出しの役か・会話の中身か・操作結果の通知かで分けた | 見出しの役の挨拶 3（AppShell・RichTextEditor の見本・ログインの題）。通知の感嘆符 7 とチャットの挨拶は外れに数えない | T358 |
| 2026-10-31 | 同じ画面の数字の書式（同上） | Patterns 58 ストーリーを en・1280px で開き、表示されている通貨と百分率を、種類ごとに小数の桁数と桁区切りで比べた | 2 画面: Playground の `BillingOverview`（`$48,210` と `$4,610.50`）と、Marketing の比較表（SLA の `99%` と `99.9%`。値が違う段なので正当） | T357 に含めた |
| 2026-10-31 | 型が `ReactNode`（か数を含む合併型）の prop を `{prop && …}` で描き、数の `0` で素の「0」が出るか | 該当する prop 548 個の `{prop &&` を数えた → 47 か所（コメントの行を除く）。名前と型を読み、数の意味を持つものを探した | 0 件。どれも題・説明・アイコン・枠の差し込み口で、件数を入れる場所ではない。数の意味を持つのは TabBar の `badge` だけで、#1065 で直り済み。Comment の `author.badge` は札（「投稿者」など） | 起票なし |
| 2026-11-12 | 件数を差し込む実行時の文言で、複数形が選ばれない（T362 で気づいた） | 実行時の名前空間（`docs_` / `audit` 以外）で、数を差し込む値と `_plural` / `_one` / `_other` のキーを全部（22 件）。束に入っているか（`src/i18n/generated/`）と、部品から使われているかも見た | 利用者に出て崩れるのは 3 件: Gallery（2 件以上で「3 item selected」）・Reaction（1 件で「1 reactions」。読み上げの名前）・DataGrid（pt だけ 1 件で「(1 selecionados)」）。Transfer の `item(s)` は読みにくい。`rating.stars`・`code_block.lines`・`gallery.selected_count_plural` は、どの部品も使っていない | T373 |
| 2026-11-12 | ページ内に置く部品なのに、画面幅で切り替わる（Registry の「幅の基準」の列から） | `component-responsive.json` の media 15 部品のうち、画面全体に従う 8 部品を除く 7 部品の SCSS を読み、疑いのある 3 部品を 1280px の画面に置いた 360px の器で測った | FAQSection（見出しが単語の途中で折れる）・InteractiveGraph（ミニマップがキャンバスの約 3 分の 1 を塞ぐ）・Video（操作ボタンの列が器を約 53px 越える。絵は未確認）。Box / Stack は画面幅ごとの値を受ける公開 API、Cascader は開いたポップアップで、画面幅が正しい。ButtonGroup は flex の器に `container-type` を付けられない既知の理由がある。Gallery の JS のしきい値（480 / 576 の直書き）は、この回では見ていない | T374 |
| 2026-11-13 | JS で部品自身の幅を測って形を変える部品の、しきい値の直書き（2026-11-12 の観点から残した分） | `JS_LAYOUT` の 4 部品（Gallery・CodeDiffViewer・OverflowList・PivotTable）の `ResizeObserver` の中の幅の比較を読み、`--wim-breakpoint-*` と突き合わせた | Gallery（480 / 576 の直書き。値は xs / sm と同じ）・CodeDiffViewer（640。どのトークンにも無い）。JS 側のトークンの写し `BREAKPOINTS` に、ずれを見張るガードが無い | T375 |
| 2026-11-17 | フォーカスの輪が、`overflow` で切り取る祖先の外へ出る（ユーザーが実機で気づいた・2026-11-16 の Kanban の「列へ移動」から。開いた一覧の項目に限らず全部の停止点で測った） | 全 1,203 ストーリーで Tab を回り、閉じた引き金（`aria-expanded="false"`）は開いて矢印と Tab で中を回った（停止点 5,012・エラー 0。`tmp-t389-scripts/ring-clip-sweep.mjs`）。輪の箱（`outline` の幅 + offset、または blur 0 の影の広がり）が、**包含ブロックの連鎖にある**切り取る祖先の padding box から出る辺を数えた。外れた束ごとに 1 つ、四辺の輪の線の画素をフォーカス中と blur 後で比べた（`ring-visible.mjs`）。**対照**: Kanban の項目に直す前の外側の輪を注入すると 12 停止点が鳴り、今の CSS では 0 | **開いた一覧の項目は 0**（Kanban は直し済み。QueryBuilder の 1 件は、閉じた 250ms 後に開き直した測り方の産物）。閉じた姿で 121 ストーリー・397 停止点。部品は 2 つの形: フォーカスできるスクロール領域が外側の輪で自分の親に切られる 8 部品（DataGrid の grid・AppShell の main・TabNavigation / Tabs の tablist・Splitter の panel は描かれた辺 0〜1/4）と、切り取る群の端の項目 9 部品（ToggleGroup の単一選択 0/4・SwipeAction 0〜1/4 ほか）。SegmentedControl と ToggleGroup の複数選択は、形では切れるが画素では 4/4 で、絵で確かめる。外部の React Flow と、ストーリーの器が切るものは数えたが起票しない。**画素の比べ方の限界**: blur で部品の見た目が変わると、輪でない差も「描かれた」に数える | T404・T405 |
| 2026-11-17 | 文書ページを開いた直後に開いている面（変更のときに気づいた・T400 の 2 本目。`!autodocs` の印に頼らない形） | 文書ページ 300 を 1280px で開き、1.5 秒後に、文書の器の外のポータルに見えている要素・見えている `dialog` / `alertdialog`・html / body のスクロールの固定・文書の器の `aria-hidden` / `inert`・body 以外のフォーカスを数えた（エラー 0。`tmp-t389-scripts/docs-open-sweep.mjs`）。**対照**: #1196 より前のビルドで Dialog 3 本・BottomSheet 1 本が鳴り、今の main では 0 | 旗 13 ページ。**欠陥 1**: Popover の `Variants`（開くとフォーカスが glass の面へ移り、最初の Tab が約 1,860px 下の「Show code」へ飛ぶ）。意図して開いた形 2（Dropdown の `AlignmentRight`・Tooltip の `Variants`。面は引き金の隣で、フォーカスは取らない）。**測り方の誤検出 9**: チャートの文書ページで、Recharts が文字の幅を測る要素（`top: -20000px`）を「見えている」と数えた ── 画面の外の要素を除く条件が要る | T406 |
| 2026-11-23 | 候補の一巡（機械で測れる約 26 観点。ユーザーの選択で、全部測ってから直す） | main `5e25128503`（0.90.0）の全 1,225 ストーリー。開く引き金 216 個のキー操作・en / pt × 390 / 1280px の 4,900 ページ・最初のフォーカス・矢印キーと無効の項目（開いた一覧 58、無効を含む 17）。掃引の読めなかった数は 0。静的な数え方と矢印キーは、わざと違反を置いた対照で鳴ることを確かめた | **すぐ直す 4 件**: `ContextMenu` の領域の中のボタンや入力欄のキーを奪う・`TagInput` の削除ボタンがキーで押せない・`Dropdown.Item` を `Popconfirm` の引き金にすると例外で落ちる・`Input` 系 8 部品が `form.reset()` で戻らない。**外れ 0**: style の shorthand 併記・keyframes の値・矢印キーと無効の項目・スクロールロック・最初のフォーカス・根の `width: 100%`・色だけの区別ほか。**誤検出**: Popover 系の「フォーカスが戻らない」27 件（待ち時間が短かった）・Cascader の親項目・treeitem の Enter。調べた 9 件はどれも 2026-03-31〜07-27 には入っていて、前回の測定より前。**一部しか測れなかった観点は候補に残した** | #1314 / #1315 / #1316 / #1318（0.90.1 で公開）。T438〜T443 |
| 2026-11-24 | 2026-11-23 の回で一部だけ測った 7 観点（フォームの reset は T443 へ回した） | main `4cffb0aed2`。ビルドした Storybook と、ストーリーに無い組み合わせは vitest のブラウザーモード（Chromium・1280px）で描いた。①長い文の面: HoverCard・対照に Popover と Tooltip ②押せる面の中の押下: Card / Table.Row / List.Item / TreeView.Item × ボタン / Popover / Dropdown の引き金 × クリック / Enter の 24 通り ③ドラッグの代わりのキー: 12 部品 ④`asChild` の子の ref: 5 部品 ⑤代替テキストの重複: 全 1,225 ストーリー（読めず 0） ⑥読み込み中の大きさ: 6 部品 + Skeleton のストーリー ⑦`_internal` の道具の揃い: `role` を描く 27 部品を数え、Gallery と VideoAdvancedMenu を実機で ⑧`onClick` をイベントなしで呼ぶ部品: 4 か所。どの観点も、わざと外した対照（ref を捨てる子・引数なしで呼ぶ項目・高さの違う 2 つの箱など）で測り方が鳴ることを確かめた | **すぐ直す 4 件**: `Tooltip` の子に ref を付けると面が (0,0)・`Menu.Item` / `ContextMenu.Item` を Popover の引き金にすると例外・`Splitter` の取っ手の矢印キーで幅が変わらない・`TreeView` の項目の中のボタンの Enter を奪う。**起票 6 件**: VideoAdvancedMenu のメニュー・Gallery のツールバーの矢印・読み込み中の大きさ・ストーリーの代替テキスト 3 本・Popover の幅（判断待ち）・押せる面の中の押下（判断待ち）。**外れ 0**: HoverCard の幅・Popover / HoverCard / Dropdown / Menubar の子の ref・Kanban / スライダー系 / SortableList / ImageCropper / ImageCompare / Carousel のキー操作。SignaturePad はキーの経路が無いが、署名は WCAG 2.1.1 の例外。**測り間違い**: 代替テキストの 1 回目の 22 件は、頭文字のアバターが自分の中の文字に当たったもの（画像の要素の中の文字を除いて測り直すと本物は 3 本） | #1320 / #1321 / #1322 / #1323。T444〜T449 |
| 2026-12-14 | 候補の残り 5 つ（押している最中の `disabled`・同じ名前の削除ボタン・フォームの reset・開いた面の位置の割れ・実機の読み上げ） | main `ede65356ce`（0.92.2 の後）。①`loading` / `pending` を持つ 17 ファイルのうち、値が `disabled` 属性に流れる 4 か所（Button・それを使う SplitButton と RichTextEditor の画像アップロード・PromptInput）を、ビルドした Storybook でフォーカスを置いてから `loading` を立てて測った（対照: 文言を変えるだけではフォーカスが残る）②`Components/` と `Patterns/` の 1,201 ストーリー（開けなかったもの 0）で、見えているボタンのうち削除・閉じる系の名前（en / ja / pt の語）が 2 回以上出るものを数えた③T443 の `formReset.coverage.test.tsx` が CI で見ている（ToggleGroup を含め 40 件が緑。Chip はフォームの値も内部の状態も持たないので対象外）④`Open` の 28 ストーリーを、新しいコンテキストで 4 回ずつ開いて面の左上を測り、手元の VRT を 3 回・main の VRT の compare を 3 回（ラン 49299656290 / 49301018438 / 49302279358）流した。**対照**: 1 回だけ器を 6px ずらすと InfoTipOpen が割れて出る（1 回目は差し込んだスタイルが効いておらず鳴らなかったので、効く形に直して流し直した）⑤人の手が要るので測っていない（候補に残す） | ①2 つの原因で 3 部品: Button（SplitButton も実測で body へ落ちる。RichTextEditor は同じ Button を通る）・PromptInput（入力欄・添付・送信の 3 つとも落ちる）②部品の既定の文言から来るもの 4 部品: Chip（MultiSelect の選んだ値で「Delete」×2）・JsonViewer（「Delete item」×6）・QueryBuilder（「Remove」×3。Hiring の TalentPool でも ×4）・ThreadList（「Delete conversation」×4）。外したもの 8 本: ストーリーが書いた文言（Table の WithActions・SwipeAction・Page の ShoppingCart）、Tag の Deletable（部品は項目名を名前に入れているが、ストーリーが 3 つとも同じ文字を渡している ── 測り方が鳴ることの対照になった）、並んだ項目ではないもの（Confirm の引き金と確定ボタン・別の欄の「Clear input」）③0 ④0 | T452（①。すぐ直す）・T453（②） |
| 2026-12-15 | 押した結果、押した要素自身に `disabled` が付く部品 | main `28e3c22091`（T453 の後）。ビルドした Storybook の `Components/` と `Patterns/` の 1,202 ストーリーで、見えていて押せるボタン（1 ストーリー 30 個まで）を 1 つずつ、ストーリーを開き直してから Enter で押し、押した要素にフォーカスが残って押せるあいだは 10 回まで押し続けた（端に着いて初めて付く形を拾うため）。毎回、描画を 2 回 + 150ms 待ってから「押した要素が `:disabled` か」「フォーカスが body か」を見た。2 回流した: 入力欄をそのままの回（開けなかったもの 0）と、空の入力欄に文字を打ってから押す回（Playground が 1 回時間切れ。前の回では測れている）。**対照**: 入力欄をそのままでは `ChatUI` の Send が 0 件（最初から押せないので押す対象から外れる ── 測り方の穴）で、打つ回を足して鳴った。T452 で直した `PromptInput` の送信は鳴らない。掃引で届かない手順のもの（項目を選んでから移す・描いてから消す・数を打ってから飛ぶ）は、手順を足して個別に測った | 押した要素が `disabled` になったのは 25 件、うちフォーカスが body へ落ちたのは 19 件。自前の部品: `Pagination` の次へ（`DataGrid` も）・`Video` の Next track・`NodeGraph` の Delete・`ChatUI` の Send、個別に測って `Transfer` の移すボタンと `Pagination` のジャンプの Go。ストーリーの見本: `Patterns/Form` と Wholesale account・Playground の Back（`disabled={step === 0}`）。上流: `NodeGraph` / `InteractiveGraph` の Zoom In / Out（@xyflow の `Controls`）。`disabled` になるがフォーカスは落ちないもの: `Carousel`（端でスライドの領域へ移す作り）・`Pagination` の前へ・AlpineDesk の Next print・`NodeGraph` の Add。外れ: `SignaturePad` のクリア（消したあとも押せる）。測っていないもの: `CodeDiffViewer` の Apply（使う側が `isApplying` / `isApplied` を立てる形で、ストーリーは立てない。T452 の `loading` と同じ形なので落ちると読んだ）・`RichTextEditor` の画像の送信（ファイルが要る） | T454（判断待ち: 直し方） |
| 2026-12-18 | 部品が import した第三者の CSS が `dist/styles.css` に入っているのに、NOTICE の同梱の一覧に無いもの（変更のときに気づいた・T451） | main `587fabb72e`。`src` の部品のコード（テストとストーリーを除く）の `import "<パッケージ>/….css"` 3 つ（FullCalendar の skeleton / classic テーマ・`@xyflow/react/dist/style.css`）について、元の CSS のクラス名が `dist/styles.css` にどれだけあるかを数えた（78/93・210/210・68/68）。公開済みの 0.93.0 の tarball でも同じ（`.react-flow` 185 か所）。UMD の CSS の `.react-flow` 5 か所はこちらの上書きで、React Flow の CSS ではない | 1（`@xyflow/react` の CSS。MIT の著作権表示とライセンス文が NOTICE に無いまま出荷していた。FullCalendar は文章では書いてあったが、検査が見る一覧には無かった） | すぐ直した（同じ日の PR。`fix(notice)`）。NOTICE の一覧に 2 つを載せ、webkid GmbH の MIT を足した。**CI の検査に昇格**: `check:licenses` が `dist/styles.css` に入った第三者の CSS も数える（出力のクラス名の半分以上で判定。対照 6 通りで確認） |
| 2026-12-20 | `Dialog` や `Drawer` の中で開いて Escape を 1 回押すと、外側まで閉じる部品（変更のときに気づいた・`SortableList` の移動ボタン・#1418） | main `233ec82c8b`。全ストーリーを、開いた `Drawer` の中に描く Storybook を作って測った（1,144 ストーリー・読めなかった数 0）。①`aria-haspopup` / `aria-expanded` を持つ引き金を、同じ形は 1 つにまとめて 57 個（開けなかった 2 個は HamburgerMenu を使う AppShell と NavBar）②属性からは引けない開き方（右クリック・文字の入力・値の編集など）を手順を書いて 17 部品。対照に、何も開いていないときの Escape で外側が閉じることも見た | **9 部品**: Kanban・Menubar・CommandPalette・Tour・ContextMenu・ScheduleView（「+N more」）・Mentions・JsonViewer（値の編集）は、中と外が一緒に閉じた。HamburgerMenu は、外だけが閉じて中が残った。原因は 2 つで、Escape を自分で document / window で拾う（先に開いた外側が先に受ける）か、React のハンドラーで `preventDefault` を呼んでいない。Accordion・TreeView などの開閉は、Escape で閉じない部品なので外れに数えない。**測り残し**: 外側と中が同時に描かれて、どちらも最初から開いている形（`defaultOpen` の Popover）は、中が先に積まれるので外側が先に閉じる | 同じ PR で直した（`useEscapeLayer` に載せるか、`preventDefault` を足した）。固定は `escapeStack.consumers.test.tsx`・`ScheduleView.test.tsx`・`vrt/escape-layers.e2e.spec.ts` |
| 2026-12-20 | `Label` で包んだ欄の名前と、`Label` を押したときに起きること | 入力系 33 部品を `Label` で包んで描いた（測れない 1: Mentions）。押す確認は Chromium で 8 部品 | **`Select`・`MultiSelect`・`TagInput` は、`Label` の文字を押すと値が消える**（`<label>` の対象が、中の最初のボタン＝「消去」「Apple を削除」になる）。名前に余計な文字が混ざる 4（Input の `suffix`・CounterTextarea の文字数・ColorInput・Combobox の「該当なし」）。Select・MultiSelect・Cascader は欄の名前が空になる | T459・T463 |
| 2026-12-20 | 繰り返す項目の入れ物と操作ボタンが、どれも同じ名前 | `Components/` の 1,144 ストーリー（開けず 0）。対照: 同じ名前のボタンを 2 つ注入して拾った | 部品が付ける名前で重なるもの 5（QueryBuilder・Kanban の「Move card」・JsonViewer の「Add item」・ChatUI の評価ボタン・Carousel の複製したスライド）。SwipeAction・Table の「Select row」と Edit / Delete などは、ストーリーが渡した名前 | T460 |
| 2026-12-20 | 操作が無いのに Tab で止まる | 同じ 1,144 ストーリーを、Tab で最大 80 回ずつ回った。対照: `tabindex="0"` の svg を注入して拾った | GaugeChart（2 か所で止まる。名前も無い）・Splitter のパネル・Breadcrumb の現在地。スクロールしないときも止まる面 4（CodeBlock・CodeDiffViewer・JsonDiffViewer・ChatUI のツールの引数）は、はみ出したときに届かせるための `tabIndex` | T461 |
| 2026-12-20 | ボタンの中のボタン | 押せる prop と消す prop を全部渡して描いた（432 回描けた。必須の props が無く描けない 47 部品は、1,144 ストーリーの出力だけで見た）。対照あり | 1（`Chip` に `onClick` と `onDelete` を両方渡したとき） | T462 |
| 2026-12-20 | `aria-haspopup` と、開く面の役割 | `aria-haspopup` を持つ部品の引き金を押して、面の `role` と比べた（1 ストーリー 3 つまで） | 2（TreeSelect は `tree` と宣言して `dialog` が開く。SpeedDial は `true`＝menu と宣言して、menu が無い） | T462 |
| 2026-12-20 | 渡した `aria-disabled` が見た目に出るか | 部品ごとに 3 ストーリーまで。`disabled` で見た目が変わり、`aria-disabled` も届いた 45 部品 | 出るのは Button・IconButton だけ。外れに数えるのは押す部品の 5（SplitButton・Chip・FloatButton・InteractiveArea・AILabel）。入力欄は `disabled` を使うものとして数えない | T462 |
| 2026-12-20 | 渡した `className` を捨てる | 230 部品に `className` を渡した（届いた 190）。届かない 40 は、ストーリーが args を部品へ渡していないので、型とソースで見た（`className` を受ける 365 関数） | 1（`Dialog`。根は要素を描かないのに、型は `className` を受ける。型だけの食い違い） | T462 |
| 2026-12-25 | 型と props 表に在るのに、実装が使わず DOM へ広がる prop（変更のときに気づいた・T463） | props を 1 つずつ渡して描き、prop 名がそのまま属性に出るものを数えた（描けた 302 部品・1,715 props。`className`・`on*`・`aria-*` などは除く）。描けない部品は、型の外で名前が使われているかをソースで見た。対照は、直す前の `Label` と同じ形の部品（鳴った） | **0 件**。属性に出たのは `disabled`・`src`・`placeholder` など、その要素の本物の属性だけ | なし |
| 2026-12-25 | 書体があとから届いたときの測り直し（変更のときに気づいた・T461） | 文字の寸法を測る部品の 146 ストーリー × 390 / 1280px（292 通り）。幅の広い woff2 を止めたまま開き、入力欄に文字を入れてから届けて、届いたあとの姿と、窓の幅を動かして測り直させた姿を比べた。書体が使われたのは 286 通り、割り付けが変わったのは 253 通り。対照: `loadingdone` を聞けなくすると CodeDiffViewer・Terminal が鳴る。浮く面（Select など）は測っていない | **3 部品・31 通り**（ChatUI・PromptInput・SmartSearchInput。原因は共通の `useAutoResize` で、値と窓の大きさが変わったときしか測らない）。**書体より起きやすい形も同じ原因**: 窓はそのままで入れ物だけを 330px に狭めると、ChatUI の入力欄は高さ 54px のまま 88px 分の文字が隠れ、スクロールもできない | T466 |
| 2026-12-29 | 利用者の `aria-describedby` と `error` を両方渡したとき、片方が捨てられないか。あわせて、`error` を渡しても `aria-invalid` が真にならない入力欄（変更のときに気づいた・`CounterTextarea` の修正） | `FieldTemplate` を使う部品と、`Input` / `Textarea` を土台にする部品の 32（エラーを持たない `InlineEdit` を除く） | **15 部品**。エラー文が落ちる 10（`Input`・`Textarea`・`NumberInput`・`Combobox`・`DatePicker`・`TimePicker`・`ColorPicker`・`Mentions`・`Rating`・`SmartSearchInput`）、説明が落ちる 5（`Select`・`MultiSelect`・`TreeSelect`・`RichTextEditor`・`SignaturePad`）。`aria-invalid` は `SmartSearchInput`（`SignaturePad` と `Transfer` は、ロールが持てない）。CI の検査に昇格した（`field.consumers.test.tsx`。一覧に無い部品が増えると落ちる） | なし（その場で直した） |
| 2026-12-29 | 部品のどこからも付けていないクラスを、CSS が探している規則（変更のときに気づいた・`MultiSelect` と `Cascader` の `.active`）。あわせて逆向き（動的に組み立てた名前に、対応するクラスが無い） | 229 の `*.module.scss`・2,291 クラスを Sass で展開し、部品の参照と突き合わせた。`styles[variant]` のような動的な参照は、TypeScript の型から取りうる値を引いた。対照: 直す前の版で `MultiSelect`・`Cascader`・`CommandPalette` の `.active` を拾った | 不具合 2（`Autosave` の失敗が赤くならない＝T470、`base.scss` の混入＝T471）と、使われない規則（T472）。`color` のように型が広く、値を絞れない 112 クラスは判定していない | T470〜T472 |
| 2026-12-30 | `ReactNode` を受けると書いてあるのに、型が要素を拒む prop（変更のときに気づいた・`Alert` の `title`） | 公開している全部品の props を TypeScript に聞き、宣言に `ReactNode` を含む 852 件へ、要素を渡せるかを見た。対照: わざと誤った型を拾った | 5（`EmptyState`・`BentoGrid.Item` の `title`、`Badge`・`Chip`・`Tag` の `content`）。直して、`check:react-node-props` として `audit:lib` に入れた | T474（#1473） |
| 2026-12-30 | サーバー描画のあと、ブラウザの描画と食い違わないか（ハイドレーション） | 全 1,253 ストーリーを node で HTML にし（例外 0）、jsdom でハイドレーションした。サーバーは UTC、ブラウザは東京時間。**属性だけの違いは `onRecoverableError` に来ない**ので、`console.error` も見る。jsdom には `matchMedia` が無く、`useMediaQuery` は別に模擬して測った。Git Bash の `TZ=` は node に届かないので、`spawn` の `env` で渡す | 38 本。時計が進んだだけのもの・見本の側のもの・jsdom に機能が無いものを除くと、部品は 3（`Carousel`・`RelativeTime` の `title`・`Autosave` の時刻。`Autosave` は文字なので、描き直されて正しい時刻になる）。別に測った `useMediaQuery` も外れ | T478・T479 |
| 2026-12-30 | タイムゾーンを変えても、日付が変わらないか | 日付を持つ部品の単体テストを、UTC・ロサンゼルス・サンパウロの時間で流し、日付の文字列を読み書きする所を読んだ | テストは全部合格。`QueryBuilder` が 1 日ずれる | T480 |
| 2026-12-30 | 空や不正な値で落ちないか | 271 のストーリーのファイルごとに、先頭のストーリーの args を 1 つずつ、空の配列・空文字・`NaN`・0・-1 に替えて描いた（270 通り。描けない 1: `Watermark`） | 落ちるのは、不正な値そのもの（`Title` の `tag=""`、`OtpInput` の `length` が `NaN` か負）だけ。別に、読んで `RelativeTime` の `baseDate` が見つかった | T479 |
| 2026-12-30 | 似た部品の片方だけを直していないか（自動で消える部品） | `Toast` で直したタイマーの数え方（T393）が、`Snackbar` にもあるかを、寿命を測って比べた | `Snackbar` に 5 つの不具合。`Toast` にも、開き直せない不具合が 1 つ | #1493・T477 |
| 2026-12-30 | 過去に直した不具合が、似た部品に残っていないか | 10 月以降の `fix` の件名を並べ、数えられる形にして全部品を grep した: 数値の 0 がそのまま出る・日付を UTC で書き出す・窓の幅で state を作る・ブラウザの言語で書く・ホバーでだけ見せる・タイマーを止めない。当たりはコードを読んで確かめた。**見たのはこの 6 つの形だけ** | `ThreadList` の削除ボタン（タッチ端末で見えない）と、コピーのボタン 5 部品 | T482・T483 |
| 2026-12-30 | 過去に直した不具合が、似た部品に残っていないか（続き。別の 6 つの形） | `type` の無い `<button>`（全 1,253 ストーリーを jsdom で描き、`submit` のボタンを数えた）・`asChild` の子の `ref`・中の要素のキーを奪う `onKeyDown`（81 か所の一覧から怪しいものを読み、試験で確かめた）・最初の値しか見ない prop（`useState(prop)` の 117 か所）・state の更新関数の中の通知（6 か所）・`await` のあとの順番（19 か所）。**81 か所と 117 か所は一覧を目で絞ったので、測り切ってはいない** | 8 件: `Pagination` と `Carousel` がフォームを送信・`HoverCard` が開かない・`InteractiveArea` / `Table.Head` / `Carousel` がキーを奪う・`Pagination` の `pageSize`・`Video` の `fit`・`RichTextEditor` の画像の逆順・`JsonViewer` と `TreeView` の 2 回の通知。`type` は `check:button-type` にした | #1507・#1508・この行を足した PR |
| 2026-12-30 | 上の行の測り残し 2 つ（キーを奪う `onKeyDown`・最初の値しか見ない prop）を、全数で測る。あわせて、項目が減ったあとに Tab で入れるか（測っている途中で気づいた） | **prop**: ストーリーが渡している値を React の fiber から拾い、153 部品の prop 1,064 個を差し替えて、「あとから変えた表示」と「最初からその値の表示」を比べた（表示が変わるのは 873 個）。開く部品は開いた姿で、配列は減らして測った。**キー**: 1,253 ストーリーで、`onKeyDown` を持つ要素の中に入力欄を差し込み、12 のキーが `preventDefault` されるかを見た（742 か所・151 種）。**停止点**: 矢印で動ける 94 の組で、最後の項目へ移ってから 1 つに減らし、`tabindex="0"` が残るかを見た。対照: 直前に直した `Pagination`・`Video`・`Carousel`・`InteractiveArea` は当たらない。測り間違い 2 つ: fiber は `stateNode.current` から読む（古い側を読むと 100 部品が描けていないように見える）・`width` に無効な値を渡すと jsdom が無視して差に見える | 13 件。停止点が消える 4（`DataGrid`・`TreeView`・`ToggleGroup`・`Menu`）・あとから変えた値が効かない 6（`Carousel`・`RichTextEditor` の `placeholder`・`OtpInput`・`FloatButton`・`RangeSlider`・`Slider`）・キーを奪う 3（`TreeView`・`TreeDiagram`・`Stepper`）。**仕様のまま**: `JsonViewer` の `expandDepth`・`PivotTable` の開閉・`RichTextEditor` の `format`。**判断待ち**: `DataGrid` のセルの中の入力欄で、矢印がセルの移動に使われる | 3 本の PR で直した。試験は `tabStop` / `lateValues` / `nestedKeys` の `.consumers.test.tsx` |
| 2026-12-31 | 通読で見つけた 11 の形が、ほかの部品にも残っていないか | **ソース（313 ファイル）を構文木と grep で数え、当たったものを読んだ**: 失敗の状態・既定の配列と依存・登録の番号・cancel・`transitionend`・`onSubmit`・`localStorage`・inline の CSS 変数。**reset**: 値を持つ 31 部品で、変える → reset → もう一度同じ操作、の `onChange` を比べた。**フォーカス**: 901 ストーリーで見えているボタンを 1 つずつ（先頭 12 個まで）Enter で押した（921 回）。**透明な停止点**: 1,228 ストーリーで Tab を 14 回まで（停止 2,316）。読めなかったもの 0 | **4 部品**: `PasswordInput`（表示の切り替えで、アイコン名をキーにしたボタンが作り直され、フォーカスが body へ落ちる）・`Spoiler`（開いて始まった文を閉じると同じ）・`Carousel`（`touchcancel` のあと、タップだけで 1 枚送る）・`TreeView`（入れ子の `transitionend` を受ける。見た目だけ）。直した。**外したもの**: Alert / Notification の閉じるボタン（前後に停止点が無いストーリーだけで起きる。T392）、`Checkbox` / `Switch` / `Radio` の reset 直後の 1 回目に `onChange` が鳴らない（素の input でも同じ、React の挙動）、`ContextMenu` の `Open`（1 件だけ透明と読めたが、測り直すと不透明度は 1。並列の負荷で、開く動きの途中を読んだとみる）。先頭 13 個目以降のボタンと、開いた面の中のボタンは押していない |
| 2027-01-02 | プリセットに付いてこない色（変更のときに気づいた・`Link`） | `Components/` の 1,173 ストーリーに `data-wim-preset="bold"` を付け、light / dark で、`--wim-color-text-accent` を別の色に替えたときに色が動く要素を数えた（開けず 0） | light 52 ページ・dark 60 ページ。ストーリーが自分で accent を指定した 8、土曜の色 4、`JsonViewer` の数値の色を外すと、light で 39 ページ。`LineChart` の点の塗りは `--wim-color-primary-fill` で、これも青のまま。色のトークンはこの 2 つで全部（どちらにも当たらない青は、`Terminal` の文字色だけ） | T486 |
| 2027-01-02 | 狭い幅の切り替えが、中身の一部にしか効かない（変更のときに気づいた・`Table`） | 1,173 ストーリーを 390px で開いた。加えて、狭い幅で形が変わる 14 部品に受け取れる中身を全部入れた 17 通りを、一時的なストーリーで描いた。対照: 700px の箱 | はみ出しは 0。**ただし、絵を見ると文字が 1 文字幅に潰れていた 2**（`mobileCard` の `Table` の `caption`・`Gallery` の選択中の件数）と、題と説明の間が空かない 1（`Banner`）。**はみ出しの数では拾えない形**なので、「4 行以上で、1 行が平均 4 文字未満」を数える測り方を足し、1,173 ストーリーでも流した（0 件。この 2 つは拾う） | T487 |
| 2027-01-02 | 横並びで、文字の幅より縮む部品（変更のときに気づいた・`Badge`） | 1,173 ストーリーの要素 3,233 個を、幅 160px の flex に長い文と並べて複製し、文字が箱の外へ出るかを見た。わざと `min-width: 0` にしている入れ物（`Persona` など）と、複数の部品を並べた枠は外した | 5 部品（`Badge`・`Checkbox`・`Radio`・`ToggleGroup` の項目・`CommandPalette` の引き金）。原因は同じで、`min-width` を自分で持つため、flex の「中身より縮まない」が外れる | T487 |
| 2027-01-02 | 無効の透明度が二重に掛かる（変更のときに気づいた・`Checkbox`） | 1,173 ストーリーを、そのままと `disabled` を渡した姿で開き、根までの `opacity` を掛けた（無効の姿を持つのは 75 ページ）。無効の `Fieldset` に 12 部品を入れた姿も見た | 1（`Switch`。0.5 が二重で 0.25。無効の `Fieldset` の中では 0.3） | T488 |
| 2027-01-02 | 英語の直書き（変更のときに気づいた・`ScatterChart`） | 1,173 ストーリーを ja で開き、画面と `aria-*`・`title` などに出た英字から、ストーリーが渡した文字を引いた | 4 部品。`NodeGraph`・`InteractiveGraph`（React Flow の既定の「Zoom In」「Edge from 1 to 2」など）・`GanttChart`（名前の既定が「Gantt Chart」）・`ScheduleView`（読み上げ用の「Timed」）。Recharts の凡例の「… legend icon」は読み上げから隠れているので外した。`QueryBuilder` の AND / OR / NOT は演算子の名前なので外した | T489 |
| 2027-01-02 | 渡した `textAlign` が効かない（変更のときに気づいた・`TableHead`） | 1 行の文字を 1 つだけ持つ 2,333 個の要素に `text-align: center` を付け、文字の中心が動くかを見た | 1（`Label`。文字だけの部品で、`style` を受けるのに中央に寄らない）。ほかは、アイコンと文字を並べる部品か、`style` を受けない部品 | T490 |
| 2027-01-02 | 書体があとから届いたときの測り直し（変更のときに気づいた・グラフの縦軸） | 文字の寸法を測る部品と `Open` のストーリー、231 本。書体を止めて開いてから届けた姿と、はじめから届いている姿を比べた。書体が使われたのは 217、割り付けが変わったのは 178 | 1（`NodeGraph`。線の文字の地が、文字より最大 6px 狭いまま。React Flow が 1 度しか測らない）。`VoiceVisualizer` の差は、動く波形の時刻のずれ | T490 |
| 2027-01-02 | Tab で止まる要素に、役割と名前があるか（変更のときに気づいた・T496） | `Components/` の 1,177 ストーリーを ja で開き、フォーカスの当たる要素のべ 5,537 個の名前を Chrome の読み上げ用の木から取った。怪しいものは実際に Tab を押して止まり先を確かめた。**対照**: 直す前の NodeGraph で鳴る | 直したもの 4（`Tabs`・`TabNavigation`・`Table`・`Carousel`）。機械では決められず実機で聞いたもの 5（`ScrollArea`・`CodeDiffViewer`・`ContextMenu`・`HoverCard`・`TreeView`）のうち、`TreeView` だけ問題なし。**役割の無い要素は、中の文字が名前の代わりに読まれることがあり、木の上では「名前が無い」としか出ない** | T498・T499・T500 |
| 2027-01-02 | キーボードで開いた面に入れるか・動けるか・閉じて戻るか・中の項目に名前があるか・現れたことが伝わるか（T499） | 同じ 1,177 ストーリーの引き金を、Enter・↓・Shift+F10・フォーカスだけで開いた（253 回。うちメニュー・一覧・ダイアログ・吹き出しは 194 回。約 2 分）。**対照**: 直す前の `ContextMenu`（↓ で動かない）と `HoverCard`（何も伝わらない）で鳴る | 0。最初に怪しく出た 4 部品（`ModelSelector`・`Menubar`・`Cascader`・`TreeSelect`）は、1 手ずつ押すと正しく動いた（待ち時間と、絵が出たままのストーリーのせい）。入れ物に名前の無いもの 4（`Select`・`MultiSelect`・`TreeSelect`・`ContextMenu`）は直していない。**測っていないもの**: メニューの中のメニュー・ホバーでだけ出る面・印の無い引き金の 1 ストーリー 7 個目から | なし |

---

## リリース前

### 8. 公開物を**実物で**確かめる

リポジトリに置いてあることと、`npm` から取れることは別。

```bash
npm run build                        # ← 必須。npm pack はビルドしない
npm pack
tar -tzf wimui-*.tgz | head -30      # 入っているもの
tar -xzf wimui-*.tgz && ls package/  # NOTICE / dist / llms.txt
```

> 実例: 公開済み 0.15.0 の tarball を取ったら `NOTICE` が入っていなかった（T80）。「リポジトリにある」では確認になっていない。

> **`npm run build` を省くと、この検査は古い `dist` を測る。** `npm pack` はビルドを起こさない
> （ビルドを噛ませているのは `prepublishOnly` で、これは `npm publish` でしか走らない）。
> 0.18.0 の準備で実際に踏んだ: 素の `npm pack` で取った tarball には `dist/reset.css` が無く、
> その日に入れたトークンの変更も載っていなかった。**「入っていない」という結論のほうが誤りで**、
> ビルドを挟んだら両方あった。**欠落を報告する前に、まず自分が何を測ったかを疑うこと。**

**公開したあとは、リポジトリの pack ではなくレジストリの実物で測る。**

```bash
npm pack wimui@<version>              # ← レジストリから取る（ローカルの dist を一切見ない）
tar -tzf wimui-<version>.tgz | grep -v '^package/dist/'   # 同梱されたルートのファイル
# ローカルの build 済み dist と突き合わせる（出ている版 == 今の main か）
sha256sum dist/styles.css dist/reset.css dist/index.js dist/llms.txt
```

> 実例（2026-08-11、0.19.0）: **欠落なし。** `NOTICE` / `LICENSE` / `README.md` / `README.ja.md` と
> `dist/{styles.css,reset.css,llms.txt,llms-full.txt}` / `dist/locales/{en,ja,pt}` 12 本がすべてあり、
> `llms.txt` の版表記も `v0.19.0` で `package.json` と一致（1483 ファイル / 1.0 MB）。
> `npm run build` 後のローカルと上記 4 ファイルが**バイト一致**したので、出ている版が現在の main と
> 同じものであることまで確認できた。**この突き合わせをすると「実物にあるか」と「実物が最新か」を
> 1 回で見られる。**

> 実例（2026-08-18、0.24.0）: **欠落なし。** ルート同梱は `LICENSE` / `NOTICE` / `package.json` /
> `README.md` / `README.ja.md`、`dist/locales/{en,ja,pt}` は各 4 本。`llms.txt` の版表記は `v0.24.0` で
> `package.json` と一致（1490 ファイル / 1.04 MB）。`styles.css` / `reset.css` / `index.js` /
> `llms.txt` / `llms-full.txt` の **5 本すべてがローカル build とバイト一致**。
> **中身まで見た**: この版の主題である T208 の規則が、レジストリの `reset.css` に
> `h1,h2,h3,h4,h5,h6{line-height:var(--wim-line-height-snug)}` と
> `[lang=ja] h1,…{line-height:var(--wim-line-height-snug-jp)}` として実在する。
> **ファイル名の一致だけでは「その版の変更が入っているか」は分からない**ので、
> 版の主題にあたる 1 行を実物から grep するところまでやると 1 回で見終わる。
> なお `CHANGELOG.md` は同梱されない（0.19.0 の記録と同じで、退行ではない）。

### 8.5. 詰まっている Release ランが無いか

```bash
gh api "repos/takeshisakuma/wimui/actions/runs?status=waiting" \
  --jq '.workflow_runs[] | "\(.name)\t\(.created_at)\t\(.id)"'
```

**承認されないまま `waiting` で残ったランが 1 本あるだけで、以降のリリースが無音で止まる。**
`release.yml` の concurrency に `cancel-in-progress` が無いため、後続はジョブを 1 つも作らずに
`pending` で待つ ── チェックも通知も承認ボタンも出ない。

> 実例: 0.18.0 の準備で、**2026-08-08 の push で作られたランが 38 時間グループを占有していた**。
> `gh run list` では `pending` としか見えず「順番待ち」に読めるので、最初は承認待ちだと誤って報告した。
> `pending_deployments` が空だったことが手がかりになった。恒久対応は T116。
>
> 古いランをキャンセルするときは**承認しないこと**。承認するとその古いコミットに対して
> changesets が走る。

**失敗した Release ランも見る。** Version PR のマージと version ジョブがぶつかると
`cannot lock ref refs/heads/changeset-release/main` で落ちる（T170）。`recover-version`
ジョブが latest main を取り直して拾うが、ジョブ自体が消えている・checkout がトリガー SHA
のまま、だと **changeset が main に残ったまま Version PR が無い**状態になる。
`workflow_dispatch` で `release.yml` を流せば拾える。

```bash
gh run list --workflow=release.yml --limit 5
```

失敗のあとに open な「Version Packages」PR が無いかを見る:

```bash
gh pr list --head changeset-release/main
```

### 9. README / llms.txt の主張と `package.json` の一致

ガードがある。リリース前に手でも通す。

```bash
npm run check:readme && npm run check:examples && npm run check:llms && npm run check:sandbox-pin
```

**`check:llms` はリリース PR で必ず落ちる**（`llms.txt` が `package.json` の version を埋め込むため、`changeset version` の直後は必ず不一致）。手順は `RELEASING.md` を見ること。

---

## 四半期

### 10. Node の EOL と `engines`

下限は「**CI で検証している非 EOL の LTS**」に保つ。いまは `>=22.12.0`（T451 で 22.0 から。FullCalendar 7 が ESM だけで、CJS の `require` に require(esm) が要るため）。**次の見直しは Node 22 の EOL（2027-04-30）前**。

**`>=24` へ上げるときの段取り**: 公開物が Node 24 で動くことは、Tarball Smoke（`smoke.yml`）の bare / full を Node 22 と 24 の 2 本で流して先に確かめてある（2026-12-18 から）。上げる PR では、①`engines.node` を `>=24`（そのときの 24 の下限を見て決める）②全ワークフローの `node-version: 22` を 24 へ ③Smoke の行列から 22 を外す ④README（en / ja）の動作要件 ⑤changeset（利用者から見て破壊的変更なので major 扱いを人が決める）を 1 本で。Node 24 に付く npm は 11 なので、`release.yml` の「公開の直前に npm を上げる」手順が要らなくなるかも、その PR で確かめる。

**2026-09-29 の確認**: `engines` は `>=22.0.0`、CI は 25 か所とも Node 22。Node 22 の EOL は 2027-04-30（nodejs/Release の schedule.json）。Node 24 は 2026-10-20 に maintenance、Node 26 は 2026-10-28 に LTS。変更なし。

**2026-12-18 の確認**: `engines` は `>=22.12.0`、CI の `node-version` は 27 か所とも 22。Tarball Smoke の bare / full に Node 24 を足した（上の段取り）。下限はまだ上げない（Node 22 はサポート期間中）。

**2026-12-29 の確認**: 変更なし。`engines` は `>=22.12.0`、CI の `node-version` は、Smoke の行列（22 と 24）を除いて 25 か所とも 22。Node 22 の EOL は 2027-04-30 のまま（nodejs/Release の schedule.json）。次の四半期（2027-04-01 を含む週）は EOL の 1 か月前なので、**`>=24` へ上げる PR は、その回を待たずに 2027 年 3 月までに出す**。

### 11. GitHub Actions の runner image と actions の major

`ubuntu-26.04` の更新、`actions/*` の major。**これらを差し替える PR は `vrt.yml` / `a11y.yml` 自身を書き換える**ので、T92 で `paths` に自分自身を足してある（足す前は VRT も a11y も走らなかった）。

**`ubuntu-latest` の中身が変わる予告も見る**（actions/runner-images の issue に `ubuntu-latest` の移行予告が立つ）。描画を測るワークフロー（Playwright を使う 6 本）は `ubuntu-26.04` に固定してあり（T281。2026-09-30 に 24.04 から意図して移った ── 試しのランで VRT・a11y とも差分ゼロ）、**ほかは `ubuntu-latest` のまま**。固定した OS の廃止予告が出たら、1 本の PR で意図して移る（手順は T281）。

**2026-09-29 の実測**: actions は 6 種類とも最新の major（checkout v7 / setup-node v7 / upload-artifact v7 / download-artifact v8 / changesets v2 / actions-gh-pages v4）。runner の実体は ubuntu-24.04（イメージ 20260920.314）。**`ubuntu-latest` が 2026-10-19〜11-19 に 26.04 へ移る予告（#14748）を見つけ、描画を測る 6 本を固定した（T281）**。

**2026-12-29 の実測**: actions は 6 種類とも最新の major のまま（checkout v7 / setup-node v7 / upload-artifact v7 / download-artifact v8 / changesets v2 / actions-gh-pages v4）。`ubuntu-26.04` に固定したジョブが 12、`ubuntu-latest` が 16。runner-images の予告に、ubuntu-26.04 の廃止や `ubuntu-latest` の次の移行は無い（開いている Ubuntu の予告は、22.04 の廃止・NDK・.NET 9 の削除で、どれも使っていない）。

### 11-2. Playwright を上げたら、VRT の比較器がまだ生きているか確かめる（T238）

**発動条件は major ではなく「Playwright の版が動いたこと」。** minor でも同梱 Chromium はまたぐ ── #594（`1.62.1` → `1.63.0`）で **Chromium は `151.0.7922` → `153.0.8010`** と 2 版動き、textarea のリサイズグリップ（UA が描く部品）の描画が変わって dark のベースラインが 2 枚落ちた。**同梱ブラウザが変わる更新は、比較器の入口でもある。**

`vrt/vrt.spec.ts` は `_comparator: "ssim-cie94"` を指定している。**アンダースコア始まり＝非公開オプション**なので、Playwright を上げると**黙って無視され、既定の pixelmatch に戻る可能性がある**。戻ると `includeAA: false` の盲点も戻り、**細い記号やアイコンの消失が再び緑で通る**（#564 がそうだった）。

**「指定が残っている」ことでは確かめられない。** 効いているかは対照でしか分からない。

確かめ方（30 分ほど）:

1. 使い捨てブランチで `DataGrid.tsx` の `sortable={Boolean(col.sortable && onSortChange)}` を `sortable={col.sortable}` に戻す（#564 の 1 行）
2. `npm run build-storybook`
3. Windows なら `CI=1 npx playwright test vrt/vrt.spec.ts -g "DataGrid" --update-snapshots` を**先に main で**回して `-chromium-win32.png` を作り、両端を揃える（終わったら消す）
4. `CI=1 npx playwright test vrt/vrt.spec.ts -g "DataGrid"`

**期待: 20 件が落ちる**（変化した 10 ストーリー × 2 テーマ）。**32/32 緑なら比較器が効いていない。**

**実測の記録**（この対照を通した版だけを書く。通していない版は「不明」であって「大丈夫」ではない）:

| Playwright | 同梱 Chromium | 結果 |
|---|---|---|
| 1.62.1 | 151.0.7922.34 | 20 failed / 12 passed（T238 の起票時） |
| 1.63.0 | 153.0.8010.12 | **20 failed / 12 passed**（2026-09-12・#594 で実測。落ちた 10 ストーリーの内訳も一致） |
| 1.66.0 | 160.0.8195.19 | **24 failed / 12 passed**（2026-12-14・#1370 で実測。DataGrid のストーリーが 18 本に増えていて、変化したのは 12 本 × 2 テーマ。24 件とも画素の差で落ちた ── 例: Default は 75 px。静的確認も通った: `expect.js` の `_comparator` → `comparator` の写し替えと、`coreBundle.js` の `ssim-cie94`）。1.65.2（Chromium 159.0.8154.6）からの更新で、Kbd / CommandPalette / KeyboardShortcuts の `⌘` の字形と、DataGrid の右固定列の縁の 1px が変わった（fontsource 3 つも同じ PR で上がったが、woff2 は 1 バイトも変わっていない） |
| 1.66.1 | 161.0.8219.4 | **24 failed / 12 passed**（2026-12-29 に実測。版が動いたのは 12-23 の #1440 で、**そのときは対照を流していなかった**。落ちた 12 ストーリーは 24 件とも 75 px の差。同じビルドどうしは 36 / 36 で通る。静的確認も通った） |

**先に静的確認をしておくと、対照が空振りしたときの切り分けが早い**（ただし**これで代用はしない**）:

```bash
npm pack playwright@<版> --silent && tar xzf playwright-<版>.tgz --one-top-level=pwtest
grep -rn "_comparator" pwtest/package/lib/matchers/expect.js   # comparator への写し替えが残っているか
npm pack playwright-core@<版> --silent && tar xzf playwright-core-<版>.tgz
grep -rl "ssim-cie94" package/lib                              # 比較器そのものが同梱されているか
```

### 12. a11y 全量の再測定（T68）

同一コミットで複数回流し、赤の集合が一致するかを見る。**1 ラン 4 シャード × 約 9 分の CI 律速**なので、回数を増やす費用対効果は低い。2026-08-05 に 5 回流して 5 回とも緑だったが、**それは非決定性が消えた証明ではない**（起票時も赤は 1〜2 件で、緑を引くことはありうる）。

**同じ ref では並べて流せない。** `a11y.yml` の concurrency は `a11y-<ブランチ名>` で `cancel-in-progress: true` なので、同じブランチに続けて dispatch すると古いランが止められる。**同じコミットを指す別名のブランチを作り**（`git push origin <SHA>:refs/heads/maint/a11y-rerun-N`）、それぞれに dispatch すると並ぶ。終わったらブランチを消す。

**2026-09-29 の実測**: main の `41d7e02d`（#743・runner を ubuntu-24.04 に固定した直後）で **4 回流して 4 回とも緑**（main への push で起きたラン＋別名ブランチ 3 本）。赤の集合は空で一致。

**2026-12-29 の実測**: main の `6b220b1e4e`（#1450）で **4 回流して 4 回とも緑**（main への push で起きたラン＋別名ブランチ 3 本）。赤の集合は空で一致。

### 12-2. a11y の `incomplete` ラチェットを更新する（T205）

`vrt/a11y-incomplete.json` は「**axe が人に確かめろと言った指摘**（`incomplete`）のうち、見たうえで許しているもの」の一覧（rule × story × theme）。**増えても減っても CI が落ちる** ── 減ったときに落とすのは、直したのに許可が残り続ける状態（＝次に同じ指摘が出ても誰も気づかない）を防ぐため。

**更新は CI の dispatch でやる**（`gh workflow run a11y.yml -f update_incomplete=true --ref <branch>`）。ローカル（Windows / macOS）と CI（Linux）ではフォントもレンダリングも違うので、`color-contrast` の「重なりで判定不能」のような**レイアウト依存の incomplete は環境をまたぐと一致しない** ── VRT のスナップショットを `chromium-linux` だけで持っているのと同じ理由。ワークフローが 4 シャードで測り、断片を集めて畳み、`vrt/a11y-incomplete.json` をコミットバックする。**VRT の update と同じく、そのブランチへの push が全部終わってから最後に 1 回**。

ローカルで**中身を見る**とき（数え直し・仕分け）は同じ手順を手で踏める:

```bash
npm run build-storybook
CI=1 A11Y_INCOMPLETE_UPDATE=1 npx playwright test vrt/a11y.spec.ts   # 全量 2130 通りで約 20 分
npm run a11y:incomplete:update      # 断片 → ベースライン（増減を印字する）
npm run check:a11y-incomplete       # 形・理由・孤児
```

**ただしローカルで作ったベースラインをそのままコミットしない**（CI で落ちる可能性がある）。

- **部分実行（`--shard` / `--grep`）の断片から作らない。** 走らなかったストーリーの許可が丸ごと消え、次の CI が「消えた incomplete」で一斉に落ちる。`a11y:incomplete:update` は `storybook-static/index.json` の母数と突き合わせ、1 通りでも欠けていたら**書き込まずに落ちる**
- **新しいルールを許すときは `reasons` に「なぜ機械には判定できないのか」を書く。** 空だと `check:a11y-incomplete` が落ちる（＝「見たうえで許す」を機械側に置いてある）
- 直したときは、その許可を消して着地させる（update が減として印字する）
- **出たり出なかったりするルールは `unstable` に理由つきで入れる**（「今回は出なかった」を赤にしない。新しく出たほうは赤のまま）。いまは `frame-tested` の 1 つ ── 外部 iframe（Google Maps）が読み込めた回にだけ出るので、全量 2 回の測定で結果が割れた。**この判断は 1 回の測定では決められない。ただし update は、その回に 1 度も出なかったルールを `unstable` と `reasons` から消す**（`scripts/update-a11y-incomplete.js` の「使われていない理由を落とす」処理。iframe が読めなかった回は、`frame-tested` の免除が理由ごと消える）**ので、コミットバックを main と比べ、免除が消えていたら戻す**
- **原因がストーリー側の作りにあるときは `unstableStories`**（そのストーリーだけ、出る / 出ないの両方を許す）。いまは `Audio/PremiumFeatures` の 1 つ ── `demoDelay={2000}` + fadeIn で **2 秒後に中身が入れ替わる**ので、axe がどちら側を測るかが走行ごとに変わる（同じ Linux の 2 ラン間で light ⇄ 消滅を往復した）。**どちらの免除も「そのストーリーのどれかのテーマに載っているルール」に限る** ── 載っていないルールが出たら赤なので、新しい指摘は見落とさない

**2026-09-29 の実測**: main の `41d7e02d` を別名のブランチに出して update を dispatch した。**許可 251 → 250、増えたものは 0**。減った 1 件は `Audio/PremiumFeatures` の dark で、上の `unstableStories` のとおり出たり出なかったりするもの（同じ差分は #742 の update で既に main に入っていた）ので、PR にはしていない。**ルールごとの理由（`reasons`）と `unstable` / `unstableStories` は変わっていない。**

**2026-12-29 の実測**: main の `6b220b1e4e` を別名のブランチに出して update を dispatch した。差は、揺れると分かっている 2 件だけ ── `AspectRatio/Embed`（light）の `frame-tested` が消え（iframe が読めなかった回）、`Audio/PremiumFeatures` の dark の `color-contrast` が増えた（`unstableStories`）。直すものは無い。コミットバックは `frame-tested` の理由と `unstable` も消していたので、取り込まずにブランチごと捨てた。

### 12-3. 凍結した `color-contrast` を測り直す（T206）

**凍結は目視の代わりにならない。** `vrt/a11y-incomplete.json` に載っている `color-contrast` は「axe が背景色を決められなかった」だけで、**中身が真っ黒とは限らない**（実測で 1325 ノード中 496 が 4.5:1 を割っていた ＝ T212 / T213 / T214）。

```bash
npm run build-storybook
npx http-server@14 storybook-static -p 6006 -c-1 --silent   # 別ターミナル

npm run a11y:incomplete:measure -- --verify                 # **道具の確認を先に**（axe 本来の比と突き合わせる）
npm run a11y:incomplete:measure                             # 凍結分を全量（約 40 分 / 既定 4 並列）
npm run a11y:incomplete:measure -- --report tmp-a11y-measure/results.jsonl   # まとめ直すだけ
```

**測り方**: 対象の**文字だけ透明にして矩形を撮り**、実際に描かれている画素（最頻・最暗・最明）を地として**見本を 1 つ作り、判定は axe にさせる**。比は自分で計算しない（T108 ── 色計算を再実装したら本物と食い違った）。詳細と落とし穴は `scripts/measure-a11y-incomplete.mjs` の冒頭に書いてある。

- **`--verify` を飛ばさない。** axe が自力で測れているノードに同じ手順をかけて比が一致するかを見る。ずれたら結果を信用しない（0.5 を超えるずれ、または 1 件も突き合わせられないときは exit 1）
- **直したあとは「0 件」を信用しない。** `--inject-fg "rgb(215,215,215)"` で故意に文字色を潰し、light で落ちて **dark で落ちないこと**まで見る（明るい灰は暗い地では通る＝鳴ってはいけない経路で鳴らない確認）

**2026-09-29 の実測**（main の `639f4ce2` から build）: `--verify` は 3 ストーリー 78 ノードで **axe 本来の比と全件一致**。凍結分 222 通り（story × theme）・**1346 行 / 測れた 1344 / 測れず 2 / エラー 0**。面の大半を占める背景で割るのは **17 件**（2026-08-19 は 496 件）で、**どれも扱いが決まっているもの**:

| 件数 | 何か | 扱い |
|---|---|---|
| 14 | `LoadingOverlay` の幕の下の本文（`audit-feedbackfamily` / `audit-skeletonfamily` の 2 を含む。2.12〜2.44） | 2026-08-19 に「コントラストの契約を課さない」と決めて閉じた（`reasons.color-contrast`） |
| 2 | `Image / BlendingEffects` の中央ラベル（1.3） | **道具の既知の限界**。`mix-blend-mode: difference` を無視して `color` で見本を作る。T213 で画素の差分から測り直して 2.95 と分かっている |
| 1 | `Audio / PremiumFeatures` の時刻（3.4） | **既知の偽陽性**。`demoDelay={2000}` の入れ替わりの前を測っている。T213 で 3 秒後の実画素が 8.13 と確かめてある |

**BlendingEffects と Audio は今回は測り直していない**（前回の結論を当てはめた）。数字は前回と違う（Audio は 1.06 → 3.4）── 入れ替わりの途中を測ったと見ているが、確かめてはいない。決まらない理由は nonBmp 112 / equalRatio 30（覆われている文字。SwipeAction の隠れたラベルなど）。

**2026-12-29 の実測**（main の `6b220b1e4e` から build）: `--verify` は 78 ノードで、ずれ 0（一致 56・丸めの誤差 22）。凍結分 225 通り・**1558 行 / 測れた 1556 / 測れず 2 / エラー 0**。面の大半を占める背景で割るのは **46 件**で、直すものは 1 件（T468）。

| 件数 | 何か | 扱い |
|---|---|---|
| 29 | `Patterns / Captions` の `Discard Take` と `Jump Palette` の、開いたダイアログの後ろの本文（1.84〜2.88） | 今回増えた分。どちらもダイアログ（`aria-modal="true"`）が開いている間だけの絵で、地は 50% の幕（`rgb(127,127,127)`）。`LoadingOverlay` の幕の下と同じに扱う |
| 14 | `LoadingOverlay` の幕の下の本文（`audit-feedbackfamily` / `audit-skeletonfamily` の 2 を含む。2.02〜2.44） | 前回と同じ（契約を課さない） |
| 1 | `LoadingOverlay / BackdropVariants` の見出し「Light Backdrop」（light で 1.01） | **幕のせいではない**。作例が、白に近い面に `--wim-color-text-on-primary`（白）の文字を置いている。T468 に起票した。前回の表に無かった理由は確かめていない |
| 2 | `Image / BlendingEffects` の中央ラベル（1.3） | 前回と同じ（道具の既知の限界） |

前回の `Audio / PremiumFeatures` の 1 件は、今回は出なかった（入れ替わりのどちら側を測るかで変わる）。決まらない理由は nonBmp 112 / equalRatio 37。

- **覆われている文字は測れない。** 拾える画素は覆っている側の色になる（`SwipeAction` の隠れたラベルは白 on 白＝ `equalRatio`）。出ている状態のストーリーが要る
- **Storybook のキャンバス地（`#dcdcdc` / `#1e1e1e`。`surface-app`）は製品のサーフェストークン（`#fff` / `#393939`）と違う。** 4.5 の境界付近はトークンの地で測り直す（画素の丸めで ±0.07 動く）
- CI には載せていない。**ラチェット（12-2）が「増減」を見張り、この道具は「中身」を見る**という分担

### 12-4. 強制カラーでフォーカス表示が出るかを測り直す

**書き方のガードは実物の代わりにならない。** `check:focus-indicator` の focus-forced-colors は「影だけでフォーカスを示して outline が無い」ブロックを落とすが、親が切り取る・外部ライブラリの規則が勝つ・JS が付ける属性で出し分ける、はコードから決められない。Windows のハイコントラストなどの強制カラー（forced-colors）では box-shadow が描かれないので、実物で Tab を当てて測る。

```bash
npm run build-storybook
npx http-server@14 storybook-static -p 6006 -c-1 --silent   # 別ターミナル

npm run measure:focus-forced-colors                          # Components を全量（通常 → 強制カラー。合わせて 20〜25 分 / 6 並列）
npm run measure:focus-forced-colors -- --only tabs           # ストーリー ID の部分一致で絞る
npm run measure:focus-forced-colors -- --scope Patterns/ --out tmp-focus-forced-colors-patterns   # 合成画面（58 ストーリーで 2 分ほど）
npm run measure:focus-forced-colors -- --report tmp-focus-forced-colors   # まとめ直すだけ
```

**測り方**: 各ストーリーで Tab を最大 8 回（ポップアップを持つ要素は最初の 1 つだけ開く）。停止点ごとに、フォーカス中と `blur()` 後の画素と computed style を比べ、通常の表示と強制カラー（Playwright の `forcedColors: "active"`）を突き合わせる。強制カラーで **outline の線種が none 以外に変わること**が合格。`nothing`（画素差 0）/ `weak`（周長に満たない差）が 1 つでもあれば exit 1。

- **「停止点 0 のストーリー数」を先に見る。** 描画前に Tab を押すと 0 件になる（T270 で 86% が 0 件になった）。前回から大きく増えたら、結果ではなく測り方を疑う
- **画素差 > 0 を「見える」と数えない。** 強制カラーでは `caret-color: transparent` が効かず、入力欄は文字カーソルの分だけ差が出る。1px の枠の色が Highlight に変わるだけの差も出る（模擬パレットでは黒 → 濃い紫で、ほぼ見分けられない）
- **直したあとは「0 件」を信用しない。** 修正前の結果を同じ集計に通して落ちることを確かめてある（下の実測）。道具を変えたら、`outline: none` ＋ `box-shadow` を故意に戻した部品を `--only` で測って `nothing` と出ることを見る

**2026-10-03 の実測**（Components 1063 ストーリー・**停止点 1499 / 停止点 0 のストーリー 424 / エラー 0 / 突き合わせ漏れ 0**。修正前後で同じ）:

| | outline | nothing | weak | other-visible | 測れず |
|---|---|---|---|---|---|
| 修正前（main の `bb91106416`） | 1054 | 246 | 115 | 84 | 0 |
| 修正後 | 1482 | 0 | 0 | 16 | 1 |

- 修正前に消えていたのは、`outline: none` にして影（`--wim-shadow-focus` / `-ring` / 内側の影）や背景だけで示していた部品（Pagination 49 / Select・Cascader などの入力枠 22 / Link 18 / GanttChart 17 / Accordion 14 / Banner 10 ほか）。`weak` は入力欄の文字カーソル 90・ScheduleView 20・Tabs の下線の色 3 ほか
- 直し方は `src/styles/_focus-mixins.scss` の `forced-colors-outline`（透明の outline。規則は `docs/rules/css.md`）。通常の表示は変わらない ── 透明の outline の有無で画素を直に比べて、Link / Input / Textarea は差 0、OtpInput は 8 画素が 1 階調（207 と 208）
- **`other-visible` の 16 は NodeGraph / InteractiveGraph**（SVG の線の色と太さが変わる）。強制カラーでも見えているので落とさない。**測れずの 1 は AspectRatio の iframe**（中身が別の文書）
- **ScheduleView のボタンは FullCalendar のもの**で、ライブラリ側が `.fc .fc-button:focus { outline: 0; box-shadow }` と書いている。ガードは自分の SCSS しか見ないので、外部ライブラリを包む部品はこの道具でしか見つからない。通常の表示のフォーカスが FullCalendar の灰色の輪のままなのは今回触っていない
- **届いていない範囲**: 閉じたポップアップの中（最初の 1 つを開いた分だけ）。CommandPalette の検索欄はここに当たり、ガード側（入れ子のブロックを見る規則）で見つけた。全量は Chromium の模擬で測った（実機は `--system` で一部だけ）。Patterns のストーリーは対象外
- **実機のパレットで測るときは `--system`**（2026-10-04）。OS のコントラスト テーマを適用した状態で `npm run measure:focus-forced-colors -- --system --only <ID の一部>` を流すと、模擬ではなく OS の設定のまま測る（ウィンドウが開く。画面を出さないモードは OS の強制カラーに従わない）。模擬と実機は色が違い、**模擬では気づけない欠陥があった** ── 入力欄は外枠の `:focus-within` に outline を出すが、色を任せると本文の色（白）になり、枠と同じ色の線が足されるだけだった（フォーカスした要素そのものの outline は強調色になる）。mixin が `outline-color: Highlight` を名指しするようにして直した。**この道具の合否は線種しか見ていない**ので、色は画像で確かめること
- **Patterns も測った**（2026-10-04・T296。`--scope Patterns/`）。58 ストーリー・**停止点 230 / 停止点 0 のストーリー 4 / エラー 0 / 突き合わせ漏れ 0**。230 の停止点は通常も強制カラーも全部 outline で、消える・弱い停止点は 0。停止点 0 の 4 つ（`patterns-marketing--testimonial` / `--feature-section` / `--comparison-table`、`patterns-roastery--default`）は、Tab で届く要素が実際に 0 個の画面（対照の `patterns-hiring--default` は 38 個で、同じ数え方で Tab が届く）。Components と同じく、Tab は最大 8 回・閉じたポップアップは最初の 1 つだけなので、画面の奥の停止点は測っていない
- **2026-12-29 の実測**（main の `6b220b1e4e`）: Components 1,161 ストーリー・停止点 1550・停止点 0 のストーリー 454・エラー 0・突き合わせ漏れ 0。outline 1528・other-visible 17・測れず 1（AspectRatio の iframe）・**nothing 4**。Patterns は 58 ストーリー・停止点 244 が全部 outline（停止点 0 のストーリーは 5）。nothing の 4 を画素と SCSS で調べた: **本物は 2** ── ChatUI のツール呼び出しのボタン（`ToolCalls`・`ToolCallStates`）で、`forced-colors-outline` の直後の `outline: none` が打ち消している（T469）。**測り間違いが 2** ── `Card` の `LinkCard`。輪はリンクではなく、カード全体に広げた `::after` に描く作りで、道具はリンクの矩形しか見ない（ページ全体で比べると、強制カラーでも 1,657 画素変わる）。other-visible は NodeGraph 14・InteractiveGraph 2 が前回と同じ、残りの 1 つは CalendarHeatmap のセル（outline は `Highlight` の実線で出ている）
- CI には載せていない（全量で 20 分強）。**ガードが「書き方」を見張り、この道具は「実物」を見る**という分担

### 12-5. 強制カラーで、選択・オンの状態と背景だけの図形が見えるかを測り直す

12-4 はフォーカス表示、こちらは**状態と図形**。強制カラーでは `background-color` が地の色に置き換わるので、背景の色だけで示した「選択中」「オン」と、背景の色だけで描いた図形（軌道・値・点・線）は消える（T391）。書き方のガードは無い ── 「背景だけで状態を示している」は、SCSS からは決められない（下に敷いた別の要素が面を持つ・文字の色も変わる）。**実物を測るこの道具だけが見張り。**

```bash
npm run build-storybook
npx http-server@14 storybook-static -p 6006 -c-1 --silent   # 別ターミナル

npm run measure:forced-colors-state                          # Components を全量（state → shapes。合わせて 10〜15 分 / 6 並列）
npm run measure:forced-colors-state -- --only switch         # ストーリー ID の部分一致で絞る
npm run measure:forced-colors-state -- --part state --shots  # 片方だけ・前後の画像も残す
npm run measure:forced-colors-state -- --report              # 取り直さず、前回の結果を集計し直す
npm run measure:forced-colors-state -- --selftest            # 対照を注入して、区分が合うかを確かめる
```

**測り方**: state は、選択の印（`aria-selected` / `aria-checked` / `aria-pressed` / `aria-current`・`input:checked`）を持つ要素の矩形を撮り、選択をほかへ移して（ほかを押しても外れなければ、自分を押して切り替えて）撮り直し、画素の差を通常の表示と強制カラーで比べる。shapes は、通常の表示で「文字も枠も持たず、背景の色が地と違う要素」に印を付け、強制カラーで地と同じ色になったかを見る。

- **先に `--selftest` を流す。** 背景だけで選択を示すタブが lost、下線でも示すタブが visible、背景だけの図形が lost、透明の枠つきと `forced-color-adjust: none` が残る、絵そのもの（img）と素の range は図形に数えない、`appearance: none` で背景だけにしたチェックは lost、の 8 つが合うこと。道具を変えたら必ず
- **「印を持つストーリー数」と unmoved を先に見る。** 描画前に探すと 0 件になる。unmoved は「押しても状態が変わらなかった」で、測れていない ── 現在のページ・今日の日付のように、動かせない印が大半（2026-11-15 は 33）
- **合否は画素で決める。** computed style が違っていても、画素が同じなら見えていない（Radio の点は、不透明度が変わるのに、地の色で描かれていた）
- **lost と weak の境目は、回によって動く。** CodeDiffViewer / JsonDiffViewer の表示切替は、同じビルドで 0 画素の回と 28 画素の回があった（通常は 868 画素）。**lost と weak を足した数で前回と比べる**。weak も直す候補として読む
- **直したあとは「0 件」を信用しない。** 直す前のビルドを同じ道具に通して、lost と出ることを確かめてある（下の実測）
- 測っていないもの: 閉じたポップアップの中（開いた姿のストーリーの分だけ）・疑似要素だけで描いた図形（Slider のつまみなど）・SVG・グラフ・実機のパレット（模擬とは色が違う）

**2026-11-15 の実測**（Components 1,117 ストーリー・印を持つストーリー 121・124 組・エラー 0。直す前後で同じ）:

| | state: lost | weak | visible | unmoved | shapes: lost / 図形 |
|---|---|---|---|---|---|
| 直す前（main の `57f8d6b9`） | 48 | 19 | 24 | 33 | 307 / 313 |
| Switch・Radio・SegmentedControl を直したあと | 31 | 19 | 41 | 33 | 302 / 313 |
| 2 本目（ToggleGroup・TabNavigation・ThemeToggle・Toolbar と、スライダーの mixin）のあと | 24 | 15 | 52 | 33 | 288 / 313 |
| 3 本目（選択を項目の面・枠で示す部品。下の一覧）のあと | 0 | 5 | 86 | 33 | 280 / 313 |
| 4 本目（背景だけの図形。下の一覧）のあと | 未測定 | 未測定 | 未測定 | 未測定 | 3 / 313 |
| 残った 3 個のあと（2026-11-16。下） | 未測定 | 未測定 | 未測定 | 未測定 | 0 / 311 |
| ScheduleView のあと（2026-11-16。state を全量で取り直した） | 0 | 0 | 91 | 33 | 未測定（ScheduleView に図形は無い） |

- 直ったのは 19 組: Switch 1・SwitchGroup 3・RadioGroup 6・SegmentedControl 7・QueryBuilder の中の SegmentedControl 2。RadioGroup のカード型の 2 は weak に入った（通常はカードの面も変わるので差が大きく、強制カラーでは点の 60 画素だけ ── 点は見えている）
- **2 本目で直ったのは 11 組**: ToggleGroup 5・ThemeToggle 3・TabNavigation 2・Toolbar 1（lost + weak は 50 → 39）。スライダーと下線の mixin（`src/styles/_indicator-mixins.scss`）が Highlight で塗るようにしたので、下の「残り」のうち ToggleGroup・ThemeToggle・TabNavigation・Toolbar は済み。**Tabs の縦並びは lost のまま**（下線は塗られるが、縦の姿では差が 0 画素 ── 未調査）
- **3 本目で直ったのは 34 組**（lost + weak は 39 → 5。組 124・エラー 0・unmoved 33 は 2 本目と同じ）。選択を項目そのものの面か枠で示している部品: Tabs の縦並び（下線はリストの右端にあって項目の矩形に掛からない。透明の右枠は全項目に色が付く）・Pagination（DataGrid の中も）・Calendar の日と月年・範囲の中の日・TreeView・Carousel の点・ThreadList・TreeDiagram・AIResponseFeedback・Reaction・CodeDiffViewer / JsonDiffViewer の表示切替・Radio と Checkbox のカード。**残る weak は ScheduleView の 5 だけ**（FullCalendar のボタン。通常は 1,200〜2,000 画素、強制カラーは 2 画素）。shapes は Carousel の点が減って 280（lost を持つ部品は 22）
- **4 本目で直したのは図形**（state は取り直していない。ScheduleView の weak 5 は 3 本目のまま）。shapes の lost は 280 → 3（図形 313・ストーリー 1,117・エラー 0。lost を持つ部品は 22 → 3）。直したのは AgentStatus・Anchor・BottomSheet のつまみ・CalendarHeatmap・GanttChart・HamburgerMenu・ImageCompare の仕切り・Indicator・Loader（LoadingOverlay の印も同じクラス）・Presence・Progress・RangeSlider・Slider の値・StreamingText・ThoughtProcess・ThreadList の未読点・Timeline・UsageMeter。**残る 3 個はストーリーが置いた飾り**: AppShell の `appshell-modern-brand__mark`、Image の glassmorphism が img に足したガラス面、ImageCompare の controlled が置いた素の range。BentoGrid に出ていたバー 2 本は Progress で、Progress を塗ると消えた。**戻すと鳴る**: CalendarHeatmap の強制カラーの規則だけ外して測り直すと、セル 80 が lost に戻った。規則は戻してからコミットした
- **残った 3 個（2026-11-16）**: 強制カラーの画素で見ると、消えていたのは 1 個だけだった。AppShell の印は 1 色（地の色）だけになっていた ── ストーリーの CSS に強制カラーの規則を足した。Image の img は写真がそのまま描かれ（色 4 万種）、素の range は軌道とつまみがシステムの色で描かれていた ── どちらも道具の数え間違いで、絵そのもの（`img` / `canvas` / `video`）と、ブラウザが描くコントロール（`appearance` が `none` でない range・checkbox・radio・progress・meter）を図形に数えないようにした。全量で 0 / 311。前回との差は、この 2 個が数えられなくなっただけ（ストーリーとクラスの組で突き合わせた）
- **ScheduleView の表示切替（2026-11-16）**: weak 5 → visible 5。強制カラーでの画素の差は 2 → 1,254〜2,045（通常の表示は 1,254〜2,048）。FullCalendar のボタンで、表示中のビューを `Highlight` / `HighlightText` で塗った。フォーカスは `measure:focus-forced-colors -- --only scheduleview` で、消える・弱い停止点 0 / 37。そのあと state を全量で取り直した: 組 124・エラー 0・lost 0・weak 0・visible 91・unmoved 33（3 本目のあとは weak 5・visible 86。unmoved は同じ）
- **実機のコントラスト テーマ（2026-11-16・ユーザー）**: Switch・Radio・Progress を Windows のコントラスト テーマで見て、形・状態・フォーカスの輪・Space での切り替えとも問題なし
- **残り**（1 本目の時点の lost）: Carousel の点 6・ToggleGroup 5・CodeDiffViewer と JsonDiffViewer の表示切替（lost 4・weak 8 を合わせて 12）・ThemeToggle 3・Pagination 2（DataGrid の中も 2）・TabNavigation 2・Tabs 1・Calendar 1・AIResponseFeedback 1・ThreadList 1・Toolbar 1・TreeDiagram 1・TreeView 1。weak: ScheduleView 5・RangeCalendar 2・CheckboxGroup 1・Reaction 1
- **shapes の残り 302**: Loader 61・CalendarHeatmap 80・Timeline 22・Progress 20・GanttChart 17・UsageMeter 16・ThoughtProcess 11 ほか 27 部品（T391 に一覧）
- **2026-12-29 の実測**（main の `6b220b1e4e`。`--selftest` は合格）: Components 1,161 ストーリー・印を持つストーリー 129・組 138・エラー 0。state は **lost 0・weak 0**・visible 92・unmoved 46。shapes は図形 303 で **lost 0**。unmoved は 33 → 46。前回の `state.json` と突き合わせると、増えた 13 はどれも前回には無かった印（FullCalendar 7 の今日の日付 5・PageHeader のパンくず 3・Sidebar 3・AppShell 1・TabNavigation の `Alignments` 1）で、**前回は測れたのに測れなくなったものは 0**。FullCalendar 7 に替わった ScheduleView の表示切替も visible（1,200〜1,890 画素）
- 直し方は `docs/rules/css.md` の「強制カラーで、状態と図形を消さない」
- CI には載せていない（全量で 10 分強・lost と weak の境目が揺れる）。四半期に 12-4 と続けて流す


### 13. VRT スナップショットの衛生

```bash
ls vrt/vrt.spec.ts-snapshots/*.png | wc -l
ls vrt/vrt.spec.ts-snapshots/ | sed 's/.*-\(chromium-[a-z0-9]*\)\.png/\1/' | sort | uniq -c
ls vrt/vrt.spec.ts-snapshots/ | grep -c '^light-'; ls vrt/vrt.spec.ts-snapshots/ | grep -c '^dark-'
```

**2026-12-29 時点**: 2366 枚すべて `chromium-linux`、light 1183 / dark 1183 で対称。`check:vrt-orphans` は孤児 0（index のストーリー 1244 件と照合）。

**2026-09-29 時点**: 2082 枚すべて `chromium-linux`、light 1041 / dark 1041 で名前も対称。`check:vrt-orphans` は孤児 0（index のストーリー 1099 件と照合）。

**2026-08-07 時点**: 1990 枚すべて `chromium-linux`、light 995 / dark 995 で対称。かつては CI 未使用の `chromium-win32` が 2,942 枚、削除済みストーリーの orphan が 80 枚あった（T11）。

### 14. 部品を**並べて**見る（Audit のストーリー・人の目）

**不揃いは、1 つずつ見ても気づけず、並べると気づく。** `stories/Audit/` に、部品族ごとに並べた画面が 21 枚ある（Input / Selection / Button / Overlay / Feedback / Navigation ほか）。四半期に 1 回、light と dark で開いて見る。

- **見るのは人**（ユーザー）。エージェントは「問題なし」と報告しない（`AGENTS.md`「委任時の 2 つの約束」の 2）。エージェントが添えるのは、前回から見た目が変わった部品の一覧（その四半期にベースラインが動いた部品）と、隔週の 7-4 で外れが出た部品族
- 気づいた不揃いは、**直す**（起票）か **揃えない**（`DESIGN.md` の「揃えていない差（意図したもの）」に理由つきで足す）かを決める。どちらにも書かないと、次の点検で同じ指摘が上がる
- Audit の画面は VRT から外してある（`vrt/vrt.spec.ts` の除外。ページが大きくジッタが累積するため）。**絵の変化は CI では分からない**ので、この項目でしか見られない

**2026-12-29 の確認**: ユーザーが見て、不揃いは無し。

### 15. 他のライブラリの部品一覧と突き合わせる

**「無い」のか「名前が違って見つからない」のかは、並べないと分からない。** 外から来た人と AI は、他所の語彙で探す。見つからなければ「無い」と判断して自作に進む（T46 で、穴の大半は名前の違いだった）。

やること:

1. 主要なライブラリの部品一覧を取る。**一覧は記憶で書かない** ── `llms.txt` を置いているものは、そこから取れる（2026-10-10 に取れたもの: `https://ant.design/llms.txt` / `https://mantine.dev/llms.txt` / `https://ui.shadcn.com/llms.txt` / `https://mui.com/material-ui/llms.txt`。Chakra UI と React Aria は、この形では一覧を取れなかった）
2. `src/data/components.json` の `name` と `aliases`、`src/data/not-planned.json`、下の「需要待ちの一覧」に当たらない名前だけを残す
3. 残った名前を、**ソースで不在を確かめてから** 4 つに分ける。名前で探して無くても、別の部品の prop や内側に在ることがある（`aria-pressed` は `ToggleGroup` の内側に、素の `<select>` は `Pagination` の内側に在った）

| 分け先 | 当てはまるもの | 書く場所 |
|---|---|---|
| **別名** | 同じものが別の名前で在る | `components.json` の `aliases`（他所では別の意味を持つ語は `disambiguation`）。`check:aliases` が衝突を見る |
| **採らない** | あっても入れない（演出系など） | `not-planned.json`（理由と代わりを書く） |
| **候補** | 無くて、足す価値がある | `IMPROVEMENTS.md` に起票（**足すかどうかはユーザーが決める**） |
| **需要待ち** | 無いが、困った人がまだいない | 下の「需要待ちの一覧」に足す（起票しない。要る画面か要望が出たら起票する） |

**4 つのどれかに書くこと。** どこにも書かないと、次の回に同じ名前がまた上がる。

> **2026-10-10 の実測**: 4 ライブラリの一覧と突き合わせた。**別名**を 7 部品に足した（`Combobox` に Autocomplete、`OtpInput` に Pin Input / Input OTP、`Toast` に Message / Sonner、`Stats` に Statistic、`Splitter` に Resizable、`FileUpload` に Upload、`TabBar` に Bottom Navigation）。**候補**として挙がったのは、DateTimePicker / MonthPicker / YearPicker、`Dialog` の `role="alertdialog"`、選べるカード（RadioCard / CheckboxCard）、NativeSelect、単体の Toggle、単体の Collapsible、OverflowList、NavigationMenu、棒と線の複合チャート、RTL（`.scss` の物理方向 171 か所・論理プロパティ 20 か所）。**起票したのは `Dialog` の `alertdialog` だけ**（T327。新しい部品ではなく a11y の不足で、prop 1 つで済む）。**残りは「需要待ち」と決めた**（2026-10-10・ユーザー判断）── 根拠が「他所にある」だけで、使う人が困ったという事実がまだ無い。部品を 1 つ足すと、VRT・a11y・3 言語の docs・サイズ予算が乗り続ける。
>
> **2026-11-18 の実測（Fluent UI）**: `gh api` で Fluent UI v9 の公開の入口（`packages/react-components/react-components/library/src/index.ts`）から値として出している部品の名前を拾い（201。プレビューの Calendar / DatePicker / TimePicker / RangeSlider / MenuGrid を含む）、名前・別名・採らない・需要待ちに当たらない 157 のうち、部位（`AccordionHeader`・`DialogSurface` など）を除いた約 30 を分けた。**別名**を 18 部品に足した（`Alert` に Message Bar、`SearchInput` に Search Box、`Progress` に Progress Bar、`HamburgerMenu` に Hamburger、`Toast` に Toaster、`MultiSelect` に Tag Picker、`ColorPicker` に Swatch Picker、`Tour` に Teaching Popover / Coach Mark、`Rating` に Rating Display、`TreeView` に Tree / Flat Tree、`Tabs` に Tab List、`OverflowList` に Overflow、`FieldTemplate` に Field、`Popover` に Info Label / Info Button、`Drawer` に Overlay Drawer、`Dropdown` に Menu Button、`Tag` に Interaction Tag、`Sidebar` に Nav Drawer）。**候補**は Persona（T414）。**需要待ち**に 9 つ。AriaLiveAnnouncer は hook の `useAnnounce` が同じ役なので書かない。次は Blueprint・Chakra / Ark UI
>
> **2026-11-19 の実測（Carbon）**: `gh api repos/carbon-design-system/carbon/contents/packages/react/src/components` のディレクトリ 147 から、道具（ClassPrefix・FeatureFlags・Theme など）・部位（AccordionItem・ListBox・SkeletonText など）・別色のボタン（Primary / Secondary / DangerButton）を除いた 113 を通した。名前・別名・採らない・需要待ちに当たったのは 42。残り 71 のうち、**別名**を 31 部品に 35 語足した（`CodeBlock` に Code Snippet、`SegmentedControl` に Content Switcher、`DataGrid` に Data Table、`Stepper` に Progress Indicator、`Drawer` に Side Panel、`Card` に Tile、`AppShell` に UI Shell、`Popover` に Toggletip、`Spinner` に Inline Loading / Loading、`List` に Contained / Ordered / Unordered List など）。**候補**は PageHeader（T415）と AILabel（T416）。**需要待ち**に 12 個。Fluid の入力欄は需要待ちに既にある。HideAtBreakpoint は hook の `useBreakpoint` が同じ役なので書かない
>
> **2026-11-20 の実測（Blueprint）**: `gh api` で core（`packages/core/src/components/index.ts` と hotkeys）・datetime・select・table の入口から、値として出している名前を拾った（149）。機械の照合で名前・別名・採らない・需要待ちに当たったのは 52（OL・Pre・MenuItem は需要待ちの文字列に部分一致しただけで、HTML の包みと部位）。残り 97 から、部位（DialogBody・Tab・NavbarGroup・表の Cell / ColumnHeaderCell など）・HTML の包み（H1〜H6・UL）・旧版と次版（Overlay2・Toast2・PanelStack2・PopoverNext・Table2・IconNext・EditableCell2）・道具と列挙（Utils・RenderMode・QueryList など）を除いた 26 を分けた。**別名**を 15 部品に 15 語足した（`Alert` に Callout、`EmptyState` に Non-Ideal State、`CommandPalette` に Omnibar、`Combobox` に Suggest、`InputGroup` に Control Group、`KeyboardShortcuts` に Hotkeys、`LinkButton` に Anchor Button、`OverlayBase` に Overlay など）。**同じ名前で中身が入れ替わっている組があった** ── Blueprint の DatePicker / DateRangePicker はその場に出す暦の面（WIM の `Calendar` / `RangeCalendar`）で、WIM の `DatePicker` / `DateRangePicker` は Blueprint の DateInput / DateRangeInput に当たる。名前では当たるので照合をすり抜けた。2 部品に `disambiguation` を書き、別名に Date Input / Date Range Input を足した（`Alert` にも、Fluent UI v8 の Callout は `Popover` だと書いた）。**候補**は無し。**需要待ち**に 7 個。HTMLSelect・Collapse・SwitchCard・Section は、需要待ちに既にある NativeSelect・単体の Collapsible・RadioCard / CheckboxCard に当たる（Section は題付きの `Card` で、畳むところだけが Collapsible）。**次の回への申し送り**: 名前で当たった組も、中身が同じかを見る（今回の DatePicker のように、照合は名前しか見ない）
>
> **2026-11-20 の実測（Chakra UI・Ark UI）**: `gh api repos/chakra-ui/chakra-ui/contents/packages/react/src/components`（120）と `repos/chakra-ui/ark/contents/packages/react/src/components`（69）のディレクトリ名を合わせた 130 を通した。機械の照合で当たったのは 94（Em・For・Format・Locale・Float は需要待ちの文字列に部分一致しただけで、道具）。残り 36 のうち、**別名**を 15 部品に 15 語足した（`CopyButton` に Clipboard、`CommandPalette` に Command、`DescriptionList` に Data List、`InlineEdit` に Editable、`Title` に Heading、`JsonViewer` に JSON Tree View、`Highlight` に Mark、`ProgressRing` に Progress Circle、`Rating` に Rating Group、`SegmentedControl` に Segment Group、`Stepper` に Steps、`TagInput` に Tags Input、`Countdown` に Timer、`Anchor` に TOC、`Group` に Wrap）。**前回の申し送りどおり、名前で当たった組の中身も見た**。入れ替わっていたのは 2 組: Ark / Chakra の Presence は出入りのアニメーションの道具（WIM の `Transition`）で、WIM の `Presence` は在席の印。Radix・shadcn・Ark の Toggle は押したままになるボタン（`aria-pressed`）で、WIM では `Switch` の別名になっている。2 部品に `disambiguation` を書いた。もう 1 つ、ColorSwatch は文書用の `colorSwatch`（公開していない）に名前で当たっただけだった。**候補**は 1 つ（T418 skip link）。**需要待ち**に 3 個。FloatingPanel は需要待ちの FloatingWindow に当たる。除いたのは、部位（InputAddon・InputElement・Checkmark・Radiomark）・HTML の包み（Strong・Quote）・道具（ClientOnly・Environment・Show・Collection・DownloadTrigger・Frame）・style props の近道（AbsoluteCenter・Bleed・Spacer・Square・Circle。`Box` / `Center` に幅・角丸・余白を渡せば同じ）
>
> **2026-11-20 の実測（Magic UI）**: `gh api repos/magicuidesign/magicui/contents/apps/www/registry/magicui` の 80 を通した（T389 の ⑩ ── 演出系で、採らないものを増やす材料）。当たったのは 5（BentoGrid・Marquee・ScrollProgress・Terminal は在る・BorderBeam は需要待ち）。**別名**を 6 部品に 6 語足した（`ProgressRing` に Animated Circular Progress Bar、`AvatarGroup` に Avatar Circles、`TreeView` に File Tree、`CodeDiffViewer` に Code Comparison、`ThemeToggle` に Animated Theme Toggler、`Highlight` に Highlighter）。**採らない**に 7 つのまとまりを足した（Animated Text Effects・Decorative Background Pattern・Animated Button Effects・Glow and Spotlight Card・Device Mockup・Decorative Motion Graphics・Social Post Embed。DESIGN.md の「採らない演出」にも同じ 7 行）。既存の Text Scramble に Hyper Text を足した。Number Ticker は需要待ちの RollingNumber と同じ。**別表記に足さなかったもの**: Iphone・Android・Safari（製品の名前そのもの。Device Mockup の側に iPhone Mockup などで書いた）・Pointer（汎用すぎる。Pointer Effect で書いた）。**候補**は無し
>
> **2026-11-21 の実測（React Aria・React Spectrum 2・Base UI・Radix・Headless UI・HeroUI・Primer・Polaris・PrimeReact）**: `gh api` で 9 つのリポジトリの部品の置き場を取った（React Aria は `adobe/react-spectrum` の `packages/react-aria-components/src`、Spectrum 2 は `packages/@react-spectrum/s2/src`、Base UI は `mui/base-ui` の `packages/react/src`、Radix は `radix-ui/primitives` の `packages/react`、Headless UI は `tailwindlabs/headlessui` の `packages/@headlessui-react/src/components`、HeroUI は `heroui-inc/heroui` の `packages/react/src/components`、Primer は `primer/react` の `packages/react/src`、Polaris は `Shopify/polaris` の `polaris-react/src/components`、PrimeReact は `primefaces/primereact` の `components/lib`）。重ねて 449 の名前を通し、機械の照合で当たったのは 142、残り 307。**別名**を 67 部品に 94 語足した（`Confirm` に Alert Dialog / Confirmation Dialog / Confirm Dialog、`HoverCard` に Preview Card / Preview Trigger、`OtpInput` に One Time Password Field / OTP Field、`TabNavigation` に Tab Nav / Underline Nav / Sub Nav / Tab Menu、`Menu` に Action List / Tiered Menu / Panel Menu / Nav List、`Dropdown` に Action Menu / Dropdown Menu、`DataGrid` に Index Table / Table View、`EmptyState` に Illustrated Message / Empty Search Result、PrimeReact の `Input*` 系の名前など。全部は `components.json` の差分）。`Toolbar` に `disambiguation` を書いた（Spectrum 2 の ActionBar は選択中の一括操作の帯＝`SelectionBar`。Toolbar の別名の Action Bar と同じ語）。**名前で当たった組の中身も見た**: Headless UI の Listbox は引き金つきの選択（`Select`）で、React Aria・PrimeReact・Polaris の Listbox / ListBox / OptionList は常に見えている一覧（需要待ち）。Polaris と Spectrum 2 の Picker はどちらも引き金つきの選択なので `Select` の別名にした。**需要待ちに当たったもの**: Collapsible・ToggleButton（単体の Toggle）・CalendarYearPicker（YearPicker）・ListBox / OptionList・TagGroup・NotificationBadge / CounterLabel（CounterBadge）・StatusLight（Status）・SelectBoxGroup / CardView（RadioCard / CheckboxCard）・ScrollShadow（ScrollGradient）・Knob（AngleSlider）・Megamenu（NavigationMenu）・Slidemenu（PanelStack）・Floatlabel（Fluid の入力欄）。**需要待ちに 8 個足した**（下の一覧）。**除いたもの**: 部位（Headless UI の `ComboboxInput` などの 40 余り・`ListBoxItem`・`Column` / `Row`・`Stepperpanel`・`ColorThumb` / `ColorHandle`・`OverlayArrow`・`ClearButton`）・道具（Radix の `Slot` / `FocusGuards` / `RovingFocus` / `Popper` などの 15・`Collection`・`Virtualizer` 以外の仮想化の部品・Polaris の `*Provider` / `*Listener` / `ScrollLock`・PrimeReact の `Api` / `Passthrough` / `Styleclass` / `*service`）・旧版と実験（Polaris の `Legacy*`・Primer の `Deprecated` / `Experimental` / `Next` / `TooltipV2`）・`Skeleton` の形違い（`SkeletonText` / `SkeletonAvatar` / Polaris の `Skeleton*` 6 つ）・ボタンとダイアログの形違い（`ActionButton`・`FullscreenDialog` / `CustomDialog`）・製品の名前そのもの（Primer の `BranchName` / `Octicon`・Polaris の `AccountConnection`）・語が一般的すぎて別名にすると誤って当たるもの（Polaris の `Frame`〔役割は `AppShell`〕/ `Page` / `Layout` / `Navigation` / `Scrollable`・PrimeReact の `Panel`・HeroUI の `Typography` / `Surface`・Spectrum 2 の `Content`）・style props の近道と組める包み（Polaris の `Bleed` / `FormLayout` / `TextContainer` / `FooterHelp` / `PageActions` / `SettingToggle` / `MediaCard` / `VideoThumbnail` / `ExceptionList`・Primer の `CircleBadge` / `Details`）・`Form`（検証つきのフォームの包みは `wimui/rhf` の `FormField` が受け持つ）・PrimeReact の `Chips`（`TagInput` に Chips Input があり、`Chip` と 1 字違いで紛らわしい）。**候補**は無し。**照合のスクリプトの穴**: 需要待ちの一覧のうち「単体の Toggle」「単体の Collapsible」のように日本語で始まる名前を読み飛ばしていた（この回は手で当てた。スクリプトは `tmp-t389-scripts/` にあり、リポジトリの外）
>
> **2026-11-21 の実測（daisyUI・Semi Design・Arco Design・Grommet・Vuetify・Park UI・Atlassian・Aceternity UI）**: 9 ライブラリの回に続けて、残りの 8 つを通した。取得元は `gh api` で `saadeghi/daisyui` の `packages/daisyui/src/components`・`DouyinFE/semi-design` の `packages/semi-ui`・`arco-design/arco-design` の `components`・`grommet/grommet` の `src/js/components`・`vuetifyjs/vuetify` の `packages/vuetify/src/components`（`V` の前置きを外した）・`chakra-ui/park-ui` の `components/ui`。Atlassian（`https://atlassian.design/components`）と Aceternity UI（`https://ui.aceternity.com/components`）は GitHub に一覧の置き場が無いので、公式サイトの一覧を読んだ（Atlassian は ESLint plugin などの道具、Aceternity は Hero Sections などの画面の節とテンプレートを外した）。重ねて 451 の名前を通し、機械の照合で当たったのは 169、残り 282。**別名**を 46 部品に 57 語足した（`Accordion` に Collapse / Expansion Panel、`OtpInput` に Pin Code / Verification Code、`Popover` に Drop Button / Inline Dialog / Popup、`Stepper` に Wizard / Progress Tracker、`Toast` に Flag、`Badge` に Lozenge、`Alert` に Section Message、`Drawer` に Side Sheet、`Group` に Space / Inline など。全部は `components.json` の差分）。`Tour` に Spotlight を足し、`disambiguation` を書いた（Atlassian の Spotlight は 1 つずつ照らす案内＝`Tour`。Aceternity の Spotlight は照明の演出で、採らない）。**採らない**: Aceternity と daisyUI の演出 96 を、Magic UI の回までに作った 9 つのまとまりの別表記に足した（背景の模様 23・光るカード 18・文字の演出 15・動きの飾り 27・視差 6・ボタンの演出 4・Text Scramble / Device Mockup / Choropleth Map に 1 ずつ）。入力欄の演出（Placeholders And Vanish Input・Gooey Input・Gooey Waitlist）は当たるまとまりが無かったので、`Animated Input Effects` を足した（DESIGN.md の「採らない演出」にも 1 行）。Grommet の WorldMap は Choropleth Map の別表記にした。**需要待ちに当たったもの**: Collapsible（Semi・Grommet・Park）・Megamenu（daisyUI。NavigationMenu）・Status（daisyUI。Chakra の Status）・Swap（daisyUI。Ark の Swap）・RadioCardGroup（Park。RadioCard）・DateTimeInput（Grommet。DateTimePicker）・DataFilters（Grommet。表の上の絞り込みの帯）・TableTree（Atlassian。木の形の行を持つ表）・TagGroup（Atlassian）・Speed Counter（Aceternity。RollingNumber）。Grommet の SkipLink / SkipLinks は判断待ちの T418 に当たる。**需要待ちに 3 個足した**（下の一覧）。**除いたもの**: 部位（Grommet の `CardBody` / `TableRow` など 10・`AccordionPanel`・`NameValuePair`・Park の `InputAddon`・Vuetify の `SelectionControl` / `Messages` / `Counter` / `ConfirmEdit`）・道具（`ConfigProvider`・Vuetify の `*Provider` / `Lazy` / `NoSsr` / `Hover` / `Responsive` / `Validation` / `ItemGroup` / `Window` / `DataIterator`・Grommet の `Grommet` / `Drop` / `Routed*` / `Main`・Semi の `ResizeObserver` / `DragMove` / `Trigger`・Atlassian の `Popper` / `Pressable` / `Focusable` / `FocusRing`）・略記（Vuetify の `Btn` / `IconBtn` / `BtnGroup` / `BtnToggle` / `Img`。正式の名前で既に当たる）・Grommet の data の道具（`Data` / `DataSearch` / `DataSort` / `DataSummary` / `DataTableColumns` / `DataTableGroupBy` / `DataView` / `DataClearFilters`。表を組む部品で、`DataGrid` の内側にあたる）・製品の名前そのもの（Atlassian の `AtlassianNavigation` / `NavigationSystem` / `Logo` / `Object`）・語が一般的すぎるもの（`Layout` / `Typography` / `Navigation` / `Nav` / `Page` / `Panel` / `App` / `Hero`・daisyUI の `Diff`〔中身は 2 つを並べて比べる＝`ImageCompare`〕/ `Filter` / `Mask` / `Validator`）・組める包み（Vuetify の `ChipGroup`〔`Chip` の `selected` を並べる〕/ `SlideGroup` / `StepperVertical` / `SystemBar` / `SnackbarQueue`・Grommet の `Cards` / `FormField`〔`wimui/rhf` の `FormField` と同じ名前で紛らわしい〕・Semi の `Feedback`・Atlassian の `DateLabel` / `Bleed`・Park の `AbsoluteCenter` / `DisplayValue` / `Pre` / `Prose`）・Semi の `Lottie`（外部のアニメーション形式の再生）・`Form`・Vuetify の `Hotkey`（`KeyboardShortcuts` の別名 Hotkeys と 1 字違い。表示は `Kbd`）・Aceternity の演出でない残り（`AnimatedModal` / `AnimatedTooltip` / `TooltipCard` / `LinkPreview` / `ExpandableCard` / `AnimatedTestimonials` / `MultiStepLoader` / `StickyBanner` / `SignupForm` / `FloatingNavbar` / `ResizableNavbar` / `NavbarMenu` と、`Carousel` の演出違い 5 つ。どれも既存の部品の演出違いか、部品を組んだ画面）。**候補**は無し
>
> **2026-12-29 の実測（前回からの増分だけ）**: 名前を全部通し直す代わりに、`gh api` で部品の置き場を**前回の調査日の版と今の版で比べ**、増えた名前だけを分けた（25 ライブラリ。比べた日付は、各回の実測の日）。増えたのは 7 つで、Mantine 9・Vuetify 19・Chakra 2・React Aria 2・Base UI 2・Spectrum 2 の 1・Magic UI 2。shadcn（ui のディレクトリ）・Ant Design・MUI・Fluent・Carbon・Blueprint・Ark・Radix・Headless UI・HeroUI・Primer・Polaris・PrimeReact・daisyUI・Semi・Arco・Grommet・Park UI は、部品の増減なし。**別名**を 5 部品に 5 語足した（`InputMask` に Mask Input、`PasswordInput` に Password Field、`Spinner` に Loading Indicator、`Stepper` に Progress List、`Marquee` に Infinite Carousel）。**採らない**の別表記に 3 語（Decorative Background Pattern に Dither / Dither Shader、Glow and Spotlight Card に Tilt）。**需要待ちに 1 個足した**（色相の輪。Mantine の ColorWheel）。残りは、既に名前か別名で当たるもの（Compare Slider・Mentions・Persona・Phone Input・QR Code・Stat・Tour・Wizard・Slider Input・Navigation Menu・Command Palette・Date Range Picker・Time Input ほか）、需要待ちにあるもの（Listbox・Month Picker）、除いたもの（部位: Vuetify の MediaProgressBar / MediaVolume / NavigationBtn・略記: SplitBtn / Pie・道具: DownloadTrigger・語が一般的すぎる: Swipe〔中身は `SwipeAction`〕/ Map〔地域を塗る地図。採らない Choropleth Map〕）。**候補**は無し。**見ていないもの**: Atlassian と Aceternity（公式サイトの一覧で、前回の版が残っていない）。Park UI の置き場は `components/react/src/components/ui`
>
> **需要待ちの一覧**（次の回は、**ここに無い名前だけ**を見る。ここにある名前は、実際に要る画面か利用者の要望が出たときに起票する。分け方は、利用者が今ある部品で作れるかどうか。どの回で足したかは、上の各回の実測の段落にある。括弧の中は、主な出どころのライブラリと、WIM の側の事情）
>
> **既存の部品では組めない**（新しい部品か hook が要る。要望が出たら、ここから起票する）
>
> - 日時・月・年の選択（DateTimePicker / MonthPicker / YearPicker。Grommet の DateTimeInput・HeroUI の CalendarYearPicker）
> - 角度の入力（AngleSlider。PrimeReact の Knob）
> - 動かして大きさを変えられる浮いた窓（FloatingWindow。Park の FloatingPanel）
> - 桁が回って変わる数（RollingNumber。Aceternity の Speed Counter）
> - 縁を光が回る枠（BorderBeam）
> - 絵文字の選択
> - 棒と線の複合チャート
> - 奥へ進んで戻る面の積み重ね（Blueprint の PanelStack・PrimeReact の SlideMenu）
> - 回して選ぶ一覧（Semi の ScrollList。iOS の時刻の選択のような、中央に来た項目が選ばれる形）
> - 時計（Grommet の Clock。今の時刻を針か数字で出す。`Countdown` は残り時間だけ）
> - 画面の要素どうしを線で結ぶ図（Grommet の Diagram。`NodeGraph` は自分で描く図で、ページの既存の要素は結ばない）
> - 常に見えている選べる一覧（`role="listbox"`。Fluent の Listbox・React Aria の ListBox・Polaris の OptionList。`List` は選ぶ役割を持たない。Headless UI の Listbox は引き金つきで、`Select` にあたる）
> - 行ごとに操作を持つメニュー（Fluent の MenuGrid）
> - 矢印キーで移るタグの並び（Fluent・React Aria・Atlassian の TagGroup）
> - 要素の大きさの変化を受け取る hook（Blueprint の ResizeSensor。公開している hooks には無い）
>
> **既存の部品で組める**（部品にするかは需要しだい）── **一覧の正本は `src/data/composable.json`**（28 件。名前・別表記・組み方・使う部品）。`llms.txt` / `llms-full.txt` の「Not a component — compose it from existing ones」の節に出て、AI が他所の名前で探したときに組み方へ届く。ここには写さない（2026-11-21・#1257）。新しい回で組めるものが出たら `composable.json` に足す（`check:aliases` が、名前の衝突と、使う部品の実在を見る）
>
> **既存の部品に口や形を足す**（部品は増えない。足すなら、その部品の PR で）
>
> - RTL（全部品。対応予定なしの判断は `IMPROVEMENTS.md` の「RTL」）
> - メニューのチェック付き・ラジオの項目（`menuitemcheckbox` / `menuitemradio`。Fluent の MenuItemCheckbox / MenuItemRadio / MenuItemSwitch・Carbon の選べる項目。`Menu`・`Dropdown`・`ContextMenu`・`Menubar` に同じ口。2026-11-16 に T396 から移した）
> - 分割した項目のあるメニュー（Fluent の MenuSplitGroup。`Menu` / `Dropdown` の項目に、副の操作のボタン）
> - 操作のボタンを持つ移動先の項目（Fluent の SplitNavItem。`Sidebar` の中の `Menu` の項目）
> - 畳む順を項目ごとに決める口（Fluent の priority-overflow。`OverflowList` は端から畳む）
> - Fluid の入力欄（Carbon。ラベルを枠の中に置く形。PrimeReact の FloatLabel も同じ。入力系の部品の形）
> - Layer（Carbon。入れ子の面の地の色を段ごとに変える。トークンと面の部品）
> - `NumberInput` の桁区切りと通貨の表示（Carbon の `locale` / `formatOptions`。小数点の欠陥は T394 で別に起票した）
> - 取っ手が 3 つ以上のスライダー（Blueprint の MultiSlider。`RangeSlider` は 2 つまで）
> - スクロールの端のぼかし（Carbon の ScrollGradient・HeroUI の ScrollShadow。`ScrollArea`）
> - 色見本の小さな四角を単体で出す（Chakra / Ark の ColorSwatch。`ColorPicker` の見本は内側にあり、単体では出していない）
> - 色相の輪で選ぶ（Mantine の ColorWheel。`ColorPicker` は、見本とブラウザの色選択だけ）
> - 3 つ以上の状態を巡るチェックボックス（PrimeReact の TriStateCheckbox / MultiStateCheckbox。`Checkbox` の `indeterminate` は表示だけで、押して巡らない）
> - 木の形の行を持つ表（PrimeReact の TreeTable・Atlassian の Table Tree。`DataGrid` に行の入れ子は無い）
> - 積み上げのメーター（PrimeReact の MeterGroup。`UsageMeter` は 1 つの値だけ）
