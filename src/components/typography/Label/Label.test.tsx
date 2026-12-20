import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Label } from "./Label";

describe("Label", () => {
  it("renders label text", () => {
    render(<Label label="Username" />);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("renders required badge", () => {
    render(<Label label="Username" required />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });

  it("renders optional badge", () => {
    render(<Label label="Username" showOptional />);
    expect(screen.getByText("Optional")).toBeInTheDocument();
  });

  it("renders children", () => {
    render(
      <Label label="Test">
        <input />
      </Label>,
    );
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  // T459: ブラウザは、中の最初のボタンをラベルの対象に選ぶ
  describe("clicking the label text", () => {
    it("focuses the field instead of pressing a button placed before it", () => {
      const onRemove = vi.fn();
      render(
        <Label label="Topics">
          <button type="button" onClick={onRemove}>Delete</button>
          <input />
        </Label>,
      );
      fireEvent.click(screen.getByText("Topics"));
      expect(onRemove).not.toHaveBeenCalled();
      expect(screen.getByRole("textbox")).toHaveFocus();
    });

    it("focuses a custom combobox instead of pressing its clear button", () => {
      const onClear = vi.fn();
      render(
        <Label label="Topics">
          <div role="combobox" tabIndex={0} aria-expanded="false" aria-controls="list" />
          <button type="button" onClick={onClear}>Clear</button>
        </Label>,
      );
      fireEvent.click(screen.getByText("Topics"));
      expect(onClear).not.toHaveBeenCalled();
      expect(screen.getByRole("combobox")).toHaveFocus();
    });

    it("does not press the button when the custom field itself is clicked", () => {
      const onClear = vi.fn();
      render(
        <Label label="Topics">
          <div role="combobox" tabIndex={0} aria-expanded="false" aria-controls="list" />
          <button type="button" onClick={onClear}>Clear</button>
        </Label>,
      );
      fireEvent.click(screen.getByRole("combobox"));
      expect(onClear).not.toHaveBeenCalled();
    });

    it("still lets the user press the button itself", () => {
      const onRemove = vi.fn();
      render(
        <Label label="Topics">
          <button type="button" onClick={onRemove}>Delete</button>
          <input />
        </Label>,
      );
      fireEvent.click(screen.getByRole("button"));
      expect(onRemove).toHaveBeenCalledTimes(1);
    });

    it("still toggles a checkbox and presses a lone button", () => {
      const onPress = vi.fn();
      render(
        <>
          <Label label="Agree"><input type="checkbox" /></Label>
          <Label label="Upload"><button type="button" onClick={onPress}>Choose</button></Label>
        </>,
      );
      fireEvent.click(screen.getByText("Agree"));
      expect(screen.getByRole("checkbox")).toBeChecked();
      fireEvent.click(screen.getByText("Upload"));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it("respects htmlFor and calls the consumer's onClick", () => {
      const onPress = vi.fn();
      const onClick = vi.fn();
      render(
        <Label label="Topics" htmlFor="target" onClick={onClick}>
          <button type="button" id="target" onClick={onPress}>Pick</button>
          <input />
        </Label>,
      );
      fireEvent.click(screen.getByText("Topics"));
      expect(onPress).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenCalled();
    });
  });
});
