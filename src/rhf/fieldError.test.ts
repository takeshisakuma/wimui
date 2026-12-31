import { describe, expect, it } from "vitest";
import { getFieldErrorFlag, getFieldErrorMessage } from "./fieldError";

describe("getFieldErrorMessage", () => {
  it("returns undefined for empty error", () => {
    expect(getFieldErrorMessage(undefined)).toBeUndefined();
  });

  it("returns the root message", () => {
    expect(getFieldErrorMessage({ type: "required", message: "Required" })).toBe("Required");
  });

  it("ignores empty message strings", () => {
    expect(getFieldErrorMessage({ type: "required", message: "" })).toBeUndefined();
  });

  it("finds a nested message when root has none", () => {
    expect(
      getFieldErrorMessage({
        type: "custom",
        message: undefined,
        email: { type: "email", message: "Invalid email" },
      } as never),
    ).toBe("Invalid email");
  });
});

describe("getFieldErrorMessage: errors that hold an element", () => {
  // react-hook-form はエラーに入力欄の要素（ref）を入れる。要素は React の内部を通って循環している
  it("does not walk into the element", () => {
    const element: Record<string, unknown> = { tagName: "INPUT" };
    element.fiber = { stateNode: element, message: "not an error" };
    expect(getFieldErrorMessage({ type: "required", message: "", ref: element } as never)).toBeUndefined();
  });
});

describe("getFieldErrorFlag", () => {
  it("is true when a message exists", () => {
    expect(getFieldErrorFlag({ type: "required", message: "Required" })).toBe(true);
  });

  it("is false when error is undefined", () => {
    expect(getFieldErrorFlag(undefined)).toBe(false);
  });
});
