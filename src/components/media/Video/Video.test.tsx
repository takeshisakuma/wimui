import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Video } from "./Video";
import styles from "./video.module.scss";

describe("Video", () => {
  const src = "https://example.com/video.mp4";

  beforeEach(() => {
    // Mocking HTMLMediaElement methods
    window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    window.HTMLMediaElement.prototype.pause = vi.fn();
    window.HTMLMediaElement.prototype.load = vi.fn();

    // Mock requestFullscreen
    window.Element.prototype.requestFullscreen = vi.fn().mockResolvedValue(undefined);
    document.exitFullscreen = vi.fn().mockResolvedValue(undefined);
  });

  it("renders video element with src", () => {
    render(<Video src={src} />);
    const videoElement = screen.getByTestId("video-element");
    expect(videoElement).toHaveAttribute("src", src);
  });

  it("renders custom controls when customControls is true", () => {
    render(<Video src={src} customControls />);
    expect(screen.getByLabelText(/play/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mute/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fullscreen/i)).toBeInTheDocument();
  });

  it("toggles play/pause with custom controls", () => {
    render(<Video src={src} customControls />);
    const playBtn = screen.getByLabelText(/play/i);

    fireEvent.click(playBtn);
    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("handles time update and seeking", () => {
    render(<Video src={src} customControls />);
    const video = screen.getByTestId("video-element");

    // Mock duration
    Object.defineProperty(video, "duration", { value: 100 });
    fireEvent(video, new Event("loadedmetadata"));

    // Time update
    let currentTime = 50;
    Object.defineProperty(video, "currentTime", {
      get: () => currentTime,
      set: function (val) {
        currentTime = val;
      },
      configurable: true,
    });
    fireEvent(video, new Event("timeupdate"));

    expect(screen.getByText("0:50")).toBeInTheDocument();
    expect(screen.getByText("1:40")).toBeInTheDocument();

    // Seek
    const slider = screen.getByRole("slider", { name: /seek/i });
    fireEvent.change(slider, { target: { value: "80" } });
    expect((video as HTMLVideoElement).currentTime).toBe(80);
  });

  it("handles volume change and mute toggle", () => {
    render(<Video src={src} customControls />);
    const muteBtn = screen.getByLabelText(/mute/i);
    const volumeSlider = screen.getByRole("slider", { name: /volume/i });

    fireEvent.click(muteBtn);
    const video = screen.getByTestId("video-element");
    expect(video).toHaveProperty("muted", true);

    fireEvent.change(volumeSlider, { target: { value: "0.5" } });
    expect((video as HTMLVideoElement).volume).toBe(0.5);
    expect((video as HTMLVideoElement).muted).toBe(false);
  });

  it("handles fullscreen toggle", () => {
    render(<Video src={src} customControls />);
    const fullscreenBtn = screen.getByLabelText(/fullscreen/i);

    fireEvent.click(fullscreenBtn);
    expect(window.Element.prototype.requestFullscreen).toHaveBeenCalled();
  });

  it("renders advanced controls", () => {
    const qualities = [{ label: "720p", src: "720.mp4" }, { label: "1080p", src: "1080.mp4" }];
    render(<Video src={src} advancedControls qualities={qualities} />);

    // Settings button
    const settingsBtn = screen.getByLabelText(/settings/i);
    fireEvent.click(settingsBtn);

    // Should see quality option
    expect(screen.getByText(/quality|画質/i)).toBeInTheDocument();
  });

  it("settings trigger reports the open menu and closes it with Escape (T444)", () => {
    render(<Video src={src} advancedControls />);
    const trigger = screen.getByRole("button", { name: /settings/i });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    // 開くとフォーカスは項目へ移る。引き金へ戻してから Escape を押す（マウスで開いて、引き金に残っている形）
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("does not run the player shortcuts for keys pressed inside the menu (T444)", () => {
    render(<Video src={src} advancedControls />);
    fireEvent.click(screen.getByRole("button", { name: /settings/i }));
    const item = screen.getAllByRole("menuitem")[0];
    const play = window.HTMLMediaElement.prototype.play as ReturnType<typeof vi.fn>;
    play.mockClear();
    const video = screen.getByTestId("video-element") as HTMLVideoElement;
    act(() => {
      fireEvent.keyDown(item, { key: " " });
      fireEvent.keyDown(item, { key: "m" });
    });
    expect(play).not.toHaveBeenCalled();
    expect(video.muted).toBe(false);
  });

  it("handles double skip on double click (simulation)", () => {
    render(<Video src={src} customControls />);
    const video = screen.getByTestId("video-element");

    // Mock duration
    Object.defineProperty(video, "duration", { value: 100, configurable: true });
    fireEvent(video, new Event("loadedmetadata"));
    // Mock getBoundingClientRect
    vi.spyOn(video, "getBoundingClientRect").mockReturnValue({
      left: 0,
      width: 400,
      top: 0,
      height: 300,
      right: 400,
      bottom: 300,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    // First click
    fireEvent.click(video, { clientX: 300 }); // Right side
    // Second click within 300ms
    fireEvent.click(video, { clientX: 300 });

    expect((video as HTMLVideoElement).currentTime).toBeGreaterThan(0);
  });

  it("handles keyboard shortcuts", () => {
    render(<Video src={src} customControls />);
    // `figure` に `role="region"` は付けられない（T202）。名前は figure ロールに残る
    const container = screen.getByRole("figure", { name: "Video" });
    container.focus();

    act(() => {
      fireEvent.keyDown(window, { key: " ", code: "Space" });
    });
    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();

    act(() => {
      fireEvent.keyDown(window, { key: "m" });
    });
    const video = screen.getByTestId("video-element");
    expect(video).toHaveProperty("muted", true);
  });

  it("handles playlist navigation", () => {
    const playlist = [
      { src: "v1.mp4", title: "Video 1" },
      { src: "v2.mp4", title: "Video 2" },
    ];
    render(<Video playlist={playlist} advancedControls />);

    // Open playlist menu to see titles
    const playlistBtn = screen.getByLabelText(/playlist/i);
    fireEvent.click(playlistBtn);

    expect(screen.getByText("Video 1")).toBeInTheDocument();

    const nextBtn = screen.getByLabelText(/next track/i);
    fireEvent.click(nextBtn);

    expect(screen.getByText("Video 2")).toBeInTheDocument();
  });

  it("applies styling props", () => {
    render(<Video src={src} radius="lg" shadow border />);
    const inner = screen.getByTestId("video-inner");
    expect(inner).toHaveClass(styles.radiusLg);
    expect(inner).toHaveClass(styles.shadow);
    expect(inner).toHaveClass(styles.border);
  });

  // T202: `figure` に許されるロールは figure / group / none / presentation のみ。
  // `role="region"` は ARIA in HTML 違反で、axe-core 4.13 の `aria-allowed-role`
  // が検出する。**名前（aria-label）は残ること**まで見る ── ロールを外した拍子に
  // 読み上げの手がかりごと落とすのが、この直し方の失敗の仕方なので。
  it("labels the figure without an ARIA role that figure cannot take", () => {
    render(<Video src={src} labels={{ videoAriaLabel: "Product tour" }} />);

    const root = screen.getByTestId("video-root");
    expect(root.tagName).toBe("FIGURE");
    expect(root).not.toHaveAttribute("role");
    expect(screen.getByRole("figure", { name: "Product tour" })).toBe(root);
    expect(screen.queryByRole("region")).toBeNull();
  });

  // T350: `width` は受け取るだけで、常に 100% だった
  it("applies width to the figure", () => {
    const { rerender } = render(<Video src="a.mp4" width={320} />);
    expect(screen.getByTestId("video-root")).toHaveStyle({ width: "320px", maxWidth: "100%" });
    rerender(<Video src="a.mp4" width="50%" />);
    expect(screen.getByTestId("video-root")).toHaveStyle({ width: "50%" });
    rerender(<Video src="a.mp4" />);
    expect(screen.getByTestId("video-root")).toHaveStyle({ width: "100%" });
  });

  it("follows a fit that changes after mount", () => {
    const { container, rerender } = render(<Video src="a.mp4" fit="cover" />);
    const video = () => container.querySelector<HTMLElement>('[style*="object-fit"]')?.style.objectFit;
    expect(video()).toBe("cover");
    rerender(<Video src="a.mp4" fit="contain" />);
    expect(video()).toBe("contain");
  });

  it("follows the element when playback starts or stops outside the button", () => {
    render(<Video src="a.mp4" customControls />);
    const video = screen.getByTestId("video-element");
    fireEvent.play(video);
    expect(screen.getByLabelText("Pause")).toBeInTheDocument();
    fireEvent.pause(video);
    expect(screen.getByLabelText("Play")).toBeInTheDocument();
  });

  it("does not toggle playback on a double tap", () => {
    vi.useFakeTimers();
    const play = window.HTMLMediaElement.prototype.play as ReturnType<typeof vi.fn>;
    play.mockClear();
    render(<Video src="a.mp4" customControls />);
    const video = screen.getByTestId("video-element");
    fireEvent.click(video);
    fireEvent.click(video);
    act(() => void vi.advanceTimersByTime(1000));
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(video);
    act(() => void vi.advanceTimersByTime(1000));
    expect(play).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });
});
