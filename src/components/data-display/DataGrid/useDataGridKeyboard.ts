import React, { useState, useRef, useLayoutEffect, useMemo } from "react";
import { isComposingKey } from "../../_internal/composingKey";
import { ownsArrowKeys } from "../../_internal/ownsArrowKeys";
import type { DataGridColumn } from "./DataGrid";

/** 1 回の PageUp / PageDown で動く行数。見えている行から、見出しに隠れる 1 行を引く */
const rowsPerPage = (cell: HTMLElement | null) => {
  const row = cell?.closest("tr");
  const rowHeight = row?.getBoundingClientRect().height ?? 0;
  if (!row || rowHeight === 0) return 10;
  let viewport = window.innerHeight;
  for (let el = row.parentElement; el; el = el.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight) {
      viewport = el.clientHeight;
      break;
    }
  }
  return Math.max(1, Math.floor(viewport / rowHeight) - 1);
};

export function useDataGridKeyboard<T>(
  columns: DataGridColumn<T>[],
  rows: T[],
  selection: boolean,
) {
  const [cell, setFocusedCell] = useState<{ row: number; col: number }>(
    { row: -1, col: selection ? -1 : 0 },
  );
  // 絞り込みなどで行や列が減ると、覚えているセルが無くなる。そのままだと Tab で止まるセルが 1 つも残らない
  const lastRow = rows.length - 1;
  const firstCol = selection ? -1 : 0;
  const lastCol = columns.length - 1;
  const focusedCell = useMemo(
    () => ({ row: Math.min(cell.row, lastRow), col: Math.max(firstCol, Math.min(cell.col, lastCol)) }),
    [cell, lastRow, firstCol, lastCol],
  );
  const containerRef = useRef<HTMLTableElement>(null);
  // 矢印で移ったあと、フォーカスを移す先。状態が描画に反映された直後に移す（T420）。
  // 以前は setTimeout(0) で後から移していて、キーを続けて押すと、あとのキー（Tab など）より
  // 後にフォーカスが動き、Tab で入ったセルの中のボタンからセルへ引き戻されることがあった
  const pendingFocus = useRef(false);

  useLayoutEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    const target = containerRef.current?.querySelector(
      `[data-row="${focusedCell.row}"][data-col="${focusedCell.col}"]`,
    ) as HTMLElement | null;
    target?.focus();
  }, [focusedCell]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // いまのセルは、キーを受けた要素の祖先のセルから読む。状態は描画が追いつく前だと 1 つ前のまま
    const target = e.target as HTMLElement;
    const cell = target.closest<HTMLElement>("[data-row]");
    // セルの中の部品が使ったキーと、body に描いた面（セルから開いた Popover など）から来たキーでは動かない
    if (e.defaultPrevented || !containerRef.current?.contains(target)) return;
    // 文字の入力欄では、矢印も含めて、キーはその欄のもの。Escape でセルへ戻ると、また矢印でセルを移れる。
    // 候補の一覧を開いているときの Escape は、先に一覧を閉じるのに使う
    if (ownsArrowKeys(target)) {
      if (e.key === "Escape" && !isComposingKey(e) && target.getAttribute("aria-expanded") !== "true") {
        e.preventDefault();
        cell?.focus();
      }
      return;
    }
    const row = cell ? Number(cell.dataset.row) : focusedCell.row;
    const col = cell ? Number(cell.dataset.col) : focusedCell.col;
    let nextRow = row;
    let nextCol = col;

    const minCol = selection ? -1 : 0;
    const maxCol = columns.length - 1;
    const minRow = -1;
    const maxRow = rows.length - 1;

    // 同じ name のラジオは、矢印で選択そのものが動く。表の中の矢印はセルの移動だけにする（端でも）
    if (e.key.startsWith("Arrow") && (target as HTMLInputElement).type === "radio") e.preventDefault();

    if (selection) {
      const all = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "a";
      if (all || (e.key === " " && e.shiftKey && row >= 0)) {
        const box = containerRef.current?.querySelector<HTMLInputElement>(
          `[data-row="${all ? -1 : row}"][data-col="-1"] input`,
        );
        if (box) {
          e.preventDefault();
          if (!all || !box.checked) box.click();
          return;
        }
      }
    }

    switch (e.key) {
      case "ArrowRight":
        if (col < maxCol) nextCol++;
        break;
      case "ArrowLeft":
        if (col > minCol) nextCol--;
        break;
      case "ArrowDown":
        if (row < maxRow) nextRow++;
        break;
      case "ArrowUp":
        if (row > minRow) nextRow--;
        break;
      case "Home":
        if (e.ctrlKey) {
          nextRow = minRow;
          nextCol = minCol;
        } else {
          nextCol = minCol;
        }
        break;
      case "End":
        if (e.ctrlKey) {
          nextRow = maxRow;
          nextCol = maxCol;
        } else {
          nextCol = maxCol;
        }
        break;
      case "PageDown":
        e.preventDefault();
        nextRow = Math.min(row + rowsPerPage(cell), maxRow);
        break;
      case "PageUp":
        e.preventDefault();
        if (row > 0) nextRow = Math.max(row - rowsPerPage(cell), 0);
        break;
      case "Enter":
      case " ": {
        const activeEl = document.activeElement as HTMLElement;
        if (activeEl?.getAttribute("role") === "columnheader") return;
        if (activeEl?.tagName === "TD" || activeEl?.tagName === "TH" || activeEl?.getAttribute("role") === "gridcell") {
          const innerInteractive = activeEl.querySelector(
            'input, button, [role="button"]',
          ) as HTMLElement;
          if (innerInteractive) {
            innerInteractive.click();
            e.preventDefault();
          }
        }
        return;
      }
      default:
        return;
    }

    if (nextRow !== row || nextCol !== col) {
      e.preventDefault();
      pendingFocus.current = true;
      setFocusedCell({ row: nextRow, col: nextCol });
    }
  };

  return { focusedCell, setFocusedCell, containerRef, handleKeyDown };
}
