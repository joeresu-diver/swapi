import { useEffect, useState } from "react";
import { swapiApi, type SwapiRoot } from "../api/swapi";

export function useSwapiRoot() {
  const [root, setRoot] = useState<SwapiRoot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    swapiApi.root()
      .then((data) => {
        setRoot(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
        setLoading(false);
      });
  }, []);

  return { root, loading, error };
}
