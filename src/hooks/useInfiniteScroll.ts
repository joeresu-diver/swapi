import { useCallback, useEffect, useState, useRef } from "react";
import type { SwapiListResponse } from "../types/swapi/api";

interface UseInfiniteScrollOptions<T> {
  fetcher: (url: string | null) => Promise<SwapiListResponse<T>>;
  initialUrl?: string | null;
  triggerIndexFromEnd?: number;
  keyExtractor?: (item: T) => string | number;
}

export function useInfiniteScroll<T>({
  fetcher,
  initialUrl = null,
  triggerIndexFromEnd = 5,
  keyExtractor = (item: any) => item.url
}: UseInfiniteScrollOptions<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(initialUrl);
  const isInitialLoad = useRef(true);
  const isFetchingRef = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastRequestId = useRef(0);

  // Reset state when initialUrl changes (e.g., search query changed)
  useEffect(() => {
    setItems([]);
    setNextUrl(initialUrl);
    setLoading(false);
    setError(null);
    isInitialLoad.current = true;
    isFetchingRef.current = false;
    lastRequestId.current++;
  }, [initialUrl]);

  const loadMore = useCallback(async () => {
    if (loading || isFetchingRef.current || (nextUrl === null && !isInitialLoad.current)) return;

    const requestId = lastRequestId.current;
    setLoading(true);
    isFetchingRef.current = true;
    try {
      const urlToFetch = isInitialLoad.current ? initialUrl : nextUrl;
      const response = await fetcher(urlToFetch);
      
      // Ignore if a new request was started (e.g. search changed)
      if (requestId !== lastRequestId.current) return;

      setItems((prev) => {
        const newResults = response.results;
        const currentItems = isInitialLoad.current ? [] : prev;
        
        // Deduplicate using keyExtractor
        const seen = new Set(currentItems.map(keyExtractor));
        const filteredNewItems = newResults.filter(item => !seen.has(keyExtractor(item)));
        
        return [...currentItems, ...filteredNewItems];
      });
      
      setNextUrl(response.next);
      isInitialLoad.current = false;
    } catch (err) {
      if (requestId !== lastRequestId.current) return;
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      if (requestId === lastRequestId.current) {
        setLoading(false);
        isFetchingRef.current = false;
      }
    }
  }, [fetcher, initialUrl, nextUrl, loading, keyExtractor]);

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
