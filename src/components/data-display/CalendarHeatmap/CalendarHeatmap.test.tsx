import { describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { setWimLocale } from "@/i18n/instance";
import { CalendarHeatmap } from "./CalendarHeatmap";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe("CalendarHeatmap", () => {
  it("renders correctly", () => {
    const data = [{ date: "2024-01-01", count: 5 }];
    const { container } = render(<CalendarHeatmap data={data} year={2024} />);
    expect(container.querySelector('[data-date="2024-01-01"]')).toBeInTheDocument();
  });

  it.each([2024, 2026, 2028])("puts every day of %i in the row of its weekday", (year) => {
    render(<CalendarHeatmap data={[]} year={year} />);
    const rows = screen.getAllByRole("row");
    rows.forEach((row) => {
      [...row.querySelectorAll<HTMLElement>("[data-date]")].forEach((cell, weekday) => {
        expect(new Date(`${cell.dataset.date}T00:00:00Z`).getUTCDay()).toBe(weekday);
      });
    });
    const dates = screen.getAllByRole("gridcell").map((cell) => cell.dataset.date!);
    expect(new Set(dates).size).toBe(dates.length);
    expect(dates).toContain(`${year}-01-01`);
    expect(dates).toContain(`${year}-12-31`);
  });

  // 見出しの CSS だけがあって、部品は一度も描いていなかった（T472）。説明ページは「曜日や月のラベル」と書いていた
  it.each([2024, 2026, 2028])("labels each month of %i over the week of its first day", (year) => {
    render(<CalendarHeatmap data={[]} year={year} />);
    const labelled = screen
      .getAllByRole("row")
      .filter((row) => row.querySelector('[data-part="month-label"]'))
      .map((row) => [
        row.querySelector('[data-part="month-label"]')!.textContent,
        [...row.querySelectorAll<HTMLElement>("[data-date]")].find((cell) => cell.dataset.date!.endsWith("-01"))!.dataset.date,
      ]);
    expect(labelled).toHaveLength(12);
    expect(labelled[0]).toEqual(["Jan", `${year}-01-01`]);
    expect(labelled[11]).toEqual(["Dec", `${year}-12-01`]);
  });

  it("writes the months in the language of the page, and keeps them out of the accessible tree", () => {
    const { container } = render(<CalendarHeatmap data={[]} year={2026} />);
    const first = () => container.querySelector('[data-part="month-label"]')!;
    act(() => setWimLocale("ja"));
    expect(first()).toHaveTextContent("1月");
    act(() => setWimLocale("en"));
    expect(first()).toHaveTextContent("Jan");
    expect(first()).toHaveAttribute("aria-hidden", "true");
  });

  it("names each cell by its date and count", () => {
    render(<CalendarHeatmap data={[{ date: "2024-01-01", count: 5 }]} year={2024} />);
    expect(screen.getByRole("gridcell", { name: "2024-01-01, activities: 5" })).toBeInTheDocument();
  });

  it("is one Tab stop, and the arrow keys move by day and week", () => {
    const { container } = render(<CalendarHeatmap data={[]} year={2024} />);
    const cell = (date: string) => container.querySelector<HTMLElement>(`[data-date="${date}"]`)!;
    const press = (key: string, init = {}) => fireEvent.keyDown(document.activeElement!, { key, ...init });
    const stops = () => [...container.querySelectorAll<HTMLElement>('[tabindex="0"]')].map((el) => el.dataset.date);

    expect(stops()).toEqual(["2024-01-01"]);
    act(() => cell("2024-01-01").focus());
    press("ArrowRight");
    expect(cell("2024-01-08")).toHaveFocus();
    press("ArrowDown");
    expect(cell("2024-01-09")).toHaveFocus();
    press("ArrowLeft");
    press("ArrowUp");
    expect(cell("2024-01-01")).toHaveFocus();
    press("ArrowLeft");
    expect(cell("2024-01-01")).toHaveFocus();
    press("ArrowRight", { altKey: true });
    expect(cell("2024-01-01")).toHaveFocus();
    press("End");
    expect(cell("2025-01-04")).toHaveFocus();
    press("Home");
    expect(cell("2023-12-31")).toHaveFocus();
    expect(stops()).toEqual(["2023-12-31"]);
  });

  it("supports asChild", () => {
    const data = [{ date: "2024-01-01", count: 5 }];
    render(
      <CalendarHeatmap asChild data={data}>
        <div data-testid="child">Child</div>
      </CalendarHeatmap>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });
});
