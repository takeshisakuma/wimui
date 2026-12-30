import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Carousel } from "../data-display/Carousel/Carousel";
import { FloatButton } from "../form/FloatButton/FloatButton";
import { OtpInput } from "../form/OtpInput/OtpInput";
import { RangeSlider } from "../form/RangeSlider/RangeSlider";
import { RichTextEditor } from "../form/RichTextEditor/RichTextEditor";
import { Slider } from "../form/Slider/Slider";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: "en" } }),
}));

/** あとから変えた値が、最初からその値で描いたときと同じに出る。 */
describe("あとから変えた値が効く", () => {
  describe("Carousel", () => {
    const slides = (n: number) => Array.from({ length: n }, (_, i) => <div key={i}>{`s${i + 1}`}</div>);
    /** 読み上げと Tab から外していない（= 見えている）スライド */
    const shown = () =>
      Array.from(document.querySelectorAll('[role="group"]:not([inert])')).map(
        (el) => el.textContent,
      );
    const goTo = (n: number) => {
      const dots = document.querySelectorAll("button[aria-current]");
      fireEvent.click(dots[n - 1]);
    };

    it("loop を切り替えても、同じスライドが出る", () => {
      const { rerender } = render(<Carousel loop>{slides(4)}</Carousel>);
      goTo(3);
      expect(shown()).toEqual(["s3"]);
      rerender(<Carousel loop={false}>{slides(4)}</Carousel>);
      expect(shown()).toEqual(["s3"]);
      rerender(<Carousel loop>{slides(4)}</Carousel>);
      expect(shown()).toEqual(["s3"]);
      rerender(<Carousel loop={false}>{slides(4)}</Carousel>);
      expect(shown()).toEqual(["s3"]);
    });

    it("枚数が減ったら最後のスライド、増えたら同じスライドが出る", () => {
      const { rerender } = render(<Carousel loop={false}>{slides(5)}</Carousel>);
      goTo(5);
      rerender(<Carousel loop={false}>{slides(2)}</Carousel>);
      expect(shown()).toEqual(["s2"]);
      rerender(<Carousel loop>{slides(2)}</Carousel>);
      rerender(<Carousel loop>{slides(5)}</Carousel>);
      expect(shown()).toEqual(["s2"]);
    });

    it("スライドがあとから届いても、前へ送って空白にならない", () => {
      const { rerender } = render(<Carousel loop>{slides(0)}</Carousel>);
      rerender(<Carousel loop>{slides(4)}</Carousel>);
      expect(shown()).toEqual(["s1"]);
      fireEvent.click(document.querySelectorAll("button")[0]);
      expect(shown()).toEqual(["s4"]);
    });
  });

  it("FloatButton: backTop と visibilityHeight は、スクロールを待たずに効く", () => {
    const { rerender } = render(<FloatButton aria-label="x" />);
    rerender(<FloatButton aria-label="x" backTop />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<FloatButton aria-label="x" backTop visibilityHeight={-1} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  describe("OtpInput の length", () => {
    const digits = () => screen.getAllByTestId<HTMLInputElement>("otp-input").map((el) => el.value);

    it("増やすと、渡してある値の続きが出る", () => {
      const { rerender } = render(<OtpInput length={4} value="123456" />);
      rerender(<OtpInput length={6} value="123456" />);
      expect(digits()).toEqual(["1", "2", "3", "4", "5", "6"]);
    });

    it("減らすと、消えた欄の文字を送らない", () => {
      const { container, rerender } = render(<OtpInput length={6} name="code" />);
      fireEvent.change(screen.getAllByTestId("otp-input")[0], { target: { value: "1" } });
      fireEvent.change(screen.getAllByTestId("otp-input")[5], { target: { value: "9" } });
      rerender(<OtpInput length={4} name="code" />);
      expect(digits()).toEqual(["1", "", "", ""]);
      expect(container.querySelector<HTMLInputElement>('input[name="code"]')?.value).toBe("1");
    });
  });

  describe("スライダーの範囲", () => {
    const thumbs = () =>
      screen.getAllByRole("slider").map((el) => [el.getAttribute("aria-valuenow"), el.style.left]);

    it("Slider: 狭めても、最初から範囲の外でも、つまみは線の上", () => {
      const { container, rerender, unmount } = render(<Slider aria-label="s" name="v" defaultValue={20} />);
      rerender(<Slider aria-label="s" name="v" defaultValue={20} min={50} max={60} />);
      expect(thumbs()).toEqual([["50", "0%"]]);
      expect(container.querySelector<HTMLInputElement>('input[name="v"]')?.value).toBe("50");
      unmount();
      render(<Slider aria-label="s" value={20} min={50} max={60} />);
      expect(thumbs()).toEqual([["20", "0%"]]);
    });

    it("RangeSlider: 狭めても、つまみは線の上", () => {
      const { rerender } = render(<RangeSlider aria-label="r" defaultValue={[20, 80]} />);
      rerender(<RangeSlider aria-label="r" defaultValue={[20, 80]} min={50} max={60} />);
      expect(thumbs()).toEqual([
        ["50", "0%"],
        ["60", "100%"],
      ]);
    });
  });

  it("RichTextEditor: placeholder の表示が変わる", async () => {
    const shown = () => document.querySelector("[data-placeholder]")?.getAttribute("data-placeholder");
    const { rerender } = render(<RichTextEditor placeholder="before" />);
    await waitFor(() => expect(shown()).toBe("before"));
    rerender(<RichTextEditor placeholder="after" />);
    await act(async () => {});
    expect(shown()).toBe("after");
  });
});
