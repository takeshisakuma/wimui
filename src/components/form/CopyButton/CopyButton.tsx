import React from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { Button } from "../../form/Button/Button";
import { Tooltip, TooltipTrigger, TooltipContent } from "../../overlay/Tooltip/Tooltip";
import { useCopyFeedback } from "../../_internal/useCopyFeedback";
import { ComponentSizeBasic } from "../../../types/tokens";

type CopyButtonProps = {
  /** Text copied to the clipboard */
  value: string;
  /** Size of the button */
  size?: ComponentSizeBasic;
  /** Additional class names */
  className?: string;
  /** Accessible label for the button */
  "aria-label"?: string;
  /** ID of the element that labels the button. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the button. */
  "aria-describedby"?: string;
  /** Tooltip label before copying */
  copyLabel?: string;
  /** Tooltip label after copying */
  copiedLabel?: string;
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Trigger content when `asChild` is true */
  children?: React.ReactNode;
};

export const CopyButton = ({
  value,
  size = "md",
  className,
  "aria-label": ariaLabel,
  // 参照で付ける名前と説明も、ボタンへ届ける（T340）。以前は受ける口が無く、渡しても捨てられていた。
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  copyLabel,
  copiedLabel,
  asChild = false,
  children,
}: CopyButtonProps) => {
  const { t } = useWimTranslation(commonNs);
  const copiedText = copiedLabel ?? t("copied");
  const { copied, copy, region } = useCopyFeedback(copiedText);

  const copyText = copyLabel ?? t("copy.to_clipboard");

  return (
    <Tooltip>
      {region}
      <TooltipTrigger asChild>
        <Button
          asChild={asChild}
          variant="ghost"
          size={size}
          icon={asChild ? undefined : copied ? "CheckIcon" : "CopyIcon"}
          intent={copied ? "success" : "default"}
          onClick={() => void copy(value)}
          className={classNames("wim-copy-button", className)}
          // aria-labelledby を渡したときも、aria-label は残す（参照が勝つので、名前は変わらない）。外すと、
          // Button が、名前の無いアイコンだけのボタンにアイコン名（"CopyIcon"）を名前として付ける。
          // 名前は、コピーできたあとも替えない（useCopyFeedback）
          aria-label={ariaLabel || copyText}
          aria-labelledby={ariaLabelledBy}
          // 未指定の `undefined` を渡すと、ツールチップが付ける `aria-describedby` を上書きして消す。
          // 名前とツールチップの文が同じときは Tooltip 側で外す（T398）。コピーできたあいだは、ツールチップの文が
          // 名前と変わるので、ここで外す（説明が付いたり消えたりすると、結果が二重に読まれうる）。
          {...(ariaDescribedBy || copied ? { "aria-describedby": ariaDescribedBy } : {})}
        >
          {asChild ? children : undefined}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{copied ? copiedText : copyText}</TooltipContent>
    </Tooltip>
  );
};
