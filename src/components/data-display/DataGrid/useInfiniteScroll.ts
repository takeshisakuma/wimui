import { useRef, useEffect } from "react";
import type { DataGridProps } from "./DataGrid";

export function useInfiniteScroll(
  infiniteScroll: DataGridProps<Record<string, unknown>>["infiniteScroll"],
  rowCount: number,
) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const hasMore = !!infiniteScroll?.hasMore;
  const threshold = infiniteScroll?.threshold || 0.1;

  const onLoadMoreRef = useRef(infiniteScroll?.onLoadMore);
  useEffect(() => {
    onLoadMoreRef.current = infiniteScroll?.onLoadMore;
  });

  // 設定の object は描画のたびに作り直されることが多い。それを依存にすると、見えているあいだ、
  // 描画のたびに onLoadMore を呼ぶ。行が増えたとき（rowCount）だけ、まだ見えているかを見直す
  useEffect(() => {
    if (!hasMore || !loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMoreRef.current?.();
      },
      { threshold },
    );
    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasMore, threshold, rowCount]);

  return { loaderRef };
}
