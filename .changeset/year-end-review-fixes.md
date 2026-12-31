---
"wimui": patch
---

全部品の通読で見つけた不具合を直した（overlay・navigation・layout・feedback・charts・media）。

**操作**

- `Dropdown`: 無効の項目があるとき、矢印キーが項目を飛ばしていた（React の StrictMode では、無効の項目が無くても）。
- `CommandPalette`: 絞り込んだあとの Enter が効かず、無効の項目があると別の項目を選んでいた。
- `Pagination`: `siblingCount` が 2 以上のとき、ページ番号が 1 つも出ない・同じページが省略記号に隠れることがあった。0 件のとき「次へ」が押せて「1 / 0」と出ていた。省略記号を出すかどうかの境目は `siblingCount * 2 + 5` ページ（前は `siblingCount + 5`）。
- `Menubar`: 矢印キーで無効のメニューを開けていた。`Menubar`・`Tabs` は、途中に足した項目も並びの順に移る。
- `Tabs`: `value` に空白があると、タブと中身の対応（`aria-controls`・`aria-labelledby`）が切れていた。
- `BackTop`・`Navbar.MenuItem`: Space でページも下へ送られていた。中のリンクで Enter を押すと 2 回動いていた。
- `ContextMenu`: 無効の項目と区切りを押しても閉じない。
- `Anchor`: Ctrl / ⌘ を押したクリックと、ページの中に行き先が無いリンクをブラウザに任せる。位置を指定した親の中の節と、`%E3%81%82` の形の href でも正しく移る。
- `Dropdown`・`Menubar`・`Menu.Item`: 渡した `onClick`・`onKeyDown`・`onFocus` を捨てない（`Menu.Item` は、渡すと部品の処理が消えていた）。
- `Anchor`・`BackTop`・`FloatButton`・`Select`・`Cascader`: 「視差効果を減らす」の設定では、スクロールを動かさずすぐ移す。

**表示**

- `Watermark`: 既定の `gap`・`offset`（と直書きの配列）で、描き直しが止まらなかった。文と画像を外すと、透かしも消える。
- `GanttChart`: 週と月の表示で、棒が見出しの日付からずれていた。
- `WaterfallChart`: 合計に `3.3000000000000003` のような誤差を出さない。
- `Affix`: 固定しているあいだに窓の幅を変えても、元の幅のままだった。
- `Flex`: `gap` の `6xl`・`7xl` が効かなかった。
- `Alert`・`Notification`: `icon={false}` で空の枠を残さない。
- `ErrorBoundary`: `fallback={null}` は、何も出さない（前は既定の画面）。
- `Progress`: `max={0}` で `NaN%` にならない。
- `Popconfirm`: ボタンの既定の文言が、表示言語に従う。
- `Navbar.Link`・`Navbar.MenuItem`: `active` を `aria-current="page"` でも伝える。

**状態**

- `Tour`: 途中で閉じて開き直すと、途中のステップから始まっていた。
- `SnackbarProvider`: 続けて呼ぶと最後の 1 件だけを出す。出る前に `hideMessage` したものは出さない。
- `Image`・`Avatar`: 読み込みに失敗したあと、`src` を替えると読み直す。
- `Lightbox`: Escape で `onOpenChange(false)` が 2 回届いていた。開き直すと、拡大は元に戻る。
- `ImageCompare`: つまみを押すと `onPositionChange` が 2 回届いていた。
- `Video`: 自動再生・ピクチャーインピクチャー・メディアキーで再生が変わっても、ボタンの表示がずれない。2 回タップの 10 秒送りで、再生が切り替わらない。`loading="lazy"`（既定）でも `resumePlayback` が効く。画質や動画を替えても、再生速度が残る。
- `Audio`: クロスフェードのあと、2 つの音が重なって鳴り続けていた。音量が二重に掛かっていた。リストの中の 1 曲リピートと、1 曲だけの全曲リピートが効く。`src` に配列を直書きしても、親の描き直しで頭に戻らない。`loading="lazy"`（既定）でも `autoPlay` が効く。`hotkeys` の Space が、ボタンの押下を奪わない。複数の曲の `loop` は、全曲リピートとして表示する（動きは前と同じ）。
