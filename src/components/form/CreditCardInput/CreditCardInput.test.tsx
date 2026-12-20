import { describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Label } from "../../typography/Label/Label";
import { CreditCardInput } from "./CreditCardInput";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe("CreditCardInput", () => {
  it("renders correctly", () => {
    render(<CreditCardInput defaultValue="4111111111111111" />);
    expect(screen.getByDisplayValue("4111 1111 1111 1111")).toBeInTheDocument();
  });

  it("supports asChild", () => {
    render(
      <CreditCardInput asChild>
        <input data-testid="child" defaultValue="1234" />
      </CreditCardInput>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it.each([
    ["4111111111111111", "visa"],
    ["5111111111111111", "mastercard"],
    ["2221000000000009", "mastercard"],
    ["2300000000000000", "mastercard"],
    ["2720990000000000", "mastercard"],
    ["2220000000000000", "generic"],
    ["2721000000000000", "generic"],
    ["341111111111111", "amex"],
    ["371111111111111", "amex"],
    ["6011111111111111", "discover"],
    ["6511111111111111", "discover"],
    ["3511111111111111", "jcb"],
    ["2131111111111111", "jcb"],
    ["1800111111111111", "jcb"],
    ["30011111111111", "diners"],
    ["36111111111111", "diners"],
    ["38111111111111", "diners"],
    ["9111111111111111", "generic"],
    ["", "generic"],
  ])("detects brand of %s as %s", (number, brand) => {
    const onBrandChange = vi.fn();
    render(<CreditCardInput defaultValue={number} onBrandChange={onBrandChange} />);
    expect(onBrandChange).toHaveBeenLastCalledWith(brand);
  });

  it("formats amex numbers as 4-6-5 and limits length", () => {
    render(<CreditCardInput defaultValue="341111111111111" />);
    const input = screen.getByDisplayValue("3411 111111 11111");
    expect(input).toHaveAttribute("maxlength", "17");
  });

  it("formats diners numbers as 4-6-4 and limits length", () => {
    render(<CreditCardInput defaultValue="30011111111111" />);
    const input = screen.getByDisplayValue("3001 111111 1111");
    expect(input).toHaveAttribute("maxlength", "16");
  });

  it("limits default brands to 16 digits plus separators", () => {
    render(<CreditCardInput defaultValue="4111111111111111" />);
    const input = screen.getByDisplayValue("4111 1111 1111 1111");
    expect(input).toHaveAttribute("maxlength", "19");
  });

  it("formats typed input and strips non-digits", async () => {
    const user = userEvent.setup();
    render(<CreditCardInput />);
    const input = screen.getByRole("textbox");

    await user.type(input, "4111abcd1111");
    expect(input).toHaveValue("4111 1111");
  });

  it("passes the formatted value to onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<CreditCardInput onChange={onChange} />);

    await user.type(screen.getByRole("textbox"), "41111");
    const lastEvent = onChange.mock.calls.at(-1)?.[0];
    expect(lastEvent.target.value).toBe("4111 1");
  });

  it("shows the brand name and announces it only when it changes", async () => {
    const user = userEvent.setup();
    const { container } = render(<CreditCardInput />);
    const input = screen.getByRole("textbox");
    const status = screen.getByRole("status");
    expect(screen.queryByTestId("input-suffix")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();

    await user.type(input, "4");
    expect(screen.getByTestId("input-suffix")).toHaveTextContent("Visa");
    // ブランド名を出すあいだは、カードの絵を出さない
    expect(container.querySelector("svg")).not.toBeInTheDocument();
    expect(input).toHaveAccessibleDescription("Visa");
    expect(status).toHaveTextContent("Visa");

    await user.clear(input);
    expect(screen.queryByTestId("input-suffix")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(status).toBeEmptyDOMElement();
  });

  it("empties the status region after the announcement, so a wrapping label does not name the field twice", () => {
    vi.useFakeTimers();
    try {
      render(
        <Label label="Card">
          <CreditCardInput />
        </Label>,
      );
      const input = screen.getByRole("textbox");
      fireEvent.change(input, { target: { value: "4" } });
      expect(screen.getByRole("status")).toHaveTextContent("Visa");
      act(() => vi.advanceTimersByTime(5000));
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
      expect(screen.getByTestId("input-suffix")).toHaveTextContent("Visa");
      // ブランドは名前ではなく説明に入る（T463。囲みの Label は、見出しの文字だけを名前にする）
      expect(input).toHaveAccessibleName("Card");
      expect(input).toHaveAccessibleDescription("Visa");
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not announce the brand of the initial value", () => {
    render(<CreditCardInput defaultValue="4111111111111111" />);
    expect(screen.getByTestId("input-suffix")).toHaveTextContent("Visa");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("passes a real event to onChange and keeps className", async () => {
    const user = userEvent.setup();
    const seen: unknown[] = [];
    const { container } = render(
      <CreditCardInput
        name="card"
        id="card-id"
        className="mine"
        onChange={(e) => {
          e.preventDefault();
          seen.push([e.target.name, e.target.id, e.target.value]);
        }}
      />,
    );
    await user.type(screen.getByRole("textbox"), "41111");
    expect(seen.at(-1)).toEqual(["card", "card-id", "4111 1"]);
    expect(container.querySelector(".wim-credit-card-input")).toHaveClass("mine");
  });

  it("formats the controlled value and keeps it under parent control", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<CreditCardInput value="34111" onChange={onChange} />);
    const input = screen.getByDisplayValue("3411 1");

    await user.type(input, "9");
    // controlled のため表示値は親の value のまま
    expect(input).toHaveValue("3411 1");
    expect(onChange).toHaveBeenCalled();
  });
});
