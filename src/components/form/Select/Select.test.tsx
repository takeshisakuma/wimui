import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Select } from "./Select";
import React from "react";
import styles from "./select.module.scss";

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();
 
describe("Select", () => {
  const options = [
    { label: "Apple", value: "1" },
    { label: "Banana", value: "2" },
    { label: "Orange", value: "3", disabled: true },
  ];

  it("renders with placeholder", () => {
    render(<Select options={options} placeholder="Select item" />);
    expect(screen.getByText("Select item")).toBeInTheDocument();
  });

  it("opens dropdown and selects an option", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);

    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);

    const option1 = screen.getByRole("option", { name: "Apple" });
    fireEvent.click(option1);

    expect(onChange).toHaveBeenCalledWith("1");
    await waitFor(
      () => {
        expect(
          screen.getByRole("option", { name: "Apple" }),
        ).toBeInTheDocument();
      },
      { timeout: 1000 },
    );
  });

  it("shows label when provided", () => {
    render(<Select options={options} label="My Label" />);
    expect(screen.getByText("My Label")).toBeInTheDocument();
  });

  it("does not select disabled options", () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    const disabledOption = screen.getByText("Orange");
    fireEvent.click(disabledOption);

    expect(onChange).not.toHaveBeenCalled();
  });

  it("handles searchable select", async () => {
    const user = userEvent.setup();
    render(<Select options={options} searchable searchPlaceholder="Search..." />);
    
    await user.click(screen.getByRole("combobox"));
    const searchInput = screen.getByPlaceholderText("Search...");
    
    await user.type(searchInput, "Banana");
    
    // Check if Banana is visible
    await waitFor(() => {
      const opt2 = screen.queryByRole("option", { name: /Banana/i });
      expect(opt2).not.toBeNull();
    });
    
    expect(screen.queryByRole("option", { name: /Apple/i })).toBeNull();
  });

  it("handles grouped options", async () => {
    const groupedOptions = [
      { label: "Group A", options: [{ label: "A1", value: "a1" }] },
      { label: "Group B", options: [{ label: "B1", value: "b1" }] },
    ];
    render(<Select options={groupedOptions} grouped />);
    
    fireEvent.click(screen.getByRole("combobox"));
    // 見出しは見た目だけ大文字。読み上げ用の文字は元の大小のまま（VisualUppercase）
    await waitFor(() => expect(screen.queryAllByText("Group A")).toHaveLength(2));
    expect(screen.getByText(/A1/i)).toBeInTheDocument();
  });

  it("handles keyboard navigation: ArrowDown, ArrowUp, Enter", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    const trigger = screen.getByRole("combobox");
    
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Enter" });
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeNull();
    });
    
    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // Goes to Apple
    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // Goes to Banana
    fireEvent.keyDown(trigger, { key: "Enter" });
    
    await waitFor(() => expect(onChange).toHaveBeenCalledWith("2"));
  });

  it("handles allowClear", () => {
    const onChange = vi.fn();
    render(
      <Select
        options={options}
        defaultValue="1"
        allowClear
        onChange={onChange}
      />
    );
    
    const clearButton = screen.getByLabelText(/clear input/i);
    fireEvent.click(clearButton);

    expect(onChange).toHaveBeenCalledWith("");
  });

  it("highlights option on mouse enter", async () => {
    render(<Select options={options} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);

    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    const opt2 = screen.getByText("Banana").closest("[role='option']")!;
    fireEvent.mouseEnter(opt2);
    expect(screen.getByText("Banana")).toBeInTheDocument();
  });

  it("renders separator option", async () => {
    const optionsWithSeparator = [
      { label: "Apple", value: "1" },
      { type: "separator" as const },
      { label: "Banana", value: "2" },
    ];
    render(<Select options={optionsWithSeparator} />);
    fireEvent.click(screen.getByRole("combobox"));

    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
    const separator = document.querySelector(`.${styles.separator}`);
    expect(separator).toBeInTheDocument();
  });

  it("highlights option on mouse enter in non-grouped path", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    fireEvent.click(screen.getByRole("combobox"));

    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    const banana = screen.getByText("Banana").closest("[role='option']")!;
    fireEvent.mouseEnter(banana);

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("2");
  });

  it("closes dropdown on Escape key", async () => {
    render(<Select options={options} />);
    fireEvent.click(screen.getByRole("combobox"));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  });

  it("closes dropdown on Tab key without blocking the default tab order", async () => {
    render(<Select options={options} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    // 既定の動作（次の要素へ進む）は止めない
    const notPrevented = fireEvent.keyDown(trigger, { key: "Tab" });
    expect(notPrevented).toBe(true);
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens dropdown on Space key", async () => {
    render(<Select options={options} />);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: " " });
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
  });

  it("navigates up with ArrowUp key", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    const trigger = screen.getByRole("combobox");

    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // open
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // → Apple (index 0)
    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // → Banana (index 1)
    fireEvent.keyDown(trigger, { key: "ArrowUp" });   // → Apple (index 0)
    fireEvent.keyDown(trigger, { key: "Enter" });

    await waitFor(() => expect(onChange).toHaveBeenCalledWith("1"));
  });

  it("navigates to first item with Home key", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    const trigger = screen.getByRole("combobox");

    fireEvent.keyDown(trigger, { key: "Enter" }); // open
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // Apple
    fireEvent.keyDown(trigger, { key: "ArrowDown" }); // Banana
    fireEvent.keyDown(trigger, { key: "Home" });       // back to Apple
    fireEvent.keyDown(trigger, { key: "Enter" });

    await waitFor(() => expect(onChange).toHaveBeenCalledWith("1"));
  });

  it("navigates to last enabled item with End key", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    const trigger = screen.getByRole("combobox");

    fireEvent.keyDown(trigger, { key: "Enter" }); // open
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    fireEvent.keyDown(trigger, { key: "End" });
    // 動いた先を見る（CI-19）。以前は「onChange が呼ばれない」だけを見ていた。
    const activeId = trigger.getAttribute("aria-activedescendant");
    expect(activeId).toBeTruthy();
    // 末尾の Orange は無効なので、End はその手前の、最後の有効な Banana へ移る（T370）。
    // 以前は無効の Orange に止まり、このテストもそれを確かめていた
    expect(document.getElementById(activeId as string)).toHaveTextContent("Banana");
    fireEvent.keyDown(trigger, { key: "Enter" });
    await waitFor(() => expect(onChange).toHaveBeenCalledWith("2"));
  });

  it("closes on outside click", async () => {
    render(
      <div>
        <Select options={options} />
        <button>Outside</button>
      </div>,
    );
    fireEvent.click(screen.getByRole("combobox"));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());

    fireEvent.mouseDown(screen.getByRole("button", { name: "Outside" }));
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  });

  it("does not open when disabled", () => {
    render(<Select options={options} disabled />);
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("does not clear when disabled", () => {
    const onChange = vi.fn();
    render(<Select options={options} defaultValue="1" allowClear disabled onChange={onChange} />);
    // clear button is not shown when disabled
    expect(screen.queryByLabelText(/clear input/i)).not.toBeInTheDocument();
  });

  it("controlled mode: displays value from prop", () => {
    render(<Select options={options} value="2" />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Banana");
  });

  it("controlled mode: calls onChange but does not change displayed value without prop update", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<Select options={options} value="1" onChange={onChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
    fireEvent.click(screen.getByRole("option", { name: "Banana" }));

    expect(onChange).toHaveBeenCalledWith("2");
    // controlled value unchanged → still shows Apple
    rerender(<Select options={options} value="1" onChange={onChange} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Apple");
  });

  it("uses custom filterOption", async () => {
    const user = userEvent.setup();
    const filterOption = vi.fn((opt, search) =>
      (opt.value as string).startsWith(search),
    );
    render(
      <Select options={options} searchable filterOption={filterOption} searchPlaceholder="Search..." />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.type(screen.getByPlaceholderText("Search..."), "1");

    await waitFor(() => expect(filterOption).toHaveBeenCalled());
    expect(screen.queryByRole("option", { name: "Apple" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Banana" })).not.toBeInTheDocument();
  });

  it("shows no-options label when search returns empty", async () => {
    const user = userEvent.setup();
    render(
      <Select
        options={options}
        searchable
        searchPlaceholder="Search..."
        noOptionsFoundLabel="Nothing found"
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.type(screen.getByPlaceholderText("Search..."), "zzz");

    await waitFor(() => expect(screen.getByText("Nothing found")).toBeInTheDocument());
  });

  it("renders error state", () => {
    render(<Select options={options} error="Required field" />);
    expect(screen.getByText("Required field")).toBeInTheDocument();
  });

  it("shows selected label in trigger after selection in uncontrolled mode", async () => {
    render(<Select options={options} />);
    fireEvent.click(screen.getByRole("combobox"));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
    fireEvent.click(screen.getByRole("option", { name: "Apple" }));
    await waitFor(() =>
      expect(screen.getByRole("combobox")).toHaveTextContent("Apple"),
    );
  });

  it("grouped mode with search filters within groups", async () => {
    const user = userEvent.setup();
    const groupedOptions = [
      { label: "Fruits", options: [{ label: "Apple", value: "apple" }, { label: "Banana", value: "banana" }] },
      { label: "Vegs", options: [{ label: "Carrot", value: "carrot" }] },
    ];
    render(<Select options={groupedOptions} grouped searchable searchPlaceholder="Search..." />);

    await user.click(screen.getByRole("combobox"));
    await user.type(screen.getByPlaceholderText("Search..."), "Carrot");

    await waitFor(() => expect(screen.queryByRole("option", { name: "Carrot" })).toBeInTheDocument());
    expect(screen.queryByRole("option", { name: "Apple" })).not.toBeInTheDocument();
  });

  it("文字を打つと、先頭が一致する項目へ移る（T370。閉じていれば開いて移る）", async () => {
    render(<Select options={options} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.keyDown(trigger, { key: "b" });
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
    const activeId = trigger.getAttribute("aria-activedescendant");
    expect(document.getElementById(activeId as string)).toHaveTextContent("Banana");
  });

  it("文字を打っても、無効の項目には移らない（T370）", async () => {
    render(<Select options={options} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.keyDown(trigger, { key: "o" });
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("検索欄では空白を打てる。候補にいても選ばず、Enter で選ぶ", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const cities = [
      { value: "newark", label: "Newark" },
      { value: "ny", label: "New York" },
    ];
    render(<Select options={cities} searchable searchPlaceholder="Search..." onChange={onChange} />);

    await user.click(screen.getByRole("combobox"));
    const search = screen.getByPlaceholderText("Search...");
    await user.type(search, "New{ArrowDown} Y");

    expect(search).toHaveValue("New Y");
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getAllByRole("option")).toHaveLength(1);

    await user.keyboard("{ArrowDown}{Enter}");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("検索できる設定でも、引き金の上の空白は一覧を開く", async () => {
    render(<Select options={options} searchable searchPlaceholder="Search..." />);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: " " });
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeNull());
  });
});
