import type React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { mergeRefs } from "./mergeRefs";
import { useMergedRef } from "../../hooks/useMergedRef";

// React 19 では、ref の関数が後始末を返せる。返したときは、外れるときに null ではなく後始末が呼ばれる
const Hook = ({ outer }: { outer: React.Ref<HTMLDivElement> }) => <div ref={useMergedRef(outer, undefined)} />;
const Plain = ({ outer }: { outer: React.Ref<HTMLDivElement> }) => <div ref={mergeRefs(outer, undefined)} />;

describe.each([["useMergedRef", Hook], ["mergeRefs", Plain]])("%s with a ref callback", (_name, C) => {
  it("calls the returned cleanup instead of passing null", () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { unmount } = render(<C outer={ref} />);
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).not.toHaveBeenCalledWith(null);
  });

  it("still passes null when nothing is returned", () => {
    const ref = vi.fn(() => undefined);
    const { unmount } = render(<C outer={ref} />);
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });
});
