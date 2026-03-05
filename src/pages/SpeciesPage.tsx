import SpecieCard from "../components/cards/SpecieCard";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function SpeciesPage({ navigate }: PageProps) {
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.species.list(url || undefined),
    initialUrl: root?.species,
    triggerIndexFromEnd: 5
  });

  if (rootError || error) {
    return <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>;
  }

  if (rootLoading && items.length === 0) {
    return <div className="text-center py-4">Loading species...</div>;
  }

  return (
    <div className="space-y-4">
      {items.map((specie, index) => {
        const id = extractIdFromUrl(specie.url);
        const isSentinel = index === items.length - 5;
        return (
          <div key={id} ref={isSentinel ? sentinelRef : undefined}>
            <SpecieCard specie={specie} onViewDetail={() => navigate(`/specie/${id}`)} />
          </div>
        );
      })}
      {loading && <div className="text-center py-4">Loading more species...</div>}
    </div>
  );
}

export default SpeciesPage;
