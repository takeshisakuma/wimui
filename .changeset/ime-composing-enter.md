---
"wimui": patch
---

日本語などの変換中に押した Enter と Escape を、部品の操作として扱わないようにした。変換を確定する Enter で、`ChatInput`・`PromptInput`・`SmartSearchInput` が送信し、`TagInput` がタグを作り、`InlineEdit`・`JsonViewer`・`NodeGraph` が編集を確定し、`Combobox`・`Mentions`・検索できる `Select`・`CommandPalette` が候補を選び、`Pagination` がページを移っていた。変換を取り消す Escape では、入力欄を囲む `Dialog` などの面と、`TreeSelect` のパネルが閉じていた。
