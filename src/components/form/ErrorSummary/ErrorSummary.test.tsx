import React from "react";
import { describe, it, expect, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { ErrorSummary, type ErrorSummaryItem } from "./ErrorSummary";
import { Input } from "../Input/Input";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { DateRangePicker } from "../DateRangePicker/DateRangePicker";
import { Select } from "../Select/Select";
import { getFieldErrorMessage } from "../../../rhf/fieldError";

vi.mock("react-i18next", async () => ({
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const one: ErrorSummaryItem[] = [{ targetId: "mail", message: "Enter your email" }];
const two: ErrorSummaryItem[] = [...one, { targetId: "shop", message: "Enter the shop name" }];
const summary = () => screen.getByRole("group", { name: "There is a problem with the form" });

describe("ErrorSummary", () => {
  it("renders nothing while there are no errors", () => {
    const { container } = render(<ErrorSummary errors={[]} attempt={1} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("lists the errors in the given order, named by its title and without the alert role", () => {
    render(<ErrorSummary errors={two} />);
    expect(summary()).toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["Enter your email", "Enter the shop name"]);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("passes the ref, attributes, title and titleTag", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ErrorSummary ref={ref} errors={one} id="summary" className="mine" title="Fix these" titleTag="h2" />);
    const root = screen.getByRole("group", { name: "Fix these" });
    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute("id", "summary");
    expect(root).toHaveClass("mine", "wim-error-summary");
    expect(screen.getByRole("heading", { level: 2, name: "Fix these" })).toBeInTheDocument();
  });

  it("can be named with aria-label", () => {
    render(<ErrorSummary errors={one} aria-label="Problems" />);
    expect(screen.getByRole("group", { name: "Problems" })).toBeInTheDocument();
  });

  describe("focus on submit", () => {
    it("does not move focus without a submit", () => {
      render(<ErrorSummary errors={one} />);
      expect(document.body).toHaveFocus();
    });

    it("moves focus each time attempt increases, even when the number of errors is the same", () => {
      const { rerender } = render(<ErrorSummary errors={[]} attempt={0} />);
      rerender(<ErrorSummary errors={one} attempt={1} />);
      expect(summary()).toHaveFocus();
      act(() => summary().blur());
      rerender(<ErrorSummary errors={one} attempt={2} />);
      expect(summary()).toHaveFocus();
    });

    it("moves focus when it first appears after a submit", () => {
      render(<ErrorSummary errors={one} attempt={1} />);
      expect(summary()).toHaveFocus();
    });

    it("never takes focus when errors change between submits", () => {
      const { rerender } = render(<ErrorSummary errors={one} attempt={1} />);
      act(() => summary().blur());
      rerender(<ErrorSummary errors={two} attempt={1} />);
      expect(summary()).not.toHaveFocus();
    });

    it("does not take focus for an error that appears after a submit without errors", () => {
      const { rerender } = render(<ErrorSummary errors={[]} attempt={1} />);
      rerender(<ErrorSummary errors={one} attempt={1} />);
      expect(summary()).not.toHaveFocus();
    });

    it("moves focus again after the count is reset", () => {
      const { rerender } = render(<ErrorSummary errors={one} attempt={3} />);
      act(() => summary().blur());
      rerender(<ErrorSummary errors={[]} attempt={0} />);
      rerender(<ErrorSummary errors={one} attempt={1} />);
      expect(summary()).toHaveFocus();
    });
  });

  describe("pressing an item", () => {
    const press = async (field: React.ReactNode, targetId = "field") => {
      render(
        <>
          <ErrorSummary errors={[{ targetId, message: "Fix it" }]} />
          {field}
        </>,
      );
      await userEvent.click(screen.getByRole("link", { name: "Fix it" }));
    };

    it("focuses a field whose id is on the control", async () => {
      await press(<Input id="field" label="Email" error="Fix it" />);
      expect(screen.getByRole("textbox", { name: "Email" })).toHaveFocus();
      expect(window.location.hash).toBe("");
    });

    it("focuses the trigger of a Select", async () => {
      await press(<Select id="field" label="Beans" options={[{ label: "A", value: "a" }]} error="Fix it" />);
      expect(screen.getByRole("combobox", { name: "Beans" })).toHaveFocus();
    });

    it("focuses the first control when the id is on a group", async () => {
      await press(<RadioGroup id="field" name="r" label="Grind" options={[{ label: "Whole", value: "w" }, { label: "Paper", value: "p" }]} error="Fix it" />);
      expect(screen.getByRole("radio", { name: "Whole" })).toHaveFocus();
    });

    it("prefers the invalid control inside a group", async () => {
      await press(
        <div id="field">
          <Input label="First" />
          <Input label="Second" error="Fix it" />
        </div>,
      );
      expect(screen.getByRole("textbox", { name: "Second" })).toHaveFocus();
    });

    it("reaches a DateRangePicker", async () => {
      await press(<DateRangePicker id="field" label="Stay" error="Fix it" />);
      expect(screen.getByRole("group", { name: "Stay" })).toContainElement(document.activeElement as HTMLElement);
    });

    it("focuses the element itself when nothing inside can be operated", async () => {
      await press(<section id="field" data-testid="section">Text</section>);
      expect(screen.getByTestId("section")).toHaveFocus();
    });

    it("does nothing harmful when the field is missing", async () => {
      await press(null, "missing");
      expect(screen.getByRole("link", { name: "Fix it" })).toHaveFocus();
    });
  });

  it("works with react-hook-form", async () => {
    const Form = () => {
      const { register, handleSubmit, formState } = useForm<{ mail: string }>({ shouldFocusError: false });
      const message = getFieldErrorMessage(formState.errors.mail);
      return (
        <form noValidate onSubmit={handleSubmit(() => {})}>
          <ErrorSummary attempt={formState.submitCount} errors={message ? [{ targetId: "mail", message }] : []} />
          <Input id="mail" label="Email" error={message} {...register("mail", { required: "Enter your email" })} />
          <button type="submit">Send</button>
        </form>
      );
    };
    render(<Form />);
    const send = screen.getByRole("button", { name: "Send" });
    await userEvent.click(send);
    expect(await screen.findByRole("group", { name: "There is a problem with the form" })).toHaveFocus();
    // 直さずに送り直しても、一覧へ戻る
    await userEvent.click(send);
    await vi.waitFor(() => expect(summary()).toHaveFocus());
    await userEvent.click(screen.getByRole("link", { name: "Enter your email" }));
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveFocus();
  });
});
