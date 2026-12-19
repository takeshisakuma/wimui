import type { Meta, StoryObj } from "@storybook/react-vite";

import React, { useState } from "react";
import { HamburgerMenu, HamburgerMenuProps } from "wimui";
import { openFirstPopup } from "../../playOpen";

const meta: Meta<typeof HamburgerMenu> = {
  title: "Components/Navigation Elements/HamburgerMenu",
  component: HamburgerMenu,
  parameters: {
    layout: "centered",
  },
  tags: [],
  argTypes: {
    open: {
      control: "boolean",
      description: "State of the menu (open/closed)",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "Size of the hamburger menu",
    },
    color: {
      control: "color",
      description: "Color of the bars",
    },
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof HamburgerMenu>;

// Define a render function that uses hooks
const renderWithState = (args: HamburgerMenuProps) => {
  const [open, setIsOpen] = useState(args.open || false);

  // Controls で `open` を変えたときだけ、状態を合わせる。`useEffect` で合わせると、最初の描画の直後にも
  // 初期値を書き戻し、その直前に入ったクリックを打ち消す（Open の play が CI でたまに落ちた）
  const [prevOpen, setPrevOpen] = useState(args.open);
  if (prevOpen !== args.open) {
    setPrevOpen(args.open);
    setIsOpen(args.open || false);
  }

  return <HamburgerMenu {...args} open={open} onOpenChange={setIsOpen} />;
};

export const Default: Story = {
  args: {
    open: false,
    size: "md",
  },
  render: renderWithState,
};

export const Small: Story = {
  args: {
    size: "sm",
  },
  render: renderWithState,
};

export const Large: Story = {
  args: {
    size: "lg",
  },
  render: renderWithState,
};

export const Colored: Story = {
  args: {
    color: "var(--wim-color-danger)",
  },
  render: renderWithState,
};

// 開いた姿。ほかのストーリーは閉じたまま撮られるので、開いた中身を変えても VRT と a11y の CI が
// 動かなかった。docs ページでは play が走らず閉じた姿になるので、載せても意味がない。
export const Open: Story = {
  ...Default,
  play: openFirstPopup,
};
