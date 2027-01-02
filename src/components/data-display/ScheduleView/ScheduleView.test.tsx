import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { setWimLocale } from "../../../i18n/instance";
import { ScheduleView } from "./ScheduleView";
import { useEscapeLayer } from "../../_internal/escapeStack";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

// 「+N more」は FullCalendar と同じ形にする: 引き金の属性で開閉を示し、Escape は document で自分で拾う
vi.mock("@fullcalendar/react", async () => {
  const { useEffect, useState } = await import("react");
  const MoreLink = () => {
    const [open, setOpen] = useState(false);
    useEffect(() => {
      if (!open) return;
      const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);
    return (
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        more
      </button>
    );
  };
  const FullCalendar = ({ locale, todayHint, timedText }: { locale: string; todayHint: () => string; timedText?: string }) => {
    const [month, setMonth] = useState(true);
    return (
      <div data-testid="fullcalendar" data-locale={locale} data-today={todayHint()} data-timed={timedText}>
        {month && <MoreLink />}
        <button type="button" onClick={() => setMonth(false)}>
          week
        </button>
      </div>
    );
  };
  return { default: FullCalendar };
});

vi.mock("@fullcalendar/react/timegrid", () => ({ default: {} }));
vi.mock("@fullcalendar/react/daygrid", () => ({ default: {} }));
vi.mock("@fullcalendar/react/interaction", () => ({ default: {} }));
vi.mock("@fullcalendar/react/themes/classic", () => ({ default: {} }));

const Outer = ({ onClose }: { onClose: () => void }) => {
  useEscapeLayer(true, onClose);
  return <ScheduleView />;
};

// 重なりに積まれたかは DOM に出ない。MutationObserver と状態の反映を待つ
const settle = () => waitFor(() => new Promise((resolve) => setTimeout(resolve, 0)));

describe("ScheduleView", () => {
  it("closes only the +N more list on Escape when it is inside a Dialog", async () => {
    const onClose = vi.fn();
    render(<Outer onClose={onClose} />);
    const more = screen.getByRole("button", { name: "more" });
    fireEvent.click(more);
    await settle();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
    expect(more).toHaveAttribute("aria-expanded", "false");

    await settle();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not keep swallowing Escape when the view changes while the +N more list is open", async () => {
    const onClose = vi.fn();
    render(<Outer onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "more" }));
    await settle();
    fireEvent.click(screen.getByRole("button", { name: "week" }));
    await settle();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders a region with the correct aria-label", () => {
    render(<ScheduleView aria-label="Team calendar" />);
    expect(screen.getByRole("region", { name: "Team calendar" })).toBeInTheDocument();
  });

  it("renders FullCalendar", () => {
    render(<ScheduleView />);
    expect(screen.getByTestId("fullcalendar")).toBeInTheDocument();
  });

  it("follows the library's locale, unless one is passed", () => {
    const { rerender } = render(<ScheduleView />);
    const calendar = screen.getByTestId("fullcalendar");
    const now = () => [calendar.dataset.locale, calendar.dataset.today];
    try {
      expect(now()).toEqual(["en", "Today"]);
      act(() => setWimLocale("ja-JP"));
      expect(now()).toEqual(["ja-JP", "今日"]);
      // 内蔵の pt はブラジル（日曜始まり）。FullCalendar の "pt" は本国（月曜始まり）
      act(() => setWimLocale("pt"));
      expect(now()).toEqual(["pt-BR", "Hoje"]);
      rerender(<ScheduleView locale="en" />);
      expect(now()).toEqual(["en", "Today"]);
    } finally {
      act(() => setWimLocale("en"));
    }
  });

  it("translates the time section's label, unless the calendar uses another language (T489)", () => {
    const { rerender } = render(<ScheduleView />);
    const calendar = screen.getByTestId("fullcalendar");
    try {
      act(() => setWimLocale("ja-JP"));
      expect(calendar.dataset.timed).toBe("時間指定");
      act(() => setWimLocale("pt"));
      expect(calendar.dataset.timed).toBe("Com horário");
      rerender(<ScheduleView locale="fr" />);
      expect(calendar.dataset.timed).toBeUndefined();
    } finally {
      act(() => setWimLocale("en"));
    }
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

  // skeleton.css のクラス名は FullCalendar の版ごとに変わる。CSS は styles.css に同梱し、JS は利用者の peer から来るので、
  // 版が違うと骨組みが丸ごと崩れる（#1440）。リポジトリの中では必ず揃うため、宣言のほうを見る。
  it("pins the FullCalendar peer to the exact version whose CSS is bundled (#1440)", () => {
    const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
    const pkg = read("package.json");
    const bundled = read("node_modules/@fullcalendar/react/package.json").version;
    expect(pkg.devDependencies["@fullcalendar/react"]).toBe(bundled);
    expect(pkg.peerDependencies["@fullcalendar/react"]).toBe(bundled);
    for (const doc of ["README.md", "README.ja.md"]) {
      const row = readFileSync(doc, "utf8")
        .split("\n")
        .find((line) => line.startsWith("| ScheduleView |"));
      expect(row, doc).toContain(`\`${bundled}\``);
    }
    expect(readFileSync("NOTICE", "utf8")).toContain(`@fullcalendar/react ${bundled} `);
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
