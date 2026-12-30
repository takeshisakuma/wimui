import type { FormEvent, ReactElement } from "react";
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Carousel } from "../data-display/Carousel/Carousel";
import { Pagination } from "../navigation/Pagination/Pagination";
import { BottomSheet, BottomSheetTrigger } from "../overlay/BottomSheet/BottomSheet";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

// `type` の無い <button> は submit になる。フォームの中で押すと、フォームが送信されていた
const cases: [string, ReactElement, number][] = [
  ["Pagination", <Pagination key="a" total={100} current={2} />, 5],
  ["Pagination（simple）", <Pagination key="b" total={100} current={2} simple />, 2],
  [
    "Carousel",
    <Carousel key="c">
      <p>1</p>
      <p>2</p>
      <p>3</p>
    </Carousel>,
    5,
  ],
  [
    "BottomSheet の引き金",
    <BottomSheet key="d">
      <BottomSheetTrigger>open</BottomSheetTrigger>
    </BottomSheet>,
    1,
  ],
];

describe("フォームの中で部品のボタンを押しても、フォームを送信しない", () => {
  it.each(cases)("%s", (_name, element, atLeast) => {
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    const { container } = render(<form onSubmit={onSubmit}>{element}</form>);
    const buttons = [...container.querySelectorAll("button")];
    expect(buttons.length).toBeGreaterThanOrEqual(atLeast);
    buttons.forEach((button) => fireEvent.click(button));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
