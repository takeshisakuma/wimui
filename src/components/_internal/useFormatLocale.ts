import { useSyncExternalStore } from "react";
import { getWimFormatLocale, getWimLocale, subscribeWimLocale } from "@/i18n/instance";
import { toIntlLocale } from "./weekStart";

/** 数字と時刻を書くときのロケール。ブラウザの言語ではなく、WIM の表示言語（地域つき）に従う（T481）。 */
export const useFormatLocale = (): string =>
  toIntlLocale(useSyncExternalStore(subscribeWimLocale, getWimFormatLocale, getWimFormatLocale), getWimLocale());
