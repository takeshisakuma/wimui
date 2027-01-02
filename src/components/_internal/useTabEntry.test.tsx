import type React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsTrigger } from "../navigation/Tabs/Tabs";
import { TabNavigation, TabNavigationItem } from "../navigation/TabNavigation/TabNavigation";

const NAMES = ["a", "b", "c"];
type Options = { selected?: string; disabled?: string[] };

const KINDS: [string, (options: Options) => React.ReactElement][] = [
  [
    "Tabs",
    ({ selected = "", disabled = [] }) => (
      <Tabs value={selected}>
        <TabsList>
          {NAMES.map((name) => (
            <TabsTrigger key={name} value={name} disabled={disabled.includes(name)}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    ),
  ],
  [
    "TabNavigation",
    ({ selected, disabled = [] }) => (
      <TabNavigation>
        {NAMES.map((name) => (
          <TabNavigationItem key={name} href="#" active={name === selected} disabled={disabled.includes(name)}>
            {name}
          </TabNavigationItem>
        ))}
      </TabNavigation>
    ),
  ],
];

/** Tab キーで止まるタブの名前 */
const stops = () =>
  screen
    .getAllByRole("tab")
    .filter((tab) => tab.tabIndex >= 0 && !tab.hasAttribute("disabled"))
    .map((tab) => tab.textContent);

describe.each(KINDS)("the way into %s with the Tab key (T498)", (_name, element) => {
  it("does not stop on the frame", () => {
    render(element({ selected: "b" }));
    expect(screen.getByRole("tablist")).not.toHaveAttribute("tabindex");
    expect(stops()).toEqual(["b"]);
  });

  it("is the first enabled tab when none is selected, and moves when one is", () => {
    const { rerender } = render(element({ disabled: ["a"] }));
    expect(stops()).toEqual(["b"]);
    rerender(element({ disabled: ["a"], selected: "c" }));
    expect(stops()).toEqual(["c"]);
    rerender(element({ disabled: ["a"] }));
    expect(stops()).toEqual(["b"]);
    rerender(element({ disabled: ["a"], selected: "b" }));
    expect(stops()).toEqual(["b"]);
  });

  it("is another tab when the selected one is disabled", () => {
    render(element({ selected: "a", disabled: ["a"] }));
    expect(stops()).toContain("b");
  });
});
