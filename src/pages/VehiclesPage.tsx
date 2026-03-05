import { useState } from "react";
import VehicleCard from "../components/cards/VehicleCard";
import { SearchBar } from "../components/SearchBar";
import { swapiApi } from "../api/swapi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useSwapiRoot } from "../hooks/useSwapiRoot";
import { extractIdFromUrl } from "../utils/swapi";
import type { PageProps } from "./PageProps";

function VehiclesPage({ navigate }: PageProps) {
  const [search, setSearch] = useState("");
  const { root, loading: rootLoading, error: rootError } = useSwapiRoot();

  const initialUrl = search && root?.vehicles 
    ? `${root.vehicles}${root.vehicles.includes("?") ? "&" : "?"}search=${encodeURIComponent(search)}` 
    : root?.vehicles;

  const { items, loading, error, sentinelRef } = useInfiniteScroll({
    fetcher: (url) => swapiApi.vehicles.list(url || undefined),
    initialUrl,
    triggerIndexFromEnd: 5,
    keyExtractor: (vehicle) => vehicle.name
  });

  if (rootError || error) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search vehicles..." onSearch={setSearch} />
        <div className="text-red-500 text-center py-4">Error: {(rootError || error)?.message}</div>
      </div>
    );
  }

  if (rootLoading && items.length === 0) {
    return (
      <div className="space-y-6">
        <SearchBar placeholder="Search vehicles..." onSearch={setSearch} />
        <div className="text-center py-4">Loading vehicles...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar placeholder="Search vehicles..." onSearch={setSearch} />
      <div className="space-y-4">
        {items.length === 0 && !loading && (
          <div className="text-center py-10 text-[var(--muted)]">No vehicles found matching "{search}"</div>
        )}
        {items.map((vehicle, index) => {
          const id = extractIdFromUrl(vehicle.url);
          const isSentinel = index === items.length - 5;
          return (
            <div key={id} ref={isSentinel ? sentinelRef : undefined}>
              <VehicleCard vehicle={vehicle} onViewDetail={() => navigate(`/vehicle/${id}`)} />
            </div>
          );
        })}
        {loading && <div className="text-center py-4 text-[var(--muted)]">Loading more vehicles...</div>}
      </div>
    </div>
  );
}

export default VehiclesPage;
