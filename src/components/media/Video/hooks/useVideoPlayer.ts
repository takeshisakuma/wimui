import React, { useCallback, useEffect, useState } from "react";
import { isDev } from "@/utilities/dev-utils";

type FitOption = "contain" | "cover" | "fill" | "none" | "scale-down";
type ActiveMenu = "main" | "quality" | "rate" | "fit" | "playlist" | null;

interface UseVideoPlayerOptions {
  src?: string;
  autoPlay: boolean;
  loop: boolean;
  muted: boolean;
  fit: FitOption;
  videoId?: string;
  resumePlayback: boolean;
  playlist?: { src: string; title?: string; poster?: string }[];
  autoPlayNext: boolean;
  qualities?: { label: string; src: string }[];
  customControls: boolean;
  advancedControls: boolean;
  poster?: string;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  /** video の要素が描かれているか。loading="lazy" では、画面に近づくまで要素が無い */
  isMounted?: boolean;
}

/** 保存先を使えない設定（Cookie の拒否・sandbox の iframe）では、localStorage に触れただけで例外になる。続きの位置を覚えないだけで、再生は続ける */
const resumeStore = <T,>(access: (store: Storage) => T): T | undefined => {
  try {
    return access(window.localStorage);
  } catch {
    return undefined;
  }
};

export function useVideoPlayer({
  src,
  autoPlay,
  loop,
  muted,
  fit,
  videoId,
  resumePlayback,
  playlist,
  autoPlayNext,
  qualities,
  customControls,
  advancedControls,
  poster,
  containerRef: externalContainerRef,
  isMounted = true,
}: UseVideoPlayerOptions) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const internalContainerRef = React.useRef<HTMLDivElement>(null);
  const containerRef = externalContainerRef ?? internalContainerRef;

  // 遅らせて動かす処理（タップの判定・画質や曲の切り替え後の再生）は、アンマウントで全部止める。
  // 止めないと、消えたコンポーネントの state を更新しにいく。
  const timersRef = React.useRef(new Set<ReturnType<typeof setTimeout>>());
  const later = useCallback((run: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      run();
    }, ms);
    timersRef.current.add(id);
    return id;
  }, []);
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  const tapTimerRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(muted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [activeFit, setActiveFit] = useState<FitOption>(fit);
  // メニューで選んだ値は残し、prop が変わったときだけ、その値に合わせる
  const [prevFit, setPrevFit] = useState(fit);
  if (fit !== prevFit) {
    setPrevFit(fit);
    setActiveFit(fit);
  }
  const [currentPlayIndex, setCurrentPlayIndex] = useState(0);
  const [currentQualityIndex, setCurrentQualityIndex] = useState(0);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [lastTapInfo, setLastTapInfo] = useState<{ time: number; x: number } | null>(null);
  const [skipIndicator, setSkipIndicator] = useState<{
    show: boolean;
    direction: "forward" | "backward";
  }>({ show: false, direction: "forward" });

  const activeSrc =
    qualities && qualities.length > 0
      ? qualities[currentQualityIndex].src
      : playlist && playlist.length > 0
        ? playlist[currentPlayIndex].src
        : src;

  const activePoster =
    playlist && playlist.length > 0
      ? playlist[currentPlayIndex].poster || poster
      : poster;

  const showNativeControls = customControls || advancedControls ? false : true;

  const hasPlaylist = !!playlist && playlist.length > 0;

  // Load resume time on mount or video change
  useEffect(() => {
    if (videoId && resumePlayback && videoRef.current) {
      const trackId = hasPlaylist ? `${videoId}-${currentPlayIndex}` : videoId;
      const savedTime = resumeStore((store) => store.getItem(`wimui-video-resume-${trackId}`));
      if (savedTime) {
        videoRef.current.currentTime = parseFloat(savedTime);
        // currentTime state syncs via handleTimeUpdate (timeupdate event fires on seek)
      }
    }
  }, [videoId, resumePlayback, currentPlayIndex, hasPlaylist, isMounted]);

  useEffect(() => {
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch((error) => {
        if (isDev) console.warn("Autoplay was prevented:", error);
      });
    }
  }, [autoPlay, activeSrc]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = isMuted;
      // 読み込み直すと playbackRate は defaultPlaybackRate に戻るので、両方に入れる
      videoRef.current.defaultPlaybackRate = playbackRate;
      videoRef.current.playbackRate = playbackRate;
      videoRef.current.loop = loop && (!playlist || playlist.length <= 1);
    }
  }, [volume, isMuted, playbackRate, loop, playlist, isMounted]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const skip = useCallback(
    (seconds: number) => {
      if (videoRef.current) {
        const newTime = Math.max(
          0,
          Math.min(videoRef.current.currentTime + seconds, duration),
        );
        videoRef.current.currentTime = newTime;
        setCurrentTime(newTime);
      }
    },
    [duration],
  );

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play()?.catch(() => setIsPlaying(false));
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    setIsMuted(!isMuted);
  }, [isMuted]);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        if (isDev) console.warn(
          `Error attempting to enable fullscreen mode: ${err.message} (${err.name})`,
        );
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, [containerRef]);

  const togglePiP = useCallback(async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (document.pictureInPictureEnabled) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (error) {
      if (isDev) console.error("Failed to toggle PiP mode:", error);
    }
  }, []);

  const handleQualityChange = (index: number) => {
    if (!videoRef.current) return;
    const time = videoRef.current.currentTime;
    const wasPlaying = !videoRef.current.paused;
    setCurrentQualityIndex(index);
    later(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = time;
        if (wasPlaying) videoRef.current.play();
      }
    }, 50);
    setActiveMenu("main");
  };

  const playPlaylistItem = useCallback((index: number) => {
    setCurrentPlayIndex(index);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      later(() => videoRef.current?.play(), 100);
    }
  }, [later]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const time = videoRef.current.currentTime;
      setCurrentTime(time);

      if (
        videoId &&
        resumePlayback &&
        Math.floor(time) % 5 === 0 &&
        duration > 0 &&
        time < duration - 2
      ) {
        const trackId =
          playlist && playlist.length > 0
            ? `${videoId}-${currentPlayIndex}`
            : videoId;
        resumeStore((store) => store.setItem(`wimui-video-resume-${trackId}`, time.toString()));
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      // src が替わると、pause のイベントを出さずに止まる
      setIsPlaying(!videoRef.current.paused);
    }
  };

  const handleEnded = () => {
    if (videoId && resumePlayback) {
      const trackId =
        playlist && playlist.length > 0
          ? `${videoId}-${currentPlayIndex}`
          : videoId;
      resumeStore((store) => store.removeItem(`wimui-video-resume-${trackId}`));
    }

    if (
      playlist &&
      playlist.length > 0 &&
      autoPlayNext &&
      currentPlayIndex < playlist.length - 1
    ) {
      setCurrentPlayIndex((prev) => prev + 1);
      if (videoRef.current) {
        later(() => {
          videoRef.current?.play();
        }, 100);
      }
    } else {
      setIsPlaying(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  const handleVideoClick = (e: React.MouseEvent<HTMLVideoElement>) => {
    if (!customControls && !advancedControls) return;

    const currentTimeMs = new Date().getTime();
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = e.clientX - rect.left;
    const width = rect.width;

    if (lastTapInfo && currentTimeMs - lastTapInfo.time < 300) {
      // 1 回目のタップで待たせた再生の切り替えを取り消す
      clearTimeout(tapTimerRef.current);
      if (xPos > width / 2) {
        skip(10);
        setSkipIndicator({ show: true, direction: "forward" });
      } else {
        skip(-10);
        setSkipIndicator({ show: true, direction: "backward" });
      }
      later(() => setSkipIndicator({ show: false, direction: "forward" }), 600);
      setLastTapInfo(null);
    } else {
      setLastTapInfo({ time: currentTimeMs, x: xPos });
      tapTimerRef.current = later(togglePlay, 300);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ["INPUT", "TEXTAREA", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        ) ||
        !(customControls || advancedControls) ||
        // 設定・再生リストのメニューの中のキー（矢印・空白・文字）は、メニューの操作（T444）
        (e.target as HTMLElement).closest?.('[role="menu"]') ||
        // 操作ボタンの上の空白は、そのボタンを押す（素のボタンと同じ）。以前は再生の切り替えが押下を止め、
        // 設定や再生リストの引き金が空白で開かなかった
        (e.key === " " && (e.target as HTMLElement).closest?.("button"))
      )
        return;

      const isOurVideoFocused =
        containerRef.current?.contains(document.activeElement) ||
        document.fullscreenElement === containerRef.current;
      if (!isOurVideoFocused && document.activeElement !== document.body) return;

      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "arrowright":
          e.preventDefault();
          skip(10);
          break;
        case "arrowleft":
          e.preventDefault();
          skip(-10);
          break;
        case "arrowup": {
          e.preventDefault();
          const newVolUp = Math.min(1, volume + 0.1);
          setVolume(newVolUp);
          if (newVolUp > 0) setIsMuted(false);
          break;
        }
        case "arrowdown": {
          e.preventDefault();
          const newVolDown = Math.max(0, volume - 0.1);
          setVolume(newVolDown);
          break;
        }
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "p":
          e.preventDefault();
          togglePiP();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isPlaying,
    volume,
    duration,
    customControls,
    advancedControls,
    skip,
    toggleMute,
    togglePlay,
    toggleFullscreen,
    togglePiP,
    containerRef,
  ]);

  const formatTime = (time: number) => {
    // 長さが分からないあいだ（NaN）と、配信（Infinity）
    if (!Number.isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return {
    videoRef,
    containerRef,
    isPlaying,
    setIsPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isFullscreen,
    playbackRate,
    activeFit,
    currentPlayIndex,
    currentQualityIndex,
    activeMenu,
    skipIndicator,
    activeSrc,
    activePoster,
    showNativeControls,
    setVolume,
    setIsMuted,
    setPlaybackRate,
    setActiveFit,
    setCurrentPlayIndex,
    setActiveMenu,
    togglePlay,
    toggleMute,
    toggleFullscreen,
    togglePiP,
    skip,
    handleQualityChange,
    playPlaylistItem,
    handleTimeUpdate,
    handleLoadedMetadata,
    handleEnded,
    handleSeek,
    handleVolumeChange,
    handleVideoClick,
    formatTime,
  };
}
