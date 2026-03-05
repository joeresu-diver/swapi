import PersonCard from "../components/cards/PersonCard";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function PeoplePage({ navigate }: PageProps) {
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.people.list(url || undefined),
    initialUrl: root?.people,
    triggerIndexFromEnd: 5
  });

  if (rootError || error) {
    return <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>;
  }

  if (rootLoading && items.length === 0) {
    return <div className="text-center py-4">Loading people...</div>;
  }

  return (
    <div className="space-y-4">
      {items.map((person, index) => {
        const id = extractIdFromUrl(person.url);
        const isSentinel = index === items.length - 5;
        return (
          <div key={id} ref={isSentinel ? sentinelRef : undefined}>
            <PersonCard person={person} onViewDetail={() => navigate(`/person/${id}`)} />
          </div>
        );
      })}
      {loading && <div className="text-center py-4">Loading more people...</div>}
    </div>
  );
}

export default PeoplePage;
