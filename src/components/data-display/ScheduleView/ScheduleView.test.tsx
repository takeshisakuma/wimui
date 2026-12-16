import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { ScheduleView } from "./ScheduleView";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@fullcalendar/react", () => ({
  default: () => <div data-testid="fullcalendar" />,
}));

vi.mock("@fullcalendar/react/timegrid", () => ({ default: {} }));
vi.mock("@fullcalendar/react/daygrid", () => ({ default: {} }));
vi.mock("@fullcalendar/react/interaction", () => ({ default: {} }));
vi.mock("@fullcalendar/react/themes/classic", () => ({ default: {} }));

describe("ScheduleView", () => {
  it("renders a region with the correct aria-label", () => {
    render(<ScheduleView aria-label="Team calendar" />);
    expect(screen.getByRole("region", { name: "Team calendar" })).toBeInTheDocument();
  });

  it("renders FullCalendar", () => {
    render(<ScheduleView />);
    expect(screen.getByTestId("fullcalendar")).toBeInTheDocument();
  });

  it("applies className to the root element", () => {
    const { container } = render(<ScheduleView className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });

  it("marks overflowing FullCalendar scrollers as keyboard reachable (T189)", () => {
    const src = readFileSync(
      "src/components/data-display/ScheduleView/ScheduleView.tsx",
      "utf8",
    );
    expect(src).toContain('node.setAttribute("tabindex", "0")');
    expect(src).toContain('height="auto"');
    expect(src).toContain('eventColor="var(--wim-color-primary)"');
    expect(src).toContain('eventContrastColor="var(--wim-color-text-on-primary)"');
  });

  it("builds on the classic theme with skeleton and theme CSS bundled (T451)", () => {
    const src = readFileSync(
      "src/components/data-display/ScheduleView/ScheduleView.tsx",
      "utf8",
    );
    expect(src).toContain('import "@fullcalendar/react/skeleton.css"');
    expect(src).toContain('import "@fullcalendar/react/themes/classic/theme.css"');
    expect(src).toContain("classicThemePlugin");
    // 「Today」の名前は見えている文字に揃える（label-content-name-mismatch）
    expect(src).toContain("todayHint={() => todayTextFor(locale)}");
  });

  it("maps every classic palette variable to a --wim-* token (T451)", () => {
    const scss = readFileSync(
      "src/components/data-display/ScheduleView/schedule-view.module.scss",
      "utf8",
    );
    const palette = readFileSync("node_modules/@fullcalendar/react/themes/classic/palette.css", "utf8");
    const colorVars = [...palette.matchAll(/(--fc-classic-[a-z-]+):\s*([^;]+);/g)]
      .filter(([, , value]) => !/px|%/.test(value))
      .map(([, name]) => name);
    expect(colorVars.length).toBeGreaterThan(15);
    for (const name of colorVars) {
      expect(scss, name).toMatch(new RegExp(`${name}:\\s*(var\\(--wim-|oklch\\(from var\\(--wim-)`));
    }
  });

  it("wraps the header toolbar by section, not inside prev/next (T190)", () => {
    const scss = readFileSync(
      "src/components/data-display/ScheduleView/schedule-view.module.scss",
      "utf8",
    );
    expect(scss).toMatch(/\.toolbar\s*\{[\s\S]*?flex-wrap:\s*wrap/);
    expect(scss).toMatch(/\.toolbarSection\s*\{[\s\S]*?flex-wrap:\s*nowrap/);
    expect(scss).toMatch(/\.toolbarSection\s*\{[\s\S]*?flex:\s*0 0 auto/);
    expect(scss).not.toMatch(/flex:\s*1 1 100%/);
  });
});
