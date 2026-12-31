import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import type { SelectOption, SelectOptionGroup, SelectProps } from "./Select";
import { scrollBehavior } from "../../_internal/scrollBehavior";
import { getRovingIndex, isRovingKey } from "../../_internal/rovingIndex";
import { isComposingKey } from "../../_internal/composingKey";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";

type UseSelectParams = Pick<
  SelectProps,
  | "options"
  | "value"
  | "onChange"
  | "defaultValue"
  | "searchable"
  | "grouped"
  | "disabled"
  | "filterOption"
>;

export function useSelect({
  options,
  value,
  onChange,
  defaultValue,
  searchable,
  grouped,
  disabled,
  filterOption,
}: UseSelectParams) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || "");
  const [searchValue, setSearchValue] = useState("");
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [isKeyboardNavigating, setIsKeyboardNavigating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  // 一覧は body の影の箱に描く（T432）。外側の押下の判定では、ここも内側に数える。
  const portalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listItemsRef = useRef<(HTMLElement | null)[]>([]);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const flatOptions = useMemo(() => {
    if (grouped && options.length > 0 && "options" in options[0]) {
      return (options as SelectOptionGroup[]).flatMap((group) => group.options);
    }
    return options as SelectOption[];
  }, [options, grouped]);

  const filteredOptions = useMemo(() => {
    if (!searchValue) return flatOptions;
    const defaultFilter = (option: SelectOption, search: string) => {
      if (option.type === "separator") return false;
      const label = typeof option.label === "string" ? option.label : "";
      const value = typeof option.value === "string" ? option.value : "";
      const searchTerm = search.toLowerCase();
      return (
        label.toLowerCase().includes(searchTerm) ||
        value.toLowerCase().includes(searchTerm)
      );
    };
    const filterFn = filterOption || defaultFilter;
    return flatOptions.filter((option) => filterFn(option, searchValue));
  }, [flatOptions, searchValue, filterOption]);

  const selectedOption = flatOptions.find((opt) => opt.value === currentValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        !portalRef.current?.contains(target)
      ) {
        setIsOpen(false);
        setSearchValue("");
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  useEffect(() => {
    if (focusedIndex >= 0 && listItemsRef.current[focusedIndex]) {
      listItemsRef.current[focusedIndex]?.scrollIntoView({
        block: "nearest",
        behavior: scrollBehavior(),
      });
    }
  }, [focusedIndex]);

  // 開いた時点で、いまの項目を決めておく（T473）。選択済みがあればその項目、無ければ最初の選べる項目。
  // 以前はどの項目も選ばれておらず、開いた直後の Enter では何も起きなかった（MultiSelect / Combobox /
  // Cascader は、最初の項目から始まる）
  const openList = () => {
    const canStart = (option: SelectOption) => !option.disabled && option.type !== "separator";
    const selected = flatOptions.findIndex((option) => canStart(option) && option.value === currentValue);
    setSearchValue("");
    setFocusedIndex(selected >= 0 ? selected : flatOptions.findIndex(canStart));
    setIsOpen(true);
  };

  // 一覧は開いた次の描画で現れるので、上の scrollIntoView は、開いた時点の項目には届かない。現れたときに、
  // いまの項目が見えるところまで一覧だけを送る（ページは動かさない。面の位置がまだ決まっていないため）
  const listRef = useCallback((list: HTMLUListElement | null) => {
    const item = list?.querySelector("[data-current]");
    if (!list || !item) return;
    const below = item.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
    if (below > 0) list.scrollTop += below;
  }, []);

  const handleToggle = () => {
    if (disabled) return;
    if (isOpen) setIsOpen(false);
    else openList();
  };

  const handleSelect = (option: SelectOption) => {
    if (option.type === "separator" || option.disabled) return;
    if (!isControlled && option.value !== undefined) {
      setInternalValue(option.value);
    }
    if (onChange && option.value !== undefined) {
      onChange(option.value);
    }
    setIsOpen(false);
    setSearchValue("");
    setFocusedIndex(-1);
    triggerRef.current?.focus();
  };

  const handleClear = () => {
    if (disabled) return;
    if (!isControlled) setInternalValue("");
    onChange?.("");
  };

  // 囲んでいるフォームの reset（T427）。制御しているときは、値は利用者が持つので触らない
  const resetToDefault = () => {
    if (!isControlled) setInternalValue(defaultValue || "");
  };

  // 矢印キー・Home / End の行き先は共通の計算で決める（T370）。無効の項目と区切りには止まらない
  // （以前は矢印キーだけが飛ばし、Home / End は端の無効の項目にも止まっていた）
  const isUnavailable = (index: number) =>
    !!filteredOptions[index]?.disabled || filteredOptions[index]?.type === "separator";
  const typeahead = useTypeahead();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isComposingKey(e)) return;
    setIsKeyboardNavigating(true);
    if (disabled) return;

    // 文字を打つと、先頭が一致する項目へ移る（閉じていれば開いて移る）。検索できる設定では、
    // 打った文字は検索欄に入るので扱わない
    if (!searchable && isTypeaheadKey(e, typeahead.typing())) {
      e.preventDefault();
      const index = findTypeaheadIndex({
        query: typeahead.push(e.key),
        current: isOpen ? focusedIndex : -1,
        count: filteredOptions.length,
        // ラベルが文字でない（要素を渡された）ときは、値で照合する
        getText: (i) => {
          const option = filteredOptions[i];
          return typeof option?.label === "string" ? option.label : String(option?.value ?? "");
        },
        isDisabled: isUnavailable,
      });
      if (index >= 0) {
        setIsOpen(true);
        setFocusedIndex(index);
      }
      return;
    }

    if (isOpen && isRovingKey(e.key, "vertical")) {
      e.preventDefault();
      const next = getRovingIndex({
        key: e.key,
        current: focusedIndex,
        count: filteredOptions.length,
        orientation: "vertical",
        isDisabled: isUnavailable,
      });
      if (next !== null) setFocusedIndex(next);
      return;
    }

    switch (e.key) {
      case "Enter":
      case " ":
        // 検索欄の空白は文字。候補を選ぶのは Enter だけにする（「New York」のように打てなくなる）
        if (e.key === " " && e.target === searchInputRef.current) break;
        if (!isOpen) {
          openList();
        } else if (focusedIndex >= 0 && filteredOptions[focusedIndex]) {
          handleSelect(filteredOptions[focusedIndex]);
        }
        e.preventDefault();
        break;

      case "Escape":
        // 閉じているときは止めない。止めると、Dialog の中に置いた Select から Escape で Dialog を閉じられない（T408）
        if (!isOpen) break;
        setIsOpen(false);
        setSearchValue("");
        setFocusedIndex(-1);
        triggerRef.current?.focus();
        e.preventDefault();
        break;

      // Tab はリストを閉じて、そのまま次へ進む（既定の動作は止めない）。以前は分岐が無く、フォーカスが
      // 外へ出てもリストが開いたまま残った（MultiSelect / Combobox / Cascader は閉じる）。
      case "Tab":
        // 検索欄は body の影の箱にあるので、そのまま進むと Tab の行き先がページの末尾になる。
        // 既定の動作の直前にフォーカスを引き金へ戻し、そこから次へ進ませる（T432）
        if (searchInputRef.current && document.activeElement === searchInputRef.current) {
          triggerRef.current?.focus();
          // Shift+Tab は引き金で止める（以前は検索欄が DOM で引き金のすぐ後ろにあり、ここへ戻っていた）
          if (e.shiftKey) e.preventDefault();
        }
        if (isOpen) {
          setIsOpen(false);
          setSearchValue("");
          setFocusedIndex(-1);
        }
        break;

      case "ArrowDown":
        e.preventDefault();
        openList();
        break;
    }
  };

  const focusedOption = focusedIndex >= 0 ? filteredOptions[focusedIndex] : null;

  return {
    isOpen,
    searchValue,
    setSearchValue,
    focusedIndex,
    setFocusedIndex,
    isKeyboardNavigating,
    setIsKeyboardNavigating,
    containerRef,
    portalRef,
    triggerRef,
    searchInputRef,
    listItemsRef,
    listRef,
    currentValue,
    flatOptions,
    filteredOptions,
    selectedOption,
    focusedOption,
    handleToggle,
    handleSelect,
    handleClear,
    handleKeyDown,
    resetToDefault,
  };
}
