import VehicleCard from "../components/cards/VehicleCard";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function VehiclesPage({ navigate }: PageProps) {
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.vehicles.list(url || undefined),
    initialUrl: root?.vehicles,
    triggerIndexFromEnd: 5
  });

  if (rootError || error) {
    return <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>;
  }

  if (rootLoading && items.length === 0) {
    return <div className="text-center py-4">Loading vehicles...</div>;
  }

  return (
    <div className="space-y-4">
      {items.map((vehicle, index) => {
        const id = extractIdFromUrl(vehicle.url);
        const isSentinel = index === items.length - 5;
        return (
          <div key={id} ref={isSentinel ? sentinelRef : undefined}>
            <VehicleCard vehicle={vehicle} onViewDetail={() => navigate(`/vehicle/${id}`)} />
          </div>
        );
      })}
      {loading && <div className="text-center py-4">Loading more vehicles...</div>}
    </div>
  );
}

export default VehiclesPage;
