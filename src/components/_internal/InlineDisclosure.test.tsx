import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { InlineDisclosure } from "./InlineDisclosure";
import { useEscapeLayer } from "./escapeStack";

const Outer = ({ onClose, children }: { onClose: () => void; children: ReactNode }) => {
  useEscapeLayer(true, onClose);
  return <>{children}</>;
};

describe("InlineDisclosure", () => {
  it("closes only itself on Escape when it is inside another layer, and returns focus to the button", () => {
    const onClose = vi.fn();
    render(
      <Outer onClose={onClose}>
        <InlineDisclosure trigger="…" label="More">
          <li>
            <button type="button">One</button>
          </li>
        </InlineDisclosure>
      </Outer>,
    );
    const trigger = screen.getByRole("button", { name: "More" });
    fireEvent.click(trigger);
    screen.getByRole("button", { name: "One" }).focus();
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("names the button with its label followed by the referenced text", () => {
    render(
      <>
        <span id="item">Draft</span>
        <InlineDisclosure trigger="…" label="Move" labelSuffixId="item" closeOnSelect>
          <li>
            <button type="button">Up</button>
          </li>
        </InlineDisclosure>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Move Draft" });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "Up" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });
});
