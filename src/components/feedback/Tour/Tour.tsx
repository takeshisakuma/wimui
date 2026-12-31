import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import classNames from "classnames";
import { Portal } from "../../overlay/Portal/Portal";
import { FocusTrap } from "../../overlay/FocusTrap/FocusTrap";
import { Button } from "../../form/Button/Button";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import styles from "./tour.module.scss";
import { observeMove } from "../../_internal/observeMove";
import { useEscapeLayer } from "../../_internal/escapeStack";

type TourStep = {
  target: string; // CSS selector
  title: string;
  description: string;
  placement?: "top" | "bottom" | "left" | "right";
};

type TourProps = {
  /**
   * Steps of the tour. Each step targets an element via a CSS selector.
   */
  steps: TourStep[];
  /**
   * Whether the tour is shown.
   */
  open: boolean;
  /**
   * Called when the tour is dismissed before completion.
   */
  onClose: () => void;
  /**
   * Called when the last step is completed.
   */
  onFinish?: () => void;
};

const VIEW_MARGIN = 16;

function fontSpec(element: Element) {
  const cs = getComputedStyle(element);
  return `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
}

async function waitForTargetFonts(element: Element) {
  const fonts = document.fonts;
  if (!fonts || typeof fonts.load !== "function") return;
  try {
    await fonts.load(fontSpec(element));
  } catch {
    // jsdom / 不正な spec。測る側でフォールバック字形になる。
  }
  // `.ready` はページ先頭の 1 回しか解決しない。未要求の面が後から
  // loading に入っても待たない（Treemap と同じ。T44 / T197）。
  while (fonts.status === "loading") {
    await new Promise<void>((resolve) => {
      fonts.addEventListener("loadingdone", () => resolve(), { once: true });
    });
  }
}

function shouldWaitForTargetFonts(element: Element) {
  const fonts = document.fonts;
  if (!fonts || typeof fonts.load !== "function") return false;
  if (fonts.status === "loading") return true;
  return typeof fonts.check === "function" && !fonts.check(fontSpec(element));
}

function rectsEqual(a: DOMRect, b: DOMRect) {
  return (
    Math.round(a.top) === Math.round(b.top) &&
    Math.round(a.left) === Math.round(b.left) &&
    Math.round(a.width) === Math.round(b.width) &&
    Math.round(a.height) === Math.round(b.height)
  );
}

function isFullyVisible(rect: DOMRect) {
  return (
    rect.top >= VIEW_MARGIN &&
    rect.bottom <= window.innerHeight - VIEW_MARGIN &&
    rect.left >= VIEW_MARGIN &&
    rect.right <= window.innerWidth - VIEW_MARGIN
  );
}

export const Tour = ({ steps, open, onClose, onFinish }: TourProps) => {
  const { t } = useWimTranslation(commonNs);
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  // 測る前（吹き出しはまだ出さない）と、相手が画面に無いと分かったあと（中央に出す）を分ける
  const [isTargetMissing, setIsTargetMissing] = useState(false);
  // 途中で閉じても、次に開いたときは最初のステップから始める
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    setCurrentStep(0);
  }
  const step = steps[currentStep];
  const target = step?.target;

  useLayoutEffect(() => {
    if (!open || !target) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTargetRect(null);
      setIsTargetMissing(false);
      return;
    }

    let cancelled = false;
    const apply = (next: DOMRect | null) => {
      if (cancelled) return;
      setIsTargetMissing(!next);
      setTargetRect((prev) => {
        if (!next) return null;
        if (prev && rectsEqual(prev, next)) return prev;
        return next;
      });
    };

    const place = () => {
      const element = document.querySelector(target);
      if (!element) {
        apply(null);
        return;
      }
      // 画面内なら動かさない。center へ寄せると fixed のバブルが置いたあとに追従して見える。
      if (!isFullyVisible(element.getBoundingClientRect())) {
        element.scrollIntoView({
          block: "center",
          inline: "nearest",
        });
      }
      apply(element.getBoundingClientRect());
    };

    const measure = () => {
      const element = document.querySelector(target);
      apply(element ? element.getBoundingClientRect() : null);
    };

    // スクロールしなくても、対象の位置は変わる（上にある中身の高さが変わったとき）。以前は resize と
    // scroll しか聞いておらず、対象が下がっても、ハイライトと吹き出しは元の場所に残った（T344）。
    let stopObservingMove: (() => void) | undefined;

    const bind = () => {
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", measure, true);
      const observed = document.querySelector(target);
      if (observed) stopObservingMove = observeMove(observed, measure);
    };

    const start = async () => {
      const element = document.querySelector(target);
      if (element) {
        await waitForTargetFonts(element);
      }
      if (cancelled) return;
      place();
      bind();
    };

    const element = document.querySelector(target);
    if (element && shouldWaitForTargetFonts(element)) {
      void start();
    } else {
      place();
      bind();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
      stopObservingMove?.();
    };
  }, [open, currentStep, target]);

  // 吹き出しはダイアログとして扱う（T310）。以前は役割を持たず、開いてもフォーカスは開始のボタンに
  // 残り、Escape も効かなかった ── キーボードでは、マスク（画面全体のボタン）へ Tab で辿り着くまで
  // 何もできず、支援技術には出たことが伝わらなかった。
  const descriptionId = useId();
  const bubbleRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const hasBubble = open && !!step && (!!targetRect || isTargetMissing);

  // 吹き出しが出たら、進むボタンへフォーカスを移す。FocusTrap の initialFocus には任せない:
  // 吹き出しは対象を測ってから出る（フォントを待つこともある）ので、罠が付いた時点ではまだ無い。
  // ステップを戻って「戻る」が消えたとき（フォーカスごと消える）も、ここで拾う。
  useEffect(() => {
    if (!hasBubble) return;
    const bubble = bubbleRef.current;
    if (bubble && !bubble.contains(document.activeElement))
      primaryRef.current?.focus();
  }, [hasBubble, currentStep]);

  // Escape で閉じる。フォーカスがどこにあっても効く。重なった面のうち、一番上だけが受ける。
  useEscapeLayer(open, onClose);

  if (!open || !step) return null;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (onFinish) {
        onFinish();
      } else {
        onClose();
      }
      setCurrentStep(0);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // マスクは先に出す。測ってからマスクを出すと、穴がオーバーレイ前の座標のまま固まる。
  const bubbleStyle: React.CSSProperties = {};
  let effectivePlacement: NonNullable<TourStep["placement"]> =
    step.placement || "bottom";
  if (targetRect) {
    const margin = 16;
    const gap = 12;
    const screenWidth = window.innerWidth;
    const actualBubbleWidth = Math.min(300, screenWidth - margin * 2);

    let placement = effectivePlacement;

    // Fallback for small screens or limited space
    if (screenWidth < 640 && (placement === "left" || placement === "right")) {
      placement = "bottom";
    }
    effectivePlacement = placement;

    if (placement === "top" || placement === "bottom") {
      let left = targetRect.left + targetRect.width / 2;
      const minLeft = actualBubbleWidth / 2 + margin;
      const maxLeft = screenWidth - actualBubbleWidth / 2 - margin;

      // Adjust left if bubble is wider than min/max allows (very small screens)
      if (minLeft > maxLeft) {
        left = screenWidth / 2;
      } else {
        left = Math.max(minLeft, Math.min(maxLeft, left));
      }

      bubbleStyle.left = left;
      if (placement === "top") {
        bubbleStyle.top = targetRect.top - gap;
        bubbleStyle.transform = "translate(-50%, -100%)";
      } else {
        bubbleStyle.top = targetRect.bottom + gap;
        bubbleStyle.transform = "translateX(-50%)";
      }
    } else if (placement === "left") {
      bubbleStyle.left = targetRect.left - gap;
      bubbleStyle.top = targetRect.top + targetRect.height / 2;
      bubbleStyle.transform = "translate(-100%, -50%)";
    } else if (placement === "right") {
      bubbleStyle.left = targetRect.right + gap;
      bubbleStyle.top = targetRect.top + targetRect.height / 2;
      bubbleStyle.transform = "translateY(-50%)";
    }
  } else {
    bubbleStyle.top = "50%";
    bubbleStyle.left = "50%";
    bubbleStyle.transform = "translate(-50%, -50%)";
  }

  return (
    <Portal>
      {/* 閉じたときのフォーカスの戻り先（開始のボタン）は、FocusTrap が覚える。 */}
      <FocusTrap initialFocus={false}>
        {/* 入れ物は位置を持たない（中身は全部 fixed）。名前はステップの題。対象を測る前（マスクだけの
          あいだ）は題の要素がまだ無いので、aria-labelledby ではなく文字列で渡す。
          ステップごとに、ダイアログを作り直す（key）。同じ要素のまま題と説明だけを差し替えると、
          フォーカスが「次へ」に残ったままなので、スクリーンリーダーは新しいステップを読まない
          （ナレーター + Chrome の実機で、次のステップへ進んでも、前のステップの文が読まれた）。
          作り直すと、フォーカスは新しいダイアログの進むボタンへ入り直す（上の effect）。 */}
        <div
          key={currentStep}
          role="dialog"
          aria-modal="true"
          aria-label={step.title}
          aria-describedby={hasBubble ? descriptionId : undefined}
        >
          {hasBubble && (
            <>
              {targetRect && (
                <div
                  className={styles.highlight}
                  style={{
                    top: targetRect.top - 4,
                    left: targetRect.left - 4,
                    width: targetRect.width + 8,
                    height: targetRect.height + 8,
                  }}
                />
              )}
              <div
                ref={bubbleRef}
                className={classNames("wim-tour", styles.bubble)}
                // 向きはここでしか観測できない。クラスは一つも持たない（位置は inline style）。
                data-placement={targetRect ? effectivePlacement : "center"}
                style={bubbleStyle}
              >
                <div className={styles.inner}>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p id={descriptionId} className={styles.description}>
                    {step.description}
                  </p>
                  <div className={styles.footer}>
                    <span className={styles.progress}>
                      {currentStep + 1} / {steps.length}
                    </span>
                    <div className={styles.buttons}>
                      {currentStep > 0 && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleBack}
                        >
                          {t("action.back")}
                        </Button>
                      )}
                      <Button
                        ref={primaryRef}
                        size="sm"
                        variant="solid"
                        onClick={handleNext}
                      >
                        {currentStep === steps.length - 1
                          ? t("action.finish")
                          : t("action.next")}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          {/* マスクは吹き出しの後ろに置く（重なりは z-index が決める）。Tab の順は「戻る・進む・閉じる」。 */}
          <div
            className={styles.mask}
            onClick={onClose}
            role="button"
            tabIndex={0}
            aria-label={t("a11y.close_tour")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onClose();
            }}
          />
        </div>
      </FocusTrap>
    </Portal>
  );
};
