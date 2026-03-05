import { useState } from "react";
import PersonCard from "../components/cards/PersonCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function PeoplePage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.people 
    ? `${root.people}${root.people.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.people;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.people.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (person) => person.name
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search people..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search people..." onSearch={setSearch} />
        <div className="text-center py-4">Loading people...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search people..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No people found matching "{search}"</div>
        )}
        {items.map((person, index) => {
          const id = extractIdFromUrl(person.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <PersonCard person={person} onViewDetail={() => navigate(`/person/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more people...</div>}
      </div>
    </div>
  );
}

export default PeoplePage;
