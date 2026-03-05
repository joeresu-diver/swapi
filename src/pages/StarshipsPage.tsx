import { useState } from "react";
import StarshipCard from "../components/cards/StarshipCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function StarshipsPage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.starships 
    ? `${root.starships}${root.starships.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.starships;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.starships.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (starship) => starship.name
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search starships..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search starships..." onSearch={setSearch} />
        <div className="text-center py-4">Loading starships...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search starships..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No starships found matching "{search}"</div>
        )}
        {items.map((starship, index) => {
          const id = extractIdFromUrl(starship.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <StarshipCard starship={starship} onViewDetail={() => navigate(`/starship/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more starships...</div>}
      </div>
    </div>
  );
}

export default StarshipsPage;
