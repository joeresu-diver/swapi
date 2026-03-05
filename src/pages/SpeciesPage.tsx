import { useState } from "react";
import SpecieCard from "../components/cards/SpecieCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function SpeciesPage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.species 
    ? `${root.species}${root.species.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.species;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.species.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (specie) => specie.name
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search species..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search species..." onSearch={setSearch} />
        <div className="text-center py-4">Loading species...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search species..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No species found matching "{search}"</div>
        )}
        {items.map((specie, index) => {
          const id = extractIdFromUrl(specie.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <SpecieCard specie={specie} onViewDetail={() => navigate(`/specie/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more species...</div>}
      </div>
    </div>
  );
}

export default SpeciesPage;
