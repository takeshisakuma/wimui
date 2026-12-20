import { createContext, useContext } from "react";

/** 欄を囲んでいる `Label` の、見出しの文字の id */
export const WrappingLabelContext = createContext<string | undefined>(undefined);

/**
 * 欄の `aria-labelledby` を決める（T463）。
 *
 * `<label>` で囲むだけでは、`role="combobox"` の `div` には名前が付かず、本物の入力欄には、囲みの中の文字
 * （単位・文字数・「該当なし」）まで名前に混ざる。囲んでいる `Label` の見出しの文字だけを指す。
 *
 * 利用者が渡した参照がいつも先。欄が自分の名前（`label` / `aria-label`）を持つときは、囲みの見出しを使わない。
 */
export const useWrappingLabel = (given: string | undefined, ownName: unknown): string | undefined => {
  const id = useContext(WrappingLabelContext);
  return given ?? (ownName ? undefined : id);
};
