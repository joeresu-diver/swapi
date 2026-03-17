import { useCallback, useEffect, useState, useRef } from "react";
import type { SwapiListResponse } from "../types/swapi/api";
import { useSwapiStore } from "../store/useSwapiStore";

interface UseInfiniteScrollOptions<T> {
  fetcher: (url: string | null) => Promise<SwapiListResponse<T>>;
  initialUrl?: string | null;
  triggerIndexFromEnd?: number;
  keyExtractor?: (item: T) => string | number;
}

interface CacheEntry<T> {
  items: T[];
  nextUrl: string | null;
}

export function useInfiniteScroll<T>({
  fetcher,
  initialUrl = null,
  triggerIndexFromEnd = 5,
  keyExtractor = (item: any) => item.url
}: UseInfiniteScrollOptions<T>) {
  const { getCache, setCache } = useSwapiStore();
  const cacheKey = initialUrl ? `infinite-${initialUrl}` : null;
  const cached = (cacheKey ? getCache(cacheKey) : null) as CacheEntry<T> | null;

  const [items, setItems] = useState<T[]>(cached?.items || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(cached?.nextUrl !== undefined ? cached.nextUrl : initialUrl);
  const isInitialLoad = useRef(!cached);
  const isFetchingRef = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastRequestId = useRef(0);

  // Reset state when initialUrl changes (e.g., search query changed)
  useEffect(() => {
    const updatedCache = (cacheKey ? getCache(cacheKey) : null) as CacheEntry<T> | null;
    if (updatedCache) {
      setItems(updatedCache.items);
      setNextUrl(updatedCache.nextUrl);
      isInitialLoad.current = false;
    } else {
      setItems([]);
      setNextUrl(initialUrl);
      isInitialLoad.current = true;
    }
    setLoading(false);
    setError(null);
    isFetchingRef.current = false;
    lastRequestId.current++;
  }, [initialUrl, cacheKey, getCache]);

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
        
        const finalItems = [...currentItems, ...filteredNewItems];
        if (cacheKey) {
          setCache(cacheKey, { items: finalItems, nextUrl: response.next });
        }
        return finalItems;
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
  }, [fetcher, initialUrl, nextUrl, loading, keyExtractor, cacheKey, setCache]);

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
