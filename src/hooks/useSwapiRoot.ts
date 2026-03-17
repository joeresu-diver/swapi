import { useEffect, useState } from "react";
import { swapiApi, type SwapiRoot } from "../api/swapi";
import { useSwapiStore } from "../store/useSwapiStore";

export function useSwapiRoot() {
  const { getCache, setCache } = useSwapiStore();
  const cachedRoot = getCache("root") as SwapiRoot | null;

  const [root, setRoot] = useState<SwapiRoot | null>(cachedRoot);
  const [loading, setLoading] = useState(!cachedRoot);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (cachedRoot) return;

    swapiApi.root()
      .then((data) => {
        setCache("root", data);
        setRoot(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
        setLoading(false);
      });
  }, [cachedRoot, setCache]);

  return { root, loading, error };
}
