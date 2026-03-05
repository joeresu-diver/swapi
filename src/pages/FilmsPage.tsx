import { useState } from "react";
import FilmCard from "../components/cards/FilmCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function FilmsPage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.films 
    ? `${root.films}${root.films.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.films;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.films.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (film) => film.title
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search films..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search films..." onSearch={setSearch} />
        <div className="text-center py-4">Loading films...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search films..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No films found matching "{search}"</div>
        )}
        {items.map((film, index) => {
          const id = extractIdFromUrl(film.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <FilmCard film={film} onViewDetail={() => navigate(`/film/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more films...</div>}
      </div>
    </div>
  );
}

export default FilmsPage;
