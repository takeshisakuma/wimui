import React from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";

/**
 * `aria-required` を持てない役割（group・slider・button など）の欄に、必須であることを説明として渡す。
 * 見える「必須」の印は aria-hidden なので、これが無いと読み上げの利用者には伝わらない。
 * 返す id を欄の `aria-describedby` に並べ、返す要素を欄のそばに置く。
 * 要素は `hidden` にする ── 参照された文は読まれ、文書をたどる読み方では 1 つ余分に読まれない。
 */
export const useRequiredHint = (
  required: boolean | undefined,
  id: string,
): [hintId: string | undefined, hint: React.ReactNode] => {
  const { t } = useWimTranslation(formNs);
  if (!required) return [undefined, null];
  const hintId = `${id}-required`;
  return [
    hintId,
    <span key={hintId} id={hintId} hidden>
      {t("form.required")}
    </span>,
  ];
};
