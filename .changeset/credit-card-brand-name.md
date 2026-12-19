---
"wimui": patch
---

`CreditCardInput` が、判別したカードブランドの名前（Visa など）を欄の右側にカードの絵の代わりに表示し、変わったときにスクリーンリーダーへ告げるようになりました。2221〜2720 で始まる Mastercard も判別し、渡した `className` も付きます。`CreditCardInput` と `InputMask` の `onChange` には本物のイベントが届くようになり、`e.target.name` / `e.target.id` / `e.preventDefault()` が使えます。
