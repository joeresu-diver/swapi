import { useEffect, useState } from "react";
import { useSwapiStore } from "../store/useSwapiStore";

export function useSwapiDetail<T>(fetcher: (id: string) => Promise<T>, id?: string, type?: string) {
  const { getCache, setCache } = useSwapiStore();
  const cacheKey = id ? `detail-${type || "default"}-${id}` : null;
  const cachedData = cacheKey ? getCache(cacheKey) as T | null : null;

  const [data, setData] = useState<T | null>(cachedData);
  const [loading, setLoading] = useState(!cachedData && !!id);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    if (cachedData) {
      setData(cachedData);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    fetcher(id)
      .then((res) => {
        if (cacheKey) setCache(cacheKey, res);
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
        setLoading(false);
      });
  }, [id, cacheKey, cachedData, setCache, fetcher]);

  return { data, loading, error };
}
