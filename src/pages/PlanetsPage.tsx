import PlanetCard from "../components/cards/PlanetCard";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function PlanetsPage({ navigate }: PageProps) {
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.planets.list(url || undefined),
    initialUrl: root?.planets,
    triggerIndexFromEnd: 5
  });

  if (rootError || error) {
    return <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>;
  }

  if (rootLoading && items.length === 0) {
    return <div className="text-center py-4">Loading planets...</div>;
  }

  return (
    <div className="space-y-4">
      {items.map((planet, index) => {
        const id = extractIdFromUrl(planet.url);
        const isSentinel = index === items.length - 5;
        return (
          <div key={id} ref={isSentinel ? sentinelRef : undefined}>
            <PlanetCard planet={planet} onViewDetail={() => navigate(`/planet/${id}`)} />
          </div>
        );
      })}
      {loading && <div className="text-center py-4">Loading more planets...</div>}
    </div>
  );
}

export default PlanetsPage;
