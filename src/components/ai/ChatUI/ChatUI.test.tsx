import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
  ChatContainer,
  ChatMessageList,
  ChatMessage,
  ChatInput,
  ChatAvatar,
  ChatToolCall,
  ChatSystemMessage,
} from "./ChatUI";
import styles from "./chat-ui.module.scss";

describe("ChatContainer", () => {
  it("renders children correctly", () => {
    render(
      <ChatContainer>
        <div>Test Content</div>
      </ChatContainer>,
    );
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ChatContainer className="custom-class">
        <div>Content</div>
      </ChatContainer>,
    );
    expect(container.firstChild).toHaveClass(
      styles.container,
      "custom-class",
    );
  });
});

describe("ChatMessageList", () => {
  it("renders messages correctly", () => {
    render(
      <ChatMessageList>
        <div>Message 1</div>
        <div>Message 2</div>
      </ChatMessageList>,
    );
    expect(screen.getByText("Message 1")).toBeInTheDocument();
    expect(screen.getByText("Message 2")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ChatMessageList className="custom-list">
        <div>Messages</div>
      </ChatMessageList>,
    );
    expect(container.firstChild).toHaveClass(
      styles.messageList,
      "custom-list",
    );
  });

  it("is a named log, so that added messages are read out", () => {
    render(<ChatMessageList><ChatMessage>Hi</ChatMessage></ChatMessageList>);
    expect(screen.getByRole("log", { name: "Conversation" })).toBeInTheDocument();
  });

  it("lets the app name it or keep it quiet", () => {
    render(<ChatMessageList aria-label="Support chat" aria-live="off">Hi</ChatMessageList>);
    expect(screen.getByRole("log", { name: "Support chat" })).toHaveAttribute("aria-live", "off");
  });

  it("is a tab stop only while it overflows", () => {
    const height = vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(500);
    const { unmount } = render(<ChatMessageList>Hi</ChatMessageList>);
    expect(screen.getByRole("log")).toHaveAttribute("tabindex", "0");
    unmount();
    height.mockRestore();
    render(<ChatMessageList>Hi</ChatMessageList>);
    expect(screen.getByRole("log")).not.toHaveAttribute("tabindex");
  });

  it("does not read out a tool call's status changes", () => {
    render(<ChatMessageList><ChatToolCall name="read_file" status="running" data-testid="call" /></ChatMessageList>);
    expect(screen.getByTestId("call")).toHaveAttribute("aria-live", "off");
  });
});

describe("ChatMessage typing", () => {
  // T501: 点の後ろに見えない文字が在ると、その前に差し込まれた返事をナレーターが読まなかった
  it("adds no hidden text after the dots", () => {
    render(<ChatMessage isTyping />);
    expect(document.body).toHaveTextContent(/^$/);
  });
});

describe("ChatMessage", () => {
  it("renders message content", () => {
    render(<ChatMessage>Hello World</ChatMessage>);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  it("renders with left position by default", () => {
    const { container } = render(<ChatMessage>Test</ChatMessage>);
    expect(container.firstChild).toHaveClass(styles.left);
  });

  it("renders with right position", () => {
    const { container } = render(
      <ChatMessage position="right">Test</ChatMessage>,
    );
    expect(container.firstChild).toHaveClass(styles.right);
  });

  // NOTE: ここで検証できるのは**クラスの付け外しまで**。Vitest の CSS モジュールは
  // 全キーに答えるので、`styles.hoverOnly` の存在を確かめたことにはならない
  // （実体の無いクラスを検証すると必ず通る、という既知の罠）。
  // 「実際に見えるか」はブラウザで opacity を実測して確認している（T62 / T70）。
  it("shows actions without hovering by default", () => {
    const { container } = render(<ChatMessage actions={<button>Good</button>}>Test</ChatMessage>);
    const actions = container.querySelector(`.${styles.actions}`);
    expect(actions).toBeInTheDocument();
    expect(actions).not.toHaveClass(styles.hoverOnly);
  });

  it("hides actions behind hover when actionsVisible is false", () => {
    const { container } = render(
      <ChatMessage actions={<button>Good</button>} actionsVisible={false}>
        Test
      </ChatMessage>,
    );
    expect(container.querySelector(`.${styles.actions}`)).toHaveClass(styles.hoverOnly);
  });

  it("renders sender name when provided", () => {
    render(<ChatMessage senderName="John Doe">Message</ChatMessage>);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("renders timestamp when provided", () => {
    render(<ChatMessage timestamp="10:30 AM">Message</ChatMessage>);
    expect(screen.getByText("10:30 AM")).toBeInTheDocument();
  });

  it("renders avatar when showAvatar is true", () => {
    render(
      <ChatMessage showAvatar avatar={<div>Avatar</div>}>
        Message
      </ChatMessage>,
    );
    expect(screen.getByText("Avatar")).toBeInTheDocument();
  });

  it("does not render avatar when showAvatar is false", () => {
    render(
      <ChatMessage showAvatar={false} avatar={<div>Avatar</div>}>
        Message
      </ChatMessage>,
    );
    expect(screen.queryByText("Avatar")).not.toBeInTheDocument();
  });

  it("applies variant classes", () => {
    const { container } = render(
      <ChatMessage variant="sent">Test</ChatMessage>,
    );
    expect(container.firstChild).toHaveClass(styles.sent);
  });
});

describe("ChatInput", () => {
  it("renders input field", () => {
    render(<ChatInput placeholder="Type a message..." />);
    expect(
      screen.getByPlaceholderText("Type a message..."),
    ).toBeInTheDocument();
  });

  it("renders send button by default", () => {
    render(<ChatInput sendButtonLabel="Send" />);
    expect(screen.getByRole("button", { name: "Send" })).toBeInTheDocument();
  });

  it("does not render send button when showSendButton is false", () => {
    render(<ChatInput showSendButton={false} sendButtonLabel="Send" />);
    expect(
      screen.queryByRole("button", { name: "Send" }),
    ).not.toBeInTheDocument();
  });

  it("calls onSend when send button is clicked", () => {
    const handleSend = vi.fn();
    render(<ChatInput onSend={handleSend} />);

    const input = screen.getByRole("textbox");
    const sendButton = screen.getByRole("button");

    fireEvent.change(input, { target: { value: "Test message" } });
    fireEvent.click(sendButton);

    expect(handleSend).toHaveBeenCalledWith("Test message");
  });

  it("calls onSend when Enter key is pressed", () => {
    const handleSend = vi.fn();
    render(<ChatInput onSend={handleSend} />);

    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "Test message" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter", keyCode: 13, which: 13 });

    expect(handleSend).toHaveBeenCalledWith("Test message");
  });

  it("clears input after sending", () => {
    const handleSend = vi.fn();
    render(<ChatInput onSend={handleSend} />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const sendButton = screen.getByRole("button");

    fireEvent.change(input, { target: { value: "Test message" } });
    fireEvent.click(sendButton);

    expect(input.value).toBe("");
  });

  // T454: 押せないことは aria-disabled で伝える（disabled にすると、送った直後にフォーカスが落ちる）
  it("marks the send button aria-disabled when input is empty, and does not send", () => {
    const onSend = vi.fn();
    render(<ChatInput onSend={onSend} />);
    const sendButton = screen.getByRole("button");
    expect(sendButton).toHaveAttribute("aria-disabled", "true");
    expect(sendButton).toBeEnabled();
    fireEvent.click(sendButton);
    expect(onSend).not.toHaveBeenCalled();
  });

  it("enables send button when input has text", () => {
    render(<ChatInput />);
    const input = screen.getByRole("textbox");
    const sendButton = screen.getByRole("button");

    fireEvent.change(input, { target: { value: "Test" } });
    expect(sendButton).not.toBeDisabled();
  });
});

describe("ChatAvatar", () => {
  it("renders image when src is provided", () => {
    render(
      <ChatAvatar src="https://example.com/avatar.jpg" alt="User Avatar" />,
    );
    const img = screen.getByAltText("User Avatar");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("renders fallback when src is not provided", () => {
    render(<ChatAvatar alt="John Doe" />);
    expect(screen.getByText("J")).toBeInTheDocument();
  });

  it("renders custom fallback when provided", () => {
    render(<ChatAvatar fallback="JD" alt="John Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("applies size classes", () => {
    const { container } = render(<ChatAvatar size="lg" />);
    expect(container.firstChild).toHaveClass(styles.lg);
  });

  it("shows fallback when image fails to load", () => {
    render(<ChatAvatar src="invalid-url.jpg" alt="User" />);
    const img = screen.getByAltText("User");

    fireEvent.error(img);

    expect(screen.getByText("U")).toBeInTheDocument();
  });
});

describe("ChatMessage metadata", () => {
  it("shows metadata on the timestamp line", () => {
    render(
      <ChatMessage timestamp="14:05" metadata="model-x · 1,204 tokens">
        Hi
      </ChatMessage>,
    );
    expect(screen.getByText("14:05 · model-x · 1,204 tokens")).toBeInTheDocument();
  });

  it("shows metadata without a timestamp", () => {
    render(<ChatMessage metadata="3.2s">Hi</ChatMessage>);
    expect(screen.getByText("3.2s")).toBeInTheDocument();
  });
});

describe("ChatToolCall", () => {
  it("is collapsed by default and toggles input and output", () => {
    render(
      <ChatToolCall
        name="search_incidents"
        input={<pre>{'{"days":30}'}</pre>}
        output={<pre>6 incidents</pre>}
      />,
    );
    const toggle = screen.getByRole("button", { name: /search_incidents/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("6 incidents")).not.toBeVisible();

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("6 incidents")).toBeVisible();
    expect(document.getElementById(toggle.getAttribute("aria-controls")!)).toContainElement(
      screen.getByText("6 incidents"),
    );
  });

  it("puts the status in the toggle's name", () => {
    render(<ChatToolCall name="run_query" status="error" output="timeout" />);
    expect(screen.getByRole("button", { name: /run_query.*Error/ })).toBeInTheDocument();
  });

  it("shows a call the user stopped as cancelled, neither busy nor an error", () => {
    const { container } = render(<ChatToolCall name="run_tests" status="cancelled" input="npm test" />);
    expect(screen.getByRole("button", { name: /run_tests.*Cancelled/ })).toBeInTheDocument();
    expect(container.querySelector("[aria-busy]")).toBeNull();
    expect(container.querySelector(".toolSpinner")).toBeNull();
    expect(container.querySelector(".error")).toBeNull();
  });

  it("is not a button when there is nothing to expand", () => {
    render(<ChatToolCall name="ping" status="running" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("ping").closest("[aria-busy]")).toHaveAttribute("aria-busy", "true");
  });

  it("shows a string input as preformatted text, not a Tab stop while it fits", () => {
    render(<ChatToolCall name="ping" input={'{\n  "host": "a"\n}'} defaultExpanded />);
    const pre = screen.getByText(/"host": "a"/);
    expect(pre.tagName).toBe("PRE");
    expect(pre).not.toHaveAttribute("tabindex");
  });

  it("starts expanded with defaultExpanded", () => {
    render(<ChatToolCall name="ping" input="{}" defaultExpanded />);
    expect(screen.getByRole("button", { name: /ping/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("{}")).toBeVisible();
  });
});

describe("ChatSystemMessage", () => {
  it("renders the notice and the action", () => {
    render(
      <ChatSystemMessage intent="danger" action={<button type="button">Retry</button>}>
        No answer arrived
      </ChatSystemMessage>,
    );
    expect(screen.getByText("No answer arrived")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });

  it("is not a live region", () => {
    const { container } = render(<ChatSystemMessage>Model changed</ChatSystemMessage>);
    expect(container.querySelector("[role=status],[role=alert],[aria-live]")).toBeNull();
  });

  it("ChatInput: starts from defaultValue", () => {
    render(<ChatInput defaultValue="draft" />);
    expect(screen.getByRole("textbox")).toHaveValue("draft");
  });

  it("ChatAvatar: tries again when src changes after an error", () => {
    const { rerender } = render(<ChatAvatar src="/broken.png" alt="Ann" />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("img")).toBeNull();
    rerender(<ChatAvatar src="/ok.png" alt="Ann" />);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/ok.png");
  });
});
