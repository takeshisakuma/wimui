import { useState } from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { dataDisplayNs } from "@/i18n/generated/data-display";

export type MoveOptionsProps = {
  /** 動かす項目の番号 */
  index: number;
  /** 並んでいる項目の番号。「下へ」を、最後の項目で押せなくするために数える */
  itemIndexes: Map<string, number>;
  /** 選んだ向きの、移動先の番号を渡す */
  onSelect: (to: number) => void;
  /** 「上へ」「下へ」のボタンに付けるクラス（見た目は使う部品が決める） */
  className?: string;
};

/**
 * SortableList の「移動」ボタンの一覧の中身（「上へ」「下へ」）。一覧を開いたときに描かれるので、
 * 最後の項目かどうかもそのとき数える。
 */
export const MoveOptions = ({ index, itemIndexes, onSelect, className }: MoveOptionsProps) => {
  const { t } = useWimTranslation(dataDisplayNs);
  const [lastIndex] = useState(() => Math.max(...itemIndexes.values()));
  return (
    <>
      <li>
        <button type="button" className={className} disabled={index <= 0} onClick={() => onSelect(index - 1)}>
          {t("sortable_list.move_up")}
        </button>
      </li>
      <li>
        <button type="button" className={className} disabled={index >= lastIndex} onClick={() => onSelect(index + 1)}>
          {t("sortable_list.move_down")}
        </button>
      </li>
    </>
  );
};
