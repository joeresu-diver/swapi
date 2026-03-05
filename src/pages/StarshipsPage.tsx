import StarshipCard from "../components/cards/StarshipCard";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function StarshipsPage({ navigate }: PageProps) {
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.starships.list(url || undefined),
    initialUrl: root?.starships,
    triggerIndexFromEnd: 5
  });

  if (rootError || error) {
    return <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>;
  }

  if (rootLoading && items.length === 0) {
    return <div className="text-center py-4">Loading starships...</div>;
  }

  return (
    <div className="space-y-4">
      {items.map((starship, index) => {
        const id = extractIdFromUrl(starship.url);
        const isSentinel = index === items.length - 5;
        return (
          <div key={id} ref={isSentinel ? sentinelRef : undefined}>
            <StarshipCard starship={starship} onViewDetail={() => navigate(`/starship/${id}`)} />
          </div>
        );
      })}
      {loading && <div className="text-center py-4">Loading more starships...</div>}
    </div>
  );
}

export default StarshipsPage;
