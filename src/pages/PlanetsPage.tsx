import { useState } from "react";
import PlanetCard from "../components/cards/PlanetCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function PlanetsPage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.planets 
    ? `${root.planets}${root.planets.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.planets;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.planets.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (planet) => planet.name
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search planets..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search planets..." onSearch={setSearch} />
        <div className="text-center py-4">Loading planets...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search planets..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No planets found matching "{search}"</div>
        )}
        {items.map((planet, index) => {
          const id = extractIdFromUrl(planet.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <PlanetCard planet={planet} onViewDetail={() => navigate(`/planet/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more planets...</div>}
      </div>
    </div>
  );
}

export default PlanetsPage;
