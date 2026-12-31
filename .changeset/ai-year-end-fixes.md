---
"wimui": patch
---

ai の部品の、通読で見つけた不具合をまとめて直した。

- `StreamingText`: 書き上がった本文の読み上げから、小文字の s がすべて消えていた（"sunny" が "unny" になる）。
- `MarkdownRenderer`: 親が描き直すたびに本文が丸ごと作り直され、開いた `CodeBlock` が閉じていた。言語を書かない ``` も `CodeBlock` で描く（以前は行の中のコードの見た目）。`3.` から始まる番号付きリストの番号・表の列の揃え・`c++` のような言語名を捨てない。
- `Terminal`: ANSI の 39（既定の色）と 22（太字の終わり）に従う。以前は、色と太字が行の終わりまで続いた。
- `CodeBlock`: `showCopy={false}` で言語もファイル名も無いとき、`maxLines` で畳んだ残りを開くボタンが出なかった。
- `ThoughtProcess`: 閉じた中のリンクに Tab で入ってしまわないようにした。`isCollapsible={false}` のときは、`defaultExpanded` に関係なく開いておく。
- `ChatInput`: `defaultValue` が効く。
- `ChatAvatar`: 画像の読み込みに失敗したあと、`src` を替えると読み直す。
- `ChatInput` の案内文・`ThoughtProcess` の題・`UsageMeter` のラベルと単位の既定の文言が、表示言語（en / ja / pt）に従う。渡した文言は、これまで通り優先する。
