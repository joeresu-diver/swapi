import { useCallback, useEffect, useState, useRef } from "react";
import type { SwapiListResponse } from "../types/swapi/api";

interface UseInfiniteScrollOptions<T> {
  fetcher: (url: string | null) => Promise<SwapiListResponse<T>>;
  initialUrl?: string | null;
  triggerIndexFromEnd?: number; // 5th item of every 10th item means trigger at 5th from end
}

export function useInfiniteScroll<T>({
  fetcher,
  initialUrl = null,
  triggerIndexFromEnd = 5
}: UseInfiniteScrollOptions<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(initialUrl);
  const isInitialLoad = useRef(true);
  const isFetchingRef = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const loadMore = useCallback(async () => {
    if (loading || isFetchingRef.current || (nextUrl === null && !isInitialLoad.current)) return;

    setLoading(true);
    isFetchingRef.current = true;
    try {
      const urlToFetch = isInitialLoad.current ? initialUrl : nextUrl;
      const response = await fetcher(urlToFetch);
      
      setItems((prev) => [...prev, ...response.results]);
      setNextUrl(response.next);
      isInitialLoad.current = false;
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [fetcher, initialUrl, nextUrl, loading]);

  // Initial load
  useEffect(() => {
    if (isInitialLoad.current && !loading && !isFetchingRef.current) {
      loadMore();
    }
  }, [loading, loadMore]);

  // Handle intersection for seamless loading
  const sentinelRef = useCallback((node: HTMLElement | null) => {
    if (loading || !nextUrl) return;
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    });

    if (node) observerRef.current.observe(node);
  }, [loading, nextUrl, loadMore]);

  return { items, loading, error, hasMore: nextUrl !== null || isInitialLoad.current, sentinelRef, triggerIndexFromEnd };
}
