import { act, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SnackbarProvider, useSnackbar } from "./Snackbar";

const Demo = ({ run }: { run: (api: ReturnType<typeof useSnackbar>) => void }) => {
  const api = useSnackbar();
  return <button onClick={() => run(api)}>run</button>;
};

describe("SnackbarProvider: messages that are still waiting to appear", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const start = (run: (api: ReturnType<typeof useSnackbar>) => void) => {
    render(<SnackbarProvider><Demo run={run} /></SnackbarProvider>);
    fireEvent.click(screen.getByText("run"));
    act(() => void vi.advanceTimersByTime(50));
  };

  it("does not show a message that was hidden right away", () => {
    start((api) => {
      api.showMessage("A");
      api.hideMessage();
    });
    expect(document.querySelector(".wim-snackbar")).toBeNull();
  });

  it("shows only the last of two messages", () => {
    const seen: (string | null | undefined)[] = [];
    start((api) => {
      api.showMessage("A");
      api.showMessage("B");
    });
    seen.push(document.querySelector(".wim-snackbar")?.textContent);
    expect(seen).toEqual(["B"]);
  });
});
